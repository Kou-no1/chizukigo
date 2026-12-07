#!/usr/bin/env python3
"""Import approved, individually named art from a local folder. Requires Pillow."""
import sys,json
from pathlib import Path
from PIL import Image,ImageOps
root=Path(__file__).resolve().parents[1]; source=Path(sys.argv[1]); file=root/"symbols.js"
data=json.loads(file.read_text(encoding="utf-8").split("const SYMBOLS = ",1)[1].split(";\n",1)[0])
def locate(stem):
    paths=[p for p in source.iterdir() if p.stem==stem and p.suffix.lower() in {".png",".jpg",".jpeg",".webp"}]
    if len(paths)>1: raise ValueError(f"Duplicate: {stem}")
    return paths[0] if paths else None
def convert(src,dest,size):
    dest.parent.mkdir(parents=True,exist_ok=True)
    with Image.open(src) as im:
        im=ImageOps.exif_transpose(im).convert("RGB")
        if im.width<300 or im.height<200: raise ValueError(f"Source too small: {src}")
        im.thumbnail(size,Image.Resampling.LANCZOS); im.save(dest,"WEBP",quality=86,method=6)
    with Image.open(dest) as out: out.verify()
cover=locate("cover")
if cover: convert(cover,root/"assets/cover.webp",(1200,800))
for s in data:
    img=locate(s["id"]); dest=root/s["art"]
    if img: convert(img,dest,(768,576))
    s["artReady"]=dest.is_file()
    if s["artReady"]:
        with Image.open(dest) as out: out.verify()
file.write_text("/* GSI-based enlarged learning diagrams */\nconst SYMBOLS = "+json.dumps(data,ensure_ascii=False,indent=2)+";\nconst COVER_READY = "+str((root/"assets/cover.webp").is_file()).lower()+";\n",encoding="utf-8")
print("Cover:",(root/"assets/cover.webp").is_file(),"illustrations:",sum(s["artReady"] for s in data),"/",len(data))
