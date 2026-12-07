#!/usr/bin/env python3
"""Validate and import a complete, approved GPT Images asset ZIP. Requires Pillow."""
import argparse
import hashlib
import io
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import zipfile
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]


def verify_pack(pack):
    raw = (ROOT / 'symbols.js').read_text(encoding='utf-8')
    symbols = json.loads(raw.split('const SYMBOLS = ', 1)[1].split(';\n', 1)[0])
    expected = {'cover': 'assets/cover.webp', **{s['id']: s['art'] for s in symbols}}
    if len(expected) != len(symbols) + 1 or len(set(expected.values())) != len(expected):
        raise ValueError('Duplicate catalog IDs or paths')
    with zipfile.ZipFile(pack) as archive:
        names = archive.namelist()
        if len(names) != len(set(names)):
            raise ValueError('Duplicate ZIP entries')
        allowed = set(expected.values()) | {'manifest.json', 'README.txt'}
        if not set(names) <= allowed or not set(expected.values()) <= set(names):
            raise ValueError('Unexpected or missing ZIP paths')
        if sum(i.file_size for i in archive.infolist()) > 40_000_000:
            raise ValueError('Pack is too large')
        manifest = json.loads(archive.read('manifest.json'))
        if len(manifest) != len(expected) or {m['id'] for m in manifest} != set(expected):
            raise ValueError('Manifest IDs do not match catalog')
        payloads, hashes = {}, set()
        for m in manifest:
            path = expected[m['id']]
            if path != m['path']:
                raise ValueError('Manifest path mismatch: ' + m['id'])
            b = archive.read(path)
            digest = hashlib.sha256(b).hexdigest()
            if len(b) != m['bytes'] or digest != m['sha256'] or digest in hashes:
                raise ValueError('Invalid or duplicate image: ' + m['id'])
            with Image.open(io.BytesIO(b)) as im:
                if im.format != 'WEBP' or im.size != (m['width'], m['height']) or not (300 <= im.width <= 2400 and 200 <= im.height <= 2400):
                    raise ValueError('Invalid image dimensions or format: ' + m['id'])
                im.load()
            hashes.add(digest)
            payloads[path] = b
    return payloads


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('pack', type=Path)
    parser.add_argument('--verify-only', action='store_true')
    args = parser.parse_args()
    payloads = verify_pack(args.pack)
    print(f'Verified {len(payloads)} WebP images; all IDs, hashes and dimensions match.')
    if args.verify_only:
        return
    with tempfile.TemporaryDirectory(prefix='chizukigo-art-') as folder:
        for path, b in payloads.items():
            p = Path(folder) / path
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_bytes(b)
        subprocess.run([sys.executable, str(ROOT / 'tools/import_art.py'), folder], cwd=ROOT, check=True)


if __name__ == '__main__':
    main()
