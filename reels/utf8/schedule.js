function schedule(A,base){
  const T=t=>base+t,END=TM[23].s+1.4;
  const I=t=>t<S0[1]?.5:t<S0[2]?.6:t<S0[3]?.7:t<S0[4]?.8:t<S0[5]?.6:.75;
  const prog=[[48,52,55],[45,48,52],[41,45,48],[43,47,50]];
  for(let k=0;k*4.8<END;k++){A.pad(T(k*4.8),prog[k%4],5.2,.03)}
  const arp=[0,2,4,2,5,4,2,1];
  for(let k=0,t=.6;t<END;k++,t+=(t<S0[1]?.6:t<S0[3]?.45:t<S0[4]?.4:.6)){A.mar(T(t),pent(arp[k%8]+(t>S0[3]?5:3)),I(t)*.11)}
  for(let t=S0[1];t<END;t+=.6)A.thump(T(t),.16*I(t),110);
  B.forEach(b=>{A.whoosh(T(b-.34),.2,.5,400,2600);A.thump(T(b),.32,100)});
  /* S0 */
  A.whoosh(T(.3),.2,1.4,300,2600);
  const tn=TT(0,'number');A.pop(T(tn),800,.2);A.chime(T(tn+.05),pent(10),.08,1.4);
  const ts=TT(1,'seven');for(let i=0;i<8;i++){A.tick(T(ts-.1+i*.08),.1,1800+i*120);A.pop(T(ts-.1+i*.08),500+i*50,.07)}
  A.pop(T(ts+.5),900,.18);
  const tw=TT(2,'world');for(let i=0;i<6;i++){A.pop(T(tw+i*.12),520+i*80,.14);A.mar(T(tw+i*.12),pent(5+i),.1)}
  /* S1 */
  const tr=TT(3,'region');for(let i=0;i<3;i++){A.pop(T(tr+i*.35),500+i*120,.16);A.thump(T(tr+i*.35),.2,120)}
  const tb=TT(4,'bytes'),td=TT(4,'different');A.pop(T(tb),700,.2);A.chime(T(tb),pent(9),.07,1.4);
  for(let i=0;i<3;i++){A.whoosh(T(td+i*.25),.08,.5,500,2000);A.tick(T(td+i*.25+.4),.12,1800)}
  const tg=TT(5,'garbage');A.thump(T(tg),.6,65);A.noise(T(tg),.4,'bandpass',1500,3,.4,.002,300);
  for(let t=tg;t<tg+1.3;t+=.125)A.tick(T(t),.06,900+Math.random()*2500);
  /* S2 */
  const tu=TT(6,'unicode');for(let i=0;i<4;i++){A.pop(T(tu+i*.18),600+i*110,.15);A.mar(T(tu+i*.18+.1),pent(8+i*2),.1)}
  const t7=TT(7,'two');for(let i=0;i<5;i++){A.pop(T(t7+i*.1),520+i*60,.14);A.tick(T(t7+i*.1+.2),.1,1500)}
  const td2=TT(8,'doubled');for(let i=0;i<15;i++)A.tick(T(td2-.2+i*.055),.07,1300+i*70);A.thump(T(td2+.8),.4,80);A.chime(T(td2+.8),pent(12),.09,1.6);
  const tz=TT(9,'zero'),tcs=TT(9,'strings');A.pop(T(tz),400,.2);A.thump(T(tcs+.6),.8,60);A.noise(T(tcs+.6),.35,'bandpass',1500,3,.4,.002,300);
  /* S3 */
  const t10=TT(10,'diner');A.pop(T(t10),600,.18);A.chime(T(t10+.05),pent(7),.07,1.8);
  const tk=TT(11,'ken'),tp=TT(11,'pike');A.pop(T(tk),700,.16);A.pop(T(tp),850,.16);for(let t=tk;t<tp+.9;t+=.07)A.tick(T(t),.04,3200);
  const ta=TT(12,'letter'),to=TT(12,'one');A.pop(T(ta),750,.18);A.pop(T(to),950,.18);A.chime(T(to+.3),pent(14),.1,1.8);
  const tw3=TT(13,'two'),tf=TT(13,'four');A.pop(T(tw3),600,.18);A.pop(T(TT(13,'three')),700,.18);A.pop(T(tf),800,.2);A.thump(T(tf),.3,90);
  const tl=TT(14,'leading');for(let i=0;i<4;i++){A.pop(T(tl+i*.12),700+i*100,.12);A.mar(T(tl+i*.12),pent(9+i*2),.11)}
  const tr2=TT(15,'resync');A.whoosh(T(tr2),.1,.6,500,2200);A.pop(T(tr2+.1),500,.2);A.pop(T(tr2+.6),800,.18);A.chime(T(tr2+1.2),pent(16),.1,2);
  /* S4 */
  const tcat=TT(16,'catch');A.thump(T(tcat),.7,65);A.noise(T(tcat),.3,'bandpass',1500,3,.35,.002,300);
  const tw4=TT(17,'widths');for(let i=0;i<7;i++){A.pop(T(S0[4]+.8+i*.1),500+i*50,.1)}
  const ta2=TT(18,'arithmetic');A.pop(T(ta2),700,.2);A.thump(T(ta2+.5),.5,70);A.noise(T(ta2+.5),.3,'bandpass',1500,3,.35,.002,300);
  const tb2=TT(19,'walk');for(let i=0;i<5;i++){A.tick(T(tb2+i*.38),.15,1800);A.mar(T(tb2+i*.38),pent(5+i),.12)}
  /* S5 */
  const tv=TT(20,'vast');A.pop(T(tv),800,.2);A.chime(T(tv+.05),pent(12),.09,1.8);A.whoosh(T(tv-.1),.1,.6,500,2400);
  const tm=TT(20,'web');for(let i=0;i<14;i++)A.tick(T(tm+i*.09),.07,1400+i*90);
  const tw5=TT(21,'winning');A.whoosh(T(tw5),.1,.6,500,2000);A.pop(T(tw5+.4),600,.18);
  const tc=TT(22,'contained');A.pop(T(tc),900,.2);A.thump(T(tc),.4,90);
  const tbk=TT(23,'backwards'),tdg=TT(23,'design');A.thump(T(tdg),.9,65);A.noise(T(tdg),.35,'bandpass',1500,3,.4,.002,300);A.pop(T(tbk),700,.18);
  [pent(7),pent(9),pent(12),pent(14)].forEach((f,i)=>A.chime(T(tdg+.1+i*.06),f,.1,2.6));A.pad(T(tdg+.1),[48,55,60,64],3,.05);
  A.master.gain.setValueAtTime(.9,T(DUR-.7));A.master.gain.linearRampToValueAtTime(0,T(DUR-.05))}
