function schedule(A,base){
  const T=t=>base+t,END=TM[24].s+1.4;
  const I=t=>t<S0[1]?.5:t<S0[2]?.6:t<S0[3]?.7:t<S0[4]?.8:t<S0[5]?.7:t<S0[6]?.6:.75;
  const prog=[[45,48,52],[41,45,48],[43,47,50],[40,45,48]];
  for(let k=0;k*4.8<END;k++)A.pad(T(k*4.8),prog[k%4],5.2,.03);
  const arp=[0,2,4,2,5,4,2,1];
  for(let k=0,t=.6;t<END;k++,t+=(t<S0[1]?.6:t<S0[3]?.5:t<S0[4]?.4:.6))A.mar(T(t),pent(arp[k%8]+(t>S0[3]?4:3)),I(t)*.1);
  for(let t=S0[1];t<END;t+=.6)A.thump(T(t),.15*I(t),110);
  B.forEach(b=>{A.whoosh(T(b-.34),.2,.5,400,2600);A.thump(T(b),.32,100)});
  A.whoosh(T(.3),.2,1.6,300,2600);
  const hit=(t,v=.6)=>{A.thump(T(t),v,70);A.noise(T(t),.35,'bandpass',1500,3,.4,.002,300)};
  /* S0 */
  const tn=TT(0,'never'),tb=TT(1,'breaking'),tp=TT(1,'purpose');
  for(let i=0;i<9;i++)A.pop(T(.2+i*.05+.25),440+i*40,.08);
  A.chime(T(tn),pent(12),.08,1.5);A.whoosh(T(tb-.5),.12,.5,500,2000);hit(tb+.45,.7);A.pop(T(tp),900,.2);A.chime(T(tp+.05),pent(14),.09,2);
  /* S1 */
  const t8=TT(2,'eight'),tc=TT(3,'corrupted'),td=TT(4,'days'),ts=TT(4,'shipped'),tcl=TT(5,'cloud');
  A.pop(T(t8+.3),600,.2);hit(tc,.45);for(let i=0;i<5;i++)A.tick(T(tc+.1+i*.08),.1,1200+i*200);
  for(let i=0;i<3;i++)A.thump(T(td+i*.7),.25,90);hit(ts,.5);
  A.whoosh(T(tcl),.14,.8,500,2400);for(let i=0;i<6;i++)A.pop(T(tcl+.5+i*.08),500+i*60,.1);A.chime(T(tcl+1),pent(15),.1,2);
  /* S2 */
  const t6=TT(6,'never'),th=TT(7,'hardware'),tst=TT(7,'staging'),tcl2=TT(8,'cloud'),tcm=TT(8,'come'),tb2=TT(9,'break');
  A.pop(T(S0[2]+.5),600,.2);A.chime(T(t6),pent(12),.09,1.6);A.pop(T(th),700,.15);A.pop(T(tst),520,.15);A.chime(T(tst+.4),pent(14),.07,1.4);
  A.whoosh(T(tcl2),.12,.6,500,2000);for(let k=0;k<5;k++)A.tick(T(tcm+k*.7),.12,1800);
  for(let i=0;i<5;i++){A.pop(T(tb2-.1+i*.12),450+i*80,.14)}A.thump(T(tb2),.3,80);
  /* S3 */
  const tf=TT(10,'flipped'),tw=TT(11,'will'),tm=TT(12,'chaos'),tk=TT(13,'kills'),tsv=TT(14,'survive');
  A.whoosh(T(tf),.16,.6,400,2400);A.pop(T(tf+.45),800,.2);A.thump(T(tf+.5),.35,90);A.pop(T(tm),700,.2);A.chime(T(tm+.05),pent(14),.09,1.8);
  hit(tk+.5,.7);A.pop(T(tk+.9),600,.12);A.whoosh(T(tsv-.3),.1,.5,500,1800);hit(tsv+.2,.6);A.chime(T(tsv+1),pent(16),.1,2);
  /* S4 */
  const t15=TT(15,'scary'),tfb=TT(16,'fallbacks'),tmo=TT(16,'monitoring'),tbh=TT(17,'business'),tde=TT(18,'desks'),trs=TT(18,'respond');
  for(let i=0;i<8;i++)A.thump(T(t15+i*.14),.18,90+i*10);
  A.pop(T(tfb),600,.2);A.pop(T(tmo),800,.2);A.chime(T(tmo+.3),pent(12),.07,1.4);
  A.pop(T(tbh),700,.18);for(let i=0;i<8;i++)A.tick(T(tbh+.2+i*.2),.08,2200);
  for(let i=0;i<3;i++)A.pop(T(tde+i*.1),520+i*90,.14);A.chime(T(trs),pent(14),.1,1.8);A.chime(T(trs+.2),pent(16),.08,1.8);
  /* S5 */
  const ta=TT(19,'army'),tce=TT(20,'chaos'),tmn=TT(21,'many');
  for(let i=0;i<3;i++){A.pop(T(ta-.1+i*.18),500+i*120,.16);A.mar(T(ta+.1+i*.18),pent(9+i*2),.11)}
  for(let i=0;i<3;i++){A.pop(T(tce+.1+i*.35),650+i*100,.15)}A.chime(T(tce+.8),pent(14),.08,1.6);
  for(let i=0;i<12;i++){A.pop(T(tmn+i*.06),450+i*45,.08)}for(let i=0;i<12;i++)A.tick(T(TT(21,'purpose')-.2+i*.03),.08,2000+i*100);
  /* S6 */
  const taw=TT(22,'anyway'),tmo2=TT(23,'moment'),tbk=TT(24,'break'),tpr=TT(24,'purpose');
  A.pop(T(taw),500,.2);A.thump(T(taw),.3,80);A.pop(T(tmo2),900,.2);A.chime(T(tmo2+.05),pent(14),.08,1.8);
  A.pop(T(tbk),700,.2);A.thump(T(tpr),.9,65);A.noise(T(tpr),.35,'bandpass',1500,3,.4,.002,300);
  [pent(7),pent(9),pent(12),pent(14)].forEach((f,i)=>A.chime(T(tpr+.1+i*.06),f,.1,2.6));A.pad(T(tpr+.1),[48,55,60,64],3,.05);
  A.master.gain.setValueAtTime(.9,T(DUR-.7));A.master.gain.linearRampToValueAtTime(0,T(DUR-.05))}
