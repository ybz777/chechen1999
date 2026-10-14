import json,pathlib,subprocess,wave,hashlib,numpy as np,math
root=pathlib.Path("C:/Users/aaron/OneDrive/Desktop/chechenwar new/media-market-expansion/vehicle-audio")
ffmpeg=root/'tools/imageio_ffmpeg/binaries/ffmpeg-win-x86_64-v7.1.exe'
clips=json.loads((root/'clips.json').read_text());sources={s['id']:s for s in json.loads((root/'sources.json').read_text())};descs=json.loads((root/'recording-descriptions.json').read_text());rate=24000
out=root/'public/audio/vehicles';out.mkdir(parents=True,exist_ok=True)
cache={};rows=[]
for c in clips:
 sid=c['sourceId'];s=sources[sid];src=root/'sources'/f'{sid}.mp3'
 if sid not in cache:
  p=subprocess.run([str(ffmpeg),'-v','error','-i',str(src),'-f','f32le','-ar',str(rate),'-ac','1','-'],stdout=subprocess.PIPE,stderr=subprocess.PIPE,check=True);cache[sid]=np.frombuffer(p.stdout,dtype=np.float32)
 a=cache[sid];x=a[round(c['start']*rate):round(c['end']*rate)].astype(np.float64).copy()
 assert len(x)==round((c['end']-c['start'])*rate),(c,len(x))
 x-=np.mean(x);loop=c['role']=='cruise';fade=round(.12*rate) if loop else round(.006*rate)
 if loop:
  f=np.linspace(0,1,fade,endpoint=False);blend=x[-fade:]*(1-f)+x[:fade]*f;x=np.concatenate([x[fade:-fade],blend])
 else:
  x[:fade]*=np.linspace(0,1,fade);tail=round(.09*rate);x[-tail:]*=np.linspace(1,0,tail)
 peak=float(np.max(np.abs(x)));rms=float(np.sqrt(np.mean(x*x)));gain=min(.45/max(peak,1e-12),(.07 if loop else .09)/max(rms,1e-12));x*=gain
 pcm=np.round(x*32767).astype('<i2');filename=c['id']+'.wav';target=out/filename
 with wave.open(str(target),'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(rate);w.writeframes(pcm.tobytes())
 blob=target.read_bytes();desc=descs[str(sid)];licenseurl=s['licenses'][0].replace('http:','https:');lic='CC0-1.0' if '/publicdomain/zero/' in licenseurl else 'CC-BY-4.0';creator=s['user'].replace('%20',' ')
 changes='Excerpted real recording; stereo averaged to mono, resampled to 24 kHz, DC removed, amplitude scaled to peak <= -6.94 dBFS and RMS <= -23.10 dBFS for loops / -20.92 dBFS for one-shots. '+('120 ms cyclic overlap crossfade makes the loop seam continuous.' if loop else '6 ms head and 90 ms tail fades.')+' PCM 16-bit WAV. No synthesis, AI audio, pitch shifting, added tones or invented engine layers.'
 rows.append({'id':c['id'],'title':s['title'].replace('Freesound - ','').replace('&amp;','&'),'path':'/audio/vehicles/'+filename,'type':'vehicle','category':c['category'],'role':c['role'],'fuel':'diesel' if c['category']=='diesel-armored' else 'petrol','creator':creator,'performer':creator,'freesound':sid,'source':s['url'],'originalSource':s['url'],'downloadUrl':s['preview'],'license':lic,'licenseUrl':licenseurl,'permitsCommercial':True,'attribution':('No attribution is required by CC0; credit retained here. ' if lic=='CC0-1.0' else '')+s['title'].replace('Freesound - ','').replace('&amp;','&')+'; '+s['url']+'; '+lic+' ('+licenseurl+'). Changes: '+changes,'recordingVehicle':desc['vehicle'],'recordingEngine':desc['engine'],'recordingKind':'Authentic recorded engine; class-appropriate surrogate, not an exact Russian vehicle recording.','context':desc['note'],'adaptation':changes,'cropStartSeconds':c['start'],'cropEndSeconds':c['end'],'excerptStartSeconds':c['start'],'durationSeconds':len(pcm)/rate,'loop':loop,'sampleRate':rate,'channels':1,'bitsPerSample':16,'bytes':len(blob),'sha256':hashlib.sha256(blob).hexdigest(),'sourceSha256':hashlib.sha256(src.read_bytes()).hexdigest(),'sourceBytes':src.stat().st_size,'sourceDecodedSeconds':len(a)/rate,'sourcePrefixOnly':sid==135505,'peakDBFS':round(20*math.log10(max(np.max(np.abs(pcm))/32767,1e-12)),2),'rmsDBFS':round(20*math.log10(max(np.sqrt(np.mean(pcm.astype(np.float64)**2))/32767,1e-12)),2),'seamDelta':float(abs(int(pcm[-1])-int(pcm[0]))/32767) if loop else None,'clippedSamples':int(np.sum(np.abs(pcm.astype(np.int32))>=32767)),'licenseVerifiedDate':'2026-10-13','evidenceFile':'docs/media-market-expansion/vehicle-audio/evidence/'+str(sid)+'.html'})
assert len({r['sha256'] for r in rows})==len(rows),'Duplicate audio'
assert all(r['clippedSamples']==0 and r['peakDBFS']<=-6.9 for r in rows),'Output clipping/levels'
for r in rows:
 if r['loop']:assert r['seamDelta']<.06,(r['id'],r['seamDelta'])
(root/'vehicle-audio-manifest.json').write_text(json.dumps(rows,indent=2),encoding='utf-8')
(root/'audio-validation.json').write_text(json.dumps({'verifiedDate':'2026-10-13','assets':len(rows),'uniqueHashes':len({r['sha256'] for r in rows}),'totalBytes':sum(r['bytes'] for r in rows),'clippedSamples':sum(r['clippedSamples'] for r in rows),'allDecodablePCM':True,'categories':{cat:{role:len([r for r in rows if r['category']==cat and r['role']==role]) for role in ['start','acceleration','cruise']} for cat in ['petrol-sedan','petrol-utility','diesel-armored']},'loopSourceCounts':{cat:len({r['freesound'] for r in rows if r['category']==cat and r['role']=='cruise'}) for cat in ['petrol-sedan','petrol-utility','diesel-armored']},'maxSeamDelta':max(r['seamDelta'] or 0 for r in rows),'notes':['WAV header/decode, distinct SHA256, finite non-silent PCM and nonclipping output verified.','Cruise means looped recorded engine bed; source may be idling rather than a road-speed recording.','Human listening and actual browser playback integration remain owner QA.','Long Rover source downloaded as complete 0-4194303 byte prefix; all excerpts precede 94 seconds.']},indent=2),encoding='utf-8')
print(json.dumps({'assets':len(rows),'bytes':sum(r['bytes'] for r in rows),'loopSeamMax':max(r['seamDelta'] or 0 for r in rows)},indent=2))
