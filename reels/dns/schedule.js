function schedule(A,base){
  const T=t=>base+t,END=TM[20].s+1.4;
  const I=t=>t<S0[1]?.5:t<S0[2]?.6:t<S0[3]?.7:t<S0[4]?.8:t<S0[5]?.6:.75;
  const prog=[[48,52,55],[45,48,52],[41,45,48],[43,47,50]];
  for(let k=0;k*4.8<END;k++){A.pad(T(k*4.8),prog[k%4],5.2,.03)}
  const arp=[0,2,4,2,5,4,2,1];
  for(let k=0,t=.6;t<END;k++,t+=(t<S0[1]?.6:t<S0[3]?.5:t<S0[4]?.4:.6)){A.mar(T(t),pent(arp[k%8]+(t>S0[3]?5:3)),I(t)*.12)}
  for(let t=S0[1];t<END;t+=.6)A.thump(T(t),.16*I(t),110);
  for(let t=S0[3];t<END;t+=.3)A.tick(T(t),.035*I(t),6000);
  B.forEach(b=>{A.whoosh(T(b-.34),.2,.5,400,2600);A.thump(T(b),.32,100)});
  A.whoosh(T(.3),.2,1.9,300,2600);
  const tw0=TT(0,'website'),tl=TT(0,'lookup');for(let i=0;i<11;i++)A.tick(T(tw0+i*.09),.07,3000+i*60);
  A.pop(T(tl),1200,.2);A.chime(T(tl),pent(12),.08,1.6);
  A.pop(T(TT(1,'file')-.4),520,.2);A.thump(T(TT(1,'file')),.3,90);
  const tc=TT(2,'copied');for(let i=0;i<6;i++){A.tick(T(tc+.12+i*.12),.12,2000);A.pop(T(tc+.12+i*.12+.8),500+i*70,.12)}
  /* S1 */
  A.pop(T(S0[1]+.5),520,.2);const tdl=TT(4,'downloaded');for(let i=0;i<4;i++){A.tick(T(tdl+i*.07),.12,1800);A.pop(T(tdl+i*.07+.75),480+i*60,.1)}
  A.pop(T(TT(4,'sri')),800,.2);A.chime(T(TT(4,'sri')),pent(10),.07,1.4);
  const tg=TT(5,'grew');for(let i=0;i<8;i++)A.pop(T(tg+i*.1),420+i*45,.1);
  for(let k=0;k<4;k++)for(let i=0;i<6;i++)A.tick(T(TT(5,'updates')+.4+k*1.3+i*.1),.07,1500+i*150);
  /* S2 */
  const tn=TT(6,'every'),tlx=TT(7,'names');for(let t=tn;t<tlx;t+=.2)A.tick(T(t),.07,2400+(t-tn)*80);
  A.pop(T(TT(7,'collided')),500,.2);A.thump(T(TT(7,'collided')),.4,80);A.noise(T(TT(7,'collided')),.2,'bandpass',1500,3,.3,.002,300);
  const ts=TT(7,'stale');for(let i=0;i<5;i++)A.pop(T(ts-.3+i*.08),400+i*50,.1);
  const tb=TT(8,'could');A.thump(T(tb+.3),.7,65);A.noise(T(tb+.3),.35,'bandpass',1500,3,.4,.002,300);
  /* S3 */
  A.pop(T(TT(9,'nineteen')),700,.18);A.chime(T(TT(9,'nineteen')),pent(9),.07,1.6);
  const td=TT(9,'dns');A.pop(T(td),1000,.2);A.thump(T(td),.4,80);A.chime(T(td+.05),pent(14),.09,2);
  const tt=TT(10,'tree');[0,.7,.8,.9,1.2,1.3,1.5].forEach((d,i)=>A.pop(T(tt+d),450+i*60,.12));
  [TT(11,'root'),TT(11,'com'),TT(11,'example'),TT(11,'example')+.9].forEach((t,i)=>{A.whoosh(T(t-.1),.08,.5,500,2000);A.pop(T(t+.4),600+i*120,.14);A.mar(T(t+.4),pent(10+i*2),.12)});
  A.chime(T(TT(11,'example')+1),pent(16),.1,2);
  const th=TT(12,'hands');for(let i=0;i<5;i++)A.pop(T(th+i*.14),650+i*60,.1);
  A.thump(T(TT(12,'nobody')+.3),.4,80);
  /* S4 */
  const tt2=TT(13,'timer');A.pop(T(tt2),800,.2);for(let t=TT(13,'ttl');t<TT(15,'linger')+1.6;t+=.5)A.tick(T(t),.05,2800);
  const tn2=TT(14,'never');for(let k=0;k<5;k++){A.whoosh(T(tn2+k*.45),.06,.4,600,2000);A.pop(T(tn2+k*.45+.5),700,.1)}
  const tch=TT(15,'change');A.pop(T(tch),500,.2);A.thump(T(tch+.5),.3,90);
  const tl2=TT(15,'linger');A.noise(T(tl2),.3,'bandpass',1500,3,.35,.002,300);A.thump(T(tl2),.5,70);
  A.chime(T(tl2+1.6),pent(14),.09,1.8);
  const tr=TT(16,'root');A.whoosh(T(tr-.4),.12,.8,400,2200);A.pop(T(tr),500,.2);
  const t13=TT(16,'thirteen');for(let i=0;i<13;i++)A.pop(T(t13+i*.07),500+i*35,.07);
  const tm=TT(16,'many');for(let i=0;i<13;i++)A.tick(T(tm+i*.05),.07,2000+i*100);
  /* S5 */
  const t17=TT(17,'click');A.whoosh(T(S0[5]),.12,1.5,300,2400);for(let i=0;i<14;i++)A.pop(T(t17+i*.2),500+(i*97)%500,.07);
  const tsi=TT(18,'simple');A.pop(T(tsi),600,.2);A.thump(T(tsi),.3,90);
  const tsh=TT(19,'share');A.whoosh(T(tsh),.12,1,400,2200);for(let i=0;i<5;i++){A.pop(T(tsh+.4+i*.1),600+i*80,.12);A.mar(T(tsh+.5+i*.1),pent(9+i*2),.1)}
  A.thump(T(TT(19,'hoard')),.4,80);A.noise(T(TT(19,'hoard')),.2,'bandpass',1500,3,.3,.002,300);
  const tf2=TT(20,'nobody');A.thump(T(tf2),.9,65);A.noise(T(tf2),.35,'bandpass',1500,3,.4,.002,300);
  [pent(7),pent(9),pent(12),pent(14)].forEach((f,i)=>A.chime(T(tf2+.1+i*.06),f,.1,2.6));A.pad(T(tf2+.1),[48,55,60,64],3,.05);
  A.master.gain.setValueAtTime(.9,T(DUR-.7));A.master.gain.linearRampToValueAtTime(0,T(DUR-.05))}
