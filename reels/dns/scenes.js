function pill(c,x,y,w,h,col,a=1){c.save();c.globalAlpha=a;c.fillStyle="rgba(23,22,15,.14)";rr(c,x-w/2+4,y-h/2+8,w,h,h/2);c.fill();c.fillStyle=col;rr(c,x-w/2,y-h/2,w,h,h/2);c.fill();c.restore()}
/* ===== DNS vocabulary ===== */
function page(c,x,y,w,h,o={}){const a=o.a==null?1:o.a;if(w<=0||a<=0)return;c.save();c.globalAlpha=a;c.translate(x,y);if(o.rot)c.rotate(o.rot);
  c.fillStyle='rgba(23,22,15,.13)';rr(c,-w/2+4,-h/2+9,w,h,14);c.fill();
  c.fillStyle=o.fill||C.paper;rr(c,-w/2,-h/2,w,h,14);c.fill();c.strokeStyle=o.stroke||C.ink;c.lineWidth=o.lw||4;rr(c,-w/2,-h/2,w,h,14);c.stroke();
  if(o.title){big(c,o.title,0,-h/2+Math.min(54,h*.2),Math.min(44,w*.16),o.tcol||C.ink,'center')}
  const n=o.lines==null?5:o.lines,top=-h/2+(o.title?Math.min(80,h*.3):h*.14),gp=(h*.84+(-h/2)-top+h/2-h*.16)/Math.max(1,n);
  for(let i=0;i<n;i++){const yy=top+i*Math.min(gp,o.gap||999);if(yy>h/2-14)break;c.fillStyle=(o.hi&&o.hi.includes(i))?(o.hcol||C.coral):'rgba(23,22,15,.16)';rr(c,-w*.38,yy,w*(i%3===1?.5:.76),Math.max(6,h*.035),4);c.fill()}
  c.restore()}
function book(c,x,y,w,h,a=1,col=C.peri){if(w<=0||a<=0)return;c.save();c.globalAlpha=a;c.translate(x,y);
  c.fillStyle='rgba(23,22,15,.13)';rr(c,-w/2+5,-h/2+11,w,h,14);c.fill();
  c.fillStyle=col;rr(c,-w/2,-h/2,w,h,14);c.fill();c.strokeStyle=C.ink;c.lineWidth=5;rr(c,-w/2,-h/2,w,h,14);c.stroke();
  c.fillStyle='rgba(255,250,240,.35)';rr(c,-w/2+w*.14,-h/2+h*.12,w*.16,h*.76,6);c.fill();
  c.fillStyle=C.cream;rr(c,-w*.12,-h*.28,w*.5,h*.34,10);c.fill();
  c.fillStyle='rgba(23,22,15,.5)';rr(c,-w*.06,-h*.2,w*.38,h*.05,4);c.fill();rr(c,-w*.06,-h*.1,w*.26,h*.05,4);c.fill();c.restore()}
function nod(c,x,y,s,col,a=1,o={}){if(a<=0)return;const w=o.w||s*3.1,h=o.h||s;c.save();c.globalAlpha=a;c.translate(x,y);if(o.sc)c.scale(o.sc,o.sc);
  c.fillStyle='rgba(23,22,15,.14)';rr(c,-w/2+3,-h/2+8,w,h,h/2);c.fill();c.fillStyle=col;rr(c,-w/2,-h/2,w,h,h/2);c.fill();
  c.strokeStyle=o.stroke||C.ink;c.lineWidth=o.lw||4;rr(c,-w/2,-h/2,w,h,h/2);c.stroke();
  cap(c,s2(s),0,h*.14,o.tc||C.ink,o.fs||26,'center');c.restore()}
const s2=s=>typeof s==='string'?s:'';
function nodeL(c,x,y,label,col,a,o={}){nod(c,x,y,label,col,a,Object.assign({w:o.w||250,h:o.h||78},o))}
function cardk(c,x,y,w,h,col,a=1,t=''){if(a<=0||w<=0)return;c.save();c.globalAlpha=a;c.fillStyle='rgba(23,22,15,.13)';rr(c,x-w/2+3,y-h/2+7,w,h,14);c.fill();c.fillStyle=col;rr(c,x-w/2,y-h/2,w,h,14);c.fill();c.strokeStyle=C.ink;c.lineWidth=4;rr(c,x-w/2,y-h/2,w,h,14);c.stroke();
  if(t)cap(c,t,x,y+7,C.ink,17,'center');c.restore()}
