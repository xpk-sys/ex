function pill(c,x,y,w,h,col,a=1){c.save();c.globalAlpha=a;c.fillStyle='rgba(23,22,15,.14)';rr(c,x-w/2+4,y-h/2+8,w,h,h/2);c.fill();c.fillStyle=col;rr(c,x-w/2,y-h/2,w,h,h/2);c.fill();c.restore()}
function stamp(c,x,y,s,rot,a,col=C.coral){if(a<=0)return;c.save();c.translate(x,y);c.rotate(rot);c.globalAlpha=a;c.strokeStyle=col;c.lineWidth=10;rr(c,-215,-54,430,108,18);c.stroke();c.lineWidth=3;rr(c,-201,-40,402,80,12);c.stroke();big(c,s,0,22,62,col,'center',a);c.restore()}
/* ===== Bloom vocabulary ===== */
const R=(i,k=0)=>{const s=Math.sin(i*127.1+k*311.7)*43758.5453;return s-Math.floor(s)};
const HW={cat:[3,12,25],dog:[7,18,29],fox:[3,18,22],zebra:[5,12,30],emu:[3,18,25]};
const HC=[C.peri,C.butter,C.sage];
const WCOL={cat:C.coral,dog:C.peri,fox:C.butter};
const BIT=(i,y0)=>[540+((i%16)-7.5)*62,y0+Math.floor(i/16)*66];
function cell(c,x,y,amt,o={}){const s=o.s||52;c.save();c.translate(x,y);
  c.fillStyle='rgba(23,22,15,.12)';rr(c,-s/2+2,-s/2+6,s,s,s*.22);c.fill();
  const col=mixh(mixh(C.sand,'#ffffff',.45),C.coral,amt);
  if(amt>.05)glow(c,0,0,s*1.1,C.coral,.35*amt);
  c.fillStyle=col;rr(c,-s/2,-s/2,s,s,s*.22);c.fill();
  c.strokeStyle=o.ring||(amt>.5?C.ink:'rgba(23,22,15,.35)');c.lineWidth=o.ring?6:3;rr(c,-s/2,-s/2,s,s,s*.22);c.stroke();
  if(amt>.5){c.fillStyle='rgba(255,255,255,.9)';c.font='800 22px "Inter Tight"';c.textAlign='center';c.fillText('1',0,8)}
  c.restore()}
function bitRow(c,y0,amt,o={}){const a=o.a===undefined?1:o.a;if(a<=0)return;c.save();c.globalAlpha=a;
  for(let i=0;i<32;i++){const[x,y]=BIT(i,y0);const pp=o.pop?eob(sm(o.pop+i*.025,o.pop+.3+i*.025,o.u)):1;if(pp<=0)continue;
    c.save();c.translate(x,y);c.scale(pp,pp);cell(c,0,0,amt(i),{ring:o.ring&&o.ring(i)});c.restore()}c.restore()}
function chip(c,x,y,w,txt,col,a=1,tc=C.ink){if(a<=0)return;c.save();c.globalAlpha=a;c.fillStyle='rgba(23,22,15,.14)';rr(c,x-w/2+3,y-34+8,w,68,34);c.fill();
  c.fillStyle=col;rr(c,x-w/2,y-34,w,68,34);c.fill();c.strokeStyle=C.ink;c.lineWidth=4;rr(c,x-w/2,y-34,w,68,34);c.stroke();
  c.fillStyle=tc;c.font='800 34px "Inter Tight"';c.textAlign='center';c.fillText(txt,x,y+12);c.restore()}
/* three hash lines from (x,y) down to bits of word at row y0; p0 start time, returns nothing */
function chute(c,x,y,word,y0,u,p0,dur=.9,a=1){HW[word].forEach((b,j)=>{const[bx,by]=BIT(b,y0);const p=clamp((u-p0-j*.18)/dur,0,1);if(p<=0)return;
  const e=eio(p),cx=(x+bx)/2+(j-1)*70,cy=(y+by)/2-40;c.save();c.globalAlpha=a;c.strokeStyle=HC[j];c.lineWidth=7;c.lineCap='round';c.beginPath();
  const N=24;for(let n=0;n<=N*e;n++){const q=n/N;const px=(1-q)*(1-q)*x+2*q*(1-q)*cx+q*q*bx,py=(1-q)*(1-q)*(y+34)+2*q*(1-q)*cy+q*q*(by-30);n?c.lineTo(px,py):c.moveTo(px,py)}c.stroke();
  const q=e,px=(1-q)*(1-q)*x+2*q*(1-q)*cx+q*q*bx,py=(1-q)*(1-q)*(y+34)+2*q*(1-q)*cy+q*q*(by-30);circ(c,px,py,11,HC[j]);
  c.fillStyle=HC[j];c.strokeStyle=C.ink;c.lineWidth=3;c.beginPath();c.arc(x+(j-1)*46,y+58,17,0,7);c.fill();c.stroke();
  c.fillStyle=C.ink;c.font='800 16px "Inter Tight"';c.textAlign='center';c.fillText('h'+(j+1),x+(j-1)*46,y+64);c.restore()})}
