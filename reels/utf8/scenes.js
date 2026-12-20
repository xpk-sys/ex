function avatar(c,x,y,r,col,a=1){if(r<=0||a<=0)return;c.save();c.globalAlpha=a;
  c.fillStyle='rgba(23,22,15,.13)';c.beginPath();c.ellipse(x+2,y+r*1.04,r*.85,r*.2,0,0,7);c.fill();
  circ(c,x,y,r,mixh(col,'#ffffff',.68));
  c.save();c.beginPath();c.arc(x,y,r,0,7);c.clip();c.fillStyle=col;c.beginPath();c.arc(x,y-r*.2,r*.3,0,7);c.fill();c.beginPath();c.ellipse(x,y+r*.82,r*.62,r*.5,0,Math.PI,2*Math.PI);c.fill();c.restore();
  c.strokeStyle=C.ink;c.lineWidth=Math.max(3,r*.07);c.beginPath();c.arc(x,y,r,0,7);c.stroke();c.restore()}
function stamp(c,x,y,s,rot,a,col=C.coral){if(a<=0)return;c.save();c.translate(x,y);c.rotate(rot);c.globalAlpha=a;c.strokeStyle=col;c.lineWidth=10;rr(c,-215,-54,430,108,18);c.stroke();c.lineWidth=3;rr(c,-201,-40,402,80,12);c.stroke();big(c,s,0,22,62,col,'center',a);c.restore()}
function pill(c,x,y,w,h,col,a=1){c.save();c.globalAlpha=a;c.fillStyle='rgba(23,22,15,.14)';rr(c,x-w/2+4,y-h/2+8,w,h,h/2);c.fill();c.fillStyle=col;rr(c,x-w/2,y-h/2,w,h,h/2);c.fill();c.restore()}
function qp(p,a,b,cx,cy){const e=p;return[(1-e)*(1-e)*a[0]+2*e*(1-e)*cx+e*e*b[0],(1-e)*(1-e)*a[1]+2*e*(1-e)*cy+e*e*b[1]]}

/* ===== UTF-8 vocabulary ===== */
function bcell(c,x,y,w,h,txt,col,a=1,o={}){if(w<=0||a<=0)return;c.save();c.globalAlpha=a;
  c.fillStyle='rgba(23,22,15,.13)';rr(c,x-w/2+3,y-h/2+7,w,h,h*.2);c.fill();
  const g=c.createLinearGradient(0,y-h/2,0,y+h/2);g.addColorStop(0,mixh(col,'#ffffff',o.hi===undefined?.4:o.hi));g.addColorStop(1,col);c.fillStyle=g;rr(c,x-w/2,y-h/2,w,h,h*.2);c.fill();
  c.strokeStyle=o.stroke||C.ink;c.lineWidth=o.lw||4;if(o.dash)c.setLineDash(o.dash);rr(c,x-w/2,y-h/2,w,h,h*.2);c.stroke();c.setLineDash([]);
  if(txt!==undefined&&txt!=='')big(c,txt,x,y+(o.fs||34)*.35,o.fs||34,o.tc||C.ink,'center',1);c.restore()}
function smiley(c,x,y,r,a=1){if(r<=0||a<=0)return;c.save();c.globalAlpha=a;
  c.fillStyle='rgba(23,22,15,.13)';c.beginPath();c.ellipse(x+2,y+r*1.05,r*.85,r*.2,0,0,7);c.fill();
  circ(c,x,y,r,C.butter);c.strokeStyle=C.ink;c.lineWidth=Math.max(3,r*.08);c.beginPath();c.arc(x,y,r,0,7);c.stroke();
  circ(c,x-r*.34,y-r*.18,r*.1,C.ink);circ(c,x+r*.34,y-r*.18,r*.1,C.ink);
  c.beginPath();c.arc(x,y+r*.05,r*.5,.15*Math.PI,.85*Math.PI);c.stroke();c.restore()}