function hop(c,a,b,p,col=C.coral,r=14,arc=70){if(p<=0||p>=1)return;const e=eio(p),x=lerp(a[0],b[0],e),y=lerp(a[1],b[1],e)-Math.sin(e*Math.PI)*arc;circ(c,x,y,r,col);c.save();c.strokeStyle=C.ink;c.lineWidth=3;c.beginPath();c.arc(x,y,r,0,7);c.stroke();c.restore()}
function dash(c,a,b,p,col=C.ink,lw=5,al=.5){if(p<=0)return;c.save();c.globalAlpha=al;c.setLineDash([10,12]);c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(lerp(a[0],b[0],p),lerp(a[1],b[1],p));c.stroke();c.restore()}
function stampS(c,s,x,y,rot,a,col=C.coral,sz=54){if(a<=0)return;c.save();c.translate(x,y);c.rotate(rot);c.globalAlpha=a;c.strokeStyle=col;c.lineWidth=9;const w=sz*s.length*.62+60;rr(c,-w/2,-sz*.9,w,sz*1.8,16);c.stroke();big(c,s,0,sz*.36,sz,col,'center',a);c.restore()}
function mag(c,x,y,r,a=1){if(a<=0)return;c.save();c.globalAlpha=a;c.strokeStyle=C.ink;c.lineWidth=r*.2;c.lineCap='round';c.beginPath();c.moveTo(x+r*.72,y+r*.72);c.lineTo(x+r*1.5,y+r*1.5);c.stroke();c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.stroke();c.restore()}

const SC=[];
/* ---------- 0 · HOOK ---------- */
SC[0]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'Every click');
  const tw0=lt(0,'website'),tl=lt(0,'lookup'),pb=eob(sm(.2,.7,u));
  c.save();c.translate(540,430);c.scale(pb,pb);pill(c,0,0,880,110,C.paper);c.strokeStyle=C.ink;c.lineWidth=4;rr(c,-440,-55,880,110,55);c.stroke();
  circ(c,-380,0,22,C.sage);
  const txt='example.com',n=Math.floor(clamp((u-tw0)/(tl-tw0+.3))*txt.length);
  big(c,txt.slice(0,n)+((u<tl+.6&&Math.floor(u*3)%2)?'|':''),-330,18,56,C.ink,'left');c.restore();
  const lk=sm(tl,tl+.4,u);if(lk>0){mag(c,880,415,24,lk);ping(c,880,430,30,140,(u-tl)/1.1,C.coral,5)}
  /* one big file */
  const tf=lt(1,'file'),fp=eob(sm(tf-.5,tf+.1,u)),tc=lt(2,'copied');
  const sh=u>tc-.1?Math.min(1,(u-tc+.1)*2):0;
  if(fp>0){c.save();c.translate(540,900);c.scale(fp,fp);page(c,0,0,330,420,{title:'ALL NAMES',tcol:C.coral,lines:7,gap:34,hi:[2]});c.restore()}
  for(let i=0;i<6;i++){const t0=tc+.12+i*.12,p=(u-t0)/.8,mx=150+i*156,my=1300;
    const mp=eob(sm(t0-.4,t0,u));monitor(c,mx,my,130*mp,PAL[i%4],1,u);
    if(p>0&&p<1){const e=eio(p);page(c,lerp(540,mx,e),lerp(900,my-20,e),lerp(190,70,e),lerp(240,90,e),{lines:3,rot:(1-e)*.15*(i%2?1:-1)})}
    if(p>=1)ping(c,mx,my,40,90,(p-1)*1.5,C.coral,4)}
  capK(c,u,0,'Every site starts *with a lookup.*');capK(c,u,1,'Names lived in *one file.*');capK(c,u,2,'Copied to *every machine.*')};

