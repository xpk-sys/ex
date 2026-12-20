/* ===== Git vocabulary ===== */
function fcard(c,x,y,w,h,col,a=1,o={}){if(w<=0||a<=0)return;c.save();c.globalAlpha=a;c.translate(x,y);
  const f=w*.28;
  c.fillStyle='rgba(23,22,15,.13)';rr(c,-w/2+4,-h/2+9,w,h,12);c.fill();
  const g=c.createLinearGradient(0,-h/2,0,h/2);g.addColorStop(0,mixh(col,'#ffffff',.6));g.addColorStop(1,mixh(col,'#ffffff',.25));
  c.fillStyle=o.ghost?'rgba(252,250,242,.5)':g;rr(c,-w/2,-h/2,w,h,12);c.fill();
  if(o.ghost){c.setLineDash([9,9])}
  c.strokeStyle=o.stroke||C.ink;c.lineWidth=o.lw||4;rr(c,-w/2,-h/2,w,h,12);c.stroke();c.setLineDash([]);
  if(!o.ghost){c.fillStyle=col;for(let i=0;i<4;i++){rr(c,-w*.32,-h*.28+i*h*.17,w*(i===3?.35:.64),h*.075,h*.035);c.fill()}
    c.fillStyle=mixh(col,'#17160f',.15);c.beginPath();c.moveTo(w/2-f,-h/2);c.lineTo(w/2,-h/2+f);c.lineTo(w/2-f,-h/2+f);c.closePath();c.fill()}
  c.restore()}
function htag(c,x,y,s,col,a=1,sz=24){if(a<=0)return;c.save();c.globalAlpha=a;const w=s.length*sz*.66+34,h=sz*1.9;
  c.fillStyle='rgba(23,22,15,.13)';rr(c,x-w/2+3,y-h/2+6,w,h,h/2);c.fill();c.fillStyle=col;rr(c,x-w/2,y-h/2,w,h,h/2);c.fill();
  c.font=`700 ${sz}px "Inter Tight"`;c.letterSpacing='1px';c.fillStyle=col===C.butter||col===C.sand||col===C.sage?C.ink:C.cream;c.textAlign='center';c.textBaseline='alphabetic';c.fillText(s,x,y+sz*.34);c.restore()}
function arrow(c,x1,y1,x2,y2,col=C.ink,lw=5,p=1,dash){if(p<=0)return;const x=lerp(x1,x2,p),y=lerp(y1,y2,p);c.save();if(dash)c.setLineDash(dash);line(c,x1,y1,x,y,col,lw);c.setLineDash([]);
  if(p>.85){const an=Math.atan2(y2-y1,x2-x1),s=lw*3.2;c.fillStyle=col;c.beginPath();c.moveTo(x,y);c.lineTo(x-Math.cos(an-.45)*s,y-Math.sin(an-.45)*s);c.lineTo(x-Math.cos(an+.45)*s,y-Math.sin(an+.45)*s);c.closePath();c.fill()}c.restore()}
function node(c,x,y,r,col,a=1){if(r<=0||a<=0)return;c.save();c.globalAlpha=a;c.fillStyle='rgba(23,22,15,.13)';c.beginPath();c.ellipse(x+2,y+r*1.05,r*.85,r*.2,0,0,7);c.fill();circ(c,x,y,r,col);c.strokeStyle=C.ink;c.lineWidth=4;c.beginPath();c.arc(x,y,r,0,7);c.stroke();c.restore()}
function person(c,x,y,r,col,a=1){if(r<=0||a<=0)return;c.save();c.globalAlpha=a;c.fillStyle='rgba(23,22,15,.13)';c.beginPath();c.ellipse(x+2,y+r*1.04,r*.85,r*.2,0,0,7);c.fill();
  circ(c,x,y,r,mixh(col,'#ffffff',.68));c.save();c.beginPath();c.arc(x,y,r,0,7);c.clip();c.fillStyle=col;c.beginPath();c.arc(x,y-r*.2,r*.3,0,7);c.fill();c.beginPath();c.ellipse(x,y+r*.82,r*.62,r*.5,0,Math.PI,2*Math.PI);c.fill();c.restore();
  c.strokeStyle=C.ink;c.lineWidth=Math.max(3,r*.07);c.beginPath();c.arc(x,y,r,0,7);c.stroke();c.restore()}
