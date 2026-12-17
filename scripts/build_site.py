"""Assemble the tutorial, apps, readable supporting pages and source download."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import html
import argparse
import json
import os
import re
import shutil
import stat
import subprocess
import sys
import zipfile

parser = argparse.ArgumentParser()
parser.add_argument("--defer-link-checks", action="store_true", help="Check links after the complete tutorial downloads have been exported.")
args = parser.parse_args()

ROOT = Path(__file__).resolve().parents[1]
subprocess.run([sys.executable, str(ROOT / "scripts/build_flashcards.py")], cwd=ROOT, check=True)
SITE = ROOT / "_site"
if SITE.is_symlink() or SITE.resolve().parent != ROOT:
    raise RuntimeError("Unsafe site output path")
for required in ["docs/apps/index.html", "docs/book/index.html"]:
    if not (ROOT / required).is_file():
        raise RuntimeError(f"Build {required} first; see README.md")
# Rebuild into a fresh directory so removed resources cannot survive publication.
if SITE.exists():
    def remove_readonly(function, path, error_info):
        error = error_info[1]
        if not isinstance(error, PermissionError):
            raise error
        resolved = Path(path).resolve()
        if resolved != SITE.resolve() and SITE.resolve() not in resolved.parents:
            raise RuntimeError("Unsafe cleanup target")
        os.chmod(path, stat.S_IWRITE | stat.S_IREAD)
        function(path)
    if os.name == "nt":
        shutil.rmtree(SITE, onerror=remove_readonly)
    else:
        shutil.rmtree(SITE)
shutil.copytree(ROOT / "docs/apps", SITE)
shutil.copytree(ROOT / "docs/book", SITE / "book")
# Retired chapter files can survive Bookdown's incremental render. Their anchors
# now belong to the merged introduction or estimation chapter.
retired_power = SITE / "book/power.html"
if retired_power.exists():
    retired_power.unlink()
retired_feasibility = SITE / "book/feasibility.html"
if retired_feasibility.exists():
    retired_feasibility.unlink()
# Bookdown can retain a 404 page from an older table of contents.
(SITE / "book/404.html").write_text('<!doctype html><html lang="en"><head><meta charset="utf-8">'
    '<title>Page not found</title></head><body><h1>Page not found</h1>'
    '<p><a href="index.html">Open the current tutorial contents</a></p></body></html>', encoding="utf-8")
# Nest each activity under its relevant section in every book sidebar.
activity_contents = json.loads((ROOT / "module/activity-contents.json").read_text(encoding="utf-8"))
moved_sections = json.loads((ROOT / "module/moved-sections.json").read_text(encoding="utf-8"))
for target in (SITE / "book").glob("*.html"):
    text = target.read_text(encoding="utf-8")
    for data_id, data in [("activity-menu-data", activity_contents), ("moved-section-data", moved_sections)]:
        text = re.sub(r'(<script[^>]+id="' + data_id + r'"[^>]*>).*?(</script>)',
            lambda match: match[1] + json.dumps(data, ensure_ascii=True) + match[2], text, flags=re.S)
    # Pandoc closes the final level-three wrapper after this raw details tag.
    # Close it inside the disclosure so the browser preserves the chapter container.
    if target.name == 'curves.html':
        for next_section in ('alpha-beta', 'st01-expectations'):
            text = text.replace('</details>\n</div>\n</div>\n<div id="' + next_section + '"',
                                '</div>\n</details>\n</div>\n<div id="' + next_section + '"')
    for chapter in activity_contents:
        sections = {}
        for activity in chapter["activities"]:
            sections.setdefault(activity["section"], []).append(activity)
        for section, activities in sections.items():
            items = ''.join('<li><a href="../' + html.escape(activity["path"], quote=True)
                + '" data-link-navigation="same-tab">Activity: ' + html.escape(activity["label"])
                + '</a></li>'
                for activity in activities)
            href = chapter["chapter"] + '.html#' + section
            pattern = r'(<li class="chapter"[^>]*><a href="' + re.escape(href) + r'"[^>]*>.*?</a>)'
            text, count = re.subn(pattern, lambda match: match.group(1)
                + '<ul class="activity-toc" aria-label="Section activities">' + items + '</ul>', text, count=1)
            if 'class="book-summary"' in text and count != 1:
                raise RuntimeError(f"Missing sidebar section {href} in {target.name}")
    target.write_text(text, encoding="utf-8")
from chapter_navigation import add_chapter_navigation
add_chapter_navigation(SITE / "book")
from number_citations import number_citations
number_citations(SITE / "book")
from tutorial_search import build_tutorial_search
build_tutorial_search(SITE / "book", ROOT / "module/tutorial-search.js")
# Only the full tutorial is downloadable; do not copy retired chapter artifacts.
retired = SITE / "book/downloads"
if retired.exists():
    if retired.resolve().parent != (SITE / "book").resolve():
        raise RuntimeError("Unsafe retired downloads path")
    shutil.rmtree(retired)
(SITE / "book/chapter-downloads.json").unlink(missing_ok=True)

folders = ["teaching", "case-studies", "student-materials", "documentation", "figures", "data"]
for folder in folders:
    shutil.copytree(ROOT / folder, SITE / folder)
for name in ["README.md", "CONTRIBUTING.md", "LICENSE", "LICENSE-code.md", "CITATION.cff"]:
    shutil.copy2(ROOT / name, SITE / name)
(SITE / "module").mkdir(exist_ok=True)
shutil.copy2(ROOT / "module/references.bib", SITE / "module/references.bib")
shutil.copy2(ROOT / "site/styles.css", SITE / "styles.css")
shutil.copy2(ROOT / "site/link-behavior.js", SITE / "link-behavior.js")
for name in ("input-guidance.js", "input-guidance.css", "inline-app.css", "inline-app-client.js", "app-layout.css", "app-layout.js", "study-work.js", "plan-transfer.js", "learning-layout.css", "report-exports.js"):
    shutil.copy2(ROOT / "site" / name, SITE / name)
shutil.copytree(ROOT / "site/vendor", SITE / "vendor")
shutil.copytree(ROOT / "site/study", SITE / "study")
shutil.copytree(ROOT / "site/assumptions_report", SITE / "assumptions_report")
shutil.copytree(ROOT / "site/design_questionnaire", SITE / "design_questionnaire")
shutil.copytree(ROOT / "site/quiz", SITE / "quiz")
shutil.copytree(ROOT / "site/flashcards", SITE / "flashcards")
(SITE / ".nojekyll").touch()

# The lesson and apps use one registry, including the same seed and replications.
subprocess.run(["Rscript", "-e", 'source("R/teaching_cases.R"); '
    'jsonlite::write_json(teaching_cases(), "_site/teaching-cases.json", auto_unbox=TRUE, pretty=TRUE)'],
    cwd=ROOT, check=True)

pandoc = shutil.which("pandoc")
if not pandoc:
    pandoc = subprocess.check_output(["Rscript", "-e", "cat(rmarkdown::pandoc_exec())"],
        cwd=ROOT).decode().strip()

def page(source, target):
    title = next((line[2:].strip() for line in source.read_text(encoding="utf-8").splitlines()
                  if line.startswith("# ")), source.stem)
    title = re.sub(r"\s+\{#[^}]+\}\s*$", "", title)
    css = os.path.relpath(SITE / "styles.css", target.parent).replace(os.sep, "/")
    reader = "markdown" if source.name in {"glossary.md", "common-mistakes.md", "study-design-guide.md"} else "gfm"
    citation_args = (["--citeproc", "--bibliography=" + str(ROOT / "module/references.bib"),
                      "--csl=" + str(ROOT / "module/apa.csl")]
                     if source.name in {"study-design-guide.md", "glossary.md"} else [])
    # Reuse the chapter's evaluated prevalence example on the separate guide.
    rendered_source = ROOT / "build/study-design-guide.md" if source.name == "study-design-guide.md" else source
    if not rendered_source.is_file():
        raise RuntimeError("Render the tutorial before assembling the study-design guide.")
    guide_text = None
    if source.name == "study-design-guide.md":
        # Chapter numbering is supplied by Bookdown only in the tutorial.
        guide_text = re.sub(r"\(\\#eq:[^)]+\)\s*", "",
                            rendered_source.read_text(encoding="utf-8"))
        # Keep figures usable in this unnumbered guide as well as in Bookdown.
        guide_text = re.sub(r"Figure \\@ref\((fig:[^)]+)\)",
                            r"[The illustration](#\1)", guide_text)
        guide_text = re.sub(r"Table \\@ref\((tab:[^)]+)\)",
                            r"[The table](#\1)", guide_text)
        guide_text = re.sub(r"\(\\#((?:fig|tab):[^)]+)\)",
                            r'<span id="\1"></span>', guide_text)
        guide_text = re.sub(r'src="([^"/]+_files/figure-html/[^\"]+)"',
                            r'src="../book/\1"', guide_text)
    subprocess.run([pandoc, "-" if guide_text is not None else str(rendered_source), *citation_args,
        "--from=" + reader, "--to=html5", "--standalone",
        "--metadata", "pagetitle=" + title, "--metadata", "lang=en", "--css", css, "--mathjax", "--output", str(target)],
        input=guide_text, text=True, encoding="utf-8", check=True)
    text = target.read_text(encoding="utf-8")
    if source.name == "glossary.md":
        css = (ROOT / "module/glossary-index.css").read_text(encoding="utf-8")
        js = (ROOT / "module/glossary-index.js").read_text(encoding="utf-8")
        entries = (ROOT / "data/glossary-terms.json").read_text(encoding="utf-8")
        text = text.replace("</head>", f"<style>{css}</style></head>")
        text = text.replace("</body>", f'<script type="application/json" id="glossary-definitions">{entries}</script><script>{js}</script></body>')
        if "citation" not in text or "[@" in text or 'id="refs"' not in text:
            raise RuntimeError("Standalone glossary references were not resolved")
        shutil.copy2(ROOT / "data/glossary-terms.json", target.with_name("glossary-terms.json"))
    if source.name == "NEWS.md":
        text = text.replace('<body>', '<body class="updates-page"><main id="updates-main">').replace('</body>', '</main></body>')
    if 'class="activity consider-check"' in text:
        css_inline = (ROOT / "module/consider-checks.css").read_text(encoding="utf-8")
        js_inline = (ROOT / "module/consider-checks.js").read_text(encoding="utf-8")
        text = text.replace('</head>', '<style>' + css_inline + '</style></head>')
        text = text.replace('</body>', '<script>' + js_inline + '</script></body>')
    if source.name == "cards.md" and source.parent.name == "flashcards":
        assets = '<link rel="stylesheet" href="../../app-layout.css"><link rel="stylesheet" href="../../learning-layout.css"><link rel="stylesheet" href="../../flashcards/preview.css"><link rel="stylesheet" href="../../input-guidance.css"><script src="../../input-guidance.js" defer></script><script src="../../flashcards/preview.js" defer></script>'
        text = text.replace('</head>', assets + '</head>').replace('<body>', '<body class="learning-app flashcard-preview">')
        text = text.replace('<body class="learning-app flashcard-preview">', '<body class="learning-app flashcard-preview"><a class="skip-link" href="#flashcard-main">Skip to flashcards</a><main id="flashcard-main" tabindex="-1">')
        text = text.replace("</body>", "</main></body>")
    if source.name == "study-design-guide.md":
        # The design guide also appears outside the book. Keep the same inline
        # controls, dedicated app links and styling in both editions.
        styles = (ROOT / "module/styles.css").read_text(encoding="utf-8")
        activity_css = styles.split("/* Begin shared activity styles */", 1)[1].split("/* End shared activity styles */", 1)[0]
        activity_js = (ROOT / "module/inline-apps.js").read_text(encoding="utf-8")
        text = text.replace("</head>", f"<style>{activity_css}</style><script>{activity_js}</script></head>")
        text = re.sub(r'(<div class="sourceCode"[^>]*>.*?</div>)',
                      r'<details class="r-code-output"><summary>R code</summary>\1</details>', text, flags=re.S)
    # Website readers get HTML; repository readers keep Markdown links.
    def web_link(match):
        target_url = match.group(1)
        parsed = urlsplit(html.unescape(target_url))
        if not parsed.scheme and not parsed.netloc and parsed.path.endswith(".md"):
            return 'href="' + target_url.replace(".md", ".html", 1) + '"'
        return match.group(0)
    text = re.sub(r'href="([^"]+)"', web_link, text)
    target.write_text(text, encoding="utf-8")

for folder in folders:
    for source in (ROOT / folder).rglob("*.md"):
        page(source, (SITE / source.relative_to(ROOT)).with_suffix(".html"))
page(ROOT / "site/index.md", SITE / "index.html")
page(ROOT / "site/apps.md", SITE / "apps.html")
page(ROOT / "NEWS.md", SITE / "updates.html")
page(ROOT / "README.md", SITE / "README.html")
page(ROOT / "CONTRIBUTING.md", SITE / "CONTRIBUTING.html")
page(ROOT / "LICENSE-code.md", SITE / "LICENSE-code.html")
# The book links to supporting Markdown in source; make those links readable online.
for target in (SITE / "book").glob("*.html"):
    text = target.read_text(encoding="utf-8")
    text = re.sub(r'(href="[^"]+?)\.md([#?][^"]*|)(")', r'\1.html\2\3', text)
    target.write_text(text, encoding="utf-8")

# Resolve case links to chapters without maintaining duplicate chapter filenames.
chapter_anchors = {}
chapter_tops = {}
class ChapterAnchors(HTMLParser):
    def handle_starttag(self, tag, attrs):
        attr = dict(attrs)
        if tag == "div" and "level1" in attr.get("class", "").split() and attr.get("id"):
            chapter_tops[attr["id"]] = (SITE / chapter.relative_to(SITE)).resolve()
        for key, value in attrs:
            if key == "id" and value:
                chapter_anchors.setdefault(value, str(chapter.relative_to(SITE)).replace("\\", "/") + "#" + value)
for chapter in sorted((SITE / "book").glob("*.html")):
    if chapter.name != "Sample_size_open_module.html":
        ChapterAnchors().feed(chapter.read_text(encoding="utf-8"))
(SITE / "chapter-anchors.json").write_text(json.dumps(chapter_anchors, indent=2), encoding="utf-8")

# Preserve bookmarks to the former power chapter, including sections moved to
# estimation and the advanced simulation chapter. This file is not a TOC entry.
power_routes = {key: value.removeprefix("book/") for key, value in chapter_anchors.items()}
(SITE / "book/power.html").write_text(
    '<!doctype html><html lang="en"><meta charset="utf-8"><title>Research question and power</title>'
    '<p><a href="clinical-question.html#power">Open Research question and power</a></p>'
    '<script>const routes=' + json.dumps(power_routes) + ';'
    'const anchor=decodeURIComponent(location.hash.slice(1));'
    'location.replace(routes[anchor] || "clinical-question.html#power");</script></html>', encoding="utf-8")

# The former recruitment chapter now spans core recruitment and advanced topics.
# Resolve old section bookmarks against the current book before falling back.
(SITE / "book/feasibility.html").write_text(
    '<!doctype html><html lang="en"><meta charset="utf-8"><title>Sample size and recruitment</title>'
    '<p><a href="calculations.html#account-for-expected-losses">Open recruitment planning</a></p>'
    '<script>const routes=' + json.dumps(power_routes) + ';'
    'const anchor=decodeURIComponent(location.hash.slice(1));'
    'location.replace(routes[anchor] || "calculations.html#account-for-expected-losses");</script></html>', encoding="utf-8")

# The help sources also live inside the book. On their separate pages, chapter
# fragments must point back to the book while their own headings stay local.
for name in ["glossary", "common-mistakes", "study-design-guide"]:
    target = SITE / "student-materials" / (name + ".html")
    text = target.read_text(encoding="utf-8")
    local_ids = set(re.findall(r'\bid="([^"]+)"', text))
    def help_link(match):
        anchor = match.group(1)
        if anchor in local_ids or anchor not in chapter_anchors:
            return match.group(0)
        chapter_path, fragment = chapter_anchors[anchor].split("#", 1)
        relative = os.path.relpath(SITE / chapter_path, target.parent).replace(os.sep, "/")
        return 'href="' + relative + '#' + fragment + '"'
    text = re.sub(r'href="#([^"]+)"', help_link, text)
    target.write_text(text, encoding="utf-8")

cases = json.loads((SITE / "teaching-cases.json").read_text(encoding="utf-8"))
for case in cases.values():
    app = case.get("app")
    if not (SITE / app / "index.html").is_file():
        raise RuntimeError(f"Missing app for case {case['id']}: {app}")
    anchor = urlsplit(case.get("return_path", "")).fragment
    if anchor and anchor not in chapter_anchors:
        raise RuntimeError(f"Missing tutorial anchor for case {case['id']}: {anchor}")

# Older shared activity links resolve to inline tutorial windows when available.
activity_routes = {case['id']: chapter_anchors.get('activity-' + case['id'],
    case['app'] + '/?activity=' + case['id']) for case in cases.values()}
(SITE / 'activity-routes.json').write_text(json.dumps(activity_routes, indent=2), encoding='utf-8')

# Maintain old documentation and case-study website addresses after the source moves.
aliases = json.loads((ROOT / "site/legacy-paths.json").read_text(encoding="utf-8"))
base = "https://katatam.github.io/sample-size-calculation/"
for previous, current in aliases.items():
    old = SITE / previous
    old.parent.mkdir(parents=True, exist_ok=True)
    destination = base + current.removesuffix(".md") + ".html"
    old.write_text(f"This page has moved: [Open the current page]({destination}).\n", encoding="utf-8")
    relative = os.path.relpath(SITE / current, old.parent).replace(os.sep, "/").removesuffix(".md") + ".html"
    old.with_suffix(".html").write_text('<!doctype html><html lang="en"><meta charset="utf-8">'
        f'<meta http-equiv="refresh" content="0;url={html.escape(relative, quote=True)}">'
        f'<title>Page moved</title><a href="{html.escape(relative, quote=True)}">Open the current page</a></html>', encoding="utf-8")

paths = subprocess.check_output(["git", "ls-files", "--cached", "-z"], cwd=ROOT).decode("utf-8").split("\0")
with zipfile.ZipFile(SITE / "sample-size-calculation-source.zip", "w", zipfile.ZIP_DEFLATED) as archive:
    for name in sorted(set(filter(None, paths))):
        file = ROOT / name
        if file.is_file() and not file.is_symlink():
            archive.write(file, f"sample-size-calculation/{name}")
shutil.copy2(SITE / "sample-size-calculation-source.zip", SITE / "sample-size-oer-source.zip")

# Apply new-tab resource links to maintained HTML, including the standalone book.
# Native chapter/toolbar navigation and interactive disclosure controls stay local.
class NewTabLinks(HTMLParser):
    navigation_classes = {"book-summary", "book-header", "navigation-prev", "navigation-next", "tocify", "toc"}
    control_classes = {"anchor-section", "anchor", "shiny-download-link", "shiny-tab-input", "action-button", "dropdown-toggle", "toggle-dropdown"}
    void_elements = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}

    def __init__(self, source, page):
        super().__init__()
        self.page = page.resolve()
        self.stack, self.replacements = [], []
        self.line_offsets = [0]
        for match in re.finditer("\n", source):
            self.line_offsets.append(match.end())

    def handle_starttag(self, tag, attrs):
        attr = dict(attrs)
        classes = set((attr.get("class") or "").split())
        navigation = bool(classes & self.navigation_classes or attr.get("id") == "TOC" or attr.get("data-link-navigation") == "same-tab")
        inside_navigation = navigation or any(item[1] for item in self.stack)
        href = (attr.get("href") or "").strip()
        url = urlsplit(href)
        same_page = bool(url.fragment and not url.scheme and not url.netloc and not url.query and
            ((self.page.parent / unquote(url.path)).resolve() if url.path else self.page) == self.page)
        if re.fullmatch(r'activity-[a-z_]+', urlsplit(href).fragment):
            inside_navigation = True
        control = bool(classes & self.control_classes or attr.get("role") == "button" or any(key in attr for key in ["download", "data-question", "data-toggle", "data-bs-toggle"]))
        if tag == "a" and href and href != "#" and not re.match(r"(?:javascript|mailto|tel|data|blob):", href, re.I) and not inside_navigation and not control:
            original = self.get_starttag_text()
            updated = re.sub(r'\s+target\s*=\s*(?:"[^"]*"|\x27[^\x27]*\x27|[^\s>]+)', "", original, flags=re.I)
            updated = re.sub(r'\s+rel\s*=\s*(?:"[^"]*"|\x27[^\x27]*\x27|[^\s>]+)', "", updated, flags=re.I)
            rel = " ".join(dict.fromkeys((attr.get("rel") or "").split() + ["noopener"]))
            if not same_page:
                updated = updated[:-1] + ' target="_blank" rel="' + html.escape(rel, quote=True) + '">'
            line, column = self.getpos()
            self.replacements.append((self.line_offsets[line - 1] + column, original, updated))
        if tag not in self.void_elements:
            self.stack.append((tag, navigation))

    def handle_endtag(self, tag):
        for index in range(len(self.stack) - 1, -1, -1):
            if self.stack[index][0] == tag:
                del self.stack[index:]
                break

for target in SITE.rglob("*.html"):
    rel = target.relative_to(SITE)
    if rel.parts[0] in {"shinylive", "two_means", "two_proportions", "power_explorer", "dropout_adjustment", "prevalence_precision", "sampling_distributions"} or "libs" in rel.parts:
        continue
    text = target.read_text(encoding="utf-8")
    # Same-project links also work in the author's private localhost preview.
    def local_project_link(match):
        url = urlsplit(html.unescape(match.group(1)))
        locations = [urlsplit(base), urlsplit("http://127.0.0.1:8769/")]
        location = next((candidate for candidate in locations
            if url.netloc.lower() == candidate.netloc.lower() and
            (url.path == candidate.path.rstrip("/") or url.path.startswith(candidate.path.rstrip("/") + "/"))), None)
        if location is None:
            return match.group(0)
        prefix = location.path.rstrip("/")
        path = SITE / url.path[len(prefix):].lstrip("/")
        relative = os.path.relpath(path, target.parent).replace(os.sep, "/")
        if url.path.endswith("/") or url.path == prefix:
            relative += "/"
        if url.query:
            relative += "?" + url.query
        if url.fragment:
            relative += "#" + url.fragment
        return 'href="' + html.escape(relative, quote=True) + '"'
    text = re.sub(r'href="([^"]+)"', local_project_link, text)
    # A chapter-entry link should start at the page top. Section links retain
    # their fragments, including deliberate shortcuts within the core route.
    def chapter_entry_link(match):
        url = urlsplit(html.unescape(match.group(1)))
        if url.scheme or url.netloc or url.fragment not in chapter_tops:
            return match.group(0)
        linked = (target.parent / unquote(url.path)).resolve() if url.path else target.resolve()
        if linked != chapter_tops[url.fragment]:
            return match.group(0)
        href = url.path or target.name
        if url.query:
            href += '?' + url.query
        return 'href="' + html.escape(href, quote=True) + '"'
    text = re.sub(r'href="([^"]+)"', chapter_entry_link, text)
    parser = NewTabLinks(text, target)
    parser.feed(text)
    for offset, original, updated in reversed(parser.replacements):
        text = text[:offset] + updated + text[offset + len(original):]
    script_path = os.path.relpath(SITE / "link-behavior.js", target.parent).replace(os.sep, "/")
    script = '<script src="' + script_path + '"></script>'
    text = text.replace("</body>", script + "\n</body>") if "</body>" in text else text + script
    target.write_text(text, encoding="utf-8")

if args.defer_link_checks:
    print(f"Website assembled: {SITE}; run scripts/check_links.py after exporting downloads.")
else:
    # Validate local links and images in maintained pages, not third-party runtime internals.
    errors = []
    class LocalLinks(HTMLParser):
        def handle_starttag(self, tag, attrs):
            for key, value in attrs:
                if key not in {"href", "src"} or not value:
                    continue
                url = urlsplit(value)
                if url.scheme or url.netloc or not url.path:
                    continue
                path = (SITE / unquote(url.path.lstrip("/"))) if url.path.startswith("/") else current_page.parent / unquote(url.path)
                if not path.exists():
                    errors.append(f"{current_page.relative_to(SITE)}: {value}")
    for current_page in SITE.rglob("*.html"):
        rel = current_page.relative_to(SITE)
        if rel.parts[0] in {"shinylive", "two_means", "two_proportions", "power_explorer", "dropout_adjustment", "prevalence_precision", "sampling_distributions"} or "libs" in rel.parts:
            continue
        LocalLinks().feed(current_page.read_text(encoding="utf-8"))
    if errors:
        raise RuntimeError("Broken local website targets:\n" + "\n".join(sorted(set(errors))))
    print(f"Website assembled and local links checked: {SITE}")
    subprocess.run([sys.executable, str(ROOT / "scripts/check_links.py")], cwd=ROOT, check=True)
