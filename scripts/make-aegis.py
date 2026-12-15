"""Turns the MedVerse vest renders into shadowed Aegis teasers. Run from the project root: python scripts/make-aegis.py

Deliberately hides the pods, speaker and lettering, so nothing revealing reaches the published files.
"""
import pathlib

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

SRC = pathlib.Path("../MedVerse/design/vest/renders")
OUT = pathlib.Path("public/images/aegis")
OUTLINE = [(593, 503), (600, 530), (630, 560), (675, 577), (725, 579), (770, 561), (800, 530), (808, 503), (850, 520), (892, 556),
           (908, 600), (915, 700), (915, 800), (905, 880), (893, 960), (890, 1060), (895, 1110), (912, 1184), (800, 1193), (700, 1196),
           (600, 1193), (488, 1184), (500, 1130), (508, 1060), (504, 960), (492, 880), (486, 780), (486, 680), (492, 600), (510, 554), (550, 520)]
# (box to hide, vertical offset of the plain fabric that covers it)
HIDE = [((488, 945, 578, 1050), -120), ((826, 945, 920, 1050), -120), ((768, 566, 826, 618), 75), ((548, 658, 628, 702), 60)]


def cover(img, box, dy):
    patch = img.crop((box[0], box[1] + dy, box[2], box[3] + dy))
    mask = Image.new("L", patch.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((6, 6, patch.width - 6, patch.height - 6), 16, fill=255)
    img.paste(patch, box[:2], mask.filter(ImageFilter.GaussianBlur(4)))


def shadow(img, level):
    return ImageEnhance.Brightness(img).enhance(level)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    front = Image.open(SRC / "front.png").convert("RGB")
    assert front.size == (1400, 1750), front.size
    for box, dy in HIDE:
        cover(front, box, dy)

    mask = Image.new("L", front.size, 0)
    ImageDraw.Draw(mask).polygon(OUTLINE, fill=255)
    # drop the cream mannequin showing inside the armholes; teal trim has red well below blue, so it stays
    px, m = front.load(), mask.load()
    for y in range(500, 830):
        for x in [*range(480, 560), *range(840, 925)]:
            r, g, b = px[x, y]
            if r > 160 and r - b > 6 and r >= g:
                m[x, y] = 0
    vest = front.convert("RGBA")
    vest.putalpha(mask.filter(ImageFilter.GaussianBlur(1.5)))
    vest.crop((470, 490, 930, 1210)).save(OUT / "vest.webp", quality=88)

    collar = Image.open(SRC / "closure_collar_closeup.png").convert("RGB")
    details = {
        "collar": collar.crop((0, 0, 900, 900)),
        "zip": collar.crop((250, 300, 1050, 1100)),
        "hem": front.crop((520, 1040, 690, 1210)),
    }
    for name, crop in details.items():
        shadow(crop.resize((400, 400), Image.LANCZOS), 0.6).save(OUT / f"{name}.webp", quality=85)
    print("wrote", len(details) + 1, "images to", OUT)
