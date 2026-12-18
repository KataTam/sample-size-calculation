"""Rebuild the one page handout from the same questions as Chapter 3."""
import json
from pathlib import Path
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from reportlab.pdfgen.canvas import Canvas

root = Path(__file__).resolve().parents[1]
questions = json.loads((root / "data/appraisal-checklist.json").read_text(encoding="utf-8"))
target = root / "student-materials/critical-appraisal.pdf"
blue, ink, green = "#164F7A", "#21394D", "#16614C"
pdf = Canvas(str(target), pagesize=A4, invariant=True)
pdf.setTitle("Critical appraisal checklist | How many participants are enough?")
pdf.setAuthor("Katalin Tamási")
width, height = A4


def label(x, y, value, size=10, color=ink, face="Helvetica", url=None):
    assert x + pdf.stringWidth(value, face, size) <= width - 28, value
    pdf.setFillColor(HexColor(color))
    pdf.setFont(face, size)
    pdf.drawString(x, y, value)
    if url:
        end = x + pdf.stringWidth(value, face, size)
        pdf.linkURL(url, (x, y - 2, end, y + size + 1), relative=0)
        line(x, y - 1, end, color)


def line(x, y, end, color="#A1B3C3"):
    pdf.setStrokeColor(HexColor(color))
    pdf.setLineWidth(0.55)
    pdf.line(x, y, end, y)


label(36, 796, "How many participants are enough?", 11, blue,
      url="https://katatam.github.io/sample-size-calculation/book/reporting.html#reading-a-publication")
label(36, 759, "Critical appraisal checklist", 26, ink, "Helvetica-Bold")
label(36, 734, "Record a page or table for each answer. Use a dash when an item does not apply.", 11)
label(36, 704, "Paper", 11, blue)
line(74, 702, 559)
label(36, 674, "Claim to check", 11, blue)
line(117, 672, 559)
label(36, 643, "What to check", 11, green)
label(388, 643, "Page or table", 10, green)
label(456, 643, "Clear", 10, green)
label(496, 643, "Query", 10, green)
label(533, 643, "Missing", 9, green)
y = 632
for i, prompt in enumerate(questions, 1):
    if i % 2:
        pdf.setFillColor(HexColor("#EFF5FA"))
        pdf.rect(31, y - 38, 533, 38, stroke=0, fill=1)
    label(38, y - 22, str(i), 10, blue)
    rows = simpleSplit(prompt, "Helvetica", 10, 318)
    assert len(rows) <= 2, prompt
    for j, row in enumerate(rows):
        label(58, y - 22 + 6 * (len(rows)-1) - 12*j, row)
    line(388, y - 25, 442)
    for x in [463, 503, 542]:
        pdf.setStrokeColor(HexColor(blue))
        pdf.rect(x, y - 24, 10, 10, stroke=1, fill=0)
    y -= 30
assert y >= 210
label(36, 188, "Which conclusion can you defend? Cite the estimate and its uncertainty.", 11, green)
for y in [165, 143]:
    line(36, y, 559)
label(36, 119, "Which assumption would you question first? How would you check it?", 11, green)
for y in [96, 74]:
    line(36, y, 559)
label(36, 38, "Katalin Tamási   /   University Medical Center Groningen", 9)
label(363, 38, "Material  CC BY-SA 4.0", 9, blue, url="https://creativecommons.org/licenses/by-sa/4.0/")
label(499, 38, "Code  MIT", 9, blue, url="https://opensource.org/license/mit")
pdf.save()
