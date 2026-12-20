/* ===== Twitter vocabulary ===== */
function avatar(c,x,y,r,col,a=1){if(r<=0||a<=0)return;c.save();c.globalAlpha=a;
  c.fillStyle='rgba(23,22,15,.13)';c.beginPath();c.ellipse(x+2,y+r*1.04,r*.85,r*.2,0,0,7);c.fill();
  circ(c,x,y,r,mixh(col,'#ffffff',.68));
  c.save();c.beginPath();c.arc(x,y,r,0,7);c.clip();c.fillStyle=col;c.beginPath();c.arc(x,y-r*.2,r*.3,0,7);c.fill();c.beginPath();c.ellipse(x,y+r*.82,r*.62,r*.5,0,Math.PI,2*Math.PI);c.fill();c.restore();
  c.strokeStyle=C.ink;c.lineWidth=Math.max(3,r*.07);c.beginPath();c.arc(x,y,r,0,7);c.stroke();c.restore()}
function starB(c,x,y,r,a=1){if(r<=0||a<=0)return;c.save();c.globalAlpha=a;c.fillStyle=C.butter;c.strokeStyle=C.ink;c.lineWidth=4;c.lineJoin='round';c.beginPath();for(let i=0;i<10;i++){const q=i%2?r*.45:r,an=-Math.PI/2+i*Math.PI/5;c.lineTo(x+Math.cos(an)*q,y+Math.sin(an)*q)}c.closePath();c.fill();c.stroke();c.restore()}
function tw(c,x,y,w,col,a=1,rot=0){if(w<=0||a<=0)return;const h=w*.74;c.save();c.globalAlpha=a;c.translate(x,y);c.rotate(rot);
  c.fillStyle='rgba(23,22,15,.13)';rr(c,-w/2+3,-h/2+h*.12,w,h,w*.2);c.fill();
  const g=c.createLinearGradient(0,-h/2,0,h/2);g.addColorStop(0,mixh(col,'#ffffff',.45));g.addColorStop(1,col);c.fillStyle=g;rr(c,-w/2,-h/2,w,h,w*.2);c.fill();
  c.beginPath();c.moveTo(-w*.2,h/2-2);c.lineTo(-w*.33,h/2+h*.22);c.lineTo(-w*.02,h/2-2);c.closePath();c.fill();
  circ(c,-w*.28,-h*.1,w*.09,'rgba(23,22,15,.75)');
  c.fillStyle='rgba(23,22,15,.7)';rr(c,-w*.12,-h*.2,w*.42,h*.1,h*.05);c.fill();rr(c,-w*.12,-h*.02,w*.3,h*.1,h*.05);c.fill();
  c.fillStyle='rgba(255,255,255,.35)';rr(c,-w/2+w*.08,-h/2+h*.07,w*.6,h*.08,h*.04);c.fill();c.restore()}
function tray(c,x,y,w,h,a=1,o={}){if(a<=0)return;c.save();c.globalAlpha=a;
  c.fillStyle='rgba(23,22,15,.12)';rr(c,x-w/2+4,y-h/2+9,w,h,16);c.fill();
  c.fillStyle=o.fill||C.paper;rr(c,x-w/2,y-h/2,w,h,16);c.fill();c.strokeStyle=o.stroke||C.ink;c.lineWidth=o.lw||4;rr(c,x-w/2,y-h/2,w,h,16);c.stroke();
  const n=o.n||4,pad=h*.14,gp=h*.05,rh=(h-pad*2-(n-1)*gp)/n;
  for(let i=0;i<n;i++){const yy=y-h/2+pad+i*(rh+gp);let col=C.sand;if(i===0&&o.top)col=mixh(C.sand,o.topCol||C.coral,o.top);else if(o.rows&&o.rows[i])col=o.rows[i];
    c.fillStyle=col;rr(c,x-w/2+w*.1,yy,w*.8,rh,rh*.4);c.fill()}
  c.restore()}
function funnel(c,cx,y0,y1,w0,w1,col,a=1){c.save();c.globalAlpha=a;c.lineJoin='round';
  const P=(dx,dy)=>{c.beginPath();c.moveTo(cx-w0/2+dx,y0+dy);c.lineTo(cx+w0/2+dx,y0+dy);c.lineTo(cx+w1/2+dx,y1+dy);c.lineTo(cx-w1/2+dx,y1+dy);c.closePath()};
  P(5,10);c.fillStyle='rgba(23,22,15,.12)';c.fill();P(0,0);const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,mixh(col,'#ffffff',.5));g.addColorStop(1,col);c.fillStyle=g;c.fill();c.strokeStyle=C.ink;c.lineWidth=5;c.stroke();c.restore()}