function disk(c,x,y,w,col,a=1){if(a<=0)return;c.save();c.globalAlpha=a;const h=w*.62,e=w*.17;
  c.fillStyle='rgba(23,22,15,.13)';c.beginPath();c.ellipse(x+4,y+h/2+10,w/2,e,0,0,7);c.fill();
  c.fillStyle=col;c.beginPath();c.moveTo(x-w/2,y-h/2);c.lineTo(x-w/2,y+h/2);c.ellipse(x,y+h/2,w/2,e,0,Math.PI,0,true);c.lineTo(x+w/2,y-h/2);c.fill();
  c.strokeStyle=C.ink;c.lineWidth=5;c.beginPath();c.moveTo(x-w/2,y-h/2);c.lineTo(x-w/2,y+h/2);c.ellipse(x,y+h/2,w/2,e,0,Math.PI,0,true);c.lineTo(x+w/2,y-h/2);c.stroke();
  c.fillStyle=mixh(col,'#ffffff',.5);c.beginPath();c.ellipse(x,y-h/2,w/2,e,0,0,7);c.fill();c.stroke();
  c.beginPath();c.ellipse(x,y,w/2,e,0,0,Math.PI);c.lineWidth=3;c.globalAlpha=a*.4;c.stroke();c.restore()}
function clock(c,x,y,r,t,a=1){if(a<=0)return;c.save();c.globalAlpha=a;circ(c,x,y,r,C.paper);c.strokeStyle=C.ink;c.lineWidth=5;c.beginPath();c.arc(x,y,r,0,7);c.stroke();
  line(c,x,y,x+Math.sin(t*2)*r*.7,y-Math.cos(t*2)*r*.7,C.coral,5);line(c,x,y,x+Math.sin(t*.25)*r*.45,y-Math.cos(t*.25)*r*.45,C.ink,6);c.restore()}
function shield(c,x,y,w,col,a=1){if(a<=0)return;c.save();c.globalAlpha=a;const h=w*1.15;c.translate(x,y);
  c.fillStyle='rgba(23,22,15,.13)';c.beginPath();c.moveTo(-w/2+4,-h/2+10);c.lineTo(w/2+4,-h/2+10);c.lineTo(w/2+4,h*.1+10);c.quadraticCurveTo(w/2,h*.38,4,h/2+10);c.quadraticCurveTo(-w/2,h*.38,-w/2+4,h*.1+10);c.fill();
  c.fillStyle=col;c.strokeStyle=C.ink;c.lineWidth=5;c.lineJoin='round';c.beginPath();c.moveTo(-w/2,-h/2);c.lineTo(w/2,-h/2);c.lineTo(w/2,h*.1);c.quadraticCurveTo(w/2,h*.38,0,h/2);c.quadraticCurveTo(-w/2,h*.38,-w/2,h*.1);c.closePath();c.fill();c.stroke();
  c.fillStyle=C.ink;c.font='800 '+(w*.5)+'px "Inter Tight"';c.textAlign='center';c.fillText('!',0,w*.17);c.restore()}
function bouncer(c,x,y,s,a=1,mood=0){if(a<=0)return;c.save();c.globalAlpha=a;c.translate(x,y);c.scale(s,s);
  c.fillStyle='rgba(23,22,15,.14)';c.beginPath();c.ellipse(6,150,95,16,0,0,7);c.fill();
  c.fillStyle=C.ink;rr(c,-80,0,160,150,40);c.fill();
  c.fillStyle=C.cream;c.beginPath();c.moveTo(-18,2);c.lineTo(18,2);c.lineTo(0,50);c.closePath();c.fill();
  c.fillStyle=C.coral;c.beginPath();c.moveTo(-8,14);c.lineTo(8,14);c.lineTo(11,60);c.lineTo(0,74);c.lineTo(-11,60);c.closePath();c.fill();
  c.fillStyle='#2b2a22';rr(c,-92,52,184,44,22);c.fill();c.fillStyle='#3a392f';rr(c,-60,60,120,22,11);c.fill();
  circ(c,0,-52,56,'#e8b88a');c.strokeStyle=C.ink;c.lineWidth=5;c.beginPath();c.arc(0,-52,56,0,7);c.stroke();
  c.fillStyle=C.ink;rr(c,-46,-70,92,26,12);c.fill();rr(c,-4,-62,8,8,2);c.fill();
  c.strokeStyle=C.ink;c.lineWidth=6;c.lineCap='round';c.beginPath();if(mood<0){c.moveTo(-18,-20);c.lineTo(18,-20)}else{c.moveTo(-16,-22);c.quadraticCurveTo(0,-8,16,-22)}c.stroke();
  c.fillStyle=C.ink;c.beginPath();c.moveTo(-58,-84);c.quadraticCurveTo(0,-132,58,-84);c.lineTo(50,-70);c.quadraticCurveTo(0,-100,-50,-70);c.closePath();c.fill();c.restore()}
