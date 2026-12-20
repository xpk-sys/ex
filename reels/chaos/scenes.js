function stamp(c,x,y,s,rot,a,col=C.coral){if(a<=0)return;c.save();c.translate(x,y);c.rotate(rot);c.globalAlpha=a;c.strokeStyle=col;c.lineWidth=10;rr(c,-215,-54,430,108,18);c.stroke();c.lineWidth=3;rr(c,-201,-40,402,80,12);c.stroke();big(c,s,0,22,62,col,'center',a);c.restore()}
function pill(c,x,y,w,h,col,a=1){c.save();c.globalAlpha=a;c.fillStyle='rgba(23,22,15,.14)';rr(c,x-w/2+4,y-h/2+8,w,h,h/2);c.fill();c.fillStyle=col;rr(c,x-w/2,y-h/2,w,h,h/2);c.fill();c.restore()}
/* ===== Chaos vocabulary ===== */
const FUR='#b07a4f',FUR2='#e9c9a0';
function srv(c,x,y,w,o={}){const h=w*.74,d=o.dead||0,a=o.a===undefined?1:o.a;if(w<=0||a<=0)return;c.save();c.globalAlpha=a;c.translate(x+(d>0&&d<1?Math.sin(d*60)*6*(1-d):0),y);
  c.fillStyle='rgba(23,22,15,.13)';rr(c,-w/2+4,-h/2+10,w,h,w*.14);c.fill();
  const base=o.col||C.paper;c.fillStyle=mixh(base,C.sand,d);rr(c,-w/2,-h/2,w,h,w*.14);c.fill();c.strokeStyle=C.ink;c.lineWidth=Math.max(3,w*.03);rr(c,-w/2,-h/2,w,h,w*.14);c.stroke();
  for(let i=0;i<3;i++){c.fillStyle=mixh(mixh(base,C.ink,.14),'#ffffff',d*.3);rr(c,-w*.38,-h*.34+i*h*.24,w*.54,h*.15,h*.07);c.fill()}
  const on=d<.5,bl=.6+.4*Math.sin((o.t||0)*6+x*.05+y*.03);
  circ(c,w*.3,-h*.26,w*.06,on?mixh(C.sage,'#ffffff',1-bl):C.coral);
  if(d>0){const k=sm(0,.3,d);c.strokeStyle=C.coral;c.lineWidth=w*.07;c.lineCap='round';c.beginPath();c.moveTo(-w*.22,-h*.2);c.lineTo(-w*.22+w*.44*k,-h*.2+h*.4*k);c.moveTo(w*.22,-h*.2);c.lineTo(w*.22-w*.44*k,-h*.2+h*.4*k);c.stroke()}
  c.restore()}
function mallet(c,x,y,rot,len,a=1){c.save();c.globalAlpha=a;c.translate(x,y);c.rotate(rot);
  c.fillStyle='rgba(23,22,15,.13)';rr(c,-len*.04+5,-len+8,len*.08,len,len*.04);c.fill();
  c.fillStyle='#c98f55';rr(c,-len*.04,-len,len*.08,len,len*.04);c.fill();c.strokeStyle=C.ink;c.lineWidth=4;rr(c,-len*.04,-len,len*.08,len,len*.04);c.stroke();
  const g=c.createLinearGradient(0,-len*1.15,0,-len*.85);g.addColorStop(0,mixh(C.coral,'#ffffff',.4));g.addColorStop(1,C.coral);
  c.fillStyle=g;rr(c,-len*.32,-len*1.16,len*.64,len*.3,len*.07);c.fill();c.strokeStyle=C.ink;c.lineWidth=5;rr(c,-len*.32,-len*1.16,len*.64,len*.3,len*.07);c.stroke();c.restore()}
