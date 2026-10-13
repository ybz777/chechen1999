from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import json
stage=Path(__file__).parent
rows=json.loads((stage/'asset-results.json').read_text())
font=ImageFont.truetype('C:/Windows/Fonts/arial.ttf',18)
for part in range((len(rows)+15)//16):
    group=rows[part*16:(part+1)*16]
    sheet=Image.new('RGB',(1280,1040),(19,27,22));draw=ImageDraw.Draw(sheet)
    for n,r in enumerate(group):
        pic=Image.open(r['file']).convert('RGB');pic.thumbnail((305,225))
        x=(n%4)*320;y=(n//4)*260
        sheet.paste(pic,(x+(320-pic.width)//2,y+(230-pic.height)//2))
        draw.text((x+8,y+234),r['id'],font=font,fill=(230,230,211))
    sheet.save(stage/f'contact-{part}.jpg',quality=92)