function glyph(c,ch,x,y,s,col=C.ink,a=1){if(ch==='😀')smiley(c,x,y-s*.3,s*.42,a);else big(c,ch,x,y,s,col,'center',a)}
function napkin(c,x,y,w,h,a=1,rot=-.025){if(a<=0)return;c.save();c.globalAlpha=a;c.translate(x,y);c.rotate(rot);
  c.fillStyle='rgba(23,22,15,.14)';rr(c,-w/2+8,-h/2+16,w,h,22);c.fill();
  c.fillStyle='#fffdf6';rr(c,-w/2,-h/2,w,h,22);c.fill();c.strokeStyle='rgba(23,22,15,.3)';c.lineWidth=3;rr(c,-w/2,-h/2,w,h,22);c.stroke();
  c.strokeStyle='rgba(212,201,179,.55)';c.lineWidth=2;for(let i=0;i<22;i++){const xx=-w/2+30+i*((w-60)/21);for(let j=0;j<30;j++)if((i+j)%2===0)circ(c,xx,-h/2+30+j*((h-60)/29),3,'rgba(212,201,179,.55)')}
  c.restore()}
function cup(c,x,y,s,a=1,t=0){c.save();c.globalAlpha=a;c.translate(x,y);
  c.fillStyle='rgba(23,22,15,.13)';c.beginPath();c.ellipse(4,s*.62,s*.8,s*.16,0,0,7);c.fill();
  c.fillStyle=C.cream;c.strokeStyle=C.ink;c.lineWidth=5;c.beginPath();c.moveTo(-s*.5,-s*.4);c.lineTo(s*.5,-s*.4);c.lineTo(s*.38,s*.5);c.lineTo(-s*.38,s*.5);c.closePath();c.fill();c.stroke();
  c.beginPath();c.arc(s*.52,0,s*.2,-1.3,1.3);c.stroke();circ(c,0,-s*.4,0,C.ink);c.fillStyle=C.coral;rr(c,-s*.5,-s*.4,s,s*.14,6);c.fill();
  c.strokeStyle='rgba(23,22,15,.35)';c.lineWidth=5;c.lineCap='round';for(let k=-1;k<=1;k++){c.beginPath();for(let j=0;j<=10;j++){const q=j/10;const xx=k*s*.22+Math.sin(q*6+t*3+k)*s*.06,yy=-s*.55-q*s*.5;j?c.lineTo(xx,yy):c.moveTo(xx,yy)}c.stroke()}
  c.restore()}
const hex2=n=>n.toString(16).toUpperCase().padStart(2,'0');
const OFF=document.createElement('canvas');OFF.width=W;OFF.height=H;const oc=OFF.getContext('2d');
const SC=[];

