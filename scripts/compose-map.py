"""Generate the site's pixel art from the Tiny Overworld tileset (ansimuz, CC0).

Usage:  python3 scripts/compose-map.py
Output: src/assets/pixel/overworld-map.png (352x172, 1x; scaled up with CSS). Open water is
                                            transparent so the animated water layer shows through.
        src/assets/pixel/map-water.png    (32x32 tile for that animated water layer)
        src/assets/pixel/sea-tile.png     (64x64 page background tile, in the map's water colours)

Label positions for the homepage live in src/pages/index.astro (`locations`).
If you move a building here, update its label percentage there too.
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets-src/tiny-overworld/overworld.png"
OUT = ROOT / "src/assets/pixel/overworld-map.png"
SEA_OUT = ROOT / "src/assets/pixel/sea-tile.png"
WATER_OUT = ROOT / "src/assets/pixel/map-water.png"

# Sprite boxes in the tileset: (x, y, w, h)
GRASS = (32, 0, 32, 32)
ISLAND_SMALL = (0, 192, 160, 128)  # island with a hole in the middle (filled with grass)
ISLAND_BIG = (192, 128, 160, 192)
WALLED_TOWN = (202, 358, 75, 52)
KEEP = (34, 356, 28, 25)
TOWER = (166, 359, 18, 57)
ARENA = (101, 358, 22, 23)
LIBRARY = (37, 387, 21, 27)
HOUSE_A = (103, 393, 16, 18)
HOUSE_B = (133, 392, 17, 17)
HALL = (131, 363, 25, 19)
TREE = (44, 72, 8, 12)
HILL = (353, 423, 31, 24)

W, H = 352, 172


def main() -> None:
    src = Image.open(SRC).convert("RGBA")

    def crop(box):
        x, y, w, h = box
        return src.crop((x, y, x + w, y + h))

    water = src.getpixel((200, 135))
    canvas = Image.new("RGBA", (W, H), water)

    def put(box, x, y):
        canvas.alpha_composite(crop(box), (x, y))

    # Left island: fill its hole with grass, then draw the island on top.
    lx, ly = 8, 40
    for gx in range(lx + 32, lx + 128, 32):
        for gy in range(ly + 24, ly + 100, 32):
            canvas.paste(crop(GRASS), (gx, gy))
    canvas.alpha_composite(crop(ISLAND_SMALL), (lx, ly))

    # Right island.
    rx, ry = 176, 0
    canvas.alpha_composite(crop(ISLAND_BIG), (rx, ry))

    # Left island: Skills tower + a small village.
    put(TOWER, lx + 70, ly + 30)
    put(HALL, lx + 46, ly + 24)
    put(HOUSE_A, lx + 40, ly + 52)
    put(HOUSE_B, lx + 104, ly + 50)
    for p in [(lx + 30, ly + 36), (lx + 38, ly + 30), (lx + 112, ly + 30), (lx + 118, ly + 38), (lx + 98, ly + 72)]:
        put(TREE, *p)

    # Right island: About (walled town), Experience (arena), Reviews (library).
    put(WALLED_TOWN, rx + 36, ry + 26)
    put(KEEP, rx + 60, ry + 38)
    put(ARENA, rx + 56, ry + 92)
    put(LIBRARY, rx + 98, ry + 90)
    put(HILL, rx + 78, ry + 128)
    for p in [(rx + 120, ry + 40), (rx + 126, ry + 48), (rx + 118, ry + 60), (rx + 44, ry + 84), (rx + 86, ry + 86), (rx + 124, ry + 104)]:
        put(TREE, *p)

    # Open water becomes transparent; the page draws an animated water layer underneath.
    px = canvas.load()
    for y in range(H):
        for x in range(W):
            if px[x, y] == water:
                px[x, y] = (0, 0, 0, 0)

    OUT.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(OUT, optimize=True)
    print(f"wrote {OUT.relative_to(ROOT)} ({W}x{H})")


def sea_tile() -> None:
    """A dark, seamless 64x64 sea tile with small wave marks, using the map's water palette."""
    deep = (17, 38, 55, 255)     # darker than the map's sea so the map stands out
    wave = (30, 68, 94, 255)     # the map's water colour
    glint = (22, 105, 138, 255)  # the map's shallow-water colour
    tile = Image.new("RGBA", (64, 64), deep)
    px = tile.load()
    # (x, y, length, colour): short horizontal wave crests "‾‾" with a lifted middle
    waves = [(4, 6, 6, wave), (38, 12, 5, wave), (20, 26, 6, glint), (50, 34, 6, wave),
             (8, 44, 5, wave), (30, 52, 6, wave), (56, 58, 4, glint)]
    for x, y, n, colour in waves:
        for i in range(n):
            lift = 1 if 0 < i < n - 1 else 0
            px[(x + i) % 64, (y - lift) % 64] = colour
    tile.save(SEA_OUT, optimize=True)
    print(f"wrote {SEA_OUT.relative_to(ROOT)} (64x64)")


def water_tile() -> None:
    """Seamless 32x32 tile in the map's own water colour with a few wave crests; scrolled by CSS."""
    base = (30, 68, 94, 255)    # the tileset's water colour
    crest = (44, 90, 122, 255)  # a lighter shade of it
    glint = (22, 105, 138, 255)  # the tileset's shallow-water colour
    tile = Image.new("RGBA", (32, 32), base)
    px = tile.load()
    for x, y, n, colour in [(3, 5, 5, crest), (19, 11, 4, crest), (9, 20, 5, glint), (24, 26, 5, crest)]:
        for i in range(n):
            lift = 1 if 0 < i < n - 1 else 0
            px[(x + i) % 32, (y - lift) % 32] = colour
    tile.save(WATER_OUT, optimize=True)
    print(f"wrote {WATER_OUT.relative_to(ROOT)} (32x32)")


if __name__ == "__main__":
    main()
    sea_tile()
    water_tile()