function crossOut(c,x,y,s,p,col=C.coral){if(p<=0)return;line(c,x-s,y-s,x-s+2*s*clamp(p*2),y-s+2*s*clamp(p*2),col,12);if(p>.5)line(c,x+s,y-s,x+s-2*s*clamp(p*2-1),y-s+2*s*clamp(p*2-1),col,12)}
function stampT(c,s,x,y,rot,a,col=C.coral){if(a<=0)return;c.save();c.translate(x,y);c.rotate(rot);c.globalAlpha=a;c.strokeStyle=col;c.lineWidth=9;rr(c,-190,-50,380,100,18);c.stroke();big(c,s,0,22,62,col,'center',a);c.restore()}

const SC=[];
/* ---------- 0 · HOOK ---------- */
SC[0]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'Linux kernel · April 2005');
  const tk=lt(0,'linux'),tl=lt(0,'lost'),tn=lt(1,'linus'),tf=lt(1,'fast'),tg=lt(2,'wrote');
  const kp=eob(sm(tk-.2,tk+.4,u));
  if(kp>0){c.save();c.translate(540,640);c.scale(kp,kp);tile(c,0,0,230,C.peri);cap(c,'Linux',0,10,C.cream,38,'center');cap(c,'kernel',0,52,C.cream,22,'center',.8);c.restore()}
  /* old tool */
  const lost=sm(tl,tl+.5,u),fall=eio(sm(tl+.1,tl+1.1,u)),tp=eob(sm(tk+.6,tk+1.1,u));
  const ty=lerp(960,1380,fall);
  if(tp>0&&fall<1){c.save();c.globalAlpha=1-fall*.9;c.translate(540,ty);c.rotate(fall*.5);c.scale(tp,tp);
    arrow(c,0,-170,0,-90,C.ink,5,1-fall);
    pill(c,0,0,360,100,C.sand,1);cap(c,'BitKeeper',0,10,C.ink,32,'center');c.restore();
    if(lost>0&&fall<.2)crossOut(c,540,960,60,lost)}
  if(lost>0){stampT(c,'LICENSE PULLED',540,1130,-.08,sm(tl+.1,tl+.35,u)*(1-sm(tl+1.1,tl+1.5,u))*.95)}
  /* linus */
  const pn=eob(sm(tn-.1,tn+.4,u));if(pn>0){person(c,200,960,70*pn,C.coral);cap(c,'Linus',200,1090,C.ink,24,'center',.7*pn)}
  const clk=sm(tn+.3,tf,u);if(pn>0){const cx=880,cy=960;c.save();c.globalAlpha=pn;circ(c,cx,cy,70,C.paper);c.strokeStyle=C.ink;c.lineWidth=6;c.beginPath();c.arc(cx,cy,70,0,7);c.stroke();
    line(c,cx,cy,cx,cy-46,C.ink,6);line(c,cx,cy,cx+Math.sin(u*9)*40,cy-Math.cos(u*9)*40,C.coral,5);c.restore();cap(c,'fast',cx,1090,C.coral,24,'center',.8*sm(tf-.2,tf+.2,u))}
  if(pn>0){const q=sm(tn+.2,tn+.8,u);if(q>0)arrow(c,300,960,lerp(300,440,q),960,C.ink,5,1,[10,12])}
  /* git is born */
  const gp=eob(sm(tg-.1,tg+.5,u));
  if(gp>0){c.save();c.translate(540,1010);c.scale(gp,gp);
    const pts=[[-110,40],[0,-30],[110,40],[0,100]];
    arrow(c,-110,40,0,-30,C.ink,6);arrow(c,0,-30,110,40,C.ink,6);line(c,0,-30,0,100,C.ink,6);
    pts.forEach((p,i)=>node(c,p[0],p[1],34,i===0?C.sage:i===1?C.coral:C.butter));
    c.restore();ping(c,540,1010,60,300,(u-tg)/1.1,C.coral,8);
    big(c,'git',W/2,1230,120,C.ink,'center',sm(tg+.2,tg+.6,u))}
  capK(c,u,0,'The kernel *lost* its tool.');capK(c,u,1,'Linus needed one, *fast.*');capK(c,u,2,'So he *wrote Git.*')};
