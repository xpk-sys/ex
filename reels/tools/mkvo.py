#!/usr/bin/env python3
"""mkvo.py <slug>  — reads reels/<slug>/script.json, synthesises voice-over with Kokoro,
writes reels/<slug>/build/vo.b64 (mp3, base64) and build/tmd.json (timings in the same
shape as the reference reels). Word times are estimated proportionally inside each sentence."""
import json,sys,re,subprocess,base64,os,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
slug=sys.argv[1]; D=f'{ROOT}/{slug}'; os.makedirs(D+'/build',exist_ok=True)
S=json.load(open(D+'/script.json'))
M='/tmp/claude-0/s/357462142617/scratchpad/tts/'
k=Kokoro(M+'kokoro.onnx',M+'voices.bin')
voice=S.get('voice','af_heart'); speed=S.get('speed',1.05)
SR=24000; GAP_IN=S.get('gap_sentence',.32); GAP_SC=S.get('gap_scene',.95); T0=.4
audio=[np.zeros(int(T0*SR),dtype=np.float32)]; t=T0; tm=[]; idx=0
def trim(x):
    a=np.abs(x); th=.01; nz=np.where(a>th)[0]
    return x if len(nz)==0 else x[max(0,nz[0]-int(.02*SR)):nz[-1]+int(.06*SR)]
for sc,sents in enumerate(S['scenes']):
    for j,text in enumerate(sents):
        x,sr=k.create(text,voice=voice,speed=speed,lang='en-us'); assert sr==SR
        x=trim(x.astype(np.float32)); dur=len(x)/SR
        toks=re.findall(r"[A-Za-z0-9$%'’\-\.,]+",text)
        wts=[]
        for w in toks:
            core=re.sub(r"[^A-Za-z0-9']","",w); wt=max(2,len(core))+(3 if w[-1]==',' else 0)+(5 if w[-1] in '.!?' else 0); wts.append(wt)
        tot=sum(wts); words=[]; acc=0
        for w,wt in zip(toks,wts):
            words.append({'w':re.sub(r"[^a-z0-9'$%]","",w.lower().replace('’',"'")),'t':round(t+dur*(acc/tot),2)}); acc+=wt
        tm.append({'i':idx,'sc':sc,'s':round(t,3),'e':round(t+dur,3),'text':text,'words':words})
        audio.append(x); t+=dur
        last=(sc==len(S['scenes'])-1 and j==len(sents)-1)
        gap=0 if last else (GAP_SC if j==len(sents)-1 else GAP_IN)
        audio.append(np.zeros(int(gap*SR),dtype=np.float32)); t+=gap; idx+=1
tail=S.get('tail',1.6); audio.append(np.zeros(int(tail*SR),dtype=np.float32))
y=np.concatenate(audio); sf.write(D+'/build/vo.wav',y,SR)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',D+'/build/vo.wav','-ac','1','-b:a','72k',D+'/build/vo.mp3'],check=True)
open(D+'/build/vo.b64','w').write(base64.b64encode(open(D+'/build/vo.mp3','rb').read()).decode())
json.dump({'tm':tm,'dur':round(len(y)/SR,2)},open(D+'/build/tmd.json','w'),indent=1)
print('voice',voice,'dur',round(len(y)/SR,2),'sentences',len(tm))
for e in tm: print(e['i'],'sc',e['sc'],e['s'],e['e'],e['text'][:60])
