from PIL import Image,ImageOps,ImageDraw
import json,pathlib
r=pathlib.Path(r'C:\Users\aaron\OneDrive\Desktop\1999-1')
jobs=json.loads(pathlib.Path('urgent/art-new.json').read_text(encoding='utf-8'))
for cat,cols in [('ambush',4),('player',5)]:
 rows=[x for x in jobs if x['category']==cat]; sheet=Image.new('RGB',(cols*220,((len(rows)+cols-1)//cols)*190),'#20231e');d=ImageDraw.Draw(sheet)
 for i,x in enumerate(rows):
  im=Image.open(r/'public'/x['path'].lstrip('/'));im=ImageOps.contain(im,(216,166));px=(i%cols)*220;py=(i//cols)*190;sheet.paste(im,(px,py));d.text((px,py+168),x['id'],fill='white')
 sheet.save('urgent/'+cat+'-qa.jpg')