function monkey(c,x,y,r,a=1,o={}){if(r<=0||a<=0)return;c.save();c.globalAlpha=a;c.translate(x,y);
  c.fillStyle='rgba(23,22,15,.13)';c.beginPath();c.ellipse(3,r*1.12,r*.85,r*.18,0,0,7);c.fill();
  const fur=o.fur||FUR;[-1,1].forEach(s=>{circ(c,s*r*.95,-r*.1,r*.36,fur);circ(c,s*r*.95,-r*.1,r*.2,FUR2);c.strokeStyle=C.ink;c.lineWidth=4;c.beginPath();c.arc(s*r*.95,-r*.1,r*.36,0,7);c.stroke()});
  circ(c,0,0,r,fur);c.strokeStyle=C.ink;c.lineWidth=5;c.beginPath();c.arc(0,0,r,0,7);c.stroke();
  c.fillStyle=FUR2;c.beginPath();c.ellipse(-r*.3,-r*.12,r*.34,r*.3,0,0,7);c.ellipse(r*.3,-r*.12,r*.34,r*.3,0,0,7);c.ellipse(0,r*.38,r*.52,r*.4,0,0,7);c.fill();
  const ang=o.angry||0;[-1,1].forEach(s=>{circ(c,s*r*.3,-r*.1,r*.1,C.ink);circ(c,s*r*.3+r*.03,-r*.14,r*.035,'#fff');
    if(ang>0){line(c,s*r*.5,-r*.38+ang*r*.1*-1*s*0-ang*0,s*r*.1,-r*.3+ang*r*.12,C.ink,6)}});
  c.fillStyle=mixh(fur,C.ink,.5);c.beginPath();c.ellipse(-r*.07,r*.2,r*.04,r*.03,0,0,7);c.ellipse(r*.07,r*.2,r*.04,r*.03,0,0,7);c.fill();
  c.strokeStyle=C.ink;c.lineWidth=4;c.lineCap='round';c.beginPath();if(o.grin){c.arc(0,r*.34,r*.2,.15,Math.PI-.15)}else{c.moveTo(-r*.14,r*.42);c.quadraticCurveTo(0,r*.5,r*.14,r*.42)}c.stroke();c.restore()}
function ecgY(p,amp){p=p-Math.floor(p);const P=[[0,0],[.28,0],[.32,-.18],[.36,0],[.42,.25],[.47,-1],[.53,.5],[.58,0],[.7,0],[.76,-.22],[.84,0],[1,0]];
  for(let i=1;i<P.length;i++)if(p<=P[i][0]){const a=P[i-1],b=P[i];return lerp(a[1],b[1],(p-a[0])/(b[0]-a[0]))*amp}return 0}
function ecg(c,x0,x1,y,amp,t,col,lw=8,o={}){c.save();c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';c.beginPath();
  const per=o.per||300,fl=o.flatFrom===undefined?1e9:o.flatFrom;
  for(let x=x0;x<=x1;x+=5){const p=(x-t*(o.sp||260))/per;const f=x>fl?0:1;const yy=y+ecgY(p,amp)*f+(o.noise?Math.sin(x*.3+t*30)*o.noise:0);x===x0?c.moveTo(x,yy):c.lineTo(x,yy)}c.stroke();c.restore()}
function cloud(c,x,y,s,col,a=1){c.save();c.globalAlpha=a;c.translate(x,y);c.scale(s,s);
  const P=()=>{c.beginPath();c.arc(-70,10,45,0,7);c.arc(-20,-25,60,0,7);c.arc(45,-10,50,0,7);c.arc(80,18,38,0,7);c.rect(-70,10,150,45)};
  c.save();c.translate(4,10);P();c.fillStyle='rgba(23,22,15,.13)';c.fill();c.restore();
  const g=c.createLinearGradient(0,-80,0,55);g.addColorStop(0,mixh(col,'#ffffff',.5));g.addColorStop(1,col);P();c.fillStyle=g;c.fill();c.restore()}
function disc(c,x,y,r,col,a=1){if(r<=0||a<=0)return;c.save();c.globalAlpha=a;c.fillStyle='rgba(23,22,15,.13)';c.beginPath();c.ellipse(x+2,y+r*1.05,r*.85,r*.18,0,0,7);c.fill();
  circ(c,x,y,r,col);c.strokeStyle=C.ink;c.lineWidth=4;c.beginPath();c.arc(x,y,r,0,7);c.stroke();circ(c,x,y,r*.28,C.bg);c.beginPath();c.arc(x,y,r*.28,0,7);c.stroke();
  c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=4;c.beginPath();c.arc(x,y,r*.7,3.6,4.6);c.stroke();c.restore()}
