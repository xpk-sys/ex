const pent=(i,base=60)=>{const d=[0,2,4,7,9];const o=Math.floor(i/5);return 440*Math.pow(2,((base+d[mod(i,5)]+12*o)-69)/12)};
function makeAudio(x,dest){
  const master=x.createGain();master.gain.value=.9;const cp=x.createDynamicsCompressor();cp.threshold.value=-14;cp.ratio.value=3.5;master.connect(cp);cp.connect(dest);
  const R=rng(77),nb=x.createBuffer(1,x.sampleRate*2,x.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;
  const len=Math.floor(x.sampleRate*1.6),ir=x.createBuffer(2,len,x.sampleRate);for(let ch=0;ch<2;ch++){const dd=ir.getChannelData(ch);for(let i=0;i<len;i++)dd[i]=(R()*2-1)*Math.pow(1-i/len,2.8)}
  const rev=x.createConvolver();rev.buffer=ir;const rg=x.createGain();rg.gain.value=.3;rev.connect(rg);rg.connect(master);
  const bus=x.createGain();bus.connect(master);const sd=x.createGain();sd.gain.value=.5;bus.connect(sd);sd.connect(rev);
  const env=(g,T,a,pk,dd)=>{g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(Math.max(.0002,pk),T+a);g.gain.exponentialRampToValueAtTime(.0001,T+a+dd)};
  const A={
    osc(type,f,T,vel,a,dd,f2){const o=x.createOscillator(),g=x.createGain();o.type=type;o.frequency.setValueAtTime(f,T);if(f2)o.frequency.exponentialRampToValueAtTime(f2,T+a+dd);env(g,T,a,vel,dd);o.connect(g);g.connect(bus);o.start(T);o.stop(T+a+dd+.05)},
    mar(T,f,vel=.14){A.osc('sine',f,T,vel,.004,.55);A.osc('sine',f*3.99,T,vel*.25,.002,.12);A.osc('sine',f*.5,T,vel*.3,.004,.3)},
    pluck(T,f,vel=.12,dd=.35,type='triangle'){const o=x.createOscillator(),g=x.createGain(),l=x.createBiquadFilter();o.type=type;o.frequency.value=f;l.type='lowpass';l.frequency.setValueAtTime(f*7,T);l.frequency.exponentialRampToValueAtTime(f*1.5,T+dd);env(g,T,.004,vel,dd);o.connect(l);l.connect(g);g.connect(bus);o.start(T);o.stop(T+dd+.05)},
    noise(T,vel,type,f1,q,dd,a=.008,f2){const s=x.createBufferSource(),f=x.createBiquadFilter(),g=x.createGain();s.buffer=nb;s.loop=true;f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f1,T);if(f2)f.frequency.exponentialRampToValueAtTime(f2,T+a+dd);env(g,T,a,vel,dd);s.connect(f);f.connect(g);g.connect(bus);s.start(T,(T*7.3)%1.4);s.stop(T+a+dd+.05)},
    tick(T,vel=.2,f=2400){A.noise(T,vel,'highpass',f,.7,.03,.001);A.osc('sine',f*.5,T,vel*.5,.001,.025)},
    thump(T,vel=.4,f=150){A.osc('sine',f,T,vel,.003,.28,38);A.noise(T,vel*.25,'lowpass',500,.7,.12,.002)},
    whoosh(T,vel,dd,f1,f2){A.noise(T,vel,'bandpass',f1,.9,dd,dd*.45,f2)},
    chime(T,f,vel=.12,dd=1.8){A.osc('sine',f,T,vel,.004,dd);A.osc('sine',f*2.01,T,vel*.3,.004,dd*.5);A.osc('sine',f*3.02,T,vel*.1,.004,dd*.25)},
    pop(T,f=500,vel=.2){A.osc('sine',f*.6,T,vel,.003,.09,f*1.7)},
    pad(T,notes,dur,vel=.03){notes.forEach((m,i)=>{const f=440*Math.pow(2,(m-69)/12);[0,.4].forEach(dt=>{const o=x.createOscillator(),g=x.createGain();o.type=i?'sine':'triangle';o.frequency.value=f+dt;g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(vel,T+dur*.35);g.gain.exponentialRampToValueAtTime(.0001,T+dur);o.connect(g);g.connect(bus);o.start(T);o.stop(T+dur+.05)})})}
  };
  A.master=master;return A}