function stamp(c,x,y,s,rot,a,col=C.coral){if(a<=0)return;c.save();c.translate(x,y);c.rotate(rot);c.globalAlpha=a;c.strokeStyle=col;c.lineWidth=10;rr(c,-215,-54,430,108,18);c.stroke();c.lineWidth=3;rr(c,-201,-40,402,80,12);c.stroke();big(c,s,0,22,62,col,'center',a);c.restore()}
function pill(c,x,y,w,h,col,a=1){c.save();c.globalAlpha=a;c.fillStyle='rgba(23,22,15,.14)';rr(c,x-w/2+4,y-h/2+8,w,h,h/2);c.fill();c.fillStyle=col;rr(c,x-w/2,y-h/2,w,h,h/2);c.fill();c.restore()}
function qp(p,a,b,cx,cy){const e=p;return[(1-e)*(1-e)*a[0]+2*e*(1-e)*cx+e*e*b[0],(1-e)*(1-e)*a[1]+2*e*(1-e)*cy+e*e*b[1]]}

/* ================= SCENES ================= */
const SC=[];
/* ---------- 1 · HOOK: two tapes, reads vs writes ---------- */
const TP=16,rscroll=u=>120*u+60*u*u;
function tape(c,y,u,kind,a){if(a<=0)return;c.save();c.globalAlpha=a;
  c.fillStyle='rgba(23,22,15,.10)';rr(c,44,y-52,1000,112,26);c.fill();
  c.fillStyle='rgba(255,250,240,.85)';rr(c,40,y-58,1000,112,26);c.fill();c.strokeStyle='rgba(23,22,15,.28)';c.lineWidth=3;rr(c,40,y-58,1000,112,26);c.stroke();
  c.save();rr(c,40,y-58,1000,112,26);c.clip();
  const sc=rscroll(u),n0=Math.floor(sc/TP)-1,n1=Math.floor((sc+1100)/TP)+1;
  for(let n=n0;n<=n1;n++){const x=n*TP-sc+40;if(x<40||x>1040)continue;
    if(kind==='r'){const h=22+((n*37)%7)*7;c.fillStyle='rgba(23,22,15,.55)';rr(c,x-3,y-h/2,6,h,3);c.fill()}
    else{c.fillStyle='rgba(23,22,15,.10)';rr(c,x-1.5,y-5,3,10,1.5);c.fill();if(n%50===0)tw(c,x,y-2,64,C.coral)}}
  c.restore();c.restore()}
SC[0]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'Twitter (now X) · 2012');
  const tr=lt(0,'three'),tb=lt(1,'only'),yA=650,yB=960;
  const aA=sm(tr-.2,tr+.35,u),aB=sm(tb-.2,tb+.3,u);
  tape(c,yA,u,'r',aA);tape(c,yB,u,'w',aB);
  if(aA>0){ser(c,'reads',70,yA-92,92,C.ink,'left',aA);cap(c,'300,000 / second',1010,yA-96,C.ink,28,'right',.8*sm(lt(0,'hundred'),lt(0,'hundred')+.4,u))}
  if(aB>0){ser(c,'writes',70,yB-92,92,C.coral,'left',aB);cap(c,'6,000 / second',1010,yB-96,C.coral,28,'right',.9*sm(lt(1,'six'),lt(1,'six')+.4,u))}
  /* reader head */
  const hd=Math.min(aA,1);if(hd>0){c.save();c.globalAlpha=hd*.9;line(c,540,yA-62,540,yB+62,C.coral,2);c.restore()}
  /* the 50-slot window */
  const t2=lt(2,'so'),w=eo(sm(t2,t2+.7,u));
  if(w>0){c.save();c.globalAlpha=w;c.setLineDash([14,12]);c.strokeStyle=C.coral;c.lineWidth=6;c.lineCap='round';rr(c,140,yA-66,800,yB-yA+132,30);c.stroke();c.restore();
    const r=eob(sm(t2+.4,t2+.9,u));if(r>0){c.save();c.translate(W/2,0);c.scale(r,r);big(c,'50 : 1',0,1270,150,C.ink,'center');c.restore();cap(c,'timeline reads for every tweet written',W/2,1326,C.ink,20,'center',.55*sm(t2+.9,t2+1.4,u))}}
  capK(c,u,0,'300,000 requests. *Per second.*');capK(c,u,1,'Only *6,000* new tweets.');capK(c,u,2,'Why not build it *on request?*')};

