/* ---------- LB.foudre : la grande foudre des contres de rage et de l'ultime (commun à la série) ----------
   Reprise de celle du Chapitre II (41-beacon-da.js : charge, apotheose, foudreRage), teinte et sol en paramètres : le Chapitre III s'en sert en ambre
   (LB.foudre.make('255,232,170')). Le ciel se charge sur la lanterne, puis quatre frappes d'or et de blanc tombent sur le point d'impact.
   charge(c, t, L, run) : assombrit et rassemble la lumière sur la lanterne L jusqu'à run ; apotheose(c, t, hit, p, G) : l'éclat sur p ;
   foudre(c, t, hit, p, ult, G) : les frappes (ult : plus grande) ; G = y du sol. t = secondes depuis le début du contre, hit = l'impact.
   Écran 960 × 540. Aucun halo additif : lueurs en dégradé radial plein (pas de mode « screen »). Flash plein écran atténué si mouvement réduit. */
LB.foudre=(()=>{
  const W=960,H=540,TAU=Math.PI*2,cl=v=>v<0?0:v>1?1:v,S01=(t,a,d)=>cl((t-a)/d),eo=k=>1-(1-k)*(1-k),lp=(a,b,u)=>a+(b-a)*u;
  const rm=()=>LB.motion&&LB.motion.reduced&&LB.motion.reduced()?.35:1;
  const gl=(c,x,y,r,rgb,a)=>{if(r<=0||a<=0)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+rgb+','+cl(a)+')');g.addColorStop(1,'rgba('+rgb+',0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
  const ln=(c,p,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()};
  const ring=(c,x,y,rx,ry,col,w)=>{if(rx<=0||ry<=0)return;c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.stroke()};
  const dot=(c,x,y,r,col)=>{if(r<=0)return;c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
  function make(OR){
    const OC=a=>'rgba('+OR+','+cl(a)+')';
    const sparks=(c,x,y,k,n,d,col,seed)=>{if(k<=0||k>=1)return;seed=seed||1;for(let i=0;i<n;i++){const a=((i*2.399+seed)%TAU),r=d*eo(k)*(.45+((i*7+seed)%10)/18);ln(c,[[x+Math.cos(a)*r,y+Math.sin(a)*r*.8+k*k*24],[x+Math.cos(a)*(r+9*(1-k)),y+Math.sin(a)*(r+9*(1-k))*.8+k*k*24]],col,2.4*(1-k)+.4)}};
    const zig=(c,a,b,k,seed,w)=>{w=w||1;if(k<=0)return;const n=14,q=[],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;for(let i=0;i<=n;i++){const u=i/n*cl(k),j=i&&i<n?((Math.sin(seed*91.7+i*47.3)*43758)%1)*11:0;q.push([a[0]+dx*u-dy/l*j,a[1]+dy*u+dx/l*j])}ln(c,q,OC(.28),15*w);ln(c,q,OC(1),5*w);ln(c,q,'#fff',2*w);return q[n]};
    function charge(c,t,L,run){const k=S01(t,0,run),x=L[0],y=L[1],vo=S01(t,0,.3)*(1-S01(t,run+1.0,.5));if(vo<=0)return;
      c.fillStyle='rgba(1,3,12,'+(.62*vo)+')';c.fillRect(-30,-30,W+60,H+60);gl(c,x,y,150,OR,vo*.8);
      if(t<run+.1){for(let i=0;i<46;i++){const a=i*2.399,u=(k*2.2+(i*.137))%1,r=(1-u)*(190+(i%7)*34),r2=r+18+30*u;ln(c,[[x+Math.cos(a)*r2,y+Math.sin(a)*r2],[x+Math.cos(a)*r,y+Math.sin(a)*r]],OC(u*vo),1.5+2.5*u)}
        for(let i=0;i<3;i++){const u=(k*2.4+i/3)%1;ring(c,x,y,150*(1-u)+8,150*(1-u)+8,OC(u*.9),2+3*u)}
        gl(c,x,y,30+80*k,'255,252,230',k);dot(c,x,y,6+14*k,'#fffdf0')}
      for(let i=0;i<14;i++){const a=i/14*TAU+t*1.4;ln(c,[[x+Math.cos(a)*(24+20*k),y+Math.sin(a)*(24+20*k)],[x+Math.cos(a)*(50+120*k),y+Math.sin(a)*(50+120*k)]],OC(.5*k*vo),3)}
      const u=(t-run)/.4;if(u>0&&u<1){ring(c,x,y,40+760*eo(u),30+520*eo(u),OC(1-u),22*(1-u)+2);gl(c,x,y,320*(1-u)+40,'255,250,225',1-u)}}
    function apotheose(c,t,hit,p,G){const u=t-hit;if(u<0||u>1.5)return;const x=p[0],y=p[1],a=1-S01(u,.15,.75);
      if(a>0){const w=150*eo(S01(u,0,.12))*a,g=c.createLinearGradient(x-w,0,x+w,0);g.addColorStop(0,OC(0));g.addColorStop(.35,OC(.75*a));g.addColorStop(.5,'rgba(255,255,255,'+a+')');g.addColorStop(.65,OC(.75*a));g.addColorStop(1,OC(0));c.fillStyle=g;c.fillRect(x-w,-30,w*2,G+40);
        for(let i=0;i<22;i++){const an=i*TAU/22+.13,r0=24+280*u,r1=r0+(i%3?90:190)*a;ln(c,[[x+Math.cos(an)*r0,y+Math.sin(an)*r0],[x+Math.cos(an)*r1,y+Math.sin(an)*r1]],OC(a),(i%3?3:7)*a)}
        c.fillStyle=OC(a);c.beginPath();c.ellipse(x,G+5,260*eo(S01(u,0,.3)),10,0,0,TAU);c.fill()}
      for(let i=0;i<3;i++){const v=(u-i*.12)/.6;if(v>0&&v<1)ring(c,x,y,30+420*eo(v),30+300*eo(v),OC(1-v),16*(1-v)+1)}
      sparks(c,x,y,u/.9,60,340,'#fff3c4',17);
      for(let i=0;i<40;i++){const px=x+((i*97)%360-180)+Math.sin(u*5+i)*12,py=G-((i*53)%150)-u*(60+(i%5)*34),al=(1-S01(u,.8,.7))*S01(u,.1,.2);dot(c,px,py,1.5+(i%3),OC(al))}
      if(u<.3){c.fillStyle='rgba(255,248,220,'+(.45*(1-u/.3)*rm())+')';c.fillRect(-30,-30,W+60,H+60)}}
    function foudre(c,tm,hitM,p,ult,G){const u=tm-hitM,k=ult?1.4:1;
      if(u<0){const a=S01(tm,hitM-.55,.55);if(a<=0)return;gl(c,p[0],p[1]-140,300*k,'255,246,204',.4*a);
        for(let i=0;i<6;i++){const sx=p[0]+(i-2.5)*84+Math.sin(tm*37+i*2)*22;zig(c,[sx,-30],[p[0]+(i-2.5)*16,p[1]-30],a*.7,Math.floor(tm*28)+i*7,.45*k)}return}
      if(u>1.2)return;
      const fl=(1-S01(u,0,.2))*rm();if(fl>0){c.fillStyle='rgba(255,250,232,'+(.9*fl*(ult?1:.8))+')';c.fillRect(-30,-30,W+60,H+60)}
      for(let j=0;j<4;j++){const t0=j*.1;if(u<t0||u>=t0+.3)continue;const a=1-S01(u,t0,.3),sd=j*13+1,top=[p[0]+(j-1.5)*52,-30];
        zig(c,top,p,1,sd,(2.6*a+.4)*k);
        for(let b=0;b<5;b++){const f=.15+b*.15,q=[lp(top[0],p[0],f)+Math.sin(sd+b)*12,lp(top[1],p[1],f)];zig(c,q,[q[0]+(b%2?1:-1)*(120+b*34),q[1]+100+b*26],a,sd*3+b,.7*k)}}
      const a2=1-S01(u,.1,1.0);if(a2>0){[-1,1].forEach(d=>{zig(c,[p[0]+d*60,p[1]+8],[p[0]+d*(240+260*u)*k,G+4],a2,Math.floor(u*20)+d,.9);zig(c,[p[0],p[1]],[p[0]+d*120,G-60],a2,5+d,.6)})}
      for(let i=0;i<4;i++){const v=S01(u,i*.07,.6);if(v>0&&v<1)ring(c,p[0],G+4,60+700*k*eo(v),8+60*k*eo(v),OC(1-v),(14-i*3)*(1-v)+1)}
      gl(c,p[0],p[1],340*k*(1-.5*S01(u,0,1.2)),OR,.9*(1-S01(u,.2,1)));sparks(c,p[0],p[1],u/.9,70,380*k,'#fff3c4',29)}
    return{charge,apotheose,foudre}}
  return{make}})();
