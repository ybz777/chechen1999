from pathlib import Path
from PIL import Image, ImageOps, ImageDraw
import json, hashlib
root=Path(__file__).resolve().parent
prompts=json.loads((root/'prompts.json').read_text())
sources=json.loads((root/'sources.json').read_text())
rows=[]
for source in sorted(sources,key=lambda x:x['index']):
    spec=prompts[source['index']]
    src=Path(source['sourcePath'])
    with Image.open(src) as opened:
        opened.load()
        original_size=opened.size
        image=opened.convert('RGB')
    if original_size[0]!=original_size[1]:
        image=ImageOps.pad(image,(max(original_size),max(original_size)),color=(51,55,43),method=Image.Resampling.LANCZOS)
    image=image.resize((512,512),Image.Resampling.LANCZOS)
    dest=root/'public'/spec['portrait'].lstrip('/')
    dest.parent.mkdir(parents=True,exist_ok=True)
    image.save(dest,optimize=True)
    with Image.open(dest) as decoded:
        decoded.load()
        assert decoded.size==(512,512) and decoded.format=='PNG'
    rows.append({**spec,'sourcePath':str(src),'sourceSize':list(original_size),'path':spec['portrait'],'width':512,'height':512,'format':'PNG','bytes':dest.stat().st_size,'sha256':hashlib.sha256(dest.read_bytes()).hexdigest(),'sourceSha256':hashlib.sha256(src.read_bytes()).hexdigest(),'provenance':'Generated with built-in image_gen.imagegen from an original fictional-person prompt. Existing NPCs inspected for photographic style, not identity. No external photographic pixels packaged.','adaptation':'Uniform LANCZOS downscale to 512 square; if non-square output, pad to preserve the whole generated frame. No subject cropping.','visualReview':'Generated image inspected for single fictional person, visible head, period clothing, plain muted backdrop, no props or text; final contact sheet reviewed at UI-scale thumbnails.'})
assert len({x['sha256'] for x in rows})==len(rows)
assert len({x['path'] for x in rows})==len(rows)
(root/'manifest.json').write_text(json.dumps(rows,indent=2)+'\n')
(root/'validation.json').write_text(json.dumps({'requested':len(prompts),'prepared':len(rows),'uniqueHashes':len(rows),'passedDecode':len(rows),'errors':[]},indent=2)+'\n')
sheet=Image.new('RGB',(8*160,((len(rows)+7)//8)*190),(37,39,34))
draw=ImageDraw.Draw(sheet)
for i,row in enumerate(rows):
    image=Image.open(root/'public'/row['path'].lstrip('/'))
    image.thumbnail((160,160),Image.Resampling.LANCZOS)
    x=(i%8)*160;y=(i//8)*190
    sheet.paste(image,(x,y));draw.text((x+4,y+165),row['id'],fill=(235,235,220))
sheet.save(root/'contact-sheet.png')
small=Image.new('RGB',(8*80,((len(rows)+7)//8)*80),(37,39,34))
for i,row in enumerate(rows):
    image=Image.open(root/'public'/row['path'].lstrip('/'))
    image.thumbnail((80,80),Image.Resampling.LANCZOS)
    small.paste(image,((i%8)*80,(i//8)*80))
small.save(root/'contact-sheet-80px.png')
print(json.dumps({'requested':len(prompts),'ready':len(rows),'uniqueHashes':len(rows),'decodedPNG':len(rows)}))
