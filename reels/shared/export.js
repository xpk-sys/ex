/* ===== Export to MP4 (runs in the viewer's own browser: phone or desktop) ===== */
(function(){
const FPS=30,VW=1080,VH=1920,SR=44100;
const eb=document.getElementById('exp'),es=document.getElementById('est');
let busy=false,result=null;
const say=m=>{es.textContent=m};
const fname=()=>(document.title.split(' — ')[0]||'reel').replace(/[^\w]+/g,'_').replace(/^_|_$/g,'')+'.'+(result&&result.ext||'mp4');
async function mixAudio(){ /* music+sfx bus (x.55) and voice-over (x1.4), same balance as live playback */
  const oc2=new OfflineAudioContext(2,Math.ceil(SR*(DUR+.1)),SR),mg=oc2.createGain();mg.gain.value=.55;mg.connect(oc2.destination);
  const A=makeAudio(oc2,mg);schedule(A,0);
  const bin=atob(VO),u8=new Uint8Array(bin.length);for(let i=0;i<u8.length;i++)u8[i]=bin.charCodeAt(i);
  const vb=await oc2.decodeAudioData(u8.buffer),s=oc2.createBufferSource();s.buffer=vb;const g=oc2.createGain();g.gain.value=1.4;s.connect(g);g.connect(oc2.destination);s.start(0);
  return oc2.startRendering()}
async function pickVideoCodec(){
  for(const codec of ['avc1.640033','avc1.64002a','avc1.4d0033','avc1.4d002a','avc1.42003e']){
    try{const r=await VideoEncoder.isConfigSupported({codec,width:VW,height:VH,bitrate:8e6,framerate:FPS});if(r.supported)return codec}catch(e){}}
  return null}
async function fast(){ /* WebCodecs: faster than real time, exact frames */
  if(typeof VideoEncoder==='undefined'||typeof AudioEncoder==='undefined'||typeof Mp4Muxer==='undefined')return null;
  const vcodec=await pickVideoCodec();if(!vcodec)return null;
  let acodec='mp4a.40.2',ac='aac';
  const acfg={codec:acodec,sampleRate:SR,numberOfChannels:2,bitrate:160000};
  let sup=false;try{sup=(await AudioEncoder.isConfigSupported(acfg)).supported}catch(e){}
  if(!sup)return null;
  say('mixing audio…');const ab=await mixAudio();
  const target=new Mp4Muxer.ArrayBufferTarget(),mux=new Mp4Muxer.Muxer({target,video:{codec:'avc',width:VW,height:VH,frameRate:FPS},audio:{codec:ac,sampleRate:SR,numberOfChannels:2},fastStart:'in-memory'});
  let err=null;
  const ve=new VideoEncoder({output:(ch,m)=>mux.addVideoChunk(ch,m),error:e=>{err=e}});
  ve.configure({codec:vcodec,width:VW,height:VH,bitrate:8e6,framerate:FPS,latencyMode:'quality'});
  const ae=new AudioEncoder({output:(ch,m)=>mux.addAudioChunk(ch,m),error:e=>{err=e}});ae.configure(acfg);
  const L=ab.getChannelData(0),R=ab.getChannelData(1),N=Math.min(L.length,Math.ceil(DUR*SR)),CH=4096;
  for(let i=0;i<N;i+=CH){const n=Math.min(CH,N-i),d=new Float32Array(n*2);d.set(L.subarray(i,i+n),0);d.set(R.subarray(i,i+n),n);
    const a=new AudioData({format:'f32-planar',sampleRate:SR,numberOfFrames:n,numberOfChannels:2,timestamp:Math.round(i/SR*1e6),data:d});ae.encode(a);a.close();
    if(ae.encodeQueueSize>32)await new Promise(r=>setTimeout(r,0))}
  const total=Math.ceil(DUR*FPS);
  for(let f=0;f<total;f++){if(err)throw err;
    renderAt(f/FPS);const fr=new VideoFrame(cv,{timestamp:Math.round(f/FPS*1e6),duration:Math.round(1e6/FPS)});
    ve.encode(fr,{keyFrame:f%(FPS*2)===0});fr.close();
    while(ve.encodeQueueSize>6){await new Promise(r=>setTimeout(r,2))}
    if(f%6===0){say('rendering '+Math.round(f/total*100)+'%');await new Promise(r=>setTimeout(r,0))}}
  await ve.flush();await ae.flush();mux.finalize();
  return {blob:new Blob([target.buffer],{type:'video/mp4'}),ext:'mp4'}}
async function slow(){ /* fallback: records the live playback (real time) */
  if(typeof MediaRecorder==='undefined'||!cv.captureStream)throw new Error('This browser cannot record video.');
  const types=['video/mp4;codecs=avc1.640033,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm'];
  const type=types.find(t=>MediaRecorder.isTypeSupported(t));if(!type)throw new Error('No supported recording format.');
  const x=new (window.AudioContext||window.webkitAudioContext)(),dest=x.createMediaStreamDestination(),mg=x.createGain();mg.gain.value=.55;mg.connect(dest);
  const A=makeAudio(x,mg),base=x.currentTime+.5;schedule(A,base);
  const bin=atob(VO),u8=new Uint8Array(bin.length);for(let i=0;i<u8.length;i++)u8[i]=bin.charCodeAt(i);
  const vb=await x.decodeAudioData(u8.buffer),s=x.createBufferSource();s.buffer=vb;const g=x.createGain();g.gain.value=1.4;s.connect(g);g.connect(dest);s.start(base);
  const st=cv.captureStream(FPS);dest.stream.getAudioTracks().forEach(t=>st.addTrack(t));
  const rec=new MediaRecorder(st,{mimeType:type,videoBitsPerSecond:8e6}),parts=[];rec.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};
  const done=new Promise(r=>{rec.onstop=r});rec.start(1000);
  await new Promise(r=>{(function lp(){const t=x.currentTime-base;if(t>DUR+.3)return r();renderAt(clamp(t,0,DUR));say('recording '+Math.round(clamp(t/DUR)*100)+'% (keep this tab open)');requestAnimationFrame(lp)})()});
  rec.stop();await done;x.close();
  return {blob:new Blob(parts,{type:type.split(';')[0]}),ext:type.startsWith('video/mp4')?'mp4':'webm'}}
async function save(){
  const f=new File([result.blob],fname(),{type:result.blob.type});
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return}catch(e){if(e&&e.name==='AbortError')return}}
  const a=document.createElement('a');a.href=URL.createObjectURL(result.blob);a.download=fname();document.body.appendChild(a);a.click();a.remove()}
eb.onclick=async()=>{
  if(result){return save()}
  if(busy)return;busy=true;eb.disabled=true;
  try{let r=null;try{r=await fast()}catch(e){console.warn('fast export failed',e);r=null}
    if(!r){say('quick export not supported here — recording in real time…');r=await slow()}
    result=r;eb.textContent='Save video · '+(r.blob.size/1048576).toFixed(1)+' MB';say(r.ext==='mp4'?'done — tap to save':'done (webm — this browser cannot make mp4) — tap to save')}
  catch(e){say('export failed: '+(e&&e.message||e))}
  busy=false;eb.disabled=false};
window.exportVideo=async()=>{const r=await(await fast().catch(()=>null)||slow());return r}; /* for scripted use */
})();
