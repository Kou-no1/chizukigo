#!/usr/bin/env python3
"""Import reviewed GPT Images artwork without touching educational symbol files."""
import argparse
import hashlib
import io
import json
import re
import zipfile
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
STAGES = {"town", "fields", "hill", "coast"}
ALLOWED = STAGES | {"world", "owl", "chest-closed", "chest-open"} | {
    "badge-first", "badge-ten", "badge-all", "badge-race", "badge-perfect",
    "badge-large", "badge-treasure", "badge-story",
}
MAX_BYTES = 20_000_000
MANIFEST = ROOT / "assets/adventure/manifest.json"
REGISTRY = ROOT / "adventure-art.js"
def require(ok, message):
    if not ok:
        raise ValueError(message)

def verify_entry(m, b):
    id = m.get("id")
    require(id in ALLOWED, "Unexpected art ID")
    require(m.get("path") == f"assets/adventure/{id}.webp", "Unexpected art path")
    require(type(m.get("bytes")) is int and m["bytes"] == len(b), "Length mismatch")
    require(m.get("sha256") == hashlib.sha256(b).hexdigest(), "SHA-256 mismatch")
    require(type(m.get("width")) is int and type(m.get("height")) is int, "Invalid dimensions")
    w, h = m["width"], m["height"]
    require(128 <= w <= 4096 and 128 <= h <= 4096, "Dimensions outside allowed range")
    require(isinstance(m.get("source"), str) and 0 < len(m["source"]) <= 240, "Missing source")
    if id in STAGES:
        require(w >= 600 and h >= 400 and abs(w / h - 4 / 3) <= .06, "Stage art must be near 4:3")
    with Image.open(io.BytesIO(b)) as im:
        require(im.format == "WEBP" and im.size == (w, h), "WebP format/dimensions mismatch")
        require(not getattr(im, "is_animated", False), "Animated WebP not accepted")
        im.load()
    return {k:m[k] for k in ("id","path","width","height","bytes","sha256","source")}

def read_pack(path, expected_ids, expected_sha):
    raw = path.read_bytes()
    require(len(raw) <= MAX_BYTES, "ZIP too large")
    if expected_sha:
        require(hashlib.sha256(raw).hexdigest() == expected_sha, "ZIP SHA-256 mismatch")
    with zipfile.ZipFile(io.BytesIO(raw)) as z:
        infos = z.infolist()
        names = [x.filename for x in infos]
        require(len(names) == len(set(names)), "Duplicate ZIP entry")
        require(sum(x.file_size for x in infos) <= MAX_BYTES, "Uncompressed ZIP too large")
        require("manifest.json" in names, "Missing manifest")
        m = json.loads(z.read("manifest.json"))
        require(isinstance(m, list) and 1 <= len(m) <= len(ALLOWED), "Invalid manifest")
        entries = {}
        for item in m:
            require(isinstance(item, dict), "Invalid manifest item")
            id = item.get("id")
            require(isinstance(id, str) and id in ALLOWED and id not in entries, "Invalid/duplicate ID")
            name = f"assets/adventure/{id}.webp"
            require(name in names, "Missing WebP")
            b = z.read(name)
            entries[id] = (verify_entry(item, b), b)
        require(set(entries) == expected_ids, "Approved asset IDs do not match")
        require(set(names) == {"manifest.json"} | {m["path"] for m,b in entries.values()} | ({"README.txt"} if "README.txt" in names else set()), "Unexpected ZIP paths")
        require(len({m["sha256"] for m,b in entries.values()}) == len(entries), "Duplicate image bytes")
        require(z.testzip() is None, "ZIP CRC failure")
        return entries

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("pack",type=Path)
    ap.add_argument("--expected-ids",required=True)
    ap.add_argument("--expected-sha256")
    ap.add_argument("--verify-only",action="store_true")
    args=ap.parse_args()
    expected=set(args.expected_ids.split(","))
    require(bool(expected) and expected <= ALLOWED,"Unknown expected ID")
    entries=read_pack(args.pack,expected,args.expected_sha256)
    print(f"Verified {len(entries)} approved adventure illustrations")
    if args.verify_only:return
    old=json.loads(MANIFEST.read_text(encoding="utf-8")) if MANIFEST.exists() else []
    require(isinstance(old,list),"Invalid existing manifest")
    merged={}
    for item in old:
        id=item.get("id")
        require(id in ALLOWED and id not in merged,"Invalid existing asset ID")
        if id in entries:continue
        p=ROOT/"assets/adventure"/f"{id}.webp"
        merged[id]=verify_entry(item,p.read_bytes())
    for id,(m,b) in entries.items():merged[id]=m
    require(len({m["sha256"] for m in merged.values()})==len(merged),"Duplicate registered images")
    # Validation is complete before modifying the repository.
    for id,(m,b) in entries.items():
        p=ROOT/m["path"];p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(b)
    manifest=[merged[id] for id in sorted(merged)]
    MANIFEST.parent.mkdir(parents=True,exist_ok=True)
    MANIFEST.write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    registry=REGISTRY.read_text(encoding="utf-8")
    registry,n=re.subn(r"const ADVENTURE_ART = [\s\S]*?;\nconst ADVENTURE_ART_IDS",lambda _: "const ADVENTURE_ART = "+json.dumps(merged,ensure_ascii=False,indent=2)+";\nconst ADVENTURE_ART_IDS",registry,count=1)
    require(n==1,"Registry format changed")
    REGISTRY.write_text(registry,encoding="utf-8")
    sw=ROOT/"sw.js";s=sw.read_text(encoding="utf-8")
    suffix=hashlib.sha256(MANIFEST.read_bytes()).hexdigest()[:12]
    s,n=re.subn(r'const CACHE="[^"]+";',f'const CACHE="chizukigo-v15-adventure-art-{suffix}";',s,count=1)
    require(n==1,"Cache version not found");sw.write_text(s,encoding="utf-8")
    status=ROOT/"docs/adventure-art-status.json"
    st=json.loads(status.read_text(encoding="utf-8"))
    st["registered"]=sorted(merged);st["pending"]=sorted(ALLOWED-set(merged))
    st["status"]="registered";status.write_text(json.dumps(st,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print("Registered",len(merged),"actual WebP files; existing catalog art untouched")
if __name__=="__main__":main()
