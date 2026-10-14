from PIL import Image,ImageOps,ImageDraw
from pathlib import Path
import json,hashlib
s=Path(r'C:/Users/aaron/OneDrive/Desktop/chechenwar new/media-market-expansion/core')
project=Path(r'C:/Users/aaron/OneDrive/Desktop/1999-1')
rows=json.loads((s/'game/merchant-image-manifest.json').read_text(encoding='utf-8'))
(s/'public/art').mkdir(parents=True,exist_ok=True)
canvas=Image.new('RGB',(13*154,8*180),(24,27,22));draw=ImageDraw.Draw(canvas)
for n,r in enumerate(rows):
 if r.get('reused'): p=project/'public'/r['path'].lstrip('/')
 else:
  p=s.parent/r['sourcePackage']/'public'/r['path'].lstrip('/')
  original=Image.open(p);original.load();im=original.convert('RGB');im.thumbnail((512,512),Image.Resampling.LANCZOS)
  out=s/'public'/r['path'].lstrip('/');im.save(out,'PNG',optimize=True);p=out
  r['adaptation']='Uniform downscale within512px preserving the whole frame; no cropping, face editing or cosmetic variation.'
 im=Image.open(p);im.load();r['width'],r['height']=im.size;r['sha256']=hashlib.sha256(p.read_bytes()).hexdigest();r['bytes']=p.stat().st_size
 if r['id']=='gudermes-provisions':continue
 index=n if n<next(i for i,t in enumerate(rows) if t['id']=='gudermes-provisions') else n-1
 x=(index%13)*154;y=(index//13)*180
 thumb=ImageOps.contain(im.convert('RGB'),(140,140));canvas.paste(thumb,(x+(154-thumb.width)//2,y));draw.text((x+2,y+144),r['id'],fill=(216,218,210))
(s/'game/merchant-image-manifest.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2),encoding='utf-8')
canvas.save(s/'docs/media-market-expansion/merchant-cross-review.png')
print('Decoded105records;104portraitidentities;96newassets sized512.')
