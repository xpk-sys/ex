const cv=document.getElementById('cv'),c=cv.getContext('2d'),btn=document.getElementById('btn'),rg=document.getElementById('rg');
function renderAt(t){drawFrame(c,clamp(t,0,DUR))}
window.renderAt=renderAt;
window.ready=Promise.all(['800 40px "Inter Tight"','700 20px "Inter Tight"','italic 400 40px "Instrument Serif"'].map(f=>document.fonts.load(f))).then(()=>{renderAt(+(new URLSearchParams(location.search).get('t')||0))});
let ctx=null,base0=0,playing=false;
function loop(){if(!playing)return;const t=ctx.currentTime-base0;if(t>DUR+.2){playing=false;btn.textContent='Replay';return}renderAt(Math.max(0,t));rg.value=Math.max(0,t);requestAnimationFrame(loop)}
btn.onclick=()=>{if(playing){playing=false;ctx.close();btn.textContent='Play with sound';return}
  ctx=new (window.AudioContext||window.webkitAudioContext)();const mg=ctx.createGain();mg.gain.value=.55;mg.connect(ctx.destination);const A=makeAudio(ctx,mg);base0=ctx.currentTime+.4;schedule(A,base0);
  const bin=atob(VO),u8=new Uint8Array(bin.length);for(let i=0;i<u8.length;i++)u8[i]=bin.charCodeAt(i);
  ctx.decodeAudioData(u8.buffer).then(buf=>{const s=ctx.createBufferSource();s.buffer=buf;const g=ctx.createGain();g.gain.value=1.4;s.connect(g);g.connect(ctx.destination);s.start(base0)});
  playing=true;btn.textContent='Stop';loop()};
rg.max=DUR;rg.step=.01;rg.oninput=()=>{if(!playing)renderAt(+rg.value)};
window.renderAudio=async()=>{const sr=44100,oc2=new OfflineAudioContext(2,Math.ceil(sr*DUR),sr),A=makeAudio(oc2,oc2.destination);schedule(A,0);
  const buf=await oc2.startRendering(),L=buf.getChannelData(0),R=buf.getChannelData(1),n=L.length,out=new Int16Array(n*2);
  for(let i=0;i<n;i++){out[i*2]=Math.max(-1,Math.min(1,L[i]))*32767;out[i*2+1]=Math.max(-1,Math.min(1,R[i]))*32767}
  const u8=new Uint8Array(out.buffer);let s='';for(let i=0;i<u8.length;i+=32768)s+=String.fromCharCode.apply(null,u8.subarray(i,i+32768));return btoa(s)};
