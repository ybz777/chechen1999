import json,pathlib,subprocess,wave,numpy as np
from PIL import Image,ImageDraw
root=pathlib.Path("C:/Users/aaron/OneDrive/Desktop/chechenwar new/media-market-expansion/vehicle-audio")
ffmpeg=root/'tools/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v7.1.exe'
report=[]
for p in sorted((root/'sources').glob('*.mp3')):
 b=subprocess.run([str(ffmpeg),'-v','error','-i',str(p),'-f','f32le','-ar','24000','-ac','1','-'],stdout=subprocess.PIPE,stderr=subprocess.PIPE)
 if b.returncode!=0 and len(b.stdout)<100000: print(p.name,b.stderr.decode());continue
 a=np.frombuffer(b.stdout,dtype=np.float32);np.save(root/'sources'/(p.stem+'.npy'),a)
 dur=len(a)/24000;step=2400
 rms=[float(np.sqrt(np.mean(a[i:i+step]**2))) for i in range(0,len(a)-step,step)]
 peak=float(np.max(np.abs(a)));report.append({'id':int(p.stem),'decodedSeconds':dur,'peak':peak,'rms':float(np.sqrt(np.mean(a**2))),'first20rms':rms[:200]})
 im=Image.new('RGB',(1400,380),'#11151a');d=ImageDraw.Draw(im);d.text((10,10),p.stem+' first 20seconds / '+str(round(dur,2))+'sec full decode',fill='white')
 plot=a[:480000];mx=max(float(np.max(np.abs(plot))),.0001)
 for x in range(1380):
  sec=plot[int(x*len(plot)/1380):int((x+1)*len(plot)/1380)];y=float(np.max(np.abs(sec)))/mx if len(sec) else 0;d.line([(x+10,200-y*150),(x+10,200+y*150)],fill='#9bc774')
 for n in range(21):d.text((10+n*69,360),str(n),fill='white')
 im.save(root/'evidence'/(p.stem+'-waveform.png'))
(root/'decoded-source-audit.json').write_text(json.dumps(report,indent=2))
print(json.dumps([{k:v for k,v in r.items() if k!='first20rms'} for r in report],indent=2))