function pill(c,x,y,w,h,col,a=1){c.save();c.globalAlpha=a;c.fillStyle='rgba(23,22,15,.14)';rr(c,x-w/2+4,y-h/2+8,w,h,h/2);c.fill();c.fillStyle=col;rr(c,x-w/2,y-h/2,w,h,h/2);c.fill();c.restore()}

/* ---------- 1 · THE OBVIOUS WAY ---------- */
SC[1]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'The obvious way · CVS, Subversion');
  const tc=lt(3,'changes'),te=lt(4,'edits'),tr=lt(5,'replay'),ts=lt(6,'slow'),tb=lt(6,'branch');
  /* base file + delta stack */
  const bp=eob(sm(tc-.5,tc+.1,u));fcard(c,300,640,170*bp,210*bp,C.peri,1);cap(c,'v1',300,780,C.ink,24,'center',.7*bp);
  for(let i=0;i<9;i++){const t0=te+i*.17,p=eob(sm(t0,t0+.3,u));if(p<=0)continue;
    const y=560+i*72,x=640;c.save();c.globalAlpha=Math.min(1,p);c.translate(x+(1-p)*80,y);
    c.fillStyle='rgba(23,22,15,.12)';rr(c,-206,-24+6,420,56,14);c.fill();c.fillStyle=C.paper;rr(c,-210,-28,420,56,14);c.fill();c.strokeStyle=C.ink;c.lineWidth=3;rr(c,-210,-28,420,56,14);c.stroke();
    cap(c,'v'+(i+2),-180,8,C.ink,22,'left');cap(c,'+'+(2+(i*3)%5)+'  −'+(1+(i*2)%3),180,8,C.coral,22,'right');
    c.fillStyle=C.coral;rr(c,-100,-8,50+(i*13)%60,16,8);c.fill();c.restore()}
  arrow(c,390,640,415,640,C.ink,4,sm(te-.1,te+.3,u));
  /* replay dot */
  const rp=sm(tr,tr+1.8,u);if(rp>0&&rp<1){const k=Math.min(8,Math.floor(rp*10));for(let i=0;i<=k;i++)ping(c,640,560+i*72,20,60,clamp((rp*10-i)*.9),C.coral,5);
    const i=Math.min(8,rp*9.2);glow(c,640,560+i*72,70,C.coral,.55);circ(c,640,560+i*72,13,C.coral)}
  if(rp>0){const cnt=Math.min(9,Math.floor(rp*10));big(c,'replay '+cnt+' / 9',760,1270,64,C.coral,'center',.9*sm(tr,tr+.3,u))}
  /* slow + branch */
  const sl=sm(ts-.1,ts+.25,u);stampT(c,'SLOW',230,930,-.1,sl*.95);
  const bb=sm(tb-.1,tb+.9,u);
  if(bb>0){const bx=100,by=1330;c.save();c.globalAlpha=Math.min(1,bb*2);arrow(c,bx,by,bx+120,by,C.ink,5,1);
    for(let k=0;k<2;k++){const yy=by+(k?60:-60),p=sm(.0+k*.2,.8,bb);line(c,bx+120,by,bx+120+(1)*40,yy,C.ink,5);
      for(let j=0;j<4;j++){const q=eob(clamp(bb*1.4-j*.2-k*.1));fcard(c,bx+240+j*60,yy,44*q,56*q,PAL[(j+k)%4],1,{lw:3})}}
    c.restore()}
  capK(c,u,3,'Store the *changes.*');capK(c,u,4,'A list of *edits* per file.');capK(c,u,5,'*Replay* to read it.');capK(c,u,6,'Slow. *Painful* to branch.')};