function dbase(c,x,y,w,h,col,a=1,dmg=0){c.save();c.globalAlpha=a;const e=w*.2;
  c.fillStyle='rgba(23,22,15,.13)';c.beginPath();c.ellipse(x+4,y+h/2+12,w*.5,e*.7,0,0,7);c.fill();
  const g=c.createLinearGradient(x-w/2,0,x+w/2,0);g.addColorStop(0,mixh(col,'#ffffff',.4));g.addColorStop(1,col);
  c.fillStyle=g;c.beginPath();c.moveTo(x-w/2,y-h/2);c.lineTo(x-w/2,y+h/2);c.ellipse(x,y+h/2,w/2,e,0,Math.PI,0,true);c.lineTo(x+w/2,y-h/2);c.fill();
  c.strokeStyle=C.ink;c.lineWidth=5;c.beginPath();c.moveTo(x-w/2,y-h/2);c.lineTo(x-w/2,y+h/2);c.ellipse(x,y+h/2,w/2,e,0,Math.PI,0,true);c.lineTo(x+w/2,y-h/2);c.stroke();
  for(let k=1;k<3;k++){c.beginPath();c.ellipse(x,y-h/2+k*h/3,w/2,e,0,0,Math.PI);c.stroke()}
  c.fillStyle=mixh(col,'#ffffff',.55);c.beginPath();c.ellipse(x,y-h/2,w/2,e,0,0,7);c.fill();c.stroke();
  if(dmg>0){c.strokeStyle=C.coral;c.lineWidth=8;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(x-w*.1,y-h*.45);c.lineTo(x+w*.05,y-h*.2*dmg-h*.25*(1-dmg));c.lineTo(x-w*.08,y-h*.02*dmg);c.lineTo(x+w*.1,y+h*.28*dmg);c.stroke()}
  c.restore()}
function person(c,x,y,r,col,a=1){if(r<=0||a<=0)return;c.save();c.globalAlpha=a;c.fillStyle='rgba(23,22,15,.13)';c.beginPath();c.ellipse(x+2,y+r*1.9,r*.9,r*.2,0,0,7);c.fill();
  c.fillStyle=col;c.beginPath();c.ellipse(x,y+r*1.55,r*.95,r*.7,0,Math.PI,2*Math.PI);c.fill();c.strokeStyle=C.ink;c.lineWidth=4;c.stroke();
  circ(c,x,y,r*.62,'#f1d2b0');c.beginPath();c.arc(x,y,r*.62,0,7);c.stroke();c.fillStyle=C.ink;c.beginPath();c.arc(x,y-r*.1,r*.64,Math.PI*1.05,Math.PI*1.95);c.fill();c.restore()}
function clockF(c,x,y,r,t0,t1,a=1,hand=0){c.save();c.globalAlpha=a;c.fillStyle='rgba(23,22,15,.13)';c.beginPath();c.arc(x+5,y+9,r,0,7);c.fill();
  circ(c,x,y,r,C.paper);c.strokeStyle=C.ink;c.lineWidth=6;c.beginPath();c.arc(x,y,r,0,7);c.stroke();
  const an=h=>-Math.PI/2+h/12*Math.PI*2;c.fillStyle=C.butter;c.beginPath();c.moveTo(x,y);c.arc(x,y,r*.86,an(t0),an(t1));c.closePath();c.fill();
  for(let i=0;i<12;i++){const q=an(i);line(c,x+Math.cos(q)*r*.88,y+Math.sin(q)*r*.88,x+Math.cos(q)*r*.97,y+Math.sin(q)*r*.97,C.ink,4)}
  const hh=an(hand);line(c,x,y,x+Math.cos(hh)*r*.62,y+Math.sin(hh)*r*.62,C.ink,7);const mm=hand*12;line(c,x,y,x+Math.cos(mm)*r*.8,y+Math.sin(mm)*r*.8,C.ink,5);circ(c,x,y,r*.07,C.coral);c.restore()}
/* a fleet of servers with traffic that avoids dead ones */
function fleet(c,u,cx,cy,cols,rows,px,py,w,deadFn,src,flow,aa=1){
  const pts=[];for(let r=0;r<rows;r++)for(let k=0;k<cols;k++)pts.push([cx+(k-(cols-1)/2)*px,cy+(r-(rows-1)/2)*py]);
  const dd=pts.map((_,i)=>deadFn(i,u));const alive=[];dd.forEach((d,i)=>{if(d<.5)alive.push(i)});
  if(flow>0&&alive.length){const N=14;for(let j=0;j<N;j++){const ph=u*.9+j/N,q=mod(ph,1),tg=pts[alive[(j*5+Math.floor(ph))%alive.length]];
    const x=lerp(src[0],tg[0],eo(q)),y=lerp(src[1],tg[1]-w*.38,q);circ(c,x,y,9*(1-.4*q),C.peri);}}
  pts.forEach((p,i)=>srv(c,p[0],p[1],w,{dead:dd[i],t:u,a:aa}));return pts}