function bubble(c,x,y,w,txt,col,a=1,tc=C.ink){if(a<=0)return;c.save();c.globalAlpha=a;c.translate(x,y);
  c.fillStyle='rgba(23,22,15,.14)';rr(c,-w/2+4,-40+8,w,80,40);c.fill();
  c.fillStyle=col;c.strokeStyle=C.ink;c.lineWidth=5;c.lineJoin='round';rr(c,-w/2,-40,w,80,40);c.fill();c.stroke();
  c.beginPath();c.moveTo(-14,38);c.lineTo(8,70);c.lineTo(20,38);c.closePath();c.fill();c.stroke();c.fillStyle=col;c.fillRect(-12,34,30,8);
  c.fillStyle=tc;c.font='800 44px "Inter Tight"';c.textAlign='center';c.fillText(txt,0,15);c.restore()}
function xmark(c,x,y,r,a=1){if(a<=0)return;line(c,x-r,y-r,x+r,y+r,C.coral,10*a);line(c,x+r,y-r,x-r,y+r,C.coral,10*a)}
function lbl(c,s,x,y,u,t0,col=C.ink,size=22,al='center',a=.6){cap(c,s,x,y,col,size,al,a*sm(t0,t0+.4,u))}
const bitsOf=(words,i)=>words.some(w=>HW[w].includes(i))?1:0;

/* ================= SCENES ================= */
const SC=[];
/* ---- 0 HOOK ---- */
SC[0]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'The Bloom filter · 1970');
  const t0=lt(0,'username'),n=Math.floor(sm(t0-.3,t0+.9,u)*9),nm='sunny_fox'.slice(0,n);
  const fa=eob(sm(.2,.7,u));
  c.save();c.translate(540,600);c.scale(fa,fa);pill(c,0,0,760,120,C.paper);c.strokeStyle=C.ink;c.lineWidth=4;rr(c,-380,-60,760,120,60);c.stroke();
  big(c,nm+(Math.floor(u*2.5)%2&&n<9?'|':''),-330,18,56,C.ink,'left');c.restore();
  const tk=lt(0,'taken'),sp=u>tk?0:1;
  if(sp&&fa>.9)for(let j=0;j<3;j++)circ(c,270+j*36,600,8,mixh(C.sand,C.coral,(Math.sin(u*9-j)+1)/2));
  const bd=eob(sm(tk+.1,tk+.5,u));if(bd>0){c.save();c.translate(800,600);c.scale(bd,bd);pill(c,0,0,220,70,C.coral);big(c,'TAKEN',0,16,42,C.cream,'center');c.restore()}
  /* list of names */
  const tm=lt(1,'millions'),la=eo(sm(tm-.3,tm+.4,u))*(1-sm(lt(2,'no')-.1,lt(2,'no')+.5,u));
  if(la>0){c.save();c.globalAlpha=la;c.fillStyle='rgba(23,22,15,.10)';rr(c,94,812,900,420,30);c.fill();c.fillStyle='rgba(255,250,240,.9)';rr(c,90,806,900,420,30);c.fill();c.strokeStyle='rgba(23,22,15,.28)';c.lineWidth=3;rr(c,90,806,900,420,30);c.stroke();
    c.save();rr(c,90,806,900,420,30);c.clip();const sc=(u*180+u*u*60);
    for(let i=-1;i<12;i++){const k=Math.floor(sc/64)+i,y=806+i*64-(sc%64)+40;const w=160+R(k)*420;c.fillStyle=mixh(C.sand,PAL[k&3],.25);rr(c,130,y,w,32,16);c.fill();c.fillStyle='rgba(23,22,15,.12)';rr(c,130+w+20,y+8,60+R(k,2)*100,16,8);c.fill()}
    c.restore();c.restore();
    const cnt=Math.round(sm(tm,tm+1.6,u)*38e6);big(c,cnt.toLocaleString('en-US'),540,1305,66,C.coral,'center',la*sm(tm-.1,tm+.3,u));cap(c,'names',540,1350,C.ink,22,'center',.5*la)}
  const tn=lt(2,'no'),ba=1-0;
  if(u>tn-.1){const p=eob(sm(tn,tn+.5,u));const am=i=>[3,12,18,25,29,7,22].includes(i)?1:0;
    c.save();c.translate(0,0);bitRow(c,1000,am,{u,pop:tn,a:p});c.restore();lbl(c,'just a row of bits',540,1170,u,tn+.6,C.coral,28,'center',.9)}
  capK(c,u,0,'Is this name *taken?*');capK(c,u,1,'Millions of names. *Instantly.*');capK(c,u,2,'And *no list.*')};