/* ---------- 2 · THE FIRST PLAN ---------- */
const AX=i=>140+i*200;
SC[1]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'The first plan');
  const tf=lt(3,'find'),tg=lt(3,'grab'),ts=lt(3,'sort'),te=lt(4,'every'),tfl=lt(4,'fell');
  const heat=sm(te,tfl,u);
  const my=eob(sm(.3,.8,u));
  funnel(c,540,800,930,840,170,mixh(C.sand,C.coral,heat*.7),1);
  if(my>0){monitor(c,540,1150,170*my,C.peri,1,u);cap(c,'you open the app',540,1262,C.ink,22,'center',.55*sm(.7,1.2,u))}
  for(let i=0;i<5;i++){const p=eob(sm(tf+i*.13,tf+.4+i*.13,u));if(p<=0)continue;
    avatar(c,AX(i),580,44*p,PAL[i%4]);
    for(let j=0;j<3;j++)tw(c,AX(i),680+j*16,64*p,PAL[(i+j+1)%4],1-j*.25)}
  /* tiles: grab -> funnel -> sorted out to monitor, repeated faster */
  const cyc=(t0,i)=>{const p=(u-t0)/1.0;if(p<=0||p>=1)return;
    if(p<.5){const q=eio(p/.5);tw(c,lerp(AX(i),540,q),lerp(690,860,q),64*(1-.35*q),PAL[(i+1)%4])}
    else{const q=eio((p-.5)/.5);tw(c,lerp(540,540+(i-2)*14,q),lerp(900,1085,q),42,PAL[(i+1)%4])}};
  for(let i=0;i<5;i++)cyc(tg+i*.1,i);
  if(u>ts)cap(c,'sort',540,866,C.ink,26,'center',.8*sm(ts,ts+.3,u));
  if(u>te){for(let k=0;k<3;k++)for(let i=0;i<5;i++)cyc(te+.3+k*.7+i*.05,i)}
  /* the queue */
  const qn=Math.floor(sm(te+.4,tfl+.5,u)*14);
  for(let i=0;i<qn;i++){const x=150+(i%7)*130,y=1330+Math.floor(i/7)*58;monitor(c,x,y,56,PAL[i%4],.9,u)}
  if(u>te)big(c,'× 300,000 / sec',W/2,1015,56,C.coral,'center',.9*sm(te,te+.4,u));
  stamp(c,W/2,700,'IT FELL OVER',-.12,sm(tfl,tfl+.2,u)*.95);
  capK(c,u,3,'Find, grab, *sort.*');capK(c,u,4,'Every time. *It fell over.*')};