/* ---------- 1 · HOSTS.TXT ---------- */
SC[1]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'ARPANET · early 1970s');
  const t3=lt(3,'file'),tdl=lt(4,'downloaded'),tgr=lt(5,'grew'),tup=lt(5,'updates');
  const fp=eob(sm(.3,.9,u));
  const rev=u>tup?Math.floor((u-tup)*9):0;
  c.save();c.translate(300,640);c.scale(fp,fp);page(c,0,0,330,400,{title:'HOSTS.TXT',tcol:C.ink,lines:8,gap:34,hi:u>tup?[Math.floor(u*6)%8]:[]});c.restore();
  const sp=sm(lt(4,'sri'),lt(4,'sri')+.4,u);
  if(sp>0){nodeL(c,760,560,'SRI · master copy',C.butter,sp,{w:420,h:84,fs:26});dash(c,[600,600],[560+0,640],0,C.ink);line(c,470,610,590,590,C.ink,5)}
  const hu=sm(tup-.1,tup+.3,u);if(hu>0)cap(c,'rev  '+(rev+1),300,890,C.coral,34,'center',hu);
  const N=12,mpos=i=>[170+(i%4)*247,1000+Math.floor(i/4)*155];
  for(let i=0;i<N;i++){const t0=i<4?lt(3,'early')+.3+i*.1:tgr+(i-4)*.1;const p=eob(sm(t0,t0+.4,u));if(p<=0)continue;const[x,y]=mpos(i);monitor(c,x,y,i<4?120*p:104*p,PAL[i%4],1,u)}
  const wave=(t0,idx,sc)=>{for(const i of idx){const p=(u-t0-i*.07)/.75;if(p>0&&p<1){const e=eio(p),[x,y]=mpos(i);page(c,lerp(300,x,e),lerp(640,y-14,e),lerp(160,56,e),lerp(190,72,e),{lines:3})}}};
  wave(tdl,[0,1,2,3]);
  if(u>tgr){const per=1.3;for(let k=0;k<4;k++){const t0=tup+.4+k*per;wave(t0,[0,1,2,3,4,5,6,7,8,9,10,11])}}
  capK(c,u,3,'One file. *hosts.txt*');capK(c,u,4,'Master at *SRI.* Everyone downloads.');capK(c,u,5,'The network *grew.*')};

/* ---------- 2 · WHY IT BROKE ---------- */
SC[2]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'Why it broke');
  const tn=lt(6,'every'),tl=lt(6,'line'),tc=lt(7,'collided'),ts=lt(7,'stale'),tb=lt(8,'could');
  const names=['alpha','beta','delta','gamma','sigma','omega','kappa','theta','zeta','iota','lambda','nova','orion','pluto','vega'];
  const nl=Math.floor(clamp((u-tn)/(lt(7,'names')-tn))*14)+3;
  const growth=sm(tb-.6,tb+1.2,u);
  const ph=330+Math.min(nl,16)*22+growth*100,py=470+ph/2;
  c.save();c.translate(540,py);
  c.fillStyle='rgba(23,22,15,.13)';rr(c,-300+4,-ph/2+9,600,ph,14);c.fill();c.fillStyle=C.paper;rr(c,-300,-ph/2,600,ph,14);c.fill();c.strokeStyle=C.ink;c.lineWidth=4;rr(c,-300,-ph/2,600,ph,14);c.stroke();
  big(c,'HOSTS.TXT',-260,-ph/2+58,46,C.ink,'left');
  const col=Math.floor(c.measureText?0:0);
  for(let i=0;i<Math.min(nl,16);i++){const yy=-ph/2+100+i*22,isNew=i===nl-1&&u<tl+.3,isCol=(i===5||i===11)&&u>tc;
    c.fillStyle=isCol?C.coral:isNew?C.sage:'rgba(23,22,15,.17)';rr(c,-260,yy,i%3===1?260:340,12,5);c.fill();
    if(isCol){cap(c,'= ?',210,yy+14,C.coral,22,'right',sm(tc,tc+.3,u))}}
  c.restore();
  if(u>tn){const f=sm(tn,tn+.4,u);cap(c,'+ new host',860,560,C.sage,26,'center',f*(1-sm(lt(7,'names')-.2,lt(7,'names')+.2,u)))}
  /* stale copies */
  const sp=sm(ts-.3,ts+.2,u);
  for(let i=0;i<5;i++){const x=150+i*195,y=1330,st=i%2===1;const pp=eob(sm(ts-.3+i*.08,ts+.2+i*.08,u));if(pp<=0)continue;
    monitor(c,x,y,118*pp,st?C.sand:C.sage,1,u);cap(c,st?'rev 41':'rev 47',x,y+88,st?C.coral:C.ink,22,'center',pp*.9)}
  stampS(c,'TOO BIG',540,900,-.1,sm(tb+.3,tb+.55,u)*.95,C.coral,64);
  capK(c,u,6,'Every machine, *a new line.*');capK(c,u,7,'Collisions. *Stale copies.*');capK(c,u,8,'One file *couldn\'t cope.*')};

