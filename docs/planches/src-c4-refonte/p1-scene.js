/* ================= C4 · P1 · la prise : même déroulé, même cadre, mêmes instants que la planche validée ================= */
build=()=>{END=CAMF+480+80/P1D.SA;P1D.init(camAt(K.END));G4.init()};
/* états des Frères : place au sol en vraie fuite ; le rappel et le chœur se tournent en volume (yaw) */
const etat=(b,T,cam)=>{const st=broState(b,T),o=st.o;if(b.fol!=null)st.wx-=300*(1-es((T-(K.r2.t0+.3*b.fol))/2.4))+120*es((T-(K.r2.t1-1.5))/3.5);st.uu=st.wx+0;b.uu=st.uu;const y=st.y+b.dy;st.wx=PX(st.uu-cam,y)+cam;const f=b.s*(.94+.06*SB(y));st.k=f;
  o.yaw=0;if(b.fol!=null){o.yaw=1;o.marche=1}else for(const q of b.c)if(q.dir<0)o.yaw=es((T-(q.t0-.95))/.95);if(b.bar!=null){const g=(T-K.r1.form0-b.bar*.25)/(K.r1.form1-K.r1.form0-.5),h=(T-K.r1.part0-b.bar*.2)/(K.r1.part1-K.r1.part0-.4);o.marche=bell((g-.5)*2)+bell((h-.5)*2)}
  o.etr=1;o.dos=0;return st};
