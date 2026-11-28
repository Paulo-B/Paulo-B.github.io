"""Generate the site's favicons: "PB" in pixel letters on the site's indigo, inside a gold frame.

Usage:  python3 scripts/make-favicon.py
Output: public/favicon.ico, favicon-16x16.png, favicon-32x32.png, apple-touch-icon.png,
        android-chrome-192x192.png, android-chrome-512x512.png

The icon is drawn on a 16×16 grid and only ever scaled by whole numbers, so it stays crisp.
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"

INDIGO = (36, 30, 94, 255)     # tab / banner fill
DEEP = (20, 18, 43, 255)       # page background, used for the inner shadow
GOLD = (240, 192, 96, 255)     # frame gold
GOLD_DARK = (168, 110, 52, 255)
INK = (244, 238, 252, 255)     # text colour
CLEAR = (0, 0, 0, 0)

# 16×16 pixel map. Legend: . clear, g gold, d dark gold, i indigo, w ink (letters).
# A 1px drop shadow is added to the letters automatically.
ICON = [
    "..gggggggggggg..",
    ".gddddddddddddg.",
    "gdiiiiiiiiiiiidg",
    "gdiiiiiiiiiiiidg",
    "gdiwwwiiwwwiiidg",
    "gdiwiiwiwiiwiidg",
    "gdiwiiwiwiiwiidg",
    "gdiwwwiiwwwiiidg",
    "gdiwiiiiwiiwiidg",
    "gdiwiiiiwiiwiidg",
    "gdiwiiiiwwwiiidg",
    "gdiiiiiiiiiiiidg",
    "gdiiiiiiiiiiiidg",
    "gdiiiiiiiiiiiidg",
    ".gddddddddddddg.",
    "..gggggggggggg..",
]
COLOURS = {".": CLEAR, "g": GOLD, "d": GOLD_DARK, "i": INDIGO, "s": DEEP, "w": INK}


def base_icon() -> Image.Image:
    assert all(len(row) == 16 for row in ICON), "every row must be 16 pixels"
    img = Image.new("RGBA", (16, 16))
    for y, row in enumerate(ICON):
        for x, ch in enumerate(row):
            img.putpixel((x, y), COLOURS[ch])
    for y, row in enumerate(ICON):  # drop shadow: down-right of each letter pixel
        for x, ch in enumerate(row):
            if ch == "w" and ICON[y + 1][x + 1] == "i":
                img.putpixel((x + 1, y + 1), DEEP)
    return img


def scaled(img: Image.Image, factor: int) -> Image.Image:
    return img.resize((img.width * factor, img.height * factor), Image.NEAREST)


def padded(img: Image.Image, size: int, bg) -> Image.Image:
    """Centre `img` on a `size`×`size` square (for icons whose size isn't a multiple of 16)."""
    canvas = Image.new("RGBA", (size, size), bg)
    canvas.alpha_composite(img, ((size - img.width) // 2, (size - img.height) // 2))
    return canvas


def main() -> None:
    icon = base_icon()
    outputs = {
        "favicon-16x16.png": icon,
        "favicon-32x32.png": scaled(icon, 2),
        # Home-screen icons get a solid background (iOS/Android don't do transparency well).
        "apple-touch-icon.png": padded(scaled(icon, 11), 180, DEEP),  # 176px icon on 180px
        "android-chrome-192x192.png": padded(scaled(icon, 12), 192, DEEP),
        "android-chrome-512x512.png": padded(scaled(icon, 32), 512, DEEP),
    }
    for name, img in outputs.items():
        img.save(PUBLIC / name, optimize=True)
        print(f"wrote public/{name} ({img.width}x{img.height})")
    icon.save(PUBLIC / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)], append_images=[scaled(icon, 2), scaled(icon, 3)])
    print("wrote public/favicon.ico (16, 32, 48)")


if __name__ == "__main__":
    main()
