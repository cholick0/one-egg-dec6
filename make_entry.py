"""Size the entry photograph to the bounty gate.

Gate: /output/entry.png must be a whole PNG (or JPEG), at most
1024x1024 pixels and at most 1 MiB (1,048,576 bytes).

The source photograph is 1600x1600. A truecolor PNG at 1024x1024 is
about 1.43 MB — over the byte limit — and a 256-color quantized PNG
bands the yolk's gloss. 832x832 truecolor keeps full color fidelity
at 1,009,674 bytes, under the limit with room to spare, so that is
the size committed as entry.png.
"""

from PIL import Image

SRC = "source.png"  # 1600x1600 generated photograph (kept outside the repo)
OUT = "entry.png"
SIZE = 832
LIMIT = 1_048_576


def main() -> None:
    im = Image.open(SRC).convert("RGB").resize((SIZE, SIZE), Image.LANCZOS)
    im.save(OUT, "PNG", optimize=True)
    n = len(open(OUT, "rb").read())
    assert n <= LIMIT, f"{n} bytes exceeds the 1 MiB gate"
    print(f"{OUT}: {SIZE}x{SIZE}, {n} bytes")


if __name__ == "__main__":
    main()
