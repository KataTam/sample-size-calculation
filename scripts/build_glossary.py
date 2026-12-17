"""Build the glossary, alphabetical index and tooltip/search data from one source."""
import argparse
from collections import Counter, defaultdict
from html import escape
import json
from pathlib import Path
import re
import unicodedata

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "data/glossary.json"


def clean(s):
    return unicodedata.normalize("NFKC", s).replace("’", "'").casefold().strip()


def markers(block):
    return "".join(f'<span id="{key}"></span>' for key in block.get("bookmarks", []))


def term_name(key, item):
    return markers(item) + f'<span id="{key}">{escape(item["label"], quote=False)}</span>'


def index(terms):
    groups = defaultdict(dict)
    for key, item in terms.items():
        name = item["label"]
        labels = [name, *item.get("index", []), *item["aliases"]]
        for label in labels:
            # Search also recognizes grammatical variants. The index need only
            # show a distinct spelling once per starting letter.
            letter = label[0].upper()
            if not ("A" <= letter <= "Z"):
                continue
            label = label if label == name or label in item.get("index", []) or label.isupper() else label[0].upper() + label[1:]
            listed = groups[letter]
            if key not in listed or label.isupper() or label in item.get("index", []):
                listed.setdefault(key, []).append(label)
    result = ['<details id="glossary-index">', '<summary>Find a term alphabetically</summary>',
              '<div class="glossary-letters">']
    for letter, entries in sorted(groups.items()):
        links = []
        for key, labels in entries.items():
            name = terms[key]["label"]
            for label in dict.fromkeys(labels):
                if label != name and '('+label+')' in name and label[0] == name[0]:
                    continue
                text = label if label == name else f"{label} ({name})"
                links.append((clean(label), f'<a href="#{key}">{escape(text, quote=False)}</a>'))
        result.extend([f'<details class="glossary-letter"><summary>{letter}</summary>',
                       '<div class="glossary-entries">' + ' · '.join(link for _, link in sorted(links)) + '</div>',
                       '</details>'])
    result.extend(['</div>', '</details>'])
    return "\n".join(result)


def table(block, terms, seen):
    columns = block["columns"]
    lines = ["| " + " | ".join(columns) + " |", "|" + ":--|" * len(columns)]
    if "matrix" in block:
        for population, *ids in block["matrix"]:
            seen.update(ids)
            lines.append("| " + " | ".join([population, *(term_name(k, terms[k]) for k in ids)]) + " |")
    else:
        if "compare" in block:
            key, text = block["compare"]
            lines.append(f'| [{terms[key]["label"]}](#{key}) | {text} |')
        for key in block["rows"]:
            item = terms[key]
            seen[key] += 1
            fields = [term_name(key, item), item.get("text", item["definition"])]
            if "example" in item:
                fields.append(item["example"])
            if len(fields) != len(columns) or any("|" in f for f in fields):
                raise ValueError(f"Incorrect row in {key}")
            lines.append("| " + " | ".join(fields) + " |")
    return "\n".join(lines)


def render(doc):
    terms = doc["terms"]
    out = ["# Glossary {#glossary .unnumbered .reference-heading}",
           "<!-- Generated from data/glossary.json by scripts/build_glossary.py. -->",
           "The glossary explains the statistical terms used throughout this tutorial. Definitions are grouped by topic and linked to relevant examples and activities. You can also find a term using the alphabetical index.",
           index(terms)]
    seen = Counter()
    for section in doc["sections"]:
        cls = "core" if section["level"] == "Core" else "advanced"
        out.append(f'## {section["title"]} {{#{section["id"]} .{cls}-heading .unnumbered}}')
        if section.get("bookmarks"):
            out.append(markers(section))
        for block in section["blocks"]:
            if isinstance(block, str):
                seen[block] += 1
                item = terms[block]
                text = item.get("text", item["definition"])
                if item.get("continuation"):
                    out.append(f'<span id="{block}"></span>' + text)
                else:
                    out.append(term_name(block, item) + "\n: " + text.replace("\n\n", "\n\n  "))
                if item.get("related"):
                    out.append('<div class="glossary-related">\n\nSee also ' + item["related"].replace(" | ", " · ") + '\n\n</div>')
            elif "figure" in block:
                out.append(f'<div class="figure" id="{block["figure"]}">\n'
                           f'<img src="{block["image"]}" alt="{block["alt"]}" />\n'
                           f'<p class="caption">{block["caption"]}</p>\n</div>')
            elif "note" in block:
                out.append(block["note"])
            else:
                if block.get("bookmark"):
                    out.append(f'<span id="{block["bookmark"]}"></span>')
                if block.get("before"):
                    out.append(block["before"])
                out.append(table(block, terms, seen))
                if block.get("after"):
                    out.append(block["after"])
    if seen != Counter(terms.keys()):
        raise ValueError(f"Missing or repeated terms: {seen - Counter(terms.keys())}, {Counter(terms.keys()) - seen}")
    return "\n\n".join(out) + "\n"


def make_artifacts():
    doc = json.loads(SOURCE.read_text(encoding="utf-8"))
    markdown = render(doc)
    anchors = re.findall(r'(?:\bid="|\{#)([\w:-]+)', markdown)
    if len(anchors) != len(set(anchors)):
        raise ValueError("Duplicate glossary bookmarks")
    aliases = {}
    definitions = []
    for key, item in doc["terms"].items():
        if not item["definition"].strip() or item["level"] not in ("Core", "Extensions"):
            raise ValueError(f"Missing tooltip or invalid level: {key}")
        labels = list(dict.fromkeys([item["label"], *item["aliases"], *item.get("index", [])]))
        for label in labels:
            if aliases.setdefault(clean(label), key) != key:
                raise ValueError(f"Ambiguous term {label} in {key}")
        definitions.append(dict(id=key, label=item["label"], aliases=labels, definition=item["definition"],
                                level=item["level"], auto=item.get("auto", [])))
        if item.get("tooltip_label"):
            definitions[-1]["tooltip_label"] = item["tooltip_label"]
    # Protect Greek characters in nested Markdown read by knitr on Windows.
    for ch in "αβ−–²·’":
        markdown = markdown.replace(ch, f"&#{ord(ch)};")
    return {"student-materials/glossary.md": markdown,
            "data/glossary-terms.json": json.dumps(definitions, ensure_ascii=False, indent=2) + "\n"}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Reject stale generated files")
    args = parser.parse_args()
    for path, content in make_artifacts().items():
        target = ROOT / path
        if not target.is_file() or target.read_text(encoding="utf-8") != content:
            if args.check:
                raise SystemExit(f"{path} is out of date. Run python scripts/build_glossary.py.")
            target.write_text(content, encoding="utf-8", newline="\n")
    print("Glossary, index, search terms and tooltip definitions agree.")


if __name__ == "__main__":
    main()