/* ---------- 0 · HOOK: letter -> number -> 7 bits -> world ---------- */
SC[0]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'ASCII · 1963');
  const tl=lt(0,'letter'),tn=lt(0,'number'),ts=lt(1,'seven'),tw=lt(2,'world');
  const pa=eob(sm(.2,.8,u));
  const flip=sm(tn-.1,tn+.35,u);
  const sx=Math.abs(Math.cos(flip*Math.PI));
  if(pa>0){c.save();c.translate(540,640);c.scale(pa*(flip>0&&flip<1?Math.max(.05,sx):1),pa);
    bcell(c,0,0,300,300,'',flip<.5?C.paper:C.butter,1,{lw:6});
    if(flip<.5)big(c,'A',0,56,220,C.ink,'center');else big(c,'65',0,50,150,C.ink,'center');c.restore()}
  /* eight cells, seven used */
  const bits='01000001';
  for(let i=0;i<8;i++){const t0=ts-.1+i*.08,p=eob(sm(t0,t0+.35,u));if(p<=0)continue;
    const x=136+i*115,used=i>0;
    c.save();c.translate(x,1030);c.scale(p,p);
    bcell(c,0,0,100,130,bits[i],used?mixh(C.peri,'#ffffff',.2):C.sand,used?1:.45,{fs:60,dash:used?null:[10,10],tc:used?C.ink:'rgba(23,22,15,.4)'});c.restore()}
  const br=sm(ts+.5,ts+1,u);if(br>0){c.save();c.globalAlpha=br;c.strokeStyle=C.coral;c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(194,1130);c.lineTo(194,1160);c.lineTo(946,1160);c.lineTo(946,1130);c.stroke();c.restore();
    big(c,'7 bits',W/2,1245,84,C.coral,'center',br)}
  cap(c,'unused',136,1115,C.ink,18,'center',.5*sm(ts+.6,ts+1,u));
  /* the world arrives */
  const gl=['é','ж','ß','ñ','中','あ'];
  gl.forEach((g,i)=>{const t0=tw+i*.12,p=eob(sm(t0,t0+.4,u));if(p<=0)return;const an=-Math.PI/2+i*Math.PI/3,x=540+Math.cos(an)*430,y=630+Math.sin(an)*235;
    const bob=Math.sin(u*2+i)*8;bcell(c,x,y+bob,110*p,110*p,'',PAL[i%4],1,{hi:.5});big(c,g,x,y+bob+22,62*p,C.ink,'center',p>0?1:0)});
  capK(c,u,0,'Every letter is *a number.*');capK(c,u,1,'English fit in *seven bits.*');capK(c,u,2,'Then the *world* typed.')};

/* ---------- 1 · CODE PAGES ---------- */
SC[1]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'The code page era');
  const tr=lt(3,'region'),tc=lt(3,'code'),tb=lt(4,'bytes'),td=lt(4,'different'),tg=lt(5,'garbage'),to=lt(5,'open');
  const cols=[['Latin-1','é',C.coral],['Cyrillic','й',C.peri],['Greek','ι',C.sage]];
  const bp=eob(sm(tb-.2,tb+.3,u));
  if(bp>0){c.save();c.translate(540,590);c.scale(bp,bp);bcell(c,0,0,200,120,'E9',C.butter,1,{fs:70});c.restore();cap(c,'the same byte',540,690,C.ink,22,'center',.7*bp)}
  cols.forEach(([nm,ch,col],i)=>{const t0=tr+i*.35,p=eob(sm(t0,t0+.5,u));if(p<=0)return;const x=190+i*350,y=1000;
    c.save();c.translate(x,y);c.scale(p,p);monitor(c,0,0,260,col,1,u);c.restore();
    cap(c,nm,x,y+180,C.ink,24,'center',.8*p);
    const sh=sm(td+i*.25,td+i*.25+.4,u);
    if(sh>0){const q=sm(td+i*.25,td+i*.25+.5,u);const[xx,yy]=qp(eio(q),[540,650],[x,y-10],(540+x)/2,780);circ(c,xx,yy-5,58,C.paper);big(c,ch,xx,yy+30,96,C.ink,'center',1);}
    /* arrows from byte to monitors */
    const ar=sm(tc+i*.3,tc+i*.3+.5,u);if(ar>0&&sh<=0){c.save();c.globalAlpha=ar*.8;c.setLineDash([10,12]);c.strokeStyle=C.ink;c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(540,730);c.lineTo(lerp(540,x,ar),lerp(730,880,ar));c.stroke();c.restore()}});
  /* garbage */
  const gp=sm(tg-.1,tg+.5,u);
  if(gp>0){c.save();c.globalAlpha=gp;c.translate(540,1275);rr(c,-400,-70,800,140,26);c.fillStyle=C.ink;c.fill();
    const gs='Ð¿Ñ\u0080Ð¸Ð²ÐµÑ\u0082 cafÃ© ï¿½ æ\u0097¥æ\u009c¬';c.save();c.font='800 54px "Inter Tight"';c.fillStyle=C.coral;c.textAlign='center';
    const t=u*8|0;const junk='Ã©Ã¨â€™ï¿½Ð¿Ñ€Ð¸Ð²ÐµÑ‚';let s='';for(let i=0;i<15;i++)s+=junk[(i*3+t)%junk.length];c.fillText(s,0,18);c.restore();c.restore();
    cap(c,'mojibake',540,1385,C.coral,26,'center',.9*sm(tg+.3,tg+.8,u))}
  capK(c,u,3,'Every region, *its own code page.*');capK(c,u,4,'Same bytes, *different letters.*');capK(c,u,5,'On another machine: *garbage.*')};

