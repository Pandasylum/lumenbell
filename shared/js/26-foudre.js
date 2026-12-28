/* ---------- LB.foudre : la grande foudre des contres de rage et de l'ultime (commun à la série) ----------
   Une seule foudre pour les Chapitres II et III, teinte et sol en paramètres : or au Chapitre II (NV, 49-p3-sorts.js), ambre au Chapitre III
   (LB.foudre.make('255,232,170')). Le ciel se charge sur la lanterne, puis quatre frappes d'or et de blanc tombent sur le point d'impact.
   charge(c, t, L, run, d) : assombrit et rassemble la lumière sur la lanterne L jusqu'à run (d : départ, 0 par défaut) ; apotheose(c, t, hit, p, G) : l'éclat sur p ;
   foudre(c, t, hit, p, ult, G) : les frappes (ult : plus grande) ; G = y du sol. t = secondes depuis le début du contre, hit = l'impact.
   Écran 960 × 540. Aucun halo additif : lueurs en dégradé radial plein (pas de mode « screen »). Formes peintes de LB.fx (éclair, onde, lames, foyer) : ni trait ni anneau (22 déc. 2026). Flash plein écran atténué si mouvement réduit. */
LB.foudre=(()=>{
  const W=960,H=540,cl=v=>v<0?0:v>1?1:v,S01=(t,a,d)=>cl((t-a)/d),eo=k=>1-(1-k)*(1-k),lp=(a,b,u)=>a+(b-a)*u;
  const rm=()=>(LB.motion&&LB.motion.reduced&&LB.motion.reduced()?.35:1)*LB.access.voile(),FX=LB.fx;
  const gl=(c,x,y,r,rgb,a)=>{if(r<=0||a<=0)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+rgb+','+cl(a)+')');g.addColorStop(1,'rgba('+rgb+',0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
  /* or peint, du bord au cœur ; COL : la colonne, demi-largeurs et tons */
  const TL=['#e2932f','#ffd06a','#fff8dc'],TO=['#f0ae48','#fff0b8'],TF=['rgba(240,166,62,.75)','#ffd97e','#fffbea'],COL=[[150,'rgba(255,176,60,.3)'],[92,'rgba(255,206,104,.55)'],[46,'rgba(255,240,190,.9)'],[20,'#fffdf4']],
    A=[0,0],B=[0,0],E1={k:1,al:1,w:4,seed:1,br:2},bolt=(c,ax,ay,bx,by,k,al,w,seed,br)=>{A[0]=ax;A[1]=ay;B[0]=bx;B[1]=by;E1.k=k;E1.al=al;E1.w=w;E1.seed=Math.abs(Math.floor(seed))%97+1;E1.br=br;FX.eclair(c,A,B,E1)};
  const JOUR=['#2a1405','#6e3b0c','#c07d22','#f0b850','#ffe5a0','#fffaea'];/* l'or de la lanterne, du sombre au clair */
  function make(OR){
    function charge(c,t,L,run,d){LB.contre.orage(c,t,run,null);d=d||0;const k=S01(t,d,run-d),x=L[0],y=L[1],vo=S01(t,d,.3)*(1-S01(t,run+1.0,.5)),g=c.globalAlpha;if(vo<=0)return;
      c.fillStyle='rgba(2,3,14,'+(.62*vo)+')';c.fillRect(-260,-60,W+520,H+120);gl(c,x,y,160,OR,vo*.55);
      /* la lumière du lieu est bue par la lanterne : des filets et des grains tombent vers elle en tournant, elle s'ouvre en rais qui mûrissent */
      const M=LB.matiere,v=1-S01(t,run+.05,.45),n=LB.lowMem?4:6;if(t<run+.1){for(let i=0;i<n;i++){const u=(k*1.7+i/n)%1,R=205+(i%3)*46,a0=i*2.399+k*1.6,f=q=>{const r=(1-q)*R+8,a=a0+q*3.4;return[x+Math.cos(a)*r,y+Math.sin(a)*r*.86]};c.globalAlpha=g*vo*Math.min(1,Math.sin(Math.PI*u)*1.5);M.file(c,f,Math.max(0,u-.3),u,t+i,JOUR,2.2+3.4*u)}
        const G=[];for(let i=0;i<34;i++){const u=(k*2.1+i*.618)%1,r=(1-u)*(150+110*((i*.381)%1))+6,a=i*2.399+u*2.6;G.push([x+Math.cos(a)*r,y+Math.sin(a)*r*.86,(1+1.9*((i*.27)%1))*Math.sin(Math.PI*u),a+t*3])}c.globalAlpha=g*vo;M.grains(c,JOUR,G,.86,.9)}
      c.globalAlpha=g*vo;if(v>0){const Q=[];for(let i=0;i<7;i++)Q.push(i*.898+t*.35);M.gerbes(c,x,y,Q,t,(60+230*k)*(.4+.6*v),(.35+.6*k)*v,JOUR,.1);M.lueur(c,x,y,(26+62*k)*(.5+.5*v),'255,226,150',(.4+.45*k)*v);FX.foyer(c,x,y,(6+15*k)*(.3+.7*v)*(1+.08*Math.sin(t*46)),t*2,TF)}c.globalAlpha=g;
      const u=(t-run)/.4;if(u>0&&u<1){c.globalAlpha=g*.6;FX.onde(c,x,y,40+760*eo(u),30+520*eo(u),u,15,TO,.4);c.globalAlpha=g;gl(c,x,y,260*(1-u)+40,'255,250,225',.8*(1-u))}}
    function apotheose(c,t,hit,p,G){const u=t-hit;if(u<0||u>1.5)return;const x=p[0],y=p[1],a=1-S01(u,.15,.75),g=c.globalAlpha;
      if(a>0){const w=eo(S01(u,0,.12))*a;for(let j=0;j<4;j++){const q=COL[j][0]*w;c.fillStyle=COL[j][1];c.beginPath();c.moveTo(x-q*.7,-40);c.lineTo(x+q*.7,-40);c.quadraticCurveTo(x+q*.5,y,x+q*1.25,G+8);c.quadraticCurveTo(x,G+14,x-q*1.25,G+8);c.quadraticCurveTo(x-q*.5,y,x-q*.7,-40);c.fill()}
        c.globalAlpha=g*Math.min(1,a*1.4);FX.lames(c,x,y,20+150*u,60+250*eo(S01(u,0,.2))*(.4+.6*a)+150*u,17,.13,13*a,TL);
        c.fillStyle='rgba(255,226,140,.85)';const r=260*eo(S01(u,0,.3));c.beginPath();c.moveTo(x-r,G+5);c.quadraticCurveTo(x-r*.3,G-6,x+r*.1,G-4);c.quadraticCurveTo(x+r*.6,G-3,x+r,G+6);c.quadraticCurveTo(x+r*.3,G+15,x-r*.2,G+13);c.quadraticCurveTo(x-r*.7,G+12,x-r,G+5);c.fill();c.globalAlpha=g}
      for(let i=0;i<3;i++){const v=(u-i*.12)/.6;FX.onde(c,x,y,30+420*eo(cl(v)),30+300*eo(cl(v)),v,26-i*5,TO,i*1.9)}
      FX.gerbe(c,x,y,u/.9,54,340,'#ffe49a',17);
      const al=(1-S01(u,.8,.7))*S01(u,.1,.2);if(al>0){c.globalAlpha=g*al;c.fillStyle='#ffdf93';c.beginPath();for(let i=0;i<40;i++){const px=x+((i*97)%360-180)+Math.sin(u*5+i)*12,py=G-((i*53)%150)-u*(60+(i%5)*34),r=1.4+(i%3)*.9;c.moveTo(px+r,py);c.lineTo(px,py+r*1.6);c.lineTo(px-r,py);c.lineTo(px,py-r*1.6);c.closePath()}c.fill();c.globalAlpha=g}
      if(u<.3){c.fillStyle='rgba(255,248,220,'+(.45*(1-u/.3)*rm())+')';c.fillRect(-260,-60,W+520,H+120)}}
    function foudre(c,tm,hitM,p,ult,G){LB.contre.orage(c,tm,null,hitM);const u=tm-hitM,k=ult?1.4:1;
      if(u<0){const a=S01(tm,hitM-.55,.55);if(a<=0)return;gl(c,p[0],p[1]-140,300*k,'255,226,140',.4*a);
        for(let i=0;i<6;i++)bolt(c,p[0]+(i-2.5)*84+Math.sin(tm*37+i*2)*22,-30,p[0]+(i-2.5)*16,p[1]-30,a*.7,1,2.4*k,Math.floor(tm*28)+i*7,2);return}
      if(u>1.2)return;
      const fl=(1-S01(u,0,.2))*rm();if(fl>0){c.fillStyle='rgba(255,250,232,'+(.9*fl*(ult?1:.8))+')';c.fillRect(-260,-60,W+520,H+120)}
      for(let j=0;j<4;j++){const t0=j*.1;if(u<t0||u>=t0+.3)continue;const a=1-S01(u,t0,.3),sd=j*13+1,tx=p[0]+(j-1.5)*52;bolt(c,tx,-30,p[0],p[1],1,1,(12*a+2)*k,sd,3);
        for(let b=0;b<5;b++){const f=.15+b*.15,qx=lp(tx,p[0],f)+Math.sin(sd+b)*12,qy=lp(-30,p[1],f);bolt(c,qx,qy,qx+(b%2?1:-1)*(120+b*34),qy+100+b*26,a,1,3.6*k,sd*3+b,2)}}
      const a2=1-S01(u,.1,1.0);if(a2>0)for(let d=-1;d<2;d+=2){bolt(c,p[0]+d*60,p[1]+8,p[0]+d*(240+260*u)*k,G+4,a2,1,4.5,Math.floor(u*20)+d+3,2);bolt(c,p[0],p[1],p[0]+d*120,G-60,a2,1,3,5+d,2)}
      for(let i=0;i<3;i++){const v=(u-i*.09)/.65;FX.onde(c,p[0],G+4,60+700*k*eo(cl(v)),8+60*k*eo(cl(v)),v,20-i*5,TO,i*2.2)}
      gl(c,p[0],p[1],300*k*(1-.5*S01(u,0,1.2)),OR,.7*(1-S01(u,.2,1)));FX.gerbe(c,p[0],p[1],u/.9,60,380*k,'#fff0be',29);FX.gerbe(c,p[0],p[1],u/.8,26,250*k,'#f0a63c',11)}
    return{charge,apotheose,foudre}}
  return{make}})();
