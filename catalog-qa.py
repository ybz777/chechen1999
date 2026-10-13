from PIL import Image,ImageDraw
import json,os
root=r'C:\Users\aaron\OneDrive\Desktop\1999-1'
jobs=json.load(open(root+r'\game\catalog-art.json',encoding='utf-8'))
for start in [0,18]:
 group=jobs[start:start+18]
 sheet=Image.new('RGB',(1200,((len(group)+3)//4)*220),'#d3d0bd')
 d=ImageDraw.Draw(sheet)
 for n,j in enumerate(group):
  im=Image.open(root+'\\public'+j['path'].replace('/','\\')).convert('RGB'); im.thumbnail((292,190))
  x=(n%4)*300;y=(n//4)*220;sheet.paste(im,(x,y));d.text((x+4,y+193),j['id'],fill='black')
 sheet.save(root+f'\\docs\\qa\\catalog-expansion-{start}.jpg')
