"""Turns the letters of the name into 3D-ready outlines and a small web font for the badge.
Usage: python3 scripts/name-letters.py path/to/Font.otf     (needs: pip install fonttools brotli skia-pathops)
To use Monument Extended, run it with your licensed file, for example MonumentExtended-Ultrabold.otf, then build the site."""
import json, sys
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from pathops import Path, simplify
import pathops

font = TTFont(sys.argv[1])
if "fvar" in font:
    from fontTools.varLib.instancer import instantiateVariableFont
    axes = {a.axisTag: a.maxValue for a in font["fvar"].axes if a.axisTag in ("wght", "wdth")}
    font = instantiateVariableFont(font, axes)
glyphs, cmap, hmtx = font.getGlyphSet(), font.getBestCmap(), font["hmtx"]
cap = None
out = {}
for ch in "NARE":
    name = cmap[ord(ch)]
    path = Path(); glyphs[name].draw(path.getPen(glyphSet=glyphs))
    clean = pathops.Path(); clean = simplify(path, fix_winding=True, keep_starting_points=False)
    x0, y0, x1, y1 = clean.bounds
    if ch == "N": cap = y1
    pen = DecomposingRecordingPen(glyphs); clean.draw(pen)
    f = lambda p: [round((p[0] - x0) / cap, 4), round(p[1] / cap, 4)]
    contours, cur = [], None
    for op, pts in pen.value:
        if op == "moveTo": cur = [["M", *f(pts[0])]]; contours.append(cur)
        elif op == "lineTo": cur.append(["L", *f(pts[0])])
        elif op == "curveTo": cur.append(["C", *f(pts[0]), *f(pts[1]), *f(pts[2])])
        elif op == "qCurveTo":
            for i in range(len(pts) - 1):
                c = pts[i]; e = pts[i + 1] if i == len(pts) - 2 else ((pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2)
                cur.append(["Q", *f(c), *f(e)])
    area = lambda c: abs(sum(a[-2] * b[-1] - b[-2] * a[-1] for a, b in zip(c, c[1:] + c[:1])))
    contours.sort(key=area, reverse=True)  # the outside first, then the holes
    out[ch] = {"width": round((x1 - x0) / cap, 4), "contours": contours}
open("src/data/name-letters.json", "w").write(json.dumps(out, separators=(",", ":")))
from fontTools import subset
s = subset.Subsetter(); s.populate(text="NAREN"); s.subset(font)
font.flavor = "woff2"; font.save("src/fonts/name.woff2")
print({k: (v["width"], len(v["contours"])) for k, v in out.items()})
