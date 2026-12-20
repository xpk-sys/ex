function schedule(A,base){
  const T=t=>base+t,END=TM[20].s+1.4;
  const I=t=>t<S0[1]?.5:t<S0[2]?.6:t<S0[3]?.7:t<S0[4]?.8:t<S0[5]?.6:.75;
  const prog=[[48,52,55],[45,48,52],[41,45,48],[43,47,50]];
  for(let k=0;k*4.8<END;k++){A.pad(T(k*4.8),prog[k%4],5.2,.03)}
  const arp=[0,2,4,2,5,4,2,1];
  for(let k=0,t=.6;t<END;k++,t+=(t<S0[1]?.6:t<S0[3]?.45:t<S0[4]?.3:.6)){const v=I(t)*.12;A.mar(T(t),pent(arp[k%8]+(t>S0[3]?5:3)),v)}
  for(let t=S0[1];t<END;t+=.6)A.thump(T(t),.18*I(t),110);
  for(let t=S0[3];t<END;t+=.3)A.tick(T(t),.04*I(t),6000);
  B.forEach(b=>{A.whoosh(T(b-.34),.2,.5,400,2600);A.thump(T(b),.32,100)});
  /* S0 */
  A.whoosh(T(.3),.2,1.9,300,2600);
  const trA=TT(0,'three'),to=TT(1,'only');
  for(let tt=trA;tt<TT(2,'so')+1.5;tt+=Math.max(.045,.11-(tt-trA)*.01)){A.tick(T(tt),.045,5200)}
  for(let n=1;n<6;n++){const X=n*800-500+40-40;const uu=(-120+Math.sqrt(14400+240*X))/120;if(uu>to-.2&&uu<TT(2,'so')+3){A.pop(T(uu),760,.2);A.thump(T(uu),.25,110)}}
  A.pop(T(to),700,.18);A.chime(T(to+.05),pent(12),.07,1.6);
  const t2=TT(2,'so');A.pop(T(t2),1300,.2);A.thump(T(t2),.4,70);A.chime(T(t2+.05),pent(14),.08,2);
  /* S1 */
  const tf=TT(3,'find'),tg=TT(3,'grab'),te=TT(4,'every'),tfl=TT(4,'fell');
  A.pop(T(S0[1]+.4),520,.2);for(let i=0;i<5;i++){A.pop(T(tf+i*.13+.1),480+i*70,.12);A.tick(T(tg+i*.1),.14,2000);A.thump(T(tg+i*.1+.5),.14,150)}
  for(let k=0;k<3;k++)for(let i=0;i<5;i++)A.tick(T(te+.3+k*.7+i*.05),.07,1500+i*150);
  A.thump(T(tfl),.7,65);A.noise(T(tfl),.35,'bandpass',1500,3,.4,.002,300);
  /* S2 */
  const tfl2=TT(5,'flipped');for(let i=0;i<12;i++)A.pop(T(tfl2-.3+i*.05),440+i*40,.08);A.whoosh(T(tfl2),.12,.6,500,2200);
  const tw0=TT(6,'written'),tr0=TT(6,'read');A.pop(T(tw0),800,.18);A.pop(T(tr0),500,.12);A.thump(T(tr0+.5),.2,90);
  const tcp=TT(7,'copied');A.pop(T(tcp-.5),620,.2);
  for(let i=0;i<12;i++){A.tick(T(tcp+.15+i*.07),.1,2000);A.mar(T(tcp+.15+i*.07+.75),pent(i%5+5),.09)}
  const tmm=TT(8,'memory');A.pop(T(tmm),900,.2);A.chime(T(tmm),pent(12),.07,1.4);
  const top=TT(9,'open');A.pop(T(top),600,.2);A.whoosh(T(top+.5),.1,.7,500,2000);A.thump(T(top+1.3),.4,90);A.chime(T(top+1.3),pent(16),.1,2);
  /* S3 */
  const ts=TT(10,'pop');A.pop(T(ts),700,.2);A.thump(T(ts),.35,90);A.chime(T(ts+.05),pent(10),.09,2);
  const t39=TT(11,'thirty');for(let i=0;i<16;i++){A.tick(T(t39+i*.12),.1,1600+i*140);if(i%3===0)A.thump(T(t39+i*.12),.15,100+i*5)}
  const tsk=TT(12,'skip');A.thump(T(tsk),.6,70);A.noise(T(tsk),.3,'bandpass',1500,3,.35,.002,300);
  const tmg=TT(13,'merged');A.pop(T(tsk+.6),600,.18);A.pop(T(tsk+.9),800,.14);A.pop(T(tmg-.3),700,.2);
  for(let j=0;j<2;j++){A.whoosh(T(tmg+.3+j*.9),.1,.7,500,2000);A.thump(T(tmg+1.2+j*.9),.2,150);A.mar(T(tmg+1.2+j*.9),pent(12+j*2),.12)}
  /* S4 */
  const t5=TT(14,'five');A.whoosh(T(t5),.12,2,300,2400);for(let i=0;i<16;i++)A.tick(T(t5+i*.12),.07,1400+i*100);
  A.pop(T(t5+.3),520,.18);A.pop(T(TT(15,'fifteen')),1100,.2);A.thump(T(TT(15,'fifteen')),.3,90);
  const h1=TT(16,'half',0),h2=TT(16,'half',1);A.whoosh(T(h1),.1,.6,500,1800);A.whoosh(T(h2),.1,.6,700,2200);A.chime(T(h2+.5),pent(14),.07,1.6);
  const t17=TT(17,'picks');for(let i=0;i<4;i++){A.pop(T(t17+i*.13),600+i*100,.14);A.mar(T(t17+i*.13),pent(9+i*2),.11)}
  /* S5 */
  const th=TT(19,'heavy'),tb=TT(19,'before'),ta=TT(19,'anyone');A.pop(T(th),500,.2);A.thump(T(th),.4,80);A.whoosh(T(tb),.1,1.2,400,1800);A.pop(T(tb+.2),700,.18);A.pop(T(ta),900,.2);
  A.thump(T(ta+1.3),.4,100);A.chime(T(ta+1.3),pent(14),.1,2);
  const tf2=TT(20,'asked');A.thump(T(tf2),.9,65);A.noise(T(tf2),.35,'bandpass',1500,3,.4,.002,300);
  [pent(7),pent(9),pent(12),pent(14)].forEach((f,i)=>A.chime(T(tf2+.1+i*.06),f,.1,2.6));A.pad(T(tf2+.1),[48,55,60,64],3,.05);
  A.master.gain.setValueAtTime(.9,T(DUR-.7));A.master.gain.linearRampToValueAtTime(0,T(DUR-.05))}