const SC=[];
/* ---------- 0 · HOOK ---------- */
SC[0]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'Netflix · Chaos Monkey');
  const tb=lt(1,'breaking'),tp=lt(1,'purpose'),tn=lt(0,'never');
  const ap=i=>eob(sm(.2+i*.05,.7+i*.05,u));
  const hit=tb+.45;
  const pts=[];for(let r=0;r<3;r++)for(let k=0;k<3;k++)pts.push([540+(k-1)*270,800+r*220]);
  const dead=(i,uu)=>i===4?sm(hit,hit+.5,uu):0;
  /* users source */
  monitor(c,540,560,150*eob(sm(.1,.6,u)),C.peri,1,u);
  const alive=pts.map((_,i)=>i).filter(i=>dead(i,u)<.5);
  if(u>.9)for(let j=0;j<12;j++){const ph=u*.9+j/12,q=mod(ph,1),tg=pts[alive[(j*5+Math.floor(ph))%alive.length]];circ(c,lerp(540,tg[0],eo(q)),lerp(640,tg[1]-70,q),9*(1-.4*q),C.peri)}
  pts.forEach((p,i)=>{const a=ap(i);if(a>0)srv(c,p[0],p[1],190*a,{dead:dead(i,u),t:u})});
  const sh=sm(tn,tn+.5,u)*(1-sm(tb-.2,tb+.1,u));
  if(sh>0){big(c,'never fail',540,1290,90,C.sage,'center',sh*.95)}
  /* mallet swing */
  if(u>tb-.5){const p=sm(tb-.5,hit,u),sw=u<hit?lerp(-.9,.35,eio(p)):lerp(.35,-.3,sm(hit,hit+.5,u));const al=1-sm(hit+.9,hit+1.3,u);
    mallet(c,pts[4][0]+170,pts[4][1]+120,-sw*.9+.2,260,al*sm(tb-.5,tb-.2,u));
    if(u>hit)ping(c,pts[4][0],pts[4][1],40,200,(u-hit)/.8,C.coral,8)}
  if(u>tp-.1){const s=eob(sm(tp-.1,tp+.3,u));c.save();c.translate(540,1290);c.scale(s,s);ser(c,'on purpose.',0,40,110,C.coral,'center');c.restore()}
  capK(c,u,0,'Servers that *never* fail.');capK(c,u,1,'So it *broke* them.')};

/* ---------- 1 · 2008 ---------- */
SC[1]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'Netflix · 2008');
  const t8=lt(2,'eight'),tc=lt(3,'corrupted'),td=lt(4,'days'),ts=lt(4,'shipped'),tcl=lt(5,'cloud');
  const yr=sm(.2,.7,u);if(yr>0&&u<tcl)big(c,'2008',540,520,200,C.ink,'center',yr*(1-sm(tcl-.3,tcl,u)));
  const dbp=eob(sm(t8+.3,t8+.8,u));
  const out=1-sm(tcl+.2,tcl+.7,u);
  /* data center building */
  const bx=300,by=870;
  if(dbp>0&&out>0){c.save();c.globalAlpha=out;
    c.fillStyle='rgba(23,22,15,.12)';rr(c,bx-190+5,by-150+10,380,300,18);c.fill();c.fillStyle=C.paper;rr(c,bx-190,by-150,380,300,18);c.fill();c.strokeStyle=C.ink;c.lineWidth=5;rr(c,bx-190,by-150,380,300,18);c.stroke();
    cap(c,'own data center',bx,by+190,C.ink,22,'center',.6);c.restore();
    const dm=sm(tc,tc+.6,u);dbase(c,bx-60,by-10,120*dbp,150*dbp,mixh(C.peri,C.coral,dm*.6),out,dm);
    for(let i=0;i<2;i++)srv(c,bx+90,by-70+i*120,100*dbp,{dead:i===0?dm:0,t:u,a:out})}
  /* conveyor with discs */
  const cy=1220;
  if(dbp>0){c.save();c.globalAlpha=out;c.fillStyle='rgba(23,22,15,.12)';rr(c,70,cy+54,940,20,10);c.fill();c.fillStyle=C.sand;rr(c,60,cy+40,940,22,11);c.fill();c.restore()}
  const halt=sm(td,td+.5,u);
  const off=120*Math.min(u,td+.5*sm(td,td+.5,u)*0+0)+60*Math.min(1,Math.max(0,u-td))*(1-halt);
  for(let i=0;i<8;i++){if(u<.6)continue;const x=70+mod(i*120+off,960);disc(c,x,cy,34,PAL[i%4],out*sm(.6,1,u))}
  const dd=sm(td,td+.3,u)*out;if(dd>0){const dn=1+Math.floor(sm(td,td+2.2,u)*3);cap(c,'day '+Math.min(dn,3)+'+',540,1350,C.coral,32,'center',dd*.9)}
  if(ts>0&&out>0)stamp(c,540,680,'NO SHIPPING',-.1,sm(ts-.2,ts+.1,u)*.95*out);
  /* cloud */
  const cl=eob(sm(tcl,tcl+.6,u));
  if(cl>0){cloud(c,540,780,2.1*cl,C.peri,1);const g=sm(tcl+.4,tcl+1,u);
    for(let i=0;i<6;i++){const p=eob(sm(tcl+.5+i*.08,tcl+.9+i*.08,u));srv(c,380+(i%3)*160,740+Math.floor(i/3)*110,90*p,{t:u})}
    cap(c,'move to the cloud',540,1100,C.ink,28,'center',.8*sm(tcl+.8,tcl+1.3,u));
    const ar=sm(tcl+.3,tcl+1,u);const pa=mkPath([[540,1000],[540,1180]]);cap(c,'AWS',540,1180,C.coral,34,'center',.9*ar)}
  capK(c,u,2,'A terrible *week.*');capK(c,u,3,'The database *corrupted.*');capK(c,u,4,'DVDs *stuck* for days.');capK(c,u,5,'Off to *the cloud.*')};