/* bouton d'appui : la planche seule */
pressDot=(c,T)=>{if(!SHOW_PRESS)return;let p=0;for(const e of EV.press){const d=T-e[0];if(d>-.02&&d<e[1]+.3)p=Math.max(p,es(d/.06)*(1-es((d-e[1])/.25)))}const x=884,y=468,r=30+2*p;c.fillStyle='rgba(4,14,40,.6)';c.beginPath();c.arc(x,y,r+5,0,TAU);c.fill();c.fillStyle='#2b6394';c.beginPath();c.arc(x,y,r,0,TAU);c.fill();if(p>0){c.globalAlpha=p;c.fillStyle='#e9a13c';c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.globalAlpha=1}c.strokeStyle=p>.5?'#ffe6a8':'#9fd2f0';c.lineWidth=2;c.beginPath();c.arc(x,y,r-1,0,TAU);c.stroke()};
scene=(c,T)=>{const cam=camAt(T),R=K.r1,U=K.ult,TN=tens(T),h=heroState(T),lan=VX+48;
  c.save();c.translate(VX+150,VY-60);c.scale(TN.zoom,TN.zoom);c.translate(-(VX+150)+TN.sh,-(VY-60)+TN.sh*.4);
  const ds={pull:es((T-(K.tE-.2))/.5),open:es((T-(K.tE+.7))/2.8),lt:T-(K.tE-.2)+2.8};
  P1D.decor(c,T,cam,ds,lan,END);gaps(c,T,cam);
  const ST=GB.map(b=>etat(b,T,cam)),PT=GB.map((b,i)=>broPts(b,ST[i])),vis=GB.map((b,i)=>{const x=ST[i].wx-cam;return x>-E4-60&&x<960+E4+60});
  const casts=ph=>GB.forEach((b,i)=>{b.c.forEach(q=>{if(T>q.t0-1.2&&T<q.th+6)drawCast(c,b,q,ST[i],PT[i],T,cam,ph)})}),waves=ph=>{for(let k=0;k<3;k++)drawWave(c,k,T,cam,ph)};
  waves('sol');tide(c,T,'sol');murs(c,T,cam,'sol');casts('sol');
  const out=[],order=GB.map((b,i)=>i).filter(i=>vis[i]).sort((a,b)=>ST[a].y-ST[b].y);
  const drawB=i=>{const b=GB[i],st=ST[i],x=st.wx-cam;st.o.warm=h.fall!=null?0:.85*Math.pow(cl(1-Math.abs(x-lan)/190),1.2);out[i]=drawBro(c,x,st.y,{v:b.v,s:st.k*st.sc,dy:b.dy},st.o,T);
    if(b.fol==null&&out[i].mouth&&st.o.w<.05&&(b.tc==null||T<b.tc)){const per=3.4+(i%3)*.5;G4.buee(c,out[i].mouth,(T+i*1.3)%per,1)}if(st.o.relit>.2&&out[i].mouth)G4.buee(c,out[i].mouth,(T*1.4+i)%1.2,-1)};
  order.filter(i=>ST[i].y<=h.gy).forEach(drawB);tide(c,T,'dos');waves('dos');murs(c,T,cam,'dos');casts('dos');
  /* ombre du Veilleur, couchée vers nous par la lune, et la flaque chaude déjà dans les dalles */
  if(h.fall==null){const k=1-.4*h.air;c.fillStyle='rgba(8,26,66,'+.36*k+')';c.beginPath();c.moveTo(VX-20*k,h.gy);c.quadraticCurveTo(VX,h.gy-5,VX+20*k,h.gy);c.lineTo(VX-24,h.gy+40);c.quadraticCurveTo(VX-44,h.gy+46,VX-62,h.gy+40);c.closePath();c.fill()}
  const L0=drawHero(c,T,h);order.filter(i=>ST[i].y>h.gy).forEach(drawB);
  waves('dev');tide(c,T,'dev');casts('dev');murs(c,T,cam,'dev');
  /* tenir : le givre du mur ou de la boule se range dans le vortex ; plein, il tremble ; relâcher */
  EV.charge.forEach((e,i)=>{const tr=e-.22;if(T<tr-1.05||T>tr+.5)return;const boule=GB.find(b=>b.c.some(q=>q.k==='boule'&&q.big&&q.th===e)),m=boule?null:MURS4.reduce((a,z)=>Math.abs(PG(z.u,VY,camAt(e))-VX)<Math.abs(PG(a.u,VY,camAt(e))-VX)?z:a),
      sx=boule?(()=>{const q=boule.c.find(z=>z.big),s=cl((T-(e-K.ROLL))/K.ROLL);return PG(lerp(boule.uu-52,Uh(e,VY+5,6),Math.pow(s,1.3)),VY,cam)})():PG(m.u,VY,cam);
    G4.vortex(c,T,tr-.95,tr-.14,tr,[VX+62,VY-92],(k,a,b)=>[sx+(a-.5)*50,VY-20-b*(boule?50:120)],i*7+3)});
  /* contre en marchant : le feu passe d'une lanterne à l'autre, la glace éclate, la neige tombe des épaules */
  GB.forEach((b,i)=>{if(b.tc==null||!out[i])return;const d=T-b.tc,l=[PT[i].lant[0]-cam,PT[i].lant[1]];if(d<-.3||d>1.2)return;if(b.bar==null)elan(c,L0,l,d);
    if(d>=0){const g=b.bar!=null?1.4:1;if(d<.34)LB.fx.lames(c,l[0],l[1],4,(18+52*es(d/.12))*g,13,.3,8*(1-d/.34)*g,['#d4501f','#ffb45c','#fff3cf']);G4.bris(c,l[0],l[1],d,Math.round(18*g),150*g,90+i,.9);LB.fx.gerbe(c,l[0],l[1],Math.max(.001,d/.55),12,90*g,'#ffc768',95+i)}
    G4.poudre(c,out[i].chest[0]+10,out[i].chest[1]-18,d-.06,34,-26,120+i,.9)});
  GB.forEach((b,i)=>{if(b.bar==null||!out[i])return;G4.poudre(c,out[i].chest[0],ST[i].y,T-(R.form1-.35+b.bar*.12),60,34,b.bar,1)});
  if(T>R.cond-.1&&T<R.lunge+1){const bi=GB.findIndex(b=>b.bar===0),srcs=[0,1,2].map(k=>out[bi+k]&&out[bi+k].mouth||[VX+250,VY-126]);breathStream(c,T,srcs);
    if(h.pose==='hold'){c.save();c.globalAlpha=es((T-(R.h0-.2))/.2)*(1-es((T-(R.h1-.1))/.2));LB.drawBlock(c,VX,VY,.07,1e3);c.restore()}if(h.pose==='block')LB.drawBlock(c,VX,VY,h.blk,.4);
    R.blocks.forEach((tb,k)=>{const P=PT[bi+k],a=[P.lant[0]-cam-30,P.lant[1]-2],z=[VX+84,VY-76],bl=es((T-(tb-.95))/.5)*(1-es((T-(tb-.3))/.25)),fl=.4,s=(T-(tb-fl))/fl;G4.fleur(c,a[0],a[1],bl,T);
      if(s>=0&&s<1){const p=L2(a,z,s*s);LB.fx.ruban(c,v=>lerp(a[0],z[0],v),v=>lerp(a[1],z[1],v),Math.max(0,s*s-.4),s*s,1,T,G4.RUB);G4.dEclat(c,p[0],p[1],Math.atan2(z[1]-a[1],z[0]-a[0]),1.5)}
      const d=T-tb;if(d>=0&&d<.7){G4.dEclat(c,z[0]+150*d+40*d*d,z[1]-200*d+380*d*d,2.6+d*9,1.4*(1-d/.7));G4.bris(c,z[0],z[1],d,18,150,30+k,.6);if(d<.24)LB.fx.lames(c,z[0],z[1],4,16+44*es(d/.1),11,.7*k,7*(1-d/.24),['#3f96bf','#c9f0f2','#fbfff6'])}})}
  G4.neigeAir(c,T,cam*.6);G4.tempete(c,T,TN.storm);c.restore();P1D.avant(c,T,cam);
  /* rage : la nuit se referme, en bleu */
  const veil=.2*TN.r1+.24*TN.r2+.18*TN.ul,X0=-E4,W0=960+2*E4;if(veil>0){c.fillStyle='rgba(4,16,48,'+veil+')';c.fillRect(X0,0,W0,H)}
  {const fv=es((T-(FT1+1.2))/.45)*(1-es((T-(FT1+2.1))/.5));if(fv>0){c.fillStyle='rgba(4,10,28,'+fv+')';c.fillRect(X0,0,W0,H)}}
  c.drawImage(P1D.Q.vig,X0,0,W0,H);hud2(c,T);pressDot(c,T);card(c,T)};
return{CANV,W,H,CH,END:K.END,init(){build()},plans:CH.map((q,i)=>({lab:q.lab,dur:(CH[i+1]?CH[i+1].t:K.END)-q.t})),draw(c,i,u){scene(c,u==null?i:CH[i].t+u)},opt(h,p){SHOW_HUD=h;SHOW_PRESS=p}};