/* ---- 1 THE PROBLEM ---- */
SC[1]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'The problem');
  const t1=lt(3,'nineteen'),t2=lt(4,'slow'),t3=lt(5,'hash'),t4=lt(6,'billion');
  const ya=sm(t1-.2,t1+.4,u)*(1-sm(t2-.5,t2,u));
  if(ya>0){big(c,'1970',W/2,440,220,C.ink,'center',ya);cap(c,'Burton Bloom',W/2,510,C.coral,30,'center',.9*ya*sm(lt(3,'burton'),lt(3,'burton')+.4,u))}
  /* huge set cloud */
  const ca=sm(t1+.3,t1+.9,u)*(1-sm(t2-.5,t2,u));
  if(ca>0){for(let i=0;i<150;i++){const a=R(i)*7,r=Math.sqrt(R(i,3));const p=eob(sm(t1+.4+i*.006,t1+.9+i*.006,u));circ(c,540+Math.cos(a)*r*400,930+Math.sin(a)*r*210,(5+R(i,5)*9)*p*ca,mixh(PAL[i&3],C.bg,.1))}
    cap(c,'a huge set of things',540,1250,C.ink,26,'center',.7*ca)}
  /* slow disk trip */
  const ma=eob(sm(t2-.5,t2+.1,u))*(1-sm(t3+.2,t3+.7,u));
  const da=eob(sm(t2-.5,t2+.1,u))*(1-sm(t3-.2,t3+.4,u));
  if(ma>0){monitor(c,540,640,200*ma,C.peri,1,u);disk(c,540,1100,260*da,C.sand,da);
    const per=2.6,ph=mod(u-t2,per)/per;
    if(u>t2){const q=ph<.5?ph*2:2-ph*2;const y=lerp(780,980,eio(q));circ(c,500,y,13,C.coral);circ(c,580,lerp(780,980,eio(q))+0,0,C.coral);
      c.save();c.globalAlpha=.55;c.setLineDash([8,14]);c.strokeStyle=C.ink;c.lineWidth=4;c.beginPath();c.moveTo(540,780);c.lineTo(540,960);c.stroke();c.restore()}
    clock(c,810,1020,56,(u-t2)*1.1,.95*da*sm(t2+.2,t2+.6,u));lbl(c,'slow',810,1118,u,t2+.5,C.coral,24,'center',.95*da)}
  /* memory box with tiles */
  const mb=eob(sm(t3-.1,t3+.5,u));
  if(mb>0){const over=sm(t4,t4+1.6,u),sh=Math.sin(u*40)*5*sm(t4+.8,t4+1.2,u)*(1-sm(t4+1.8,t4+2.2,u));
    c.save();c.translate(540+sh,1040);c.scale(mb,mb);c.fillStyle='rgba(23,22,15,.12)';rr(c,-396,-166,800,340,24);c.fill();
    c.fillStyle=mixh(C.paper,C.coral,.18*over);rr(c,-400,-170,800,340,24);c.fill();c.strokeStyle=C.ink;c.lineWidth=5;rr(c,-400,-170,800,340,24);c.stroke();
    const nT=Math.floor(sm(t3+.2,t3+2.2,u)*50);
    for(let i=0;i<Math.min(50,nT);i++){const x=-340+(i%10)*76,y=-125+Math.floor(i/10)*60;const p=eob(sm(t3+.2+i*.04,t3+.5+i*.04,u));tile(c,x,y,52*p,PAL[(i+Math.floor(i/10))&3],1,0)}
    c.restore();
    lbl(c,'memory (RAM)',540,1250,u,t3+.5,C.ink,22,'center',.6);
    /* spill */
    for(let i=0;i<40;i++){const t0=t4+.2+i*.06;const p=(u-t0)/1.2;if(p<=0)continue;const side=i%2?1:-1,x=540+side*(400+Math.min(1,p)*(30+R(i)*90)),y=lerp(960+R(i,2)*200,1360,p*p);tile(c,x,Math.min(y,1380),50,PAL[i&3],1-sm(.85,1,p),side*p*2)}
    stamp(c,540,780,'WON\'T FIT',-.1,sm(t4+1.2,t4+1.5,u)*.95)}
  capK(c,u,3,'A *1970* memory problem.');capK(c,u,4,'A slow trip *to disk.*');capK(c,u,5,'Keep *everything* in memory?');capK(c,u,6,'A billion *won\'t fit.*')};