/* ---------- 2 · THE OBVIOUS FIX ---------- */
SC[2]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'The obvious plan');
  const t6=lt(6,'never'),th=lt(7,'hardware'),tst=lt(7,'staging'),tcl=lt(8,'cloud'),tc=lt(8,'come'),tb=lt(9,'break');
  const A=1-sm(tcl-.35,tcl-.05,u);
  if(A>0){
    const p=eob(sm(.3,.8,u));
    /* shield + sturdy server */
    srv(c,540,760,300*p,{col:C.paper,t:u,a:A});
    if(p>.5){c.save();c.globalAlpha=A*sm(t6,t6+.4,u);c.translate(540,760);c.fillStyle=C.sage;c.strokeStyle=C.ink;c.lineWidth=6;c.beginPath();c.moveTo(0,-190);c.quadraticCurveTo(160,-170,170,-90);c.quadraticCurveTo(160,60,0,120);c.quadraticCurveTo(-160,60,-170,-90);c.quadraticCurveTo(-160,-170,0,-190);c.closePath();c.globalAlpha=A*sm(t6,t6+.4,u)*.25;c.fill();c.globalAlpha=A*sm(t6,t6+.4,u);c.stroke();c.restore();
      c.save();c.globalAlpha=A*sm(t6,t6+.4,u);c.strokeStyle=C.sage;c.lineWidth=14;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(500,740);c.lineTo(535,780);c.lineTo(600,700);c.stroke();c.restore()}
    /* staging box */
    const sp=eob(sm(tst-.2,tst+.4,u));
    if(sp>0){c.save();c.globalAlpha=A;c.translate(540,1130);c.scale(sp,sp);
      c.fillStyle='rgba(23,22,15,.12)';rr(c,-330+5,-110+10,660,220,24);c.fill();c.fillStyle=mixh(C.peri,'#ffffff',.8);rr(c,-330,-110,660,220,24);c.fill();c.setLineDash([16,12]);c.strokeStyle=C.peri;c.lineWidth=5;rr(c,-330,-110,660,220,24);c.stroke();c.setLineDash([]);
      cap(c,'staging',-290,-62,C.peri,24,'left');
      for(let i=0;i<4;i++)srv(c,-225+i*150,20,110,{t:u});
      c.restore();
      const ck=sm(tst+.3,tst+.8,u);c.save();c.globalAlpha=A*ck;c.strokeStyle=C.sage;c.lineWidth=12;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(740,1050);c.lineTo(765,1078);c.lineTo(810,1020);c.stroke();c.restore()}
    cap(c,'better hardware',540,1010,C.ink,24,'center',.6*sm(th,th+.4,u)*A)}
  /* cloud: machines come and go */
  const B1=sm(tcl-.1,tcl+.4,u);
  if(B1>0){cloud(c,540,560,1.3*eob(B1),C.sand,1);
    const deadF=(i,uu)=>{if(uu<tc)return 0;const ph=mod(uu*.8+i*1.7,3.3);return ph>2.3?1:(ph>2.2?sm(2.2,2.3,ph):0)};
    fleet(c,u,540,1000,3,3,260,200,190,(i,uu)=>{if(uu<tc)return 0;const n=uu<tb?.9:1.5;const ph=mod(uu*n+i*1.13,3);return sm(1.9,2.0,ph)*(1-sm(2.6,2.7,ph))},[540,640],u>tc?1:0,B1)}
  const wr=sm(tb-.2,tb+.2,u);
  if(wr>0){for(let i=0;i<5;i++){const x=150+i*195,y=1330-((i%2)*30);const p=eob(sm(tb-.1+i*.12,tb+.3+i*.12,u));if(p>0){c.save();c.translate(x,y);c.scale(p,p);c.fillStyle=C.butter;c.strokeStyle=C.ink;c.lineWidth=5;c.lineJoin='round';c.beginPath();c.moveTo(0,-34);c.lineTo(38,30);c.lineTo(-38,30);c.closePath();c.fill();c.stroke();big(c,'!',0,22,44,C.ink,'center');c.restore()}}}
  capK(c,u,6,'The *obvious* fix.');capK(c,u,7,'Better hardware. *Staging.*');capK(c,u,8,'Machines *come and go.*');capK(c,u,9,'Something *always* breaks.')};