/* ---------- 3 · THE FLIP: a tree ---------- */
const TN={root:[540,610],com:[250,850],org:[540,850],net:[830,850],ex:[250,1090],ac:[600,1090],www:[250,1300]};
SC[3]=(c,u)=>{bgFill(c,C.bg);eyebrow(c,u,'The flip · 1983');
  const tyr=lt(9,'nineteen'),tdns=lt(9,'dns'),fade=1-sm(lt(10,'made')-.5,lt(10,'made')-.1,u);
  const ya=sm(tyr-.2,tyr+.4,u)*fade;
  if(ya>0){big(c,'1983',W/2,580,230,C.ink,'center',ya);cap(c,'Paul Mockapetris · USC',W/2,670,C.ink,28,'center',.7*sm(lt(9,'paul'),lt(9,'paul')+.4,u)*fade);
    const dp=eob(sm(tdns-.1,tdns+.4,u));if(dp>0){c.save();c.translate(W/2,0);c.scale(dp,dp);ser(c,'DNS',0,980,300,C.coral,'center',fade);c.restore();cap(c,'Domain Name System',W/2,1070,C.ink,28,'center',.6*dp*fade)}}
  const tt=lt(10,'tree'),tr=lt(10,'root'),tc=lt(11,'com'),te=lt(11,'example'),th=lt(12,'hands'),tno=lt(12,'nobody');
  const lnk=(a,b,t0)=>{const p=sm(t0,t0+.5,u);if(p<=0)return;c.save();c.globalAlpha=p;line(c,TN[a][0],TN[a][1]+40,lerp(TN[a][0],TN[b][0],p),lerp(TN[a][1]+40,TN[b][1]-40,p),C.ink,5);c.restore()};
  const nodeAt=(k,lab,col,t0,w)=>{const p=eob(sm(t0,t0+.45,u));if(p>0)nodeL(c,TN[k][0],TN[k][1],lab,col,1,{w:w||230,h:78,sc:p,fs:26})};
  {const p=eob(sm(tt,tt+.45,u));if(p>0)nodeL(c,TN.root[0],TN.root[1],'. ROOT',C.ink,1,{w:260,h:78,sc:p,fs:26,tc:C.cream})};
  ['com','org','net'].forEach((k,i)=>{lnk('root',k,tt+.5+i*.1)});
  nodeAt('com','.com',C.peri,tt+.7);nodeAt('org','.org',C.sage,tt+.8);nodeAt('net','.net',C.butter,tt+.9);
  lnk('com','ex',tt+1.1);lnk('com','ac',tt+1.2);lnk('ex','www',tt+1.4);
  nodeAt('ex','example.com',C.cream,tt+1.2,300);nodeAt('ac','acme.com',C.cream,tt+1.3,230);nodeAt('www','www',C.cream,tt+1.5,170);
  /* question hopping down */
  const qa=[TN.root,TN.com,TN.ex,TN.www],tq=[tr,tc,te,te+.9];
  const st=[[900,560]].concat(qa.map(q=>[q[0]+90,q[1]]));
  for(let i=0;i<4;i++){const t0=i?tq[i-1]+.2:tr-.7;const p=(u-t0)/.55;if(p>0&&p<1)hop(c,i?[qa[i-1][0]+90,qa[i-1][1]]:[960,560],[qa[i][0]+90,qa[i][1]],p,C.coral,16,50);
    const pp=(u-(tq[i]+.15))/.9;if(i<3&&pp>0&&pp<1)ping(c,qa[i][0],qa[i][1],40,120,pp,C.coral,5)}
  if(u>tr-.7&&u<tr)circ(c,960,560,16,C.coral);
  if(u>tr-.7)cap(c,'who has it?',930,520,C.coral,22,'right',.9*sm(tr-.7,tr-.4,u)*(1-sm(te+1,te+1.4,u)));
  if(u>te+.9){const a=sm(te+.9,te+1.3,u);cap(c,'found',420,1300,C.sage,30,'left',a);ping(c,TN.www[0],TN.www[1],40,120,(u-te-.9)/1.0,C.sage,6)}
  /* delegation: each node holds only its own page */
  [['root',-1],['com',1],['ex',1],['org',1],['net',1]].forEach(([k,d],i)=>{const p=eob(sm(th+i*.14,th+.4+i*.14,u));if(p>0)page(c,TN[k][0]+(k==='root'?190:(k==='ex'?-105:160))*0+(k==='root'?200:k==='ex'?-190:(k==='com'?-140:0)),TN[k][1]+(k==='org'||k==='net'?-90:0)+(k==='root'||k==='com'?-12:0),64*p,80*p,{lines:2,rot:.1})});
  const nb=sm(tno-.2,tno+.4,u);if(nb>0){const bx=830,by=1180;book(c,bx,by,150*nb,190*nb,1,C.peri);const x=sm(tno+.3,tno+.6,u);if(x>0){line(c,bx-80,by-100,bx-80+160*x,by-100+200*x,C.coral,12);line(c,bx+80,by-100,bx+80-160*x,by-100+200*x,C.coral,12)}cap(c,'no single owner',bx,by+150,C.coral,22,'center',.9*x)}
  capK(c,u,9,'Paul Mockapetris. *DNS.*');capK(c,u,10,'Names as *a tree.*');capK(c,u,11,'Root. *.com.* example.');capK(c,u,12,'Delegate. *No one holds it all.*')};