/* ---- 2 THE TRICK: ADD ---- */
SC[2]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'The trick · adding');
  const t7=lt(7,'kept'),t8=lt(8,'row'),t9=lt(9,'hash'),t9b=lt(9,'add'),t10=lt(10,'picks'),t10s=lt(10,'switch'),t10e=lt(10,'on');
  /* crossed-out items */
  const xa=sm(.3,.7,u)*(1-sm(t8-.1,t8+.4,u));
  if(xa>0){['cat','dog','fox'].forEach((w,i)=>{const p=eob(sm(.3+i*.12,.7+i*.12,u));chip(c,540+(i-1)*250,600,200*p,w,WCOL[w],xa,i===1?C.cream:C.ink)});
    const k=sm(t7,t7+.5,u);xmark(c,540,600,170*k,xa*k);lbl(c,'no items stored',540,720,u,t7,C.coral,26,'center',.9*xa)}
  const Y0=1000;
  const catOn=sm(t10s,t10s+.3,u),dogOn=sm(lt(10,'those'),lt(10,'those')+.3,u);
  const am=i=>Math.max(HW.cat.includes(i)?eob(sm(t10s+.9+HW.cat.indexOf(i)*.15,t10s+1.2+HW.cat.indexOf(i)*.15,u)):0,0);
  const am2=i=>Math.max(am(i),HW.dog.includes(i)?sm(t10e+.9+HW.dog.indexOf(i)*.15,t10e+1.2+HW.dog.indexOf(i)*.15,u):0);
  bitRow(c,Y0,am2,{u,pop:t8-.1,a:1,ring:i=>(u>t10&&u<t10s+.9&&HW.cat.includes(i))?C.peri:null});
  lbl(c,'32 bits · all zero',540,1190,u,t8+.8,C.ink,22,'center',.6*(1-sm(t9,t9+.4,u)));
  /* cat falls */
  const cp=eob(sm(t9-.4,t9+.2,u));
  if(cp>0&&u<t10s+.9){const dy=lerp(-120,0,cp);chip(c,540,520+dy*0,200*cp,'cat',C.coral,cp*(1-sm(t10s+.6,t10s+1,u)));chute(c,540,520,'cat',Y0,u,t9+.4,.9,1-sm(t10s+.8,t10s+1.2,u))}
  lbl(c,'3 hash functions → 3 bits',540,380,u,t9b,C.ink,24,'center',.7*(1-sm(lt(10,'switch'),lt(10,'switch')+.5,u)));
  const dp=sm(lt(10,'those')-.3,lt(10,'those')+.2,u);
  if(dp>0&&u<t10e+1.9){chip(c,540,520,200,'dog',C.peri,dp*(1-sm(t10e+.9,t10e+1.2,u)),C.cream);chute(c,540,520,'dog',Y0,u,lt(10,'those')+.1,.7,1-sm(t10e+1,t10e+1.4,u))}
  capK(c,u,7,'Store *nothing.*');capK(c,u,8,'Just *bits.*');capK(c,u,9,'*Hash* it a few ways.');capK(c,u,10,'Switch those bits *on.*')};

