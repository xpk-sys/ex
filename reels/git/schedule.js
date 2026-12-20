function schedule(A,base){
  const T=t=>base+t,END=TM[21].s+1.4;
  const I=t=>t<S0[1]?.5:t<S0[2]?.6:t<S0[3]?.7:t<S0[4]?.7:t<S0[5]?.8:.7;
  const prog=[[48,52,55],[45,48,52],[41,45,48],[43,47,50]];
  for(let k=0;k*4.8<END;k++){A.pad(T(k*4.8),prog[k%4],5.2,.03)}
  const arp=[0,2,4,2,5,4,2,1];
  for(let k=0,t=.6;t<END;k++,t+=(t<S0[1]?.6:t<S0[4]?.5:.4)){A.mar(T(t),pent(arp[k%8]+(t>S0[3]?5:3)),I(t)*.11)}
  for(let t=S0[1];t<END;t+=.6)A.thump(T(t),.16*I(t),110);
  for(let t=S0[3];t<END;t+=.3)A.tick(T(t),.035*I(t),6000);
  B.forEach(b=>{A.whoosh(T(b-.34),.2,.5,400,2600);A.thump(T(b),.32,100)});
  A.whoosh(T(.3),.2,1.9,300,2600);
  const tk=TT(0,'linux'),tl=TT(0,'lost'),tn=TT(1,'linus'),tg=TT(2,'wrote');
  A.pop(T(tk),600,.2);A.pop(T(tk+.6),500,.15);A.thump(T(tl),.5,70);A.noise(T(tl),.3,'bandpass',1500,3,.35,.002,300);
  A.pop(T(tn),700,.18);for(let i=0;i<10;i++)A.tick(T(tn+.3+i*.15),.06,4000);
  A.pop(T(tg),800,.2);A.chime(T(tg+.05),pent(12),.09,1.8);A.thump(T(tg),.4,90);
  /* S1 */
  const te=TT(4,'edits');A.pop(T(TT(3,'changes')),600,.2);
  for(let i=0;i<9;i++){A.pop(T(te+i*.17),420+i*35,.1)}
  const tr=TT(5,'replay');for(let i=0;i<10;i++)A.tick(T(tr+i*.18),.12,1800+i*100);
  A.thump(T(TT(6,'slow')),.6,65);A.noise(T(TT(6,'slow')),.3,'bandpass',1500,3,.35,.002,300);
  const tb=TT(6,'branch');for(let i=0;i<5;i++)A.pop(T(tb+i*.1),500+i*50,.1);
  /* S2 */
  const tf=TT(7,'flipped');A.whoosh(T(tf),.15,.6,500,2200);A.pop(T(TT(7,'snapshots')),900,.2);A.chime(T(TT(7,'snapshots')),pent(12),.07,1.6);
  for(let i=0;i<3;i++){A.pop(T(tf+i*.15),500+i*80,.12);A.tick(T(TT(8,'hash')+i*.12),.1,2400)}
  const ts=TT(9,'same');A.pop(T(ts+.1),700,.15);A.pop(T(ts+.22),780,.12);A.pop(T(ts+.34),900,.15);
  const to=TT(9,'once');A.chime(T(to),pent(14),.1,2);A.thump(T(to),.3,90);
  const tt=TT(10,'tree');A.pop(T(tt),650,.18);A.pop(T(TT(10,'commit')),950,.2);A.chime(T(TT(10,'commit')+.5),pent(16),.08,1.8);
  /* S3 */
  const tj=TT(11,'branch');A.pop(T(tj),800,.2);A.whoosh(T(TT(11,'pointer')-.2),.1,.6,500,2000);
  for(let i=0;i<5;i++)A.mar(T(S0[3]+.3+i*.15),pent(7+i),.1);
  const tf2=TT(12,'forty');for(let i=0;i<14;i++)A.tick(T(tf2-.5+i*.07),.07,3000);
  const tc=TT(13,'costs');for(let i=0;i<6;i++){A.pop(T(tc+.15+i*.16),520+i*70,.12)}
  A.chime(T(TT(13,'nothing')),pent(14),.1,2);A.thump(T(TT(13,'nothing')),.3,90);
  /* S4 */
  A.pop(T(TT(14,'hashes')),600,.2);A.thump(T(TT(14,'hashes')+.3),.2,100);
  const to2=TT(15,'one');A.pop(T(to2),500,.15);for(let i=0;i<8;i++)A.tick(T(to2+.3+i*.06),.08,3000);
  A.thump(T(to2+.35),.7,65);A.noise(T(to2+.35),.3,'bandpass',1500,3,.4,.002,300);
  const tw=TT(15,'whole');for(let i=0;i<4;i++)A.pop(T(tw+i*.1),450+i*60,.1);
  const tcb=TT(16,'cheap');for(let i=0;i<3;i++){A.pop(T(tcb+.4+i*.5),700+i*100,.15);A.mar(T(tcb+.4+i*.5),pent(10+i*2),.1)}
  /* S5 */
  const tn5=TT(17,'nearly');for(let i=0;i<18;i++)A.tick(T(tn5+i*.1),.06,1500+i*120);
  A.whoosh(T(tn5),.12,1.5,300,2400);A.chime(T(TT(17,'every')+.4),pent(14),.08,1.6);
  const tp=TT(18,'platforms');for(let i=0;i<3;i++)A.pop(T(tp+i*.15),600+i*120,.15);
  const tl2=TT(20,'changes');A.thump(T(tl2),.4,80);A.whoosh(T(tl2),.1,.6,500,2000);A.pop(T(TT(20,'picture')),900,.2);
  const ta=TT(21,'everything'),tz=TT(21,'snapshot');A.pop(T(ta),500,.2);A.thump(T(ta),.4,80);A.whoosh(T(ta-.1),.1,1,400,1800);A.pop(T(tz),900,.2);
  A.thump(T(tz+.3),.9,65);A.noise(T(tz+.3),.35,'bandpass',1500,3,.4,.002,300);
  [pent(7),pent(9),pent(12),pent(14)].forEach((f,i)=>A.chime(T(tz+.3+i*.06),f,.1,2.6));A.pad(T(tz+.3),[48,55,60,64],3,.05);
  A.master.gain.setValueAtTime(.9,T(DUR-.7));A.master.gain.linearRampToValueAtTime(0,T(DUR-.05))}