/* ---------- 2 · UNICODE / UTF-16 ---------- */
const HEL=['H','e','l','l','o'];
SC[2]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'Unicode · 1991');
  const tu=lt(6,'unicode'),to=lt(6,'one'),tt=lt(7,'two'),td=lt(8,'doubled'),tz=lt(9,'zero'),tcs=lt(9,'strings');
  const f6=1-sm(tt-.2,tt+.3,u);
  const chips=[['U+0041','A'],['U+00E9','é'],['U+4E2D','中'],['U+1F600','😀']];
  if(f6>0)chips.forEach(([cp,g],i)=>{const p=eob(sm(tu+i*.18,tu+.45+i*.18,u));if(p<=0)return;const x=330+(i%2)*420,y=620+Math.floor(i/2)*250;
    c.save();c.translate(x,y);c.scale(p,p);bcell(c,0,0,340,200,'',C.paper,1);glyph(c,g,-70,28,100);big(c,cp,66,12,38,C.coral,'center');c.restore()});
  /* UTF-16 pairs */
  const X0=68,PW=176,PG=16;
  const px=i=>X0+i*(PW+PG);
  HEL.forEach((h,i)=>{const p=eob(sm(tt+i*.1,tt+.4+i*.1,u));if(p<=0)return;
    const hot=sm(tz,tz+.3,u);
    c.save();c.translate(px(i)+PW/2,700);c.scale(p,p);
    big(c,h,0,-95,80,C.ink,'center');
    bcell(c,-46,10,84,110,'00',mixh(C.sand,C.coral,hot*.8),1,{fs:44,tc:hot>0.3?C.cream:C.ink});bcell(c,46,10,84,110,hex2(h.charCodeAt(0)),C.peri,1,{fs:44});
    c.restore()});
  /* doubled bar */
  const bd=eo(sm(td-.2,td+.8,u));
  if(bd>0){const y1=980,y2=1080;
    cap(c,'ASCII / UTF-8',70,y1-48,C.ink,20,'left',.7*bd);cap(c,'UTF-16',70,y2-48,C.ink,20,'left',.7*bd);
    for(let i=0;i<5;i++){const p=eob(sm(td+i*.05,td+.3+i*.05,u));bcell(c,90+i*80,y1,70*p,52*p,'',C.sage,1,{lw:3});}
    for(let i=0;i<10;i++){const p=eob(sm(td+.25+i*.05,td+.55+i*.05,u));bcell(c,90+i*80,y2,70*p,52*p,'',i%2?C.peri:C.coral,1,{lw:3})}
    const x2=eob(sm(td+.7,td+1.1,u));if(x2>0){c.save();c.translate(950,1040);c.scale(x2,x2);big(c,'×2',0,30,100,C.coral,'center');c.restore()}}
  /* C string break */
  if(tz>0){const sp=eob(sm(tz,tz+.4,u));
    if(sp>0){const cs=tcs+.6;
      c.save();c.translate(540,1290);c.scale(sp,sp);pill(c,0,0,860,100,C.ink);
      big(c,'"H\\0e\\0l\\0l\\0o\\0"',0,16,52,C.cream,'center');c.restore();
      const st=sm(cs,cs+.3,u);if(st>0)stamp(c,540,850,'STRING ENDS',-.05,.95*st)}}
  capK(c,u,6,'One number, *every character.*');capK(c,u,7,'But *two bytes* each.');capK(c,u,8,'English *doubled.*');capK(c,u,9,'And C strings *broke.*')};