/* ---------- 3 · THE FLIP ---------- */
SC[3]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'The flip');
  const tf=lt(10,'flipped'),tw=lt(11,'will'),tm=lt(12,'chaos'),tk=lt(13,'kills'),ts=lt(14,'survive');
  const hit=tk+.5,hit2=ts+.2;
  /* flip card: never fail -> will fail */
  const fp=sm(tf-.1,tf+.9,u),fo=1-sm(tm-.5,tm-.1,u);
  if(fo>0){const sx=Math.cos(fp*Math.PI);const face=fp<.5;c.save();c.globalAlpha=fo;c.translate(540,640);c.scale(Math.abs(sx)*eob(sm(.2,.7,u)),eob(sm(.2,.7,u)));
    c.fillStyle='rgba(23,22,15,.12)';rr(c,-300+6,-110+12,600,220,28);c.fill();c.fillStyle=face?C.paper:C.coral;rr(c,-300,-110,600,220,28);c.fill();c.strokeStyle=C.ink;c.lineWidth=6;rr(c,-300,-110,600,220,28);c.stroke();
    big(c,face?'never fail':'will fail',0,26,100,face?C.ink:C.cream,'center');c.restore()}
  /* monkey */
  const mp=eob(sm(tm-.1,tm+.5,u));
  if(mp>0){const bob=Math.sin(u*5)*5;monkey(c,200,610+bob,100*mp,1,{grin:1,angry:1});
    cap(c,'Chaos Monkey',200,770,C.ink,24,'center',.8*sm(tm+.2,tm+.7,u))}
  /* production fleet */
  const pf=eob(sm(tm+.3,tm+.9,u));
  const pts=[];for(let r=0;r<3;r++)for(let k=0;k<3;k++)pts.push([540+(k-1)*240+60,850+r*170]);
  const deadF=(i,uu)=>{if(i===4)return sm(hit,hit+.4,uu);if(i===1)return sm(hit2,hit2+.4,uu)};
  if(pf>0){const al=pf;const dd=pts.map((_,i)=>deadF(i,u)||0);const alive=pts.map((_,i)=>i).filter(i=>dd[i]<.5);
    c.save();c.globalAlpha=al;c.setLineDash([14,12]);c.strokeStyle=C.coral;c.lineWidth=4;rr(c,260,730,680,420,26);c.stroke();c.setLineDash([]);c.restore();
    cap(c,'production',W/2+60,1190,C.coral,22,'center',.85*al);
    if(u>tm+.8)for(let j=0;j<14;j++){const ph=u*.9+j/14,q=mod(ph,1),tg=pts[alive[(j*5+Math.floor(ph))%alive.length]];circ(c,lerp(880,tg[0],eo(q)),lerp(730,tg[1]-60,q),9*(1-.4*q),C.peri)}
    pts.forEach((p,i)=>srv(c,p[0],p[1],150*al,{dead:dd[i],t:u}));
    monitor(c,880,640,110*al,C.peri,1,u)}
  /* mallet: monkey swings */
  if(u>tk-.6){const al=sm(tk-.6,tk-.3,u)*(1-sm(hit2+.8,hit2+1.2,u));
    const swing=(t0,h)=>sm(t0,h,u);
    let rot=lerp(-1.1,.5,eio(swing(tk-.5,hit)));if(u>hit)rot=lerp(.5,-.4,sm(hit,hit+.5,u));
    if(u>ts-.3){rot=lerp(-.4,-1.1,sm(ts-.3,ts,u));if(u>ts)rot=lerp(-1.1,.5,eio(sm(ts,hit2,u)));if(u>hit2)rot=lerp(.5,-.4,sm(hit2,hit2+.5,u))}
    const tx=u<ts-.3?pts[4][0]:pts[1][0],ty=u<ts-.3?pts[4][1]:pts[1][1];
    mallet(c,tx+150,ty+100,-rot*.9+.1,230,al);
    ping(c,pts[4][0],pts[4][1],40,190,(u-hit)/.8,C.coral,8);ping(c,pts[1][0],pts[1][1],40,190,(u-hit2)/.8,C.coral,8)}
  if(u>ts+.9){cap(c,'traffic re-routes · users never notice',W/2,1290,C.sage,24,'center',.95*sm(ts+.9,ts+1.4,u))}
  capK(c,u,10,'Netflix *flipped* it.');capK(c,u,11,'Servers *will* fail.');capK(c,u,12,'Meet *Chaos Monkey.*');capK(c,u,13,'It kills *live* servers.');capK(c,u,14,'Services *must survive.*')};