/* ---------- 4 · CACHE + CATCH + ROOT ---------- */
const OFF=document.createElement('canvas');OFF.width=W;OFF.height=H;const oc=OFF.getContext('2d');
function ttlRing(c,x,y,r,p,txt,a=1){c.save();c.globalAlpha=a;circ(c,x,y,r,C.paper);c.strokeStyle='rgba(23,22,15,.15)';c.lineWidth=18;c.beginPath();c.arc(x,y,r-4,0,7);c.stroke();
  c.strokeStyle=p<.25?C.coral:C.butter;c.lineCap='round';c.beginPath();c.arc(x,y,r-4,-Math.PI/2,-Math.PI/2+p*Math.PI*2);c.stroke();
  c.strokeStyle=C.ink;c.lineWidth=4;c.beginPath();c.arc(x,y,r+8,0,7);c.stroke();
  big(c,txt,x,y+18,r*.62,C.ink,'center');cap(c,'TTL · seconds',x,y+r*.62+16,C.ink,20,'center',.6);c.restore()}
function hero4(c,u){eyebrow(c,u,'The catch');
  const tt=lt(13,'timer'),tc2=lt(13,'ttl'),tn=lt(14,'never'),tch=lt(15,'change'),tl=lt(15,'linger'),tend=tl+1.6;
  const sh=eob(sm(.3,.8,u));
  /* shelf */
  c.save();c.globalAlpha=sh;c.fillStyle='rgba(23,22,15,.13)';rr(c,512,808,520,30,10);c.fill();c.fillStyle=C.sand;rr(c,500,796,520,30,10);c.fill();c.strokeStyle=C.ink;c.lineWidth=4;rr(c,500,796,520,30,10);c.stroke();c.restore();
  cap(c,'cache shelf',760,870,C.ink,22,'center',.6*sh);
  const fresh=u>tend;
  cardk(c,640,730,190,120,fresh?C.sage:C.butter,eob(sm(.5,1,u)),'example.com');
  cardk(c,870,730,170,120,C.sand,eob(sm(.7,1.2,u)),'acme.com');
  /* ttl ring */
  const rp=eob(sm(tt-.2,tt+.3,u));
  if(rp>0){const prog=1-clamp((u-tc2)/(tend-tc2));const secs=Math.ceil(prog*60);ttlRing(c,300,640,130*rp,prog,u<tc2?'60':String(secs),rp)}
  /* repeated lookups hitting the shelf */
  const mpos=[540,1100];const mp=eob(sm(tn-.5,tn,u));monitor(c,300,1100,150*mp,C.peri,1,u);
  for(let k=0;k<5;k++){const t0=tn+k*.45,p=(u-t0)/.5;if(p>0&&p<1)hop(c,[360,1060],[640,830],p,C.coral,13,40);const lp=(u-(t0+.5))/.4;if(lp>0&&lp<1)ping(c,640,730,30,90,lp,C.coral,4)}
  if(u>tn){dash(c,[300,1020],[300,880],sm(tn,tn+.5,u),C.ink,4,.35);cap(c,'far away · skipped',300,860,C.ink,19,'center',.45*sm(tn+.3,tn+.8,u)*(1-sm(tch-.2,tch,u)))}
  cap(c,'answer from cache',560,1180,C.coral,24,'left',.9*sm(tn+.6,tn+1,u)*(1-sm(tch-.3,tch,u)));
  /* record changes at origin */
  const op=eob(sm(tch-.1,tch+.4,u));
  if(op>0){c.save();c.translate(820,1100);c.scale(op,op);pill(c,0,0,260,66,C.coral);cap(c,'record changed',0,8,C.cream,22,'center');c.restore()}
  const dp=(u-(tch+.5))/.8;if(dp>0&&dp<1){hop(c,[760,1070],[660,790],dp,C.coral,12,30)}
  if(u>tl-.4&&u<tend){const a=sm(tl-.4,tl,u);stampS(c,'STALE',760,980,-.08,a*.95,C.coral,40);cap(c,'old answer served',760,1050,C.ink,20,'center',.6*a)}
  if(fresh){const a=sm(tend,tend+.4,u);cap(c,'refreshed',640,640,C.sage,26,'center',a);ping(c,640,730,30,100,(u-tend)/1,C.sage,5)}
}
function root5(c,u){eyebrow(c,u,'The shared root');
  const tr=lt(16,'root'),tt=lt(16,'thirteen'),tm=lt(16,'many'),cx=540,cy=820;
  const rp=eob(sm(.2,.7,u));
  circ(c,cx,cy,90*rp,C.ink);big(c,'.',cx,cy+34,120*rp,C.cream,'center');
  const L='ABCDEFGHIJKLM';
  for(let i=0;i<13;i++){const an=-Math.PI/2+i*Math.PI*2/13,r=310;const t0=tt+i*.07,p=eob(sm(t0,t0+.35,u));if(p<=0)continue;
    const x=cx+Math.cos(an)*r,y=cy+Math.sin(an)*r;line(c,cx+Math.cos(an)*90,cy+Math.sin(an)*90,x-Math.cos(an)*40*p,y-Math.sin(an)*40*p,'rgba(23,22,15,.3)',3);
    circ(c,x,y,40*p,PAL[i%4]);c.save();c.strokeStyle=C.ink;c.lineWidth=4;c.beginPath();c.arc(x,y,40*p,0,7);c.stroke();c.restore();big(c,L[i],x,y+13,38*p,C.ink,'center');
    /* many machines per identity */
    for(let j=0;j<5;j++){const q=sm(tm+i*.04+j*.05,tm+.35+i*.04+j*.05,u);if(q<=0)continue;const a2=an+(j-2)*.13,rr2=r+78+(j%2)*26;circ(c,cx+Math.cos(a2)*rr2,cy+Math.sin(a2)*rr2,9*q,PAL[i%4])}}
  cap(c,'13 names · many machines each',W/2,1290,C.ink,24,'center',.7*sm(tm+.8,tm+1.3,u));
  cap(c,'shared by everyone',W/2,1170,C.coral,22,'center',.7*sm(tt+.6,tt+1,u)*0)}