/* ---------- 3 · THE NAPKIN ---------- */
const ROWS=[['A','0xxxxxxx'],['é','110xxxxx 10xxxxxx'],['中','1110xxxx 10xxxxxx 10xxxxxx'],['😀','11110xxx 10xxxxxx 10xxxxxx 10xxxxxx']];
const RY=i=>660+i*118;
function utfRow(c,i,u,p,glow){const[g,pat]=ROWS[i],parts=pat.split(' ');
  c.save();c.globalAlpha=1;
  glyph(c,g,170,RY(i)+26,86*p);
  parts.forEach((pt,j)=>{const x=340+j*160,s=p>0?1:0;const lead=j===0;
    const nb=pt.length/8;const cc=lead?C.coral:C.peri;
    const q=eob(clamp(p*2-j*.3,0,1));if(q<=0)return;
    c.save();c.translate(x,RY(i));c.scale(q,q);
    if(lead&&glow>0)glow2(c,0,0,90,C.coral,glow);
    bcell(c,0,0,150,88,'',cc,1,{lw:4,hi:.45});
    /* bit text */
    const lead_n=lead?(pt.indexOf('x')<0?pt.length:pt.indexOf('x')):2;
    c.font='800 25px "Inter Tight"';c.textAlign='center';c.letterSpacing='0px';
    for(let b=0;b<8;b++){const ch=pt[b];const isx=ch==='x';c.fillStyle=isx?'rgba(23,22,15,.45)':C.cream;if(!isx&&glow>0)c.fillStyle='#fff';c.fillText(ch,-57.5+b*16.4,9)}
    c.restore()});
  c.restore()}