/* ---------- 3 · THE FLIP ---------- */
const TXY=i=>[225+(i%4)*210,820+Math.floor(i/4)*148];
SC[2]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'The flip');
  const tfl=lt(5,'flipped'),tw0=lt(6,'written'),tr0=lt(6,'read'),tcp=lt(7,'copied');
  const land=i=>tcp+.15+i*.07+.75;
  /* trays */
  for(let i=0;i<12;i++){const p=eob(sm(tfl-.3+i*.05,tfl+.2+i*.05,u));if(p<=0)continue;const[x,y]=TXY(i);
    const hl=lt(9,'open'),sel=(i===5)?sm(hl,hl+.4,u):0;
    c.save();c.translate(x,y);c.scale(p,p);tray(c,0,0,170,118,1,{n:3,top:sm(land(i),land(i)+.25,u),topCol:C.coral,stroke:sel>0?C.coral:C.ink,lw:4+sel*3});avatar(c,-72,-62,15,PAL[i%4]);c.restore()}
  /* poster */
  const pp=eob(sm(tfl-.1,tfl+.4,u));avatar(c,540,575,50*pp,C.peri);
  cap(c,'someone tweets',540,672,C.ink,20,'center',.6*sm(tcp-.4,tcp,u)*(1-sm(tcp+.8,tcp+1.2,u)));
  /* when written / when read */
  const wa=sm(tw0,tw0+.4,u),ra=sm(tr0,tr0+.4,u);
  if(wa>0){pill(c,360,700,250,56,C.coral,wa);cap(c,'when written',360,708,C.cream,22,'center',wa)}
  if(ra>0){pill(c,730,700,250,56,C.sand,ra*.9);cap(c,'when read',730,708,C.ink,22,'center',.7*ra);const sk=sm(tr0+.4,tr0+.8,u);if(sk>0)line(c,640,700,640+180*sk,700,C.coral,6)}
  /* copies */
  const tp=eob(sm(tcp-.5,tcp-.05,u));if(tp>0&&u<tcp+1.1){tw(c,540,575,92*tp*(1-.6*sm(tcp,tcp+.15,u)),C.coral,1-sm(tcp+.2,tcp+.5,u))}
  for(let i=0;i<12;i++){const t0=tcp+.15+i*.07,p=(u-t0)/.75;if(p>0&&p<1){const e=eio(p),a=[540,590],b=[TXY(i)[0],TXY(i)[1]-34];const[x,y]=qp(e,a,b,(a[0]+b[0])/2,a[1]+60);tw(c,x,y,56-8*e,C.coral)}
    const lp=(u-land(i))/.5;if(lp>0&&lp<1)ping(c,TXY(i)[0],TXY(i)[1]-34,20,60,lp,C.coral,4)}
  /* memory pill */
  const tm=lt(8,'memory'),mp=eob(sm(tm-.2,tm+.3,u));
  if(mp>0){const dimM=1-.7*sm(lt(9,'open'),lt(9,'open')+.4,u);c.save();c.translate(540,1228);c.scale(mp,mp);pill(c,0,0,520,58,C.ink,dimM);
    rr(c,-232,-14,28,28,6);c.fillStyle=C.coral;c.globalAlpha=dimM;c.fill();for(let k=0;k<3;k++){line(c,-226+k*10,-20,-226+k*10,-14,C.coral,3);line(c,-226+k*10,14,-226+k*10,20,C.coral,3)}
    cap(c,'in memory · newest 800',20,8,C.cream,22,'center',dimM);c.restore()}
  /* one read */
  const to=lt(9,'open'),mo=eob(sm(to-.1,to+.4,u));
  if(mo>0){monitor(c,540,1360,130*mo,C.peri,1,u)}
  const hp=(u-(to+.5))/.8;if(hp>0&&hp<1){const e=eio(hp),a=[TXY(5)[0],TXY(5)[1]+10],b=[540,1330];const[x,y]=qp(e,a,b,a[0]+210,a[1]+170);tw(c,x,y,50,C.coral)}
  if(hp>=1)ping(c,540,1360,40,140,(hp-1)*1.3,C.coral,5);
  cap(c,'one read',700,1368,C.coral,24,'left',.9*sm(to+1,to+1.4,u));
  capK(c,u,5,'So Twitter *flipped it.*');capK(c,u,6,'Work when it\'s *written.*');capK(c,u,7,'Copied to *every follower.*');capK(c,u,8,'A list in memory: *800.*');capK(c,u,9,'Open the app: *one read.*')};

