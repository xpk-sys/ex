const W=1080,H=1920;
const C={bg:'#f2eee5',paper:'#fcfaf2',ink:'#17160f',coral:'#ff4d2b',peri:'#667aff',butter:'#ffc747',sage:'#66c294',sand:'#d4c9b3',cream:'#fffaf0'};
const PAL=[C.coral,C.peri,C.butter,C.sage];
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const lerp=(a,b,x)=>a+(b-a)*x;
const sm=(a,b,t)=>clamp((t-a)/(b-a));
const eo=x=>1-Math.pow(1-x,3);
const eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const eob=x=>{if(x<=0)return 0;const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const mod=(a,n)=>((a%n)+n)%n;
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mixc=(a,b,x)=>{const A=hx(a),B=hx(b);return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*x)).join(',')})`};
const mixh=(a,b,x)=>{const A=hx(a),B=hx(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*x).toString(16).padStart(2,'0')).join('')};

/* text */
function cap(c,s,x,y,col=C.ink,size=26,al='left',a=1){c.save();c.globalAlpha=a;c.font=`700 ${size}px "Inter Tight"`;c.letterSpacing=(size*.14)+'px';c.fillStyle=col;c.textAlign=al;c.textBaseline='alphabetic';c.fillText(String(s).toUpperCase(),x,y);c.restore()}
function big(c,s,x,y,size,col=C.ink,al='left',a=1){c.save();c.globalAlpha=a;c.font=`800 ${size}px "Inter Tight"`;c.letterSpacing=(-.04*size)+'px';c.fillStyle=col;c.textAlign=al;c.textBaseline='alphabetic';c.fillText(String(s),x,y);c.restore()}
function ser(c,s,x,y,size,col=C.ink,al='left',a=1){c.save();c.globalAlpha=a;c.font=`italic 400 ${size}px "Instrument Serif"`;c.letterSpacing=(-.01*size)+'px';c.fillStyle=col;c.textAlign=al;c.textBaseline='alphabetic';c.fillText(String(s),x,y);c.restore()}
function bigser(c,b,s,x,y,size,cb=C.ink,cs=C.coral,al='center',a=1){c.save();c.globalAlpha=a;c.textBaseline='alphabetic';c.textAlign='left';
  c.font=`800 ${size}px "Inter Tight"`;c.letterSpacing=(-.04*size)+'px';const w1=c.measureText(b).width;
  c.font=`italic 400 ${size*1.1}px "Instrument Serif"`;c.letterSpacing=(-.01*size)+'px';const w2=s?c.measureText(s).width+size*.04:0;
  const tw=w1+w2;let sx=al==='center'?x-tw/2:al==='right'?x-tw:x;
  c.font=`800 ${size}px "Inter Tight"`;c.letterSpacing=(-.04*size)+'px';c.fillStyle=cb;c.fillText(b,sx,y);
  if(s){c.font=`italic 400 ${size*1.1}px "Instrument Serif"`;c.letterSpacing=(-.01*size)+'px';c.fillStyle=cs;c.fillText(s,sx+w1+size*.04,y)}c.restore()}

/* shapes */
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function line(c,x1,y1,x2,y2,col,lw){c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
function circ(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function bgFill(c,col){c.fillStyle=col;c.fillRect(0,0,W,H)}
function sphere(c,x,y,r,col,a=1){if(r<=0||a<=0)return;c.save();c.globalAlpha=a;
  c.fillStyle='rgba(23,22,15,.13)';c.beginPath();c.ellipse(x,y+r*1.08,r*.85,r*.2,0,0,7);c.fill();
  const g=c.createRadialGradient(x-r*.35,y-r*.42,r*.08,x,y,r);g.addColorStop(0,mixh(col,'#ffffff',.6));g.addColorStop(.45,col);g.addColorStop(1,mixh(col,'#17160f',.2));
  c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.restore()}
function tile(c,x,y,s,col,a=1,rot=0){c.save();c.globalAlpha=a;c.translate(x,y);c.rotate(rot);
  c.fillStyle='rgba(23,22,15,.12)';rr(c,-s/2+3,-s/2+s*.12,s,s,s*.26);c.fill();
  const g=c.createLinearGradient(0,-s/2,0,s/2);g.addColorStop(0,mixh(col,'#ffffff',.4));g.addColorStop(1,col);
  c.fillStyle=g;rr(c,-s/2,-s/2,s,s,s*.26);c.fill();
  c.fillStyle='rgba(255,255,255,.35)';rr(c,-s/2+s*.12,-s/2+s*.1,s*.76,s*.14,s*.07);c.fill();c.restore()}

function ping(c,x,y,r0,r1,u,col,lw=6){if(u<=0||u>=1)return;c.save();c.globalAlpha=(1-u)*.7;c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.arc(x,y,lerp(r0,r1,eo(u)),0,7);c.stroke();c.restore()}
function monitor(c,x,y,w,col,a=1,t=0){if(w<=0||a<=0)return;const h=w*.72;c.save();c.globalAlpha=a;
  c.fillStyle='rgba(23,22,15,.13)';c.beginPath();c.ellipse(x,y+h*.72,w*.42,h*.07,0,0,7);c.fill();
  c.fillStyle=C.sand;rr(c,x-w*.09,y+h*.45,w*.18,h*.2,2);c.fill();rr(c,x-w*.24,y+h*.6,w*.48,h*.09,4);c.fill();
  c.fillStyle=C.ink;rr(c,x-w/2,y-h/2,w,h,w*.12);c.fill();
  c.fillStyle=mixh(col,'#ffffff',.72);rr(c,x-w*.43,y-h/2+w*.07,w*.86,h-w*.14,w*.07);c.fill();
  c.fillStyle=col;c.beginPath();c.arc(x,y-h*.12,w*.115,0,7);c.fill();
  c.beginPath();c.ellipse(x,y+h*.3,w*.22,h*.21,0,Math.PI,2*Math.PI);c.fill();
  const pu=.55+.45*Math.sin(t*5+x*.07);c.fillStyle=C.sage;c.globalAlpha=a*pu;c.beginPath();c.arc(x+w*.34,y-h/2+w*.15,w*.05,0,7);c.fill();c.restore()}
function eyebrow(c,u,s,col=C.ink){cap(c,s,W/2,200,col,26,'center',.55*sm(.1,.5,u))}
function yearTxt(c,u,s,col=C.ink){big(c,s,W/2,420,200,col,'center',sm(.15,.6,u)*(.6+.4*sm(.15,.6,u)))}