/* ---------- 4 · THE CATCH ---------- */
SC[4]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'The catch');
  const ts=lt(15,'scary'),tf=lt(16,'fallbacks'),tm=lt(16,'monitoring'),tb=lt(17,'business'),td=lt(18,'desks'),tr=lt(18,'respond');
  /* heartbeat band, big then small */
  const sh=sm(tf-.3,tf+.3,u),yy=lerp(780,480,eo(sh)),amp=lerp(150,70,eo(sh));
  const ea=sm(.2,.6,u);
  if(ea>0){c.save();c.globalAlpha=ea;
    const scary=sm(ts-.1,ts+.5,u)*(1-sm(tf-.4,tf,u));
    ecg(c,70,1010,yy,amp,u,mixh(C.sage,C.coral,scary),9,{noise:scary*14,sp:260+scary*260,per:300-scary*90});c.restore()}
  if(ts>0)cap(c,'is the system ok?',W/2,yy+amp+80,C.coral,26,'center',.85*sm(ts,ts+.4,u)*(1-sm(tf-.4,tf,u)));
  /* fallbacks + monitoring */
  const A=sm(tf-.1,tf+.5,u)*(1-sm(tb-.35,tb-.05,u));
  if(A>0){const p=eob(sm(tf-.1,tf+.5,u));
    c.save();c.globalAlpha=A;c.translate(300,1020);c.scale(p,p);srv(c,-30,-10,210,{t:u});srv(c,60,70,210,{t:u,col:mixh(C.butter,'#ffffff',.5)});cap(c,'spare · fallback',10,200,C.ink,22,'center',.7);c.restore();
    const mp=eob(sm(tm-.1,tm+.5,u));
    c.save();c.globalAlpha=A;c.translate(780,1020);c.scale(mp,mp);
    c.fillStyle='rgba(23,22,15,.13)';rr(c,-190+5,-130+10,380,260,22);c.fill();c.fillStyle=C.ink;rr(c,-190,-130,380,260,22);c.fill();
    const pa=[[-160,60],[-110,20],[-70,40],[-20,-30],[30,10],[80,-50],[150,-20]];c.strokeStyle=C.sage;c.lineWidth=7;c.lineCap='round';c.lineJoin='round';c.beginPath();pa.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();
    circ(c,150,-20,10,C.butter);cap(c,'monitoring',0,-96,C.cream,20,'center',.8);c.restore()}
  /* clock */
  const B=sm(tb-.2,tb+.4,u);
  const cp=eio(sm(td-.4,td+.3,u));
  if(B>0){const cx=lerp(540,260,cp),cy=lerp(1020,1060,cp),r=lerp(230,150,cp);const hand=lerp(7.5,16.5,sm(tb,tb+1.8,u));
    clockF(c,cx,cy,r,9,17,eob(B),hand);cap(c,'9 to 5',cx,cy+r+60,C.ink,26,'center',.8*B)}
  /* engineers at desks */
  const dk=eob(sm(td-.1,td+.5,u));
  if(dk>0){for(let i=0;i<3;i++){const x=520+i*190,y=1010;const p=eob(sm(td+i*.1,td+.5+i*.1,u));
      monitor(c,x,y+70,150*p,C.sand,1,u);person(c,x,y-70,42*p,PAL[i+1])}
    const al=sm(tr,tr+.4,u);if(al>0){for(let i=0;i<3;i++){const x=520+i*190;ping(c,x,940,40,110,mod((u-tr)*1.2-i*.15,1.3)/1.3,C.sage,5)}
      cap(c,'someone is there',710,1230,C.sage,24,'center',.95*al)}}
  capK(c,u,15,'Yes, it\'s *scary.*');capK(c,u,16,'Fallbacks. *Monitoring.*');capK(c,u,17,'Only *business hours.*');capK(c,u,18,'People *on hand.*')};