/* ---------- 2 · THE FLIP ---------- */
const BL=[[150,940],[290,940],[430,940],[690,940]];
SC[2]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'The flip · 2005');
  const tf=lt(7,'flipped'),ts=lt(7,'snapshots'),tb=lt(8,'blob'),th=lt(8,'hash'),tsa=lt(9,'same'),to=lt(9,'once'),tt=lt(10,'tree'),tcm=lt(10,'commit');
  const cols=[C.coral,C.butter,C.sage,C.coral];
  const hs=['a3f9','7c21','e5b0','d41c'];
  /* frames */
  const f1=eob(sm(tf-.2,tf+.4,u)),f2=eob(sm(tsa-.3,tsa+.3,u));
  const frame=(x0,w,p,lab,col)=>{if(p<=0)return;c.save();c.globalAlpha=Math.min(1,p);c.setLineDash([16,12]);c.strokeStyle=col;c.lineWidth=5;rr(c,x0,760,w,340,26);c.stroke();c.setLineDash([]);c.restore()};
  frame(70,440,f1,'',C.ink);frame(580,440,f2,'',C.coral);
  const sn1=sm(ts,ts+.4,u);cap(c,'snapshot 1',290,1140,C.ink,22,'center',.7*sn1);cap(c,'snapshot 2',800,1140,C.coral,22,'center',.8*f2);
  /* cards */
  for(let i=0;i<3;i++){const p=eob(sm(tf+i*.15,tf+.45+i*.15,u));fcard(c,BL[i][0],BL[i][1]-40,120*p,150*p,cols[i])}
  const p4=eob(sm(tsa+.1,tsa+.6,u));
  /* snapshot2 cards: ghost B,C + new A2 */
  [[690,1],[830,2]].forEach(([x,i],j)=>{const p=eob(sm(tsa+.1+j*.12,tsa+.6+j*.12,u));if(p>0){fcard(c,x,900,120*p,150*p,cols[i],.9,{ghost:1,lw:3})}});
  fcard(c,950,900,120*p4,150*p4,C.coral);
  /* reuse arrows (curves down to originals) */
  [[690,290],[830,430]].forEach(([x,x2],j)=>{const p=sm(to-.4+j*.2,to+.5+j*.2,u);if(p<=0)return;
    c.save();c.setLineDash([12,10]);c.strokeStyle=C.coral;c.lineWidth=5;c.lineCap='round';c.beginPath();
    const steps=30;for(let s=0;s<=steps*p;s++){const q=s/steps,xx=lerp(x,x2,q),yy=1000+Math.sin(q*Math.PI)*(130+j*35);s?c.lineTo(xx,yy):c.moveTo(xx,yy)}c.stroke();c.restore()});
  /* hashes */
  [0,1,2].forEach(i=>{htag(c,BL[i][0],1085,hs[i],i===1?C.butter:i===2?C.sage:C.coral,sm(th+i*.12,th+.4+i*.12,u),22)});
  htag(c,950,1005,hs[3],C.coral,p4,22);
  const hl=sm(tb-.2,tb+.3,u);cap(c,'blob',290,1200,C.ink,26,'center',.75*hl*(1-sm(to,to+.3,u)));
  const so=eob(sm(to,to+.5,u));if(so>0){c.save();c.translate(540,1265);c.scale(so,so);pill(c,0,0,420,66,C.sage);cap(c,'stored once',0,9,C.ink,26,'center');c.restore()}
  /* tree + commit */
  const tp=eob(sm(tt-.1,tt+.4,u));
  if(tp>0){htag(c,290,725,'tree',C.peri,tp,26);htag(c,800,725,'tree',C.peri,tp,26)}
  const cp=eob(sm(tcm-.1,tcm+.4,u));
  if(cp>0){node(c,290,570,46*cp,C.ink);cap(c,'commit',290,577,C.cream,15,'center',cp);node(c,800,570,46*cp,C.coral);cap(c,'commit',800,577,C.cream,15,'center',cp);
    arrow(c,290,620,290,690,C.ink,5,sm(tcm+.2,tcm+.5,u));arrow(c,800,620,800,690,C.ink,5,sm(tcm+.2,tcm+.5,u));
    arrow(c,752,570,342,570,C.ink,5,sm(tcm+.35,tcm+.8,u));cap(c,'parent',545,552,C.ink,18,'center',.6*sm(tcm+.6,tcm+.9,u))}
  capK(c,u,7,'Git stores *snapshots.*');capK(c,u,8,'Blobs named by *hash.*');capK(c,u,9,'Same content, *stored once.*');capK(c,u,10,'Tree. *Commit.* Done.')};

