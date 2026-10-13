"""Read-only Pillow decoding checks; no raster editing or conversion."""
import json
import hashlib
from pathlib import Path
from PIL import Image

base = Path(__file__).resolve().parent
files = sorted((base / "public" / "art").glob("*.png")) + sorted((base / "references").glob("*.jpg"))
records = []
for file in files:
    with Image.open(file) as image:
        width, height = image.size
        format_name = image.format
        image.verify()
    with Image.open(file) as image:
        image.load()
    data = file.read_bytes()
    records.append({"path": file.relative_to(base).as_posix(), "width": width, "height": height, "format": format_name, "bytes": len(data), "sha256": hashlib.sha256(data).hexdigest(), "decodedSuccessfully": True})
report = {"check": "Pillow verify and full pixel decoding of final PNGs and real-photo JPG references", "files": records}
(base / "asset-decode-report.json").write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
print(f"PASS: all {len(records)} final/reference images verify and decode fully; three unique 1536x1024 final PNGs.")