/* ---- 3 THE QUERY ---- */
const ON3=['cat','dog','fox'];
SC[3]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'The trick · asking');
  const t11=lt(11,'ask'),t12=lt(12,'any'),t12o=lt(12,'off'),t12n=lt(12,'no'),t13=lt(13,'every'),t13m=lt(13,'maybe'),t14=lt(14,'other');
  const Y0=1010;
  const lit=i=>bitsOf(ON3,i);
  const foxPop=sm(.2,.7,u);
  const am=i=>{if(HW.fox.includes(i)&&!HW.cat.includes(i)&&!HW.dog.includes(i))return foxPop;return lit(i)};
  const firstOff=HW.zebra.find(b=>!lit(b));
  const phA=u<t13-.3;
  const ring=i=>{if(phA&&u>t11+.9&&u<t13-.2&&HW.zebra.includes(i))return lit(i)?C.peri:C.coral;if(!phA&&u<t14+.5&&HW.emu.includes(i)&&u>t13+.9)return C.peri;return null};
  bitRow(c,Y0,am,{u,ring});
  /* owners dots */
  const od=sm(t14,t14+.6,u);
  if(od>0){ON3.forEach(w=>HW[w].forEach((b,j)=>{const[x,y]=BIT(b,Y0);const off=ON3.filter(v=>HW[v].includes(b)).indexOf(w);circ(c,x-14+off*28,y+46,8*od,WCOL[w])}));
    ON3.forEach((w,i)=>{const p=sm(t14+.3+i*.2,t14+.6+i*.2,u);chip(c,230+i*310,1250,180*p,w,WCOL[w],p,w==='dog'?C.cream:C.ink)});lbl(c,'lit these bits',540,1330,u,t14+1,C.ink,22,'center',.6)}
  bouncer(c,870,520,.95,eob(sm(.1,.6,u)),phA?-1:0);
  /* zebra */
  const zp=eob(sm(t11-.2,t11+.3,u))*(1-sm(t13-.5,t13-.1,u));
  if(zp>0){chip(c,360,700,210*zp,'zebra',C.sand,zp);chute(c,360,700,'zebra',Y0,u,t11+.3,.8,zp)}
  const fb=firstOff;if(fb!==undefined&&u>t12o){const[x,y]=BIT(fb,Y0);const k=sm(t12o,t12o+.3,u)*(1-sm(t13-.4,t13-.1,u));xmark(c,x,y-70,20*k,k);}
  bubble(c,740,340,260,'NO.',C.coral,eob(sm(t12n,t12n+.3,u))*(1-sm(t13-.4,t13-.1,u)),C.cream);
  if(u>t12n)ping(c,740,340,60,200,(u-t12n)/.9,C.coral,6);
  /* emu */
  const ep=eob(sm(t13-.3,t13+.2,u));
  if(ep>0){chip(c,360,700,210*ep,'emu',C.sand,ep);chute(c,360,700,'emu',Y0,u,t13+.2,.8,ep)}
  bubble(c,740,340,300,'MAYBE?',C.butter,eob(sm(t13m,t13m+.3,u)),C.ink);
  stamp(c,540,880,'FALSE ALARM',.08,sm(t14+.9,t14+1.2,u)*.0);
  if(u>t14+.8)cap(c,'emu was never added',540,1420,C.coral,24,'center',.9*sm(t14+.8,t14+1.2,u));
  capK(c,u,11,'Hash it *again.*');capK(c,u,12,'A bit is off? *Definitely no.*');capK(c,u,13,'All on? *Maybe.*');capK(c,u,14,'Others *lit them.*')};