/* ---------- 3 · BRANCHES ---------- */
SC[3]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'Branches');
  const tj=lt(11,'branch'),tp=lt(11,'pointer'),tn=lt(12,'name'),tf=lt(12,'forty'),tc=lt(13,'costs'),tz=lt(13,'nothing');
  /* commit chain */
  const xs=[140,320,500,680,860];
  xs.forEach((x,i)=>{if(i)arrow(c,x-40,1000,x-140,1000,C.ink,5,sm(.1+i*.15,.4+i*.15,u));node(c,x,1000,36*eob(sm(.1+i*.15,.45+i*.15,u)),i===4?C.coral:C.sand)});
  /* main pointer */
  const m=eob(sm(.9,1.4,u));if(m>0){htag(c,860,830,'main',C.ink,m,28);arrow(c,860,865,860,950,C.ink,5,sm(1,1.4,u))}
  /* feature pointer */
  const fp=eob(sm(tj-.1,tj+.4,u));
  if(fp>0){const y=lerp(830,640,0);htag(c,500,760,'feature',C.peri,fp,28);arrow(c,500,800,500,950,C.peri,5,sm(tp-.1,tp+.4,u),[1,0])}
  /* 40 chars */
  const k=sm(tn,tn+.4,u);
  if(k>0){c.save();c.globalAlpha=k;c.fillStyle='rgba(23,22,15,.12)';rr(c,84,1186,912,110,20);c.fill();c.fillStyle=C.paper;rr(c,80,1180,912,110,20);c.fill();c.strokeStyle=C.ink;c.lineWidth=4;rr(c,80,1180,912,110,20);c.stroke();
    const hex='3f2a9c1e0b7d84a65c2f19d03e8ab4607c15f2d9';const n=Math.floor(sm(tf-.6,tf+.7,u)*40);
    c.font='700 31px "Inter Tight"';c.letterSpacing='2px';c.fillStyle=C.ink;c.textAlign='left';c.textBaseline='alphabetic';c.fillText(hex.slice(0,n),104,1250);c.restore();
    cap(c,'one commit hash · about 40 characters',536,1335,C.coral,22,'center',.85*sm(tf,tf+.5,u))}
  /* free branches */
  const nm=['idea','fix','test','login','ui','api'];
  for(let i=0;i<6;i++){const t0=tc+.15+i*.16,p=eob(sm(t0,t0+.35,u));if(p<=0)continue;const x=xs[(i+1)%5]+((i>2)?0:0),yy=500+(i%3)*0;
    const px=170+i*155,py=560;htag(c,px,py,nm[i],PAL[i%4],p,22);arrow(c,px,py+36,xs[Math.min(4,i%5)],960,PAL[i%4],4,p*.9)}
  const z=eob(sm(tz-.1,tz+.4,u));if(z>0){c.save();c.translate(W/2,430);c.scale(z,z);big(c,'0 copied',0,0,100,C.sage,'center');c.restore();cap(c,'files duplicated',W/2,470,C.ink,22,'center',.6*z)}
  capK(c,u,11,'A branch is a *pointer.*');capK(c,u,12,'A name. *Forty* characters.');capK(c,u,13,'Costs *almost nothing.*')};