/* ---------- 4 · THE CATCH ---------- */
const MT=i=>[78+(i%16)*58.5,940+Math.floor(i/16)*52];
SC[3]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'The catch');
  const ts=lt(10,'pop'),sp=eob(sm(ts-.1,ts+.5,u));
  const t39=lt(11,'thirty'),k=eo(sm(t39,t39+1.9,u)),tsk=lt(12,'skip'),tmg=lt(13,'merged');
  const A=1-sm(tsk+.3,tsk+.9,u);
  if(sp>0){avatar(c,540,575,60*sp,C.coral);starB(c,598,522,26*sp)}
  if(A>0){
    /* flood of mini trays */
    for(let i=0;i<48;i++){const[x,y]=MT(i),lit=(i%16)/16<k||(i%16)===0&&k>0;const p=sm(ts+.3+i*.01,ts+.6+i*.01,u);if(p<=0)continue;
      tray(c,x,y,50*p,34*p,A,{n:2,top:lit?1:0,topCol:C.coral,lw:3})}
    /* particles */
    if(u>t39&&k<1){for(let j=0;j<8;j++){const q=mod(u*1.7+j*.125,1),tgt=MT(Math.floor(((j*7+Math.floor(u*9))%48)));const x=lerp(540,tgt[0],q),y=lerp(620,tgt[1],q*q);tw(c,x,y,22,C.coral,.9*A)}}
    if(u>t39-.2){big(c,Math.round(39e6*k).toLocaleString('en-US'),W/2,800,120,C.coral,'center',sm(t39-.2,t39+.2,u)*A);cap(c,'copies from one tweet',W/2,850,C.coral,24,'center',.8*sm(t39+.6,t39+1.1,u)*A);cap(c,'Twitter engineers, c. 2013',W/2,1180,C.ink,19,'center',.45*sm(t39+1.5,t39+2,u)*A)}}
  /* skip: dashed arrow crossed out */
  const sk=sm(tsk-.1,tsk+.3,u)*A;if(sk>0){c.save();c.globalAlpha=sk;c.setLineDash([10,14]);c.strokeStyle=C.coral;c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(540,650);c.lineTo(540,760);c.stroke();c.restore();line(c,500,675,580,745,C.coral,10*sk);line(c,580,675,500,745,C.coral,10*sk)}
  /* hybrid layout */
  const hb=eob(sm(tsk+.5,tsk+1,u));
  if(hb>0){
    const mg=sm(tmg-.1,tmg+.5,u);
    c.save();c.translate(270,1010);c.scale(hb,hb);tray(c,0,0,230,210,1,{n:4,rows:[C.coral,C.sand,C.sand,C.sand]});c.restore();cap(c,'copied in advance',270,1145,C.ink,21,'center',.65*hb);
    c.save();c.translate(810,1010);c.scale(hb,hb);tray(c,0,0,230,210,1,{n:1,fill:mixh(C.butter,'#ffffff',.55)});tw(c,0,-2,100,C.butter);starB(c,86,-82,22);c.restore();cap(c,'kept on a shelf',810,1145,C.ink,21,'center',.65*hb);
    const mo=eob(sm(tmg-.3,tmg+.2,u));if(mo>0)monitor(c,540,1300,150*mo,C.peri,1,u);
    for(let j=0;j<2;j++){const t0=tmg+.3+j*.9;[[270,1010],[810,1010]].forEach(([sx,sy],si)=>{const p=(u-t0-si*.12)/.85;if(p>0&&p<1){const e=eio(p);tw(c,lerp(sx,540+(si?24:-24),e),lerp(sy,1290,e),60-12*e,si?C.butter:C.coral)}})}
    cap(c,'merged when you open it',540,1392,C.coral,22,'center',.9*sm(tmg+.9,tmg+1.4,u))}
  capK(c,u,10,'Then came the *pop stars.*');capK(c,u,11,'One tweet. *39 million copies.*');capK(c,u,12,'Big accounts *skip it.*');capK(c,u,13,'Merged *when you open.*')};

/* ---------- 5 · TODAY ---------- */
SC[4]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'Today · For You');
  const t5=lt(14,'five'),k=eo(sm(t5,t5+2,u));
  big(c,Math.round(500e6*k).toLocaleString('en-US'),W/2,440,112,C.ink,'center',sm(t5-.3,t5+.1,u));
  cap(c,'tweets a day · Twitter, 2023',W/2,495,C.ink,24,'center',.55*sm(t5+1.5,t5+2.1,u));
  const fa=eob(sm(t5+.2,t5+.8,u));if(fa>0)funnel(c,540,590,850,880,200,mixh(C.sand,'#ffffff',.2),fa);
  if(fa>.9)for(let j=0;j<14;j++){const q=mod(u*.55+j*.0714,1),x=540+Math.sin(j*2.3)*(1-q)*340*.85,y=lerp(610,840,q);tw(c,x,y,30*(1-.5*q),PAL[j%4],.9)}
  const t15=lt(15,'fifteen'),cp=eob(sm(t15-.1,t15+.4,u));
  if(cp>0){c.save();c.translate(540,905);c.scale(cp,cp);pill(c,0,0,430,64,C.coral);big(c,'≈ 1,500 candidates',0,14,38,C.cream,'center');c.restore()}
  const h1=lt(16,'half',0),h2=lt(16,'half',1),b1=eo(sm(h1,h1+.6,u)),b2=eo(sm(h2,h2+.6,u));
  if(b1>0){c.save();c.globalAlpha=1;c.fillStyle='rgba(23,22,15,.12)';rr(c,184,1000,720,72,36);c.fill();c.restore();
    c.save();rr(c,180,994,720,72,36);c.clip();c.fillStyle=C.sage;c.fillRect(180,994,360*b1,72);if(b2>0){c.fillStyle=C.peri;c.fillRect(540,994,360*b2,72)}c.restore();
    cap(c,'people you follow',360,1038,C.ink,21,'center',.9*b1);cap(c,'strangers',720,1038,C.cream,21,'center',.95*b2);
    cap(c,'50 / 50 on average · Twitter, 2023',W/2,1112,C.ink,19,'center',.5*b2)}
  const t17=lt(17,'picks');
  for(let i=0;i<4;i++){const p=eob(sm(t17+i*.13,t17+.4+i*.13,u));if(p>0)tw(c,540+(i-1.5)*150,1240,112*p,PAL[(i+1)%4])}
  cap(c,'the few you see',W/2,1340,C.ink,22,'center',.6*sm(t17+.6,t17+1.1,u));
  capK(c,u,14,'500 million tweets *a day.*');capK(c,u,15,'About *1,500* candidates.');capK(c,u,16,'Half *strangers.*');capK(c,u,17,'The few you\'ll *see.*')};