/* ---------- 5 · TODAY ---------- */
SC[5]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'Today');
  const ta=lt(19,'army'),tc=lt(20,'chaos'),te=lt(20,'engineering'),tm=lt(21,'many'),tp=lt(21,'purpose');
  const mk=[[FUR,'kill servers'],['#8a8f9e','add delay'],['#6e5a46','take down a zone']];
  mk.forEach((m,i)=>{const p=eob(sm(ta-.1+i*.18,ta+.4+i*.18,u));if(p>0){const x=190+i*350;monkey(c,x,600+Math.sin(u*4+i)*4,95*p,1,{fur:m[0],grin:1});cap(c,m[1],x,770,C.ink,20,'center',.7*p)}});
  cap(c,'the simian army',W/2,430,C.coral,30,'center',.9*sm(ta,ta+.4,u));
  /* experiment loop */
  const st=['guess','break it','learn'];
  st.forEach((s,i)=>{const t0=tc+.1+i*.35;const p=eob(sm(t0,t0+.4,u));if(p>0){const x=190+i*350;c.save();c.translate(x,950);c.scale(p,p);pill(c,0,0,290,90,[C.peri,C.coral,C.sage][i]);big(c,s,0,16,44,C.cream,'center');c.restore();
    if(i<2){const a=sm(t0+.3,t0+.6,u);line(c,x+150,950,x+195*a,950,C.ink,6)}}});
  cap(c,'the discipline',W/2,1070,C.ink,22,'center',.6*sm(te,te+.4,u));
  /* companies */
  for(let i=0;i<12;i++){const x=150+(i%6)*156,y=1190+Math.floor(i/6)*120;const p=eob(sm(tm+i*.06,tm+.35+i*.06,u));if(p>0){tile(c,x,y,92*p,PAL[(i*3)%4],1,0);
      const lit=sm(tp-.2+i*.03,tp+.2+i*.03,u);if(lit>0)circ(c,x,y,14*lit,C.cream)}}
  capK(c,u,19,'The *Simian Army.*');capK(c,u,20,'*Chaos* engineering.');capK(c,u,21,'Failure tests, *on purpose.*')};

/* ---------- 6 · LESSON + TITLE ---------- */
const OFF=document.createElement('canvas');OFF.width=W;OFF.height=H;const oc=OFF.getContext('2d');
function hero6(c,u){eyebrow(c,u,'The lesson');
  const tf=lt(22,'anyway'),tm=lt(23,'moment');
  const sh=sm(.3,.8,u);
  ecg(c,70,1010,760,130*sh,u,C.sage,9,{per:320,flatFrom:1e9});
  /* surprise dips */
  const dip=mod(u*.5,1)<.12?1:0;
  const wa=sm(tf-.2,tf+.3,u);if(wa>0){for(let i=0;i<3;i++){const x=240+i*300;const p=mod(u*.6+i*.33,1);const a=sm(0,.1,p)*(1-sm(.5,.9,p));c.save();c.globalAlpha=a*wa;c.fillStyle=C.coral;circ(c,x,990,26,C.coral);big(c,'!',x,1005,44,C.cream,'center');c.restore()}
    cap(c,'it will happen anyway',W/2,1120,C.coral,28,'center',.9*wa)}
  const mp=eob(sm(tm-.2,tm+.4,u));if(mp>0){c.save();c.translate(W/2,1230);c.scale(mp,mp);pill(c,0,0,560,84,C.ink);cap(c,'you pick the time',0,10,C.cream,26,'center');c.restore();
    mallet(c,W/2+330,1290,-.2+Math.sin(u*4)*.08,170,mp)}}
SC[6]=(c,u)=>{bgFill(c,C.bg);
  const hf=1-sm(le(23)+.15,le(23)+.6,u);
  if(hf>=1)hero6(c,u);else if(hf>0){oc.clearRect(0,0,W,H);hero6(oc,u);c.save();c.globalAlpha=hf;c.drawImage(OFF,0,0);c.restore()}
  const t24=lt(24,'break')-.1,tp=sm(t24,t24+.5,u);
  if(tp>0){const e=eob(tp);c.save();c.translate(W/2,0);c.scale(e,e);
    big(c,'Break it',0,860,200,C.ink,'center',Math.min(1,tp*1.6));ser(c,'on purpose.',0,1130,200,C.coral,'center',Math.min(1,tp*1.6));c.restore();
    cap(c,'netflix chaos monkey · in plain motion',W/2,1260,C.ink,24,'center',.5*sm(t24+.9,t24+1.5,u))}
  if(u>lt(24,'purpose')-.05){ping(c,W/2,1050,80,640,(u-lt(24,'purpose'))/1.1,C.coral,10)}
  capK(c,u,22,'It *will* happen.');capK(c,u,23,'*You* pick the moment.')};