/* ---------- 4 · THE CATCH ---------- */
SC[4]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'The catch');
  const th=lt(14,'hashes'),to=lt(15,'one'),tw=lt(15,'whole'),tcb=lt(16,'cheap'),ti=lt(16,'idea');
  const fp=eob(sm(.2,.7,u));fcard(c,300,700,200*fp,250*fp,C.peri);
  const code1='hello',code2='hellp';
  const flip=sm(to,to+.3,u)>.5;
  if(fp>0){c.save();c.globalAlpha=fp;pill(c,300,900,260,60,C.paper);cap(c,flip?code2:code1,300,909,flip?C.coral:C.ink,26,'center');c.restore()}
  const hs1='9b74c2e1',hs2='f03a5d87';
  const hp=eob(sm(th,th+.4,u));
  if(hp>0){arrow(c,420,700,640,700,C.ink,5,sm(th,th+.4,u));c.save();c.translate(820,700);c.scale(hp,hp);
    const sw=flip?sm(to,to+.5,u):0;const col=flip?C.coral:C.sage;
    const sh=flip?1:0;
    pill(c,0,0,340,100,col);
    let t=flip?hs2:hs1;if(flip&&sw<1){t=''.padEnd(8).split('').map((_,i)=>'0123456789abcdef'[Math.floor(rng(i+Math.floor(u*30))()*16)]).join('')}
    big(c,t,0,16,52,C.cream,'center');c.restore();cap(c,'sha-1 hash',820,790,C.ink,20,'center',.6*hp)}
  if(flip){const sw=sm(to+.3,to+.9,u);const sh=Math.sin(u*40)*6*(1-sw);c.save();c.translate(sh,0);stampT(c,'NEW HASH',W/2,1000,-.05,sm(to+.3,to+.6,u)*.95);c.restore()}
  /* parents chain: why - hash covers history */
  const cc=sm(tw-.2,tw+.5,u);
  for(let i=0;i<4;i++){const x=180+i*240;if(i)arrow(c,x-60,1130,x-180+60,1130,C.ink,5,cc);node(c,x,1130,40*eob(sm(tw-.3+i*.1,tw+.2+i*.1,u)),flip&&i>=2&&u>tw+.3?C.coral:C.sand)}
  cap(c,'every commit hashes its parent',W/2,1215,C.ink,22,'center',.6*cc);
  /* branch fan */
  const bf=sm(tcb,tcb+1.5,u);
  if(bf>0){c.save();c.globalAlpha=Math.min(1,bf*3);
    const pa=[0,1,2,3].map(i=>mkPath([[880,1180],[920,1180-70-i*40],[960,1180-140-i*90]]));
    c.restore()}
  const nm=['bugfix','login','idea'],bx=[...Array(3)].map((_,i)=>i);
  if(u>tcb-.1){c.save();c.globalAlpha=sm(tcb-.1,tcb+.3,u);cap(c,'one branch per idea',W/2,1410,C.coral,28,'center',1);c.restore()}
  for(let i=0;i<3;i++){const t0=tcb+.4+i*(ti-tcb)*.35,p=eob(sm(t0,t0+.4,u));if(p>0){htag(c,300+i*240,1330,nm[i],PAL[(i+1)%4],p,22);arrow(c,300+i*240,1305,300+i*240,1175,PAL[(i+1)%4],4,p)}}
  capK(c,u,14,'It *hashes* everything.');capK(c,u,15,'One byte, *new hash.*');capK(c,u,16,'Cheap branches. *One per idea.*')};