/* ---------- 6 · LESSON + TITLE ---------- */
const OFF=document.createElement('canvas');OFF.width=W;OFF.height=H;const oc=OFF.getContext('2d');
function hero6(c,u){eyebrow(c,u,'The lesson');
  const th=lt(19,'heavy'),tb=lt(19,'before'),ta=lt(19,'anyone');
  /* time axis */
  const ax=sm(.3,1,u);line(c,150,1000,150+780*ax,1000,HL,4);
  cap(c,'write time',270,1060,C.ink,22,'center',.6*sm(.8,1.3,u));cap(c,'read time',810,1060,C.ink,22,'center',.6*sm(.8,1.3,u));
  const hp=eob(sm(th-.1,th+.4,u));
  if(hp>0){c.save();c.translate(270,870);c.scale(hp,hp);pill(c,0,0,300,100,C.coral);cap(c,'the heavy work',0,10,C.cream,24,'center');c.restore()}
  /* time passing: dot travels */
  const dp=sm(tb,tb+1.2,u);if(dp>0&&dp<1){const x=lerp(270,810,dp);circ(c,x,1000,10,C.coral)}
  const tp=eob(sm(tb+.2,tb+.7,u));if(tp>0){tray(c,540,880,190*tp,150*tp,1,{n:3,top:sm(tb+.5,tb+1.1,u),topCol:C.coral})}
  const ma=eob(sm(ta-.1,ta+.4,u));if(ma>0){monitor(c,810,880,150*ma,C.peri,1,u);avatar(c,810,770,22*ma,C.sage)}
  const bq=sm(ta+.2,ta+.6,u);if(bq>0){pill(c,810,740,200,48,C.paper,bq);cap(c,'opens the app',810,747,C.ink,19,'center',bq)}
  const ph=(u-(ta+.7))/.6;if(ph>0&&ph<1){const e=eio(ph);tw(c,lerp(580,780,e),lerp(880,880,e)-Math.sin(e*Math.PI)*50,44,C.coral)}
  if(ph>=1){ping(c,810,880,40,150,(ph-1)*1.4,C.sage,6);cap(c,'instant',810,1140,C.sage,28,'center',.95*sm(ta+1.3,ta+1.7,u))}}
SC[5]=(c,u)=>{bgFill(c,C.bg);
  const hf=1-sm(le(19)+.15,le(19)+.6,u);
  if(hf>=1)hero6(c,u);else if(hf>0){oc.clearRect(0,0,W,H);hero6(oc,u);c.save();c.globalAlpha=hf;c.drawImage(OFF,0,0);c.restore()}
  const t20=lt(20,'built')-.1,tp=sm(t20,t20+.5,u);
  if(tp>0){const e=eob(tp);c.save();c.translate(W/2,0);c.scale(e,e);
    big(c,'Built before',0,860,160,C.ink,'center',Math.min(1,tp*1.6));ser(c,'you asked.',0,1140,225,C.coral,'center',Math.min(1,tp*1.6));c.restore();
    cap(c,'timeline fan-out · in plain motion',W/2,1260,C.ink,24,'center',.5*sm(t20+.9,t20+1.5,u));
    cap(c,'the classic home-timeline design, 2012-13',W/2,1310,C.ink,18,'center',.4*sm(t20+1.1,t20+1.7,u))}
  if(u>lt(20,'asked')-.05){ping(c,W/2,1050,80,640,(u-lt(20,'asked'))/1.1,C.coral,10)}
  capK(c,u,18,'The lesson is *simple.*');capK(c,u,19,'Heavy work, *early.*')};

