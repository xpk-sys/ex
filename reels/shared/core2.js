const TM=TMD.tm,DUR=TMD.dur;
const S0=[0];for(let sc=1;sc<=NSC;sc++){S0.push(TM.find(x=>x.sc===sc).s-.5)}
const B=S0.slice(1),WC=(typeof WIPE_COLORS!=="undefined"?WIPE_COLORS:[C.ink,C.peri,C.butter,C.coral,C.sage,C.ink]);
let CUR=0;
const sceneAt=t=>{let i=0;B.forEach((b,k)=>{if(t>=b)i=k+1});return i};
/* word times: absolute (TT) and relative to the current scene (lt) */
const wd=(k,w,n=0)=>{const ws=TM[k].words.filter(x=>x.w===w||x.w.startsWith(w));return(ws[n]||ws[0]||TM[k].words[0]).t};
const TT=(k,w,n)=>w===undefined?TM[k].s:wd(k,w,n);
const lt=(k,w,n)=>TT(k,w,n)-S0[CUR];
const le=k=>TM[k].e-S0[CUR];

/* captions: one line, auto-shrunk to fit; *word* = coral serif accent */
function parseCap(s){const out=[];let acc=false;for(const tok of s.split(' ')){let w=tok;if(w[0]==='*'){acc=true;w=w.slice(1)}let end=false;if(w.endsWith('*')){end=true;w=w.slice(0,-1)}out.push({w,acc});if(end)acc=false}return out}
function capW(c,words,size){const sp=size*.26;let w=0;words.forEach((k,i)=>{c.save();if(k.acc){c.font=`italic 400 ${size*1.1}px "Instrument Serif"`;c.letterSpacing=(-.01*size)+'px'}else{c.font=`800 ${size}px "Inter Tight"`;c.letterSpacing=(-.04*size)+'px'}w+=c.measureText(k.w).width+(i?sp:0);c.restore()});return w}
function caption(c,t,s,t0,t1,o={}){if(t<t0||t>t1+.05)return;let size=o.size||76;const y=o.y||1500,col=o.col||C.ink,acol=o.acol||C.coral;
  const words=parseCap(s);while(capW(c,words,size)>940&&size>54)size-=2;const sp=size*.26;
  const wdt=words.map(k=>{c.save();if(k.acc){c.font=`italic 400 ${size*1.1}px "Instrument Serif"`;c.letterSpacing=(-.01*size)+'px'}else{c.font=`800 ${size}px "Inter Tight"`;c.letterSpacing=(-.04*size)+'px'}const w=c.measureText(k.w).width;c.restore();return w});
  const tw=wdt.reduce((a,w,i)=>a+w+(i?sp:0),0);let x=W/2-tw/2;const outA=1-sm(t1-.3,t1,t);
  words.forEach((k,i)=>{const u=clamp((t-t0-i*.085)/.38),a=eo(u)*outA;
    if(a>0){c.save();c.globalAlpha=a;c.textBaseline='alphabetic';c.textAlign='left';
      if(k.acc){c.font=`italic 400 ${size*1.1}px "Instrument Serif"`;c.letterSpacing=(-.01*size)+'px';c.fillStyle=acol}else{c.font=`800 ${size}px "Inter Tight"`;c.letterSpacing=(-.04*size)+'px';c.fillStyle=col}
      c.fillText(k.w,x,y+(1-eo(u))*52);c.restore()}
    x+=wdt[i]+sp})}
function capK(c,u,k,text,o={}){const nx=TM[k+1];const t0=lt(k)-.02;
  const t1=Math.min(le(k)+.9,(nx&&nx.sc===TM[k].sc)?nx.s-S0[CUR]-.05:1e9);caption(c,u,text,t0,t1,o)}

/* wipes between scenes */
function wipes(c,t){B.forEach((b,i)=>{const p=(t-(b-.34))/.68;if(p<=0||p>=1)return;const h=H*1.25,y0=lerp(-h,H,eio(p));
  c.fillStyle=WC[i];c.fillRect(0,y0,W,h);c.fillStyle='rgba(255,250,240,.18)';c.fillRect(0,y0+h-26,W,10)})}

function mkPath(pts){const P=[],n=pts.length,g=i=>pts[Math.max(0,Math.min(n-1,i))];
  for(let i=0;i<n-1;i++){const p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2);for(let s=0;s<24;s++){const t=s/24,t2=t*t,t3=t2*t;
    const f=k=>.5*((2*p1[k])+(-p0[k]+p2[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t2+(-p0[k]+3*p1[k]-3*p2[k]+p3[k])*t3);P.push([f(0),f(1)])}}
  P.push(pts[n-1]);const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
  const tot=L[L.length-1];
  const at=p=>{p=clamp(p);const d=p*tot;let i=1;while(i<L.length-1&&L[i]<d)i++;const q=(d-L[i-1])/((L[i]-L[i-1])||1);return[lerp(P[i-1][0],P[i][0],q),lerp(P[i-1][1],P[i][1],q)]};
  return{P,L,tot,at}}
function strokePath(c,pa,p0,p1,col,lw,dash){if(p1<=p0)return;c.save();c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';if(dash)c.setLineDash(dash);
  c.beginPath();const a=pa.at(p0);c.moveTo(a[0],a[1]);for(let i=0;i<pa.P.length;i++){const d=pa.L[i]/pa.tot;if(d>p0&&d<p1)c.lineTo(pa.P[i][0],pa.P[i][1])}const b=pa.at(p1);c.lineTo(b[0],b[1]);c.stroke();c.restore()}
function glow(c,x,y,r,col,a){if(a<=0||r<=0)return;c.save();const g=c.createRadialGradient(x,y,r*.1,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(255,255,255,0)');c.globalAlpha=a;c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.restore()}