function glow2(c,x,y,r,col,a){c.save();c.globalAlpha=a*.5;c.fillStyle=col;rr(c,x-r*.65,y-r*.5,r*1.3,r,18);c.fill();c.restore()}
SC[3]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'New Jersey · September 1992');
  const t10=lt(10,'diner'),tk=lt(11,'ken'),tp=lt(11,'pike'),ta=lt(12,'letter'),to=lt(12,'one'),tw=lt(13,'two'),tf=lt(13,'four'),tl=lt(14,'leading'),tr=lt(15,'resync');
  const np=eob(sm(.25,.8,u));
  napkin(c,540,930,940,940,np);
  cup(c,880,470,76,eob(sm(t10-.2,t10+.4,u)),u);
  /* scribble phase */
  const sc1=1-sm(ta-.2,ta+.2,u);
  if(sc1>0){c.save();c.globalAlpha=sc1;
    const sk=sm(tk,tp+.6,u);
    c.strokeStyle='rgba(23,22,15,.55)';c.lineWidth=6;c.lineCap='round';c.lineJoin='round';
    const pts=[];for(let i=0;i<40;i++)pts.push([160+i*19,720+Math.sin(i*.9)*70+Math.sin(i*.31)*40+(i%7)*8]);
    c.beginPath();const n=Math.floor(pts.length*sk);for(let i=0;i<n;i++)i?c.lineTo(...pts[i]):c.moveTo(...pts[i]);c.stroke();
    const pts2=[];for(let i=0;i<30;i++)pts2.push([200+i*22,930+Math.cos(i*.7)*50]);
    c.beginPath();const n2=Math.floor(pts2.length*sm(tp,tp+.8,u));for(let i=0;i<n2;i++)i?c.lineTo(...pts2[i]):c.moveTo(...pts2[i]);c.stroke();
    c.restore();
    const kp=eob(sm(tk-.1,tk+.3,u)),pp=eob(sm(tp-.1,tp+.3,u));
    if(kp>0){c.save();c.translate(330,590);c.scale(kp,kp);pill(c,0,0,310,76,C.coral);cap(c,'Ken Thompson',0,9,C.cream,26,'center');c.restore();avatar(c,170,590,0,C.coral)}
    if(pp>0){c.save();c.translate(750,590);c.scale(pp,pp);pill(c,0,0,250,76,C.peri);cap(c,'Rob Pike',0,9,C.cream,26,'center');c.restore()}
    if(kp>0)ser(c,'a placemat',W/2,1230,88,C.ink,'center',.8*sm(tp+.3,tp+.9,u)*sc1)}
  /* rows */
  const hl=sm(tl,tl+.4,u)*(.55+.45*Math.sin(u*7)*.5+.2);
  const rowT=[ta-.1,tw-.1,tw+.45,tf-.1];
  for(let i=0;i<4;i++){const p=sm(rowT[i],rowT[i]+.55,u);if(p>0)utfRow(c,i,u,p,sm(tl,tl+.4,u)>0&&u<le(14)+.6?hl:0)}
  if(u>ta){cap(c,'1 byte',150,RY(0)+72,C.sage,22,'center',.9*sm(to,to+.4,u));
    const same=sm(to+.3,to+.8,u);if(same>0){c.save();c.translate(850,RY(0));c.scale(eob(same),eob(same));pill(c,0,0,230,60,C.sage);cap(c,'same as ASCII',0,8,C.ink,20,'center');c.restore()}}
  if(tw<u+1){['2','3','4'].forEach((n,i)=>{const t0=[tw,tw+.45,tf][i];cap(c,n+' bytes',150,RY(i+1)+72,C.ink,20,'center',.7*sm(t0,t0+.4,u))})}
  /* emoji grows */
  /* resync stream */
  const st=sm(tr-.7,tr-.3,u);
  if(st>0){c.save();c.globalAlpha=st;
    c.fillStyle='rgba(255,253,246,.96)';rr(c,70,1128,940,230,20);c.fill();c.strokeStyle=C.ink;c.lineWidth=4;rr(c,70,1128,940,230,20);c.stroke();
    /* stream of bytes: A | é(2) | 中(3) */
    const bs=[['L',C.sage],['L',C.coral],['c',C.peri],['L',C.coral],['c',C.peri],['c',C.peri],['L',C.sage]];
    const tx=i=>150+i*118;
    bs.forEach(([k,col],i)=>{bcell(c,tx(i),1250,96,84,k==='L'&&col===C.sage?'0…':(k==='L'?'11…':'10…'),col,1,{fs:30,lw:4})});
    const land=eob(sm(tr,tr+.4,u)),pos=3.0+0;
    /* pointer drops on a continuation byte (index 5) then steps back to lead (3) */
    const back=sm(tr+.55,tr+1.3,u);
    const idx=lerp(5,3,eio(back));
    const drop=eob(sm(tr-.1,tr+.35,u));
    c.save();c.translate(tx(idx),1170-90*(1-drop));
    c.fillStyle=C.ink;c.beginPath();c.moveTo(0,40);c.lineTo(-22,0);c.lineTo(22,0);c.closePath();c.fill();c.restore();
    if(back>0&&back<1){c.save();c.setLineDash([8,10]);c.strokeStyle=C.coral;c.lineWidth=5;c.beginPath();c.moveTo(tx(5),1212);c.quadraticCurveTo(tx(4),1335,tx(idx),1212);c.stroke();c.restore()}
    if(back>=1)ping(c,tx(3),1250,40,100,(sm(tr+1.3,tr+2,u)),C.coral,5);
    cap(c,'continuation? step back to a lead byte',540,1335,C.ink,20,'center',.7*sm(tr+.5,tr+1,u));
    c.restore()}
  capK(c,u,10,'A *diner* in New Jersey.');capK(c,u,11,'Thompson, Pike, *a placemat.*');capK(c,u,12,'A stays *one byte.*');capK(c,u,13,'The rest: *two to four.*');capK(c,u,14,'Leading bits *say how many.*');capK(c,u,15,'Resync *from any byte.*')};

