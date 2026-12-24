/* ---------- LB.apercu : petite boucle sous les réglages d'accessibilité (Kevin, 24 déc. 2026 ; docs/decisions/2026-12-24-apercu-accessibilite.md) ----------
   Une seule, sous la ligne touchée, faite avec les dessins du combat ; elle suit Oui / Non, ne tourne que visible et n'a aucun texte.
   help : la frise ; shake : un coup sur le dôme ; flash : un éclair (toujours doux ici) ; deux : un appui tenu ou deux appuis ;
   dalton : la flèche des rochers et le dôme qui fatigue puis se brise. Mouvement réduit : image fixe sur le signal. */
LB.APERCU_T={w:300,h:96,cycle:3.2,de:1.2,a:2.4,fixe:1.6,k:.42,voile:.22,secousse:6,
  cote:250,bas:520};   /* écran bas en paysage (hauteur ≤ bas px) : la boucle se met à côté des lignes (largeur cote) pour que le panneau tienne sans défiler */
LB.apercu=(()=>{
  const A=LB.APERCU_T,cl=v=>v<0?0:v>1?1:v;let cv=null,c=null,raf=0,S=null;
  const veilleur=(x,k,pose,t)=>{c.save();c.translate(x,A.h-5);c.scale(k,k);LB.drawWatcher(c,0,0,pose,t,{id:'apercu',fx:false});c.restore()};
  const aux=(x,k,f)=>{c.save();c.translate(x,A.h-5);c.scale(k,k);f();c.restore()};
  const SC={
    help(u,t,on){veilleur(A.w/2,A.k*.85,'idle',t);if(!on)return;const m=v=>({a:v-u,b:v-u,g:'tap'});
      LB.cue.track(c,A.w/2,13,[m(.9),m(1.6),{a:2.1-u,b:2.7-u,g:'hold'}],.3,u>=2.1&&u<2.7)},
    shake(u,t,on){const d=u-A.de,s=on&&d>0&&d<.45?A.secousse*(1-d/.45):0;c.save();c.translate(Math.sin(d*75)*s,Math.cos(d*91)*s*.5);
      veilleur(A.w/2,A.k,'hold',t);aux(A.w/2,A.k,()=>{LB.domeNu(c,0,0,{t,ch:d>=0&&d<.6?d:-1,ca:-.9});if(d>=0&&d<.5)LB.fx.gerbe(c,84,-108,d/.5,14,90,'#ffe2a0')});c.restore()},
    flash(u,t){veilleur(A.w*.36,A.k,'idle',t);const d=u-A.de;if(d<0||d>.7)return;const al=1-d/.7;
      const g=c.createRadialGradient(A.w*.65,A.h/2,0,A.w*.65,A.h/2,A.h*.9);g.addColorStop(0,'rgba(230,238,255,'+(A.voile*2*al*LB.access.voile())+')');g.addColorStop(1,'rgba(230,238,255,0)');c.fillStyle=g;c.fillRect(0,0,A.w,A.h);LB.fx.eclair(c,[A.w*.72,0],[A.w*.62,A.h-8],{w:3,al:al*.8,seed:5})},
    deux(u,t,on){const tient=u>=.6&&u<A.a,appui=on?(u>=.6&&u<.85)||(u>=A.a&&u<A.a+.25):tient;
      veilleur(A.w*.4,A.k,tient?'hold':'idle',t);if(tient)aux(A.w*.4,A.k,()=>LB.domeNu(c,0,0,{t}));
      /* le doigt : un rond qui se remplit tant qu'on appuie, une onde à chaque appui */
      const x=A.w*.78,y=A.h*.55;c.lineWidth=2.5;c.strokeStyle=LB.BRAND.lantern;c.beginPath();c.arc(x,y,15,0,6.283);c.stroke();
      if(appui){c.fillStyle=LB.BRAND.lantern;c.beginPath();c.arc(x,y,11,0,6.283);c.fill()}
      for(const v of on?[.6,A.a]:[.6]){const d=(u-v)/.4;if(d>0&&d<1){c.globalAlpha=1-d;c.beginPath();c.arc(x,y,15+14*d,0,6.283);c.stroke();c.globalAlpha=1}}},
    dalton(u,t){const rouge=u>=A.de,casse=u-A.a;
      aux(A.w*.22,1,()=>LB.flecheRoche(c,0,-60,rouge,rouge?.95:.35+.35*Math.abs(Math.sin(t*18))));
      veilleur(A.w*.62,A.k,casse<0?'hold':'idle',t);
      aux(A.w*.62,A.k,()=>{if(casse<0)LB.domeNu(c,0,0,{t,warn:rouge,fend:rouge?.35+(u-A.de)*.8:0,dal:rouge&&LB.access.get('dalton')});
        else LB.domeCrush(c,0,0,LB.DOME_FX.r,cl(casse/LB.DOME_CRUSH),{ca:-.5})})}
  };
  const image=()=>{const D=Math.min(2,window.devicePixelRatio||1);if(cv.width!==A.w*D){cv.width=A.w*D;cv.height=A.h*D}
    const t=LB.heure(),u=LB.motion.reduced()?A.fixe:t%A.cycle;c.setTransform(D,0,0,D,0,0);c.globalAlpha=1;c.clearRect(0,0,A.w,A.h);SC[S.id](u,t,!!(S.off&&S.off())?false:!!S.get())};
  const tick=()=>{raf=requestAnimationFrame(tick);image()};
  const marche=on=>{if(on&&!raf)tick();else if(!on&&raf){cancelAnimationFrame(raf);raf=0}cv.dataset.tourne=raf?'1':'0'};
  /* à côté (écran bas) : en face de la ligne montrée, sans sortir du panneau */
  const place=()=>{const row=cv.parentNode,box=row.closest('.hsbox');
    cv.style.top=getComputedStyle(cv).position==='absolute'&&box?Math.max(8,Math.min(box.clientHeight-A.h-8,row.offsetTop+(row.offsetHeight-A.h)/2))+'px':''};
  function montre(row,s){
    if(!cv){cv=document.createElement('canvas');c=cv.getContext('2d');cv.className='hsapercu';cv.setAttribute('aria-hidden','true');
      new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(v)place();marche(v)}).observe(cv)}
    S=s;if(cv.parentNode!==row){row.appendChild(cv);place();if(!cv.style.top)cv.scrollIntoView({block:'nearest'})}}
  /* page ouverte sans boucle visible : la première ligne la reçoit, pour qu'on voie qu'elle existe */
  const lignes=new Map();let guet=null,style=false;
  const prepare=()=>{if(style)return;style=true;const e=document.createElement('style'),q='@media (max-height:'+A.bas+'px) and (orientation:landscape){';
    e.textContent='.hset .hsapercu{display:block;flex:none;width:100%!important;height:'+A.h+'px!important;object-fit:contain;pointer-events:none}\n'+
      q+'.hset .hsbox.acc{width:min('+(410+A.cote)+'px,100%)!important;padding-right:'+(A.cote+20)+'px!important}.hsbox.acc .hsrow{position:static!important}.hsbox.acc .hsapercu{position:absolute;right:12px;width:'+A.cote+'px!important}}';
    document.head.appendChild(e);
    guet=new IntersectionObserver(l=>{if(cv&&cv.getClientRects().length)return;const v=l.find(x=>x.isIntersecting);if(v)montre(v.target,lignes.get(v.target))})};
  /* ligne d'un réglage : la toucher, ou y arriver au clavier ou à la manette, amène la boucle. Au doigt ou à la souris, seulement au clic :
     la prise de focus arrive à l'appui, et déplacer la boucle à ce moment ferait manquer le bouton. */
  return{lie(row,s){if(!SC[s.id])return;prepare();lignes.set(row,s);guet.observe(row);row.addEventListener('click',()=>montre(row,s));
    row.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))montre(row,s)})}}})();