/* ---- 4 THE TRADEOFF ---- */
function miniRow(c,x0,y,n,cs,on,col,a,pitch){for(let i=0;i<n;i++){const x=x0+i*pitch;const l=on(i);c.save();c.globalAlpha=a;c.fillStyle=l?col:mixh(C.sand,'#ffffff',.45);rr(c,x-cs/2,y-cs/2,cs,cs,cs*.22);c.fill();c.strokeStyle=C.ink;c.lineWidth=2.5;rr(c,x-cs/2,y-cs/2,cs,cs,cs*.22);c.stroke();c.restore()}}
SC[4]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'The catch');
  const t15=lt(15,'bigger'),t15f=lt(15,'rarer'),t16=lt(16,'never'),t16b=lt(16,'out'),t17=lt(17,'never'),t17y=lt(17,'added');
  const A=1;
  /* small vs big arrays */
  const a1=eob(sm(.3,.8,u));
  c.save();c.globalAlpha=a1;lbl(c,'small array',90,450,u,.4,C.ink,22,'left',.7);
  const on1=i=>[0,1,2,4,5,7,8,9,10,12,13,15].includes(i);
  miniRow(c,110,510,16,50,on1,C.coral,a1,58);
  const grow=eio(sm(t15-.3,t15+.8,u)),nBig=Math.round(lerp(16,48,grow));
  lbl(c,'bigger array',90,610,u,t15-.2,C.ink,22,'left',.7);
  miniRow(c,70+(0),670,Math.min(nBig,16*3)>0?nBig:0,0,()=>0,C.coral,0,1);
  /* big row: 3 lines of 16 compact */
  for(let i=0;i<nBig;i++){const x=110+(i%24)*38.5,y=670+Math.floor(i/24)*42;const l=[1,5,9,16,20,24,29,33,38,42,45,2].includes(i);c.fillStyle=l?C.coral:mixh(C.sand,'#ffffff',.45);rr(c,x-16,y-16,32,32,7);c.fill();c.strokeStyle=C.ink;c.lineWidth=2;rr(c,x-16,y-16,32,32,7);c.stroke()}
  c.restore();
  /* gauge */
  const fa=sm(t15f-.5,t15f+.7,u);const gv=lerp(.85,.12,fa);
  c.fillStyle='rgba(23,22,15,.12)';rr(c,184,812,720,56,28);c.fill();c.fillStyle='rgba(255,250,240,.9)';rr(c,180,806,720,56,28);c.fill();
  c.save();rr(c,180,806,720,56,28);c.clip();c.fillStyle=mixh(C.butter,C.coral,gv);c.fillRect(180,806,720*gv,56);c.restore();c.strokeStyle=C.ink;c.lineWidth=4;rr(c,180,806,720,56,28);c.stroke();
  cap(c,'false alarms',90,850,C.ink,20,'left',0);cap(c,'false alarms: '+(gv>.5?'often':'rare'),540,900,C.ink,22,'center',.65*sm(.8,1.2,u));
  /* no deletion */
  const b2=eob(sm(t16-.4,t16+.1,u));
  if(b2>0){c.save();c.translate(0,1030);c.globalAlpha=b2;
    const[sx,sy]=[540,0];c.fillStyle=C.coral;rr(c,sx-30,sy-30,60,60,13);c.fill();c.strokeStyle=C.ink;c.lineWidth=4;rr(c,sx-30,sy-30,60,60,13);c.stroke();c.fillStyle='#fff';c.font='800 30px "Inter Tight"';c.textAlign='center';c.fillText('1',sx,sy+11);
    chip(c,300,0,170,'cat',C.coral);chip(c,780,0,170,'fox',C.butter);
    line(c,385,0,505,0,C.coral,6);line(c,695,0,575,0,C.butter,6);
    const k=sm(t16b,t16b+.4,u);if(k>0){c.save();c.translate(540,-80);c.globalAlpha=k;pill(c,0,0,330,56,C.paper);cap(c,'clear it? fox breaks',0,8,C.ink,20,'center',1);c.restore();xmark(c,540,0,46*k,k)}
    c.restore()}
  /* never false negative */
  const b3=eob(sm(t17-.3,t17+.2,u));
  if(b3>0){c.save();c.globalAlpha=b3;c.translate(0,1250);
    chip(c,230,0,170,'cat',C.coral);
    const p=sm(t17y-.2,t17y+.8,u);c.fillStyle=C.coral;
    [0,1,2].forEach(j=>{rr(c,430+j*90,-24,56,48,11);c.fill();c.fillStyle=C.coral});
    for(let j=0;j<3;j++){c.fillStyle=C.coral;rr(c,440+j*90-10,-24,56,48,11);c.strokeStyle=C.ink;c.lineWidth=3;c.stroke()}
    line(c,325,0,420,0,C.ink,5);
    const k=eob(sm(t17y,t17y+.4,u));c.save();c.translate(850,0);c.scale(k,k);circ(c,0,0,46,C.sage);c.strokeStyle=C.ink;c.lineWidth=5;c.beginPath();c.arc(0,0,46,0,7);c.stroke();
    c.strokeStyle=C.cream;c.lineWidth=10;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(-20,2);c.lineTo(-6,17);c.lineTo(22,-14);c.stroke();c.restore();
    cap(c,'never a false no',540,80,C.sage,24,'center',.95*sm(t17y+.4,t17y+.8,u));c.restore()}
  capK(c,u,15,'*Bigger* array, fewer false alarms.');capK(c,u,16,'No way to *delete.*');capK(c,u,17,'But never a *false no.*')};