SC[4]=(c,u)=>{bgFill(c,C.bg);
  const sw=sm(lt(16,'root')-.5,lt(16,'root')-.1,u),hf=1-sw;
  if(hf>=1)hero4(c,u);else if(hf>0){oc.clearRect(0,0,W,H);hero4(oc,u);c.save();c.globalAlpha=hf;c.drawImage(OFF,0,0);c.restore()}
  if(sw>0){c.save();c.globalAlpha=sw;root5(c,u);c.restore()}
  capK(c,u,13,'Answers get *cached.*');capK(c,u,14,'Most lookups *stay close.*');capK(c,u,15,'The catch: *stale answers.*');capK(c,u,16,'A shared root. *Thirteen names.*')};

/* ---------- 5 · TODAY + LESSON + TITLE ---------- */
function hero6(c,u){eyebrow(c,u,'Today · the lesson');
  const tc=lt(17,'click'),tl=lt(17,'lookup'),tsi=lt(18,'simple'),tsh=lt(19,'share'),tho=lt(19,'hoard');
  const g=1-sm(tsi-.3,tsi+.2,u);
  if(g>0){for(let i=0;i<24;i++){const x=130+(i%6)*164,y=560+Math.floor(i/6)*190;const p=eob(sm(.2+i*.03,.6+i*.03,u));if(p<=0)continue;c.save();c.globalAlpha=g;monitor(c,x,y,110*p,PAL[(i*3)%4],1,u);
      const tp=tc+(i*.173)%2.2;for(let k=0;k<3;k++){const q=((u-tp-k*.9)/.9);if(q>0&&q<1){circ(c,x,y-70-q*40,7,C.coral);ping(c,x,y,50,95,q,C.coral,3)}}c.restore()}
    const ca=sm(tc,tc+.4,u)*g;cap(c,'every click, a lookup',W/2,1390,C.coral,26,'center',ca)}
  /* lesson: one big book -> pages out to a tree */
  const lp=sm(tsh-.3,tsh+.3,u);
  if(u>tsi){const bp=eob(sm(tsi,tsi+.5,u));const bx=540,by=700;
    const sp=sm(tsh,tsh+1.2,u);
    if(sp<.98)book(c,bx,by,230*bp*(1-sp*.2),290*bp*(1-sp*.2),1-sp,C.peri);
    const T=[[200,1000],[540,1100],[880,1000],[330,1260],[750,1260]];
    T.forEach((t,i)=>{const e=eio(clamp(sp*1.2-i*.08));const a=[bx,by];if(e>0){page(c,lerp(a[0],t[0],e),lerp(a[1],t[1],e)-Math.sin(e*Math.PI)*60,90,115,{lines:3,rot:(1-e)*.3});if(e>.95){nodeL(c,t[0],t[1]+95,['.com','.org','.net','.uk','.dev'][i],PAL[i%4],1,{w:150,h:56,fs:22})}}});
    const hx=sm(tho,tho+.4,u);if(hx>0){const q=sm(tho+.2,tho+.5,u);line(c,bx-120,by-130,bx-120+240*q,by-130+260*q,C.coral,12);line(c,bx+120,by-130,bx+120-240*q,by-130+260*q,C.coral,12)}
    if(u>tho)book(c,bx,by,230,290,.4,C.peri)}
}
SC[5]=(c,u)=>{bgFill(c,C.bg);
  const hf=1-sm(le(19)+.15,le(19)+.6,u);
  if(hf>=1)hero6(c,u);else if(hf>0){oc.clearRect(0,0,W,H);hero6(oc,u);c.save();c.globalAlpha=hf;c.drawImage(OFF,0,0);c.restore()}
  const t20=lt(20,'nobody')-.1,tp=sm(t20,t20+.5,u);
  if(tp>0){const e=eob(tp);c.save();c.translate(W/2,0);c.scale(e,e);
    big(c,'Nobody owns',0,860,150,C.ink,'center',Math.min(1,tp*1.6));ser(c,'the whole book.',0,1120,175,C.coral,'center',Math.min(1,tp*1.6));c.restore();
    cap(c,'DNS · the internet\'s phonebook',W/2,1260,C.ink,24,'center',.5*sm(t20+.9,t20+1.5,u));
    cap(c,'designed 1983 · Paul Mockapetris',W/2,1310,C.ink,18,'center',.4*sm(t20+1.1,t20+1.7,u))}
  if(u>lt(20,'book')-.05){ping(c,W/2,1050,80,640,(u-lt(20,'book'))/1.1,C.coral,10)}
  capK(c,u,17,'Every click, *a lookup.*');capK(c,u,18,'The lesson is *simple.*');capK(c,u,19,'Share it. *Don\'t hoard it.*')};
