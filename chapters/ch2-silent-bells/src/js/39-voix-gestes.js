/* ---------- la Voix Creuse : ses gestes de combat (planche docs/planches/c2-voix-gestes.html, décision docs/decisions/2026-12-23-voix-animations.md) ---------- */
/* Gestes de combat de la Voix : le corps entier lance. Tout part des menaces (t0 l'orbe apparaît, tl elle part, ti elle touche), jamais l'inverse. */
const GV=(()=>{const c1=(x,a,b)=>Math.max(0,Math.min(1,(x-a)/(b-a))),sm=k=>k*k*(3-2*k),vif=k=>1-(1-k)**3;
  /* clés : [temps, valeur, vif ?] ; vif = départ sec, arrivée amortie */
  const cle=(t,l)=>{if(t<=l[0][0])return l[0][1];for(let i=1;i<l.length;i++)if(t<=l[i][0]){const k=(t-l[i-1][0])/(l[i][0]-l[i-1][0]);return l[i-1][1]+(l[i][1]-l[i-1][1])*(l[i][2]?vif(k):sm(k))}return l[l.length-1][1]};
  const mel=(P,i,x,y,w,an)=>{if(w<=0)return;const Z=P.cib[i];const s=Z[2]+w*(1-Z[2]);const k=w/s;Z[0]+=(x-Z[0])*k;Z[1]+=(y-Z[1])*k;if(an!=null){Z[3]=an;Z[4]=w}Z[2]=s};
  const TL={arme:.30,/* première orbe : elle s'arme avant */suite:-.12,/* orbe suivante : elle finit d'abord le lancer d'avant */};
  /* une orbe : main = tenue dans les griffes ; sinon elle naît dans le miroir du visage. Le corps ne devance jamais l'orbe : son élan suit le chemin qu'elle a déjà fait (d, en px) */
  function orbe(P,th,main,prem,gt,o0){const u=gt-th.tl,ch=th.tl-th.t0,p=Math.max(0,Math.min(1,u/(th.ti-th.tl))),e=Math.pow(p,ORB_MENACE.ease),dx=HX+14-o0.x,dy=HY-o0.y,d=Math.hypot(dx,dy)*e,suit=cle(u,[[.24,1],[.72,0]]);
    const pr=u>0?sm(c1(d,0,58)):0,A=cle(u,[[-ch-(prem?TL.arme:TL.suite),0],[-.07,1]])*(1-pr),L=pr*suit;
    P.vent=Math.max(P.vent,.35*A+1.25*L);
    if(main){/* elle recule autour de l'orbe tenue, épaule en arrière, puis tout le corps la pousse et passe devant */
      P.buste+=.15*A-.17*L;P.x+=20*A-24*L;P.y+=11*A-4*L;P.tete+=.12*A-.16*L;P.serre+=-.55*A+1.5*L;
      const w=c1(gt,th.t0-.14,th.t0+.08)*(1-c1(d,52,84));if(w>P.tien||w>0&&u>0){P.tien=sm(w);P.tirX=dx*e;P.tirY=dy*e-40*Math.sin(Math.PI*e)}
      if(u>0){const f=c1(d,50,260);mel(P,0,-136+20*sm(f),-58+78*sm(f),c1(d,46,80)*(1-sm(c1(u,.42,.74))))}
      /* le bras du fond fait contrepoids : tiré haut derrière, puis ramené */
      mel(P,1,74,-92,A);mel(P,1,84,18,L)}
    else{/* les deux mains entourent le miroir, l'orbe y mûrit ; elle la jette d'un coup de tête et les bras s'ouvrent */
      P.buste+=.13*A-.15*L;P.y+=9*A-3*L;P.tete+=.13*A-.24*L;P.serre+=-.35*A+1.4*L;P.choc=Math.max(P.choc,.45*L*(1-c1(d,60,240)));P.fixe=Math.max(P.fixe,sm(c1(gt,th.t0-.02,th.t0+.16))*(1-pr));P.x-=18*L;
      mel(P,0,-72,-84,A,-.95);mel(P,1,60,-92,A);mel(P,0,-122,-4,L);mel(P,1,92,-34,L)}
  }
  /* la pluie : elle griffe son propre miroir, l'arrache ; les éclats restent suspendus à ses mains, et chacun part sur un geste */
  function pluie(P,L,gt){const t0=Math.min(...L.map(h=>h.t0)),v=gt-t0,fin=Math.max(...L.map(h=>h.tl));if(v<-1||gt>fin+.7)return;
    const A=cle(v,[[-.95,0],[-.42,.9],[-.10,1],[.03,0,1]]),R=cle(v,[[-.05,0],[.08,1,1],[.26,.9],[.75,0]]),H=cle(gt,[[t0+.25,0],[t0+.75,1],[fin,1],[fin+.6,0]]),tr=Math.sin(gt*31)*A*(v>-.42?1.6:0);
    P.buste+=.06*A-.16*R-.03*H;P.x+=tr+6*A-20*R;P.y+=12*A+10*R-9*H;P.tete+=-.20*A+.36*R-.08*H;P.serre+=(v<-.5?1.1:-.9)*A+1.5*R+.7*H;P.vent=Math.max(P.vent,.25*A+1.5*R+.45*H);P.choc=Math.max(P.choc,cle(v,[[-.35,0],[-.05,.35],[.05,1,1],[.7,0]]));
    /* les éclats sortent l'un après l'autre : chaque sortie la secoue */
    for(const h of L)if(h.t0>t0+.05){const k=cle(gt-h.t0,[[-.03,0],[.05,1,1],[.32,0]]);P.tete+=.16*k;P.buste-=.05*k;P.choc=Math.max(P.choc,.7*k);P.x+=8*k}
    mel(P,0,-50,-84,A,-.55);mel(P,1,70,8,A);mel(P,0,-130,-38,R);mel(P,1,88,-62,R);
    const fl=Math.sin(gt*2.1)*5;mel(P,0,-104,-78+fl,H*(1-R));mel(P,1,86,-76-fl,H*(1-R));
    const O=L.slice().sort((a,b)=>a.tl-b.tl);O.forEach((h,j)=>{const u=gt-h.tl;if(u<-.4||u>.65)return;const p=j%2,a=cle(u,[[-.32,0],[-.02,1],[.1,0,1]]),l=cle(u,[[.01,0],[.15,1,1],[.26,.85],[.6,0]]);
      P.buste+=.07*a-.12*l;P.x+=9*a-16*l;P.y+=4*a-2*l;P.tete+=.06*a-.12*l;P.vent=Math.max(P.vent,.9*l);P.serre+=-1.1*a+.6*l;
      if(p){mel(P,1,66,-112,a);mel(P,1,66,-10,l)}else{mel(P,0,-70,-112,a);mel(P,0,-134,-44,l)}})}
  /* repris par VA.pose : i = quel corps ; rend vrai si le geste est à elle */
  function pose(P,i,mine,gt,par){const L=S.threats.filter(h=>mine(h,i,false)&&h.k==='orb'&&h.vsi==null&&gt>h.t0-.35&&gt<h.tl+.65).sort((a,b)=>a.tl-b.tl);let ok=false;
    for(const h of L){const prem=!S.threats.some(o=>o!==h&&o.k==='orb'&&mine(o,i,false)&&o.tl<h.tl&&o.tl>h.tl-.95);orbe(P,h,i===3||i===0&&!par(h),prem,gt,voiceHand(i,1,h));ok=true}
    P.buste=Math.max(-.24,Math.min(.2,P.buste));P.x=Math.max(-34,Math.min(30,P.x));P.tete=Math.max(-.3,Math.min(.22,P.tete));
    if(i===0){const B=[];for(const h of S.threats.filter(h=>h.k==='shard'&&h.fly&&h.from==null&&!h.pe&&!h.rp&&!h.re&&!h.dn).sort((a,b)=>a.t0-b.t0)){const g=B[B.length-1];if(g&&h.t0-g[0].t0<1.4)g.push(h);else B.push([h])}for(const g of B)if(gt>g[0].t0-1&&gt<Math.max(...g.map(h=>h.tl))+.7){pluie(P,g,gt);ok=true}}
    /* le miroir ne bouge pas tant que l'orbe y mûrit : les hanches bougent dessous */
    if(P.fixe>0){const l=135*VOICE_ART.s,b=P.buste;P.x+=(-Math.sin(b)*l-P.x)*P.fixe;P.y+=(l*(Math.cos(b)-1)*-1-P.y)*P.fixe}
    P.cib[0][4]*=1-P.tien;
    return ok}
  return{pose}})();
