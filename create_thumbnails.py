import pymupdf
from pathlib import Path

pdf = pymupdf.open("assets/certificates/probability-for-ai-portfolio.pdf")
out = Path("assets/probability-projects")
out.mkdir(parents=True, exist_ok=True)

crops = [
    (0, (28, 301, 295, 555), "medical-test-detective"),
    (0, (318, 301, 585, 555), "forest-or-farmland"),
    (0, (28, 578, 295, 792), "the-ai-doctor"),
    (1, (318, 28, 585, 99), "rewrite-gpt-2"),
    (1, (28, 116, 295, 370), "planet-hunters"),
    (1, (318, 116, 585, 370), "the-hidden-chamber"),
    (1, (28, 392, 295, 645), "small-art-model"),
    (1, (318, 392, 585, 645), "word-detective"),
    (2, (28, 42, 295, 185), "inference-time-calculator"),
]

for page_no, rect, name in crops:
    pix = pdf[page_no].get_pixmap(
        matrix=pymupdf.Matrix(2, 2),
        clip=pymupdf.Rect(rect),
        alpha=False
    )
    pix.save(out / f"{name}.png")

print("Success! 9 project thumbnails created.")