/* ---------- 5 · TODAY + TITLE ---------- */
const OFF=document.createElement('canvas');OFF.width=W;OFF.height=H;const oc=OFF.getContext('2d');
function hero5(c,u){eyebrow(c,u,'Today');
  const tn=lt(17,'nearly'),te=lt(17,'every'),tp=lt(18,'platforms');
  /* grid of devs */
  const R=rng(7);const N=40;
  for(let i=0;i<N;i++){const x=110+(i%8)*123,y=470+Math.floor(i/8)*118;const p=eob(sm(tn+i*.045-.1,tn+i*.045+.3,u));if(p<=0)continue;
    person(c,x,y,34*p,PAL[Math.floor(R()*4)]);
    const k=sm(te+.2,te+.9,u);if(k>0){const lit=sm(te+.2+i*.02,te+.5+i*.02,u);if(lit>0){c.save();c.globalAlpha=lit;node(c,x+28,y-26,11,C.sage);c.restore()}}}
  const pc=eob(sm(te,te+.5,u));if(pc>0){c.save();c.translate(W/2,1130);c.scale(pc,pc);big(c,'git',0,0,110,C.ink,'center');c.restore()}
  const nm=['hosting','reviews','CI'];
  for(let i=0;i<3;i++){const p=eob(sm(tp+i*.15,tp+.45+i*.15,u));if(p>0){c.save();c.translate(230+i*310,1260);c.scale(p,p);tile(c,0,0,120,PAL[(i+1)%4]);cap(c,nm[i],0,98,C.ink,20,'center');c.restore();arrow(c,230+i*310,1195,230+i*310,1195-30*p,C.ink,4,1)}}
}
SC[5]=(c,u)=>{bgFill(c,C.bg);
  const hf=1-sm(le(19)+.1,le(19)+.5,u);
  if(hf>=1)hero5(c,u);else if(hf>0){oc.clearRect(0,0,W,H);hero5(oc,u);c.save();c.globalAlpha=hf;c.drawImage(OFF,0,0);c.restore()}
  /* lesson: changes crossed out, picture kept */
  const tl=lt(20,'changes'),tk=lt(20,'keep'),tp=lt(20,'picture');
  const lp=sm(tl-.2,tl+.3,u)*(1-sm(le(20)+.1,le(20)+.5,u));
  const t20=lt(21,'everything')-.1,tpp=sm(t20,t20+.5,u);
  if(tpp>0){const e=eob(tpp);c.save();c.translate(W/2,0);c.scale(e,e);
    for(let i=0;i<3;i++)fcard(c,-150+i*150,520,110,140,PAL[i],Math.min(1,tpp*1.4),{lw:3});
    big(c,'Everything is',0,860,150,C.ink,'center',Math.min(1,tpp*1.6));ser(c,'a snapshot.',0,1130,215,C.coral,'center',Math.min(1,tpp*1.6));c.restore();
    cap(c,'how Git thinks · in plain motion',W/2,1260,C.ink,24,'center',.5*sm(t20+.9,t20+1.5,u));
    cap(c,'Linus Torvalds, 2005',W/2,1310,C.ink,18,'center',.4*sm(t20+1.1,t20+1.7,u))}
  if(u>lt(21,'snapshot')-.05)ping(c,W/2,1050,80,640,(u-lt(21,'snapshot'))/1.1,C.coral,10);
  if(lp>0){const s=sm(tl,tl+.8,u);
    c.save();c.globalAlpha=lp;for(let i=0;i<3;i++){pill(c,300,560+i*80,300,56,C.sand);cap(c,'+ edit '+(i+1),300,570+i*80,C.ink,22,'center')}crossOut(c,300,640,120,s);
    const pp=eob(sm(tp-.1,tp+.4,u));fcard(c,780,640,200*pp,250*pp,C.sage,1);c.restore()}
  capK(c,u,17,'Nearly *every* developer.');capK(c,u,18,'Whole *platforms* on top.');capK(c,u,19,'The lesson is *simple.*');capK(c,u,20,'Keep the *picture.*')};
