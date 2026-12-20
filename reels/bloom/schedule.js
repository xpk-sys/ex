function schedule(A,base){
  const T=t=>base+t,END=TM[21].s+1.4;
  const I=t=>t<S0[1]?.5:t<S0[2]?.6:t<S0[3]?.7:t<S0[4]?.8:t<S0[5]?.6:.75;
  const prog=[[48,52,55],[45,48,52],[41,45,48],[43,47,50]];
  for(let k=0;k*4.8<END;k++)A.pad(T(k*4.8),prog[k%4],5.2,.03);
  const arp=[0,2,4,2,5,4,2,1];
  for(let k=0,t=.6;t<END;k++,t+=(t<S0[1]?.6:t<S0[3]?.45:t<S0[4]?.3:.6)){A.mar(T(t),pent(arp[k%8]+(t>S0[3]?5:3)),I(t)*.12)}
  for(let t=S0[1];t<END;t+=.6)A.thump(T(t),.18*I(t),110);
  for(let t=S0[3];t<END;t+=.3)A.tick(T(t),.04*I(t),6000);
  B.forEach(b=>{A.whoosh(T(b-.34),.2,.5,400,2600);A.thump(T(b),.32,100)});
  /* S0 */
  A.whoosh(T(.3),.2,1.9,300,2600);
  const t0=TT(0,'username');for(let i=0;i<9;i++)A.tick(T(t0-.3+i*.1),.08,3000+i*60);
  const tk=TT(0,'taken');A.pop(T(tk+.1),700,.2);A.thump(T(tk+.1),.3,90);
  const tm=TT(1,'millions');for(let i=0;i<14;i++)A.tick(T(tm+i*.11),.06,1400+i*100);A.pop(T(tm),600,.18);
  const tn=TT(2,'no');A.pop(T(tn),900,.2);for(let i=0;i<32;i+=2)A.pop(T(tn+i*.025),500+i*20,.06);A.chime(T(tn+.4),pent(12),.08,1.6);
  /* S1 */
  const t1=TT(3,'nineteen');A.pop(T(t1),520,.2);A.thump(T(t1),.3,90);for(let i=0;i<10;i++)A.pop(T(t1+.5+i*.05),700+i*40,.05);
  const t2=TT(4,'slow');A.pop(T(t2-.4),600,.15);for(let k=0;k<2;k++){A.whoosh(T(t2+k*2.6),.08,1.2,400,1400);A.thump(T(t2+1.3+k*2.6),.2,80)}
  const t3=TT(5,'hash');A.pop(T(t3),620,.18);for(let i=0;i<40;i++)A.tick(T(t3+.2+i*.05),.06,1600+(i%10)*120);
  const t4=TT(6,'billion');A.thump(T(t4+.2),.3,90);for(let i=0;i<16;i++)A.tick(T(t4+.2+i*.1),.07,900);A.thump(T(t4+1.2),.7,65);A.noise(T(t4+1.2),.35,'bandpass',1500,3,.4,.002,300);
  /* S2 */
  const t7=TT(7,'kept');A.pop(T(.3+S0[2]),700,.15);A.thump(T(t7),.5,70);A.noise(T(t7),.25,'bandpass',1500,3,.3,.002,300);
  const t8=TT(8,'row');for(let i=0;i<32;i++)A.pop(T(t8-.1+i*.025),400+i*18,.05);
  const t9=TT(9,'hash');A.pop(T(t9-.4),600,.2);for(let j=0;j<3;j++){A.whoosh(T(t9+.4+j*.18),.08,.8,500,2000);A.pop(T(t9+1.2+j*.18),500+j*150,.14)}
  const t10s=TT(10,'switch');for(let j=0;j<3;j++){A.thump(T(t10s+.9+j*.15),.25,110);A.chime(T(t10s+.9+j*.15),pent(10+j*2),.09,1.6)}
  const td=TT(10,'those');A.pop(T(td),800,.18);for(let j=0;j<3;j++)A.mar(T(td+.9+j*.15),pent(12+j*2),.12);
  /* S3 */
  const t11=TT(11,'ask');A.pop(T(t11),700,.18);for(let j=0;j<3;j++){A.whoosh(T(t11+.3+j*.18),.08,.8,500,2000);A.tick(T(t11+1.1+j*.18),.12,2000)}
  const t12=TT(12,'off');A.thump(T(t12),.5,70);A.noise(T(t12),.3,'bandpass',1500,3,.35,.002,300);const t12n=TT(12,'no');A.pop(T(t12n),300,.22);A.thump(T(t12n),.5,60);
  const t13=TT(13,'every');A.pop(T(t13-.3),700,.18);for(let j=0;j<3;j++){A.whoosh(T(t13+.2+j*.18),.08,.8,500,2000);A.tick(T(t13+1+j*.18),.12,2200)}
  const t13m=TT(13,'maybe');A.pop(T(t13m),1000,.2);A.chime(T(t13m),pent(14),.1,1.8);
  const t14=TT(14,'other');for(let i=0;i<5;i++)A.mar(T(t14+i*.12),pent(8+i),.11);A.thump(T(t14+.9),.35,90);
  /* S4 */
  const t15=TT(15,'bigger');A.whoosh(T(t15-.3),.12,1.2,300,2200);for(let i=0;i<16;i++)A.tick(T(t15+i*.04),.05,1500+i*60);A.chime(T(TT(15,'rarer')),pent(14),.09,1.6);
  const t16=TT(16,'never');A.pop(T(t16-.3),600,.18);const t16b=TT(16,'out');A.thump(T(t16b),.5,70);A.noise(T(t16b),.25,'bandpass',1500,3,.3,.002,300);
  const t17=TT(17,'never');A.pop(T(t17-.2),700,.18);const t17y=TT(17,'added');A.pop(T(t17y),900,.2);A.chime(T(t17y),pent(14),.1,2);A.chime(T(t17y+.1),pent(17),.08,2);
  /* S5 */
  const t18=TT(18,'databases');A.pop(T(t18),600,.18);A.pop(T(TT(18,'cassandra')),800,.15);A.pop(T(TT(18,'hbase')),900,.15);
  for(let k=0;k<4;k++)A.tick(T(t18+.6+k*.55),.08,1600+k*100);
  const t19=TT(19,'browsers');A.pop(T(t19),650,.18);A.whoosh(T(t19+.2),.08,.8,500,2000);
  const t20=TT(20,'cheap');A.pop(T(t20),800,.18);A.chime(T(t20),pent(12),.08,1.4);const te=TT(20,'expensive');A.pop(T(te),500,.18);A.thump(T(te+.5),.4,80);
  const tf=TT(21,'maybe');A.thump(T(TT(21,'definitely')),.6,70);A.noise(T(tf),.35,'bandpass',1500,3,.4,.002,300);A.thump(T(tf),.9,65);
  [pent(7),pent(9),pent(12),pent(14)].forEach((f,i)=>A.chime(T(tf+.1+i*.06),f,.1,2.6));A.pad(T(tf+.1),[48,55,60,64],3,.05);
  A.master.gain.setValueAtTime(.9,T(DUR-.7));A.master.gain.linearRampToValueAtTime(0,T(DUR-.05))}