/* ---------- 4 · THE CATCH ---------- */
const SQ=[['H',1],['é',2],['i',1],['中',3],['😀',4],['!',1],['A',1]];
SC[4]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'The catch');
  const tt=lt(16,'catch'),tw=lt(17,'widths'),tj=lt(18,'jump'),tn=lt(18,'nth'),ta=lt(18,'arithmetic'),tb=lt(19,'walk'),tbb=lt(19,'bytes');
  const UW=78,X0=(W-UW*13)/2,Y=800;
  const xs=[];let acc=0;SQ.forEach(([g,n])=>{xs.push(acc);acc+=n});
  const showW=sm(tt-.1,tt+.4,u);
  SQ.forEach(([g,n],i)=>{const p=eob(sm(tt+.2+i*.1,tt+.6+i*.1,u));if(p<=0)return;
    const w=n*UW-8,x=X0+xs[i]*UW+w/2+4;
    const col=[C.sage,C.butter,C.sage,C.peri,C.coral,C.sage,C.sage][i];
    c.save();c.translate(x,Y);c.scale(1,p);bcell(c,0,0,w,130,'',col,1,{lw:4});
    c.restore();glyph(c,g,x,Y+24,70,C.ink,p);
    cap(c,n+'B',x,Y+108,C.ink,18,'center',.6*p*sm(tw,tw+.4,u))});
  /* naive jump: index 4 * width 1 */
  const jp=sm(tj,tj+.5,u);
  if(jp>0){const n=4;cap(c,'5th character  →  4 × width = ?',540,540,C.ink,30,'center',jp);
    const land=X0+5.5*UW;
    const drop=eob(sm(ta,ta+.5,u));
    c.save();c.translate(lerp(540,land,drop),lerp(600,640,drop));
    c.fillStyle=C.coral;c.beginPath();c.moveTo(0,90);c.lineTo(-24,40);c.lineTo(24,40);c.closePath();c.fill();c.restore();
    /* lands mid-character */
    const bad=sm(ta+.4,ta+.8,u);if(bad>0){c.save();c.globalAlpha=bad;line(c,land-30,880,land+30,940,C.coral,10);line(c,land+30,880,land-30,940,C.coral,10);c.restore();
      stamp(c,W/2,1060,'MID-CHARACTER',-.04,.95*bad)}}
  /* walk */
  const wk=sm(tb,tb+1.9,u);
  if(wk>0){const k=Math.min(4,Math.floor(wk*5));
    c.save();c.globalAlpha=.95;c.fillStyle='rgba(255,250,240,.0)';c.restore();
    const gone=1-sm(tb-.1,tb+.2,u);
    /* hops along characters */
    const pos=idx=>X0+(xs[idx]+SQ[idx][1]/2)*UW;
    const f=wk*5,i0=Math.min(4,Math.floor(f)),fr=f-Math.floor(f);
    const a=pos(i0),b=pos(Math.min(4,i0+1));
    const x=Math.min(4,f)>=4?pos(4):lerp(a,b,eio(fr)),y=940-Math.sin(clamp(fr,0,1)*Math.PI)*60*(f<4?1:0);
    circ(c,x,y+30,18,C.coral);c.strokeStyle=C.ink;c.lineWidth=4;c.beginPath();c.arc(x,y+30,18,0,7);c.stroke();
    cap(c,'walk, counting one by one',540,1240,C.ink,34,'center',.85*sm(tb,tb+.4,u)*(1));
    for(let i=0;i<=Math.min(4,Math.floor(f));i++)big(c,String(i+1),pos(i),1030,40,C.coral,'center',.9)}
  capK(c,u,16,'There\'s *a catch.*');capK(c,u,17,'Characters have *different widths.*');capK(c,u,18,'No jump to *the Nth.*');capK(c,u,19,'You *walk* the bytes.')};

