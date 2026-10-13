from PIL import Image, ImageOps, ImageDraw
import pathlib,json
r=pathlib.Path("C:/Users/aaron/OneDrive/Desktop/1999-1")
s=pathlib.Path("C:\\Users\\aaron\\OneDrive\\Desktop\\chechenwar new/expansion")
for prefix,file in [('items','equipment-additions.json'),('encounters','encounter-art.json')]:
    records=json.loads((s/file).read_text())
    for page in range((len(records)+23)//24):
        es=records[page*24:(page+1)*24]
        out=Image.new('RGB',(1240,1260),'#161c16'); d=ImageDraw.Draw(out)
        for n,e in enumerate(es):
            p=e.get('image',e.get('path'));im=Image.open(r/('public'+p)).convert('RGB')
            out.paste(ImageOps.contain(im,(295,170)),((n%4)*310+7,(n//4)*210))
            d.text(((n%4)*310+7,(n//4)*210+174),e.get('name',e['id'])[:43],fill='white')
        out.save(s/(prefix+'-'+str(page)+'.jpg'))