/* ---- 5 TODAY + TITLE ---- */
const OFF=document.createElement('canvas');OFF.width=W;OFF.height=H;const oc=OFF.getContext('2d');
function lane(c,u,t0,mode,a){if(a<=0)return;c.save();c.globalAlpha=a;
  /* filter box */
  const fy=760;c.fillStyle='rgba(23,22,15,.13)';rr(c,284,fy-76,520,170,26);c.fill();c.fillStyle=C.peri;rr(c,280,fy-80,520,170,26);c.fill();c.strokeStyle=C.ink;c.lineWidth=5;rr(c,280,fy-80,520,170,26);c.stroke();
  cap(c,'bloom filter',540,fy-38,C.cream,22,'center',.95);
  for(let i=0;i<16;i++){const l=[1,4,6,9,12,14].includes(i);c.fillStyle=l?C.coral:C.cream;rr(c,326+i*27.5,fy-10,22,34,6);c.fill()}
  /* destinations */
  if(mode===0){disk(c,830,1180,200,C.sand,1);cap(c,'disk',830,1290,C.ink,22,'center',.7)}else{shield(c,830,1170,130,C.butter,1);cap(c,'full check',830,1290,C.ink,22,'center',.7)}
  c.fillStyle='rgba(102,194,148,.0)';cap(c,'no → skip',250,1240,C.sage,24,'center',.95);
  line(c,250,1090,250,1190,C.sage,6);
  /* chips: 4 of 5 are 'no' */
  for(let k=0;k<12;k++){const p=(u-t0-k*.55)/1.9;if(p<=0||p>=1)continue;const no=k%4!==3;
    const y1=fy-170,x=540;
    if(p<.35){const q=eio(p/.35);chipD(c,x,lerp(y1-90,fy-40,q),64,no?C.sand:C.butter,1-.3*q)}
    else{const q=eio((p-.35)/.65);const tx=no?250:830,ty=no?1110:1090;chipD(c,lerp(x,tx,q),lerp(fy+10,ty,q),64*(1-.2*q),no?C.sand:C.butter,1-(no?sm(.85,1,q):0))}}
  c.restore()}
function chipD(c,x,y,w,col,a=1){c.save();c.globalAlpha=a;c.fillStyle='rgba(23,22,15,.15)';rr(c,x-w/2+3,y-12+7,w,28,14);c.fill();c.fillStyle=col;rr(c,x-w/2,y-14,w,28,14);c.fill();c.strokeStyle=C.ink;c.lineWidth=3;rr(c,x-w/2,y-14,w,28,14);c.stroke();c.restore()}
function hero5(c,u){eyebrow(c,u,'Today');
  const t18=lt(18,'databases'),t19=lt(19,'browsers'),t20=lt(20,'cheap');
  const a18=sm(t18-.2,t18+.4,u)*(1-sm(t19-.4,t19,u)),a19=sm(t19-.2,t19+.4,u)*(1-sm(t20-.4,t20,u));
  lane(c,u,t18,0,a18);lane(c,u,t19,1,a19);
  if(a18>0){['Cassandra','HBase'].forEach((s,i)=>{const p=eob(sm(lt(18,i?'hbase':'cassandra')-.1,lt(18,i?'hbase':'cassandra')+.4,u));chip(c,i?760:340,520,(i?200:280)*p,s,i?C.butter:C.sage,a18)})}
  if(a19>0){monitor(c,540,520,170*eob(sm(t19-.1,t19+.5,u)),C.peri,a19,u)}
  /* cheap no vs expensive lookup */
  const a20=sm(t20-.2,t20+.4,u);
  if(a20>0){c.save();c.globalAlpha=a20;
    const bw=eob(sm(t20,t20+.6,u));c.fillStyle=C.sage;rr(c,200,800,80*bw+10,64,32);c.fill();cap(c,'a cheap no',200,780,C.sage,26,'left',.95*bw);
    const w2=eob(sm(lt(20,'expensive'),lt(20,'expensive')+.9,u));c.fillStyle=C.coral;rr(c,200,1000,640*w2+10,64,32);c.fill();cap(c,'an expensive lookup',200,980,C.coral,26,'left',.95*w2);
    c.restore()}}
SC[5]=(c,u)=>{bgFill(c,C.bg);
  const hf=1-sm(le(20)+.15,le(20)+.6,u);
  if(hf>=1)hero5(c,u);else if(hf>0){oc.clearRect(0,0,W,H);hero5(oc,u);c.save();c.globalAlpha=hf;c.drawImage(OFF,0,0);c.restore()}
  const t21=lt(21,'definitely')-.1,tp=sm(t21,t21+.5,u);
  if(tp>0){const e=eob(tp);c.save();c.translate(W/2,0);c.scale(e,e);
    big(c,'Definitely no.',0,820,150,C.ink,'center',Math.min(1,tp*1.6));ser(c,'Maybe yes.',0,1080,230,C.coral,'center',Math.min(1,tp*1.6));c.restore();
    cap(c,'the Bloom filter · Burton Bloom, 1970',W/2,1220,C.ink,24,'center',.5*sm(t21+.9,t21+1.5,u))}
  if(u>lt(21,'maybe')-.05)ping(c,W/2,1000,80,640,(u-lt(21,'maybe'))/1.1,C.coral,10);
  capK(c,u,18,'Databases *skip the disk.*');capK(c,u,19,'Browsers *screen links.*');capK(c,u,20,'A cheap no saves an *expensive lookup.*')};