/* ---------- 5 · TODAY + LESSON ---------- */
function hero5(c,u){eyebrow(c,u,'Today');
  const tv=lt(20,'vast'),tm=lt(20,'web'),tw=lt(21,'winning'),tc=lt(22,'contained');
  /* garbled -> clean */
  const rs=eob(sm(.3,.8,u)),fix=sm(tv-.2,tv+.5,u);
  if(rs>0){c.save();c.translate(540,610);c.scale(rs,rs);
    big(c,'cafÃ©',0,0,170,C.coral,'center',1-fix);
    big(c,'café',0,0,170,C.ink,'center',fix);
    if(fix>0&&fix<1){c.save();c.globalAlpha=Math.sin(fix*Math.PI);ping(c,0,-40,60,260,fix,C.sage,8);c.restore()}
    c.restore();
    cap(c,fix<.5?'mojibake':'clean text',540,700,fix<.5?C.coral:C.sage,28,'center',.9*rs)}
  /* tiles of web pages */
  const fT=1-sm(tw-.1,tw+.3,u);
  if(fT>0){const n0=sm(tm-.2,tm+.2,u);
    for(let i=0;i<40;i++){const col=i,cx=i%10,ry=Math.floor(i/10);const p=eob(sm(tm-.1+i*.02,tm+.3+i*.02,u));if(p<=0)continue;
      const x=135+cx*90,y=880+ry*100;const on=![7,19,28,34].includes(i);
      c.save();c.globalAlpha=fT;c.translate(x,y);c.scale(p,p);bcell(c,0,0,74,84,'',on?C.sage:C.sand,on?1:.7,{lw:3});
      if(on){big(c,'8',0,10,30,C.ink,'center',.7)}c.restore()}
    cap(c,'web pages',540,1300,C.ink,24,'center',.6*fT*sm(tm,tm+.5,u))}
  /* nested boxes */
  const nb=sm(tw,tw+.5,u);
  if(nb>0){const e=eob(nb);c.save();c.translate(540,1000);c.scale(e,e);
    rr(c,-420,-260,840,520,40);c.fillStyle='rgba(23,22,15,.12)';c.save();c.translate(6,12);c.fill();c.restore();
    rr(c,-420,-260,840,520,40);c.fillStyle=mixh(C.peri,'#ffffff',.55);c.fill();c.strokeStyle=C.ink;c.lineWidth=6;c.stroke();
    big(c,'UTF-8',0,-175,84,C.ink,'center');
    const ip=eob(sm(tc,tc+.5,u));c.save();c.translate(0,70);c.scale(ip,ip);
    bcell(c,0,0,520,250,'',C.coral,1,{lw:6});big(c,'ASCII',0,26,100,C.cream,'center');c.restore();
    c.restore()}}
SC[5]=(c,u)=>{bgFill(c,C.bg);
  const hf=1-sm(le(22)+.15,le(22)+.6,u);
  if(hf>=1)hero5(c,u);else if(hf>0){oc.clearRect(0,0,W,H);hero5(oc,u);c.save();c.globalAlpha=hf;c.drawImage(OFF,0,0);c.restore()}
  const t23=lt(23,'backwards')-.1,tp=sm(t23,t23+.5,u);
  if(tp>0){const e=eob(tp);c.save();c.translate(W/2,0);c.scale(e,e);
    big(c,'Backwards compatible',0,860,92,C.ink,'center',Math.min(1,tp*1.6));ser(c,'by design.',0,1130,230,C.coral,'center',Math.min(1,tp*1.6));c.restore();
    cap(c,'UTF-8 · Thompson & Pike · 1992',W/2,1260,C.ink,24,'center',.5*sm(t23+.9,t23+1.5,u))}
  if(u>lt(23,'design')-.05){ping(c,W/2,1030,80,640,(u-lt(23,'design'))/1.1,C.coral,10)}
  capK(c,u,20,'The *vast majority* of web.');capK(c,u,21,'The winner *didn\'t replace* it.');capK(c,u,22,'It *contained* it.')};
