#!/usr/bin/env python3
"""Import verified, individually named GPT Images or an extracted asset bundle.
Usage: python tools/import_art.py <folder>
Requires Pillow. Never enables an asset until the corresponding WebP is decoded.
"""
import hashlib
import json
import sys
from pathlib import Path
from PIL import Image, ImageOps

root = Path(__file__).resolve().parents[1]
source = Path(sys.argv[1]).resolve()
file = root / "symbols.js"
raw = file.read_text(encoding="utf-8")
data = json.loads(raw.split("const SYMBOLS = ",1)[1].split(";\n",1)[0])
ids = ["cover"] + [s["id"] for s in data]
if not source.is_dir():
    raise SystemExit("Specify an existing extracted folder.")
def locate(stem):
    dirs = [source, source / "assets", source / "assets" / "illustrations", source / "illustrations"]
    paths = sorted({p.resolve() for d in dirs if d.is_dir() for p in d.iterdir() if p.stem == stem and p.suffix.lower() in {".png", ".jpg", ".jpeg", ".webp"}})
    if len(paths) > 1:
        raise ValueError(f"Duplicate input: {stem}")
    return paths[0] if paths else None
def verify(path):
    with Image.open(path) as im:
        if im.format != "WEBP" or im.width < 300 or im.height < 200:
            raise ValueError(f"Invalid image: {path}")
        dims = im.size
        im.load()
    return {"width": dims[0], "height": dims[1], "bytes": path.stat().st_size, "sha256": hashlib.sha256(path.read_bytes()).hexdigest()}
def convert(src, dest, bounds):
    dest.parent.mkdir(parents=True, exist_ok=True)
    if src.resolve() == dest.resolve():
        verify(dest)
        return
    if src.suffix.lower() == ".webp":
        verify(src)
        dest.write_bytes(src.read_bytes())
    else:
        with Image.open(src) as im:
            im = ImageOps.exif_transpose(im).convert("RGB")
            if im.width < 300 or im.height < 200:
                raise ValueError(f"Source too small: {src}")
            im.thumbnail(bounds, Image.Resampling.LANCZOS)
            im.save(dest, "WEBP", quality=86, method=6)
    verify(dest)
paths = {"cover": root / "assets/cover.webp", **{s["id"]: root / s["art"] for s in data}}
for id in ids:
    src = locate(id)
    if src:
        convert(src, paths[id], (1200,800) if id == "cover" else (768,576))
manifest = []
seen = set()
for id, dest in paths.items():
    if dest.is_file():
        item = {"id": id, "path": str(dest.relative_to(root)), **verify(dest)}
        if item["sha256"] in seen:
            raise ValueError(f"Duplicate image content: {id}")
        seen.add(item["sha256"])
        manifest.append(item)
ready = {m["id"]: m for m in manifest}
for s in data:
    s["artReady"] = s["id"] in ready
    if s["artReady"]:
        s["artWidth"] = ready[s["id"]]["width"]
        s["artHeight"] = ready[s["id"]]["height"]
    else:
        s.pop("artWidth", None)
        s.pop("artHeight", None)
(root / "assets").mkdir(exist_ok=True)
(root / "assets" / "manifest.json").write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
file.write_text("/* GSI-based enlarged learning diagrams */\nconst SYMBOLS = "+json.dumps(data,ensure_ascii=False,indent=2)+";\nconst COVER_READY = "+str("cover" in ready).lower()+";\n",encoding="utf-8")
# Update the worker cache key when the verified image set changes.
worker = root / "sw.js"
if worker.is_file():
    import re
    asset_hash = hashlib.sha256(json.dumps(manifest, sort_keys=True).encode()).hexdigest()[:12]
    worker.write_text(re.sub(r'const CACHE="chizukigo-v[^"]+";', f'const CACHE="chizukigo-v5-20261207-{asset_hash}";', worker.read_text(encoding="utf-8")), encoding="utf-8")
print("Cover:", "cover" in ready, "illustrations:", sum(s["artReady"] for s in data), "/", len(data))
