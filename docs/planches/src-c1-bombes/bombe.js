/* Planche C1 P3 Difficile (v5) : UNE bombe de braise remplace la boule de feu, après un sort à distance (pierres, grêle, ondes d'ailes, souffle).
   Geste dédié, sans feu craché : il plonge la main dans son poitrail, en arrache un cœur de braise, arme le bras au-dessus de l'épaule et le lance en cloche comme une pierre.
   La bombe vient vers nous (grossit, ombre au sol), rebondit aux pieds du Veilleur, se pose, scintille de plus en plus vite, puis éclate (colonne de feu de l'ancien sort, 65383e77).
   Un seul signe qui grandit : la braise s'allume dans sa main, puis au sol, jusqu'au coup. Tous les instants dans BOMBE (s). */
window.__bm={on:true};
/* apres : départ du geste après le dernier coup du sort ; prend, tire, arme, lance : main au poitrail, cœur arraché, bras armé, lâcher ; vol, rebond, pose : en l'air, rebond, posée jusqu'au coup */
const BOMBE={apres:{rocks:.1,avalanche:.25,waves:.15,breath:.55},prend:.2,tire:.16,arme:.24,lance:.1,vol:.5,rebond:.16,pose:.6,L1:[PX+150,DECK-16],L:[PX+96,DECK-18]};
const bmLead=()=>BOMBE.prend+BOMBE.tire+BOMBE.arme+BOMBE.lance+BOMBE.vol+BOMBE.rebond+BOMBE.pose;
const bmT=()=>{const B=BOMBE,lead=bmLead(),t0=-lead,t1=t0+B.prend,t2=t1+B.tire,t3=t2+B.arme,t4=t3+B.lance,t5=t4+B.vol,t6=t5+B.rebond;return{t0,t1,t2,t3,t4,t5,t6}};
const K3B_POI={...K3_DOS,lean:.1,tete:.16,jaw:2,yeux:.8,off:[-74,64],nn:[-126,-72]},                         /* la main proche plonge dans le poitrail */
  K3B_TIRE={...K3_DOS,lean:.18,tete:.06,jaw:3,yeux:1,off:[-96,44],nn:[-30,-70],sx:1.02},                        /* il en arrache le cœur de braise */
  K3B_ARME={...K3_DOS,lean:.3,drop:4,tete:-.04,jaw:3,yeux:1,off:[-160,-14],nn:[52,-250],sx:1.05,ws:1.14,wa:-.12}, /* bras armé au-dessus de l'épaule, l'autre main vise */
  K3B_LANCE={...K3_DOS,lean:-.4,drop:18,tete:-.12,jaw:5,yeux:1,off:[-20,96],nn:[-262,-150],sx:1.03};          /* le lâcher, tout le buste suit */
const col3AtkAvant=col3Atk;
col3Atk=function(a){let o=col3AtkAvant(a);if(!window.__bm.on||!a)return o;const h=a.hits.find(x=>x.k==='fire');if(!h)return o;
  const r=a.t-h.at,T=bmT();if(r<T.t0)return o;const base=o||{...K3_DOS};
  const g=k3keys(r,[[T.t0,base],[T.t1,K3B_POI],[T.t1+.05,K3B_POI],[T.t2,K3B_TIRE],[T.t3,K3B_ARME,'o'],[T.t3+.04,K3B_ARME],[T.t4,K3B_LANCE,'i'],[T.t4+.2,K3B_LANCE],[T.t4+.65,K3_DOS]]);
  if(!reduce&&r>T.t3-.1&&r<T.t3+.04)g.dx=(g.dx||0)+Math.sin(R.time*50)*2;   /* il bande le bras */
  return g};
/* le cœur de braise de l'ancien sort ; sc : taille (profondeur), fl : petite flamme de mèche */
function k3coeur(c,x,y,rot,chaud,t,seed,sc){sc=sc||1;c.save();c.translate(x,y);c.scale(sc,sc);c.rotate(rot);
  const p=[[-23,-4],[-14,-22],[8,-25],[24,-9],[20,15],[-2,24],[-21,15]];
  k3poly(c,p.map(v=>[v[0]*1.12,v[1]*1.12]),'#12040e');k3poly(c,p,'#2c1534');k3poly(c,[p[0],p[1],p[2],[-2,-6]],'#6a3a50');k3poly(c,[p[3],p[4],p[5],[2,6]],'#1a0820');
  const w=2.6+5*chaud;[[w+3,'#d4501f'],[w,'#ff9a35'],[w*.4,'#fff6d8']].forEach(([lw,col])=>{c.strokeStyle=col;c.lineWidth=lw;c.lineJoin='miter';c.beginPath();c.moveTo(-18,-8);c.lineTo(-5,-1);c.lineTo(-9,12);c.moveTo(-5,-1);c.lineTo(7,-8);c.lineTo(8,-21);c.moveTo(7,-8);c.lineTo(18,8);c.moveTo(-5,-1);c.lineTo(5,18);c.stroke()});
  c.restore();k3flame(c,x-6*sc,y-20*sc,7*sc,(12+20*chaud+4*Math.sin(t*14+seed))*sc,-6,t*15+seed)}
function k3bombe(c,a,h,tm){const d=a.t-h.at,T=bmT(),k=COL3.k,B=BOMBE,L=B.L,L1=B.L1;if(!h.bm)h.bm={};const S=h.bm;
  if(d>=0){if(!S.boom){S.boom=1;if(!reduce)R.shake=Math.max(R.shake,11)}const p=k3dome(L[0]);
    k3impact(c,[L[0],L[1]],d,95,31,['#ffe08a','#ff9a35','#d4501f','#2c1534']);k3colonne(c,L[0],d,tm);k3poussiere(c,L[0],DECK,d,70,6,.6);k3eclats(c,L[0],DECK-6,d,14,K3P_FEU,240,77,DECK+5);k3domeTouche(c,p,d,h);return}
  if(d<T.t1-.02||!k)return;
  /* au poitrail : la braise éclate entre ses doigts, le cœur sort, il s'allume dans sa main */
  if(d<T.t4){const main=k.proche,rc=k3cl((d-T.t1)/(T.t4-T.t1));
    if(d<T.t1+.22){const u=(d-T.t1+.02)/.24;k3star(c,k.coeur[0],k.coeur[1],10+26*k3ez(u),9,tm*6,'rgba(255,154,53,'+(.85*(1-u))+')',.5);k3eclats(c,k.coeur[0],k.coeur[1],u*.5,9,K3P_FEU,160,51,DECK+5)}
    if(d>=T.t1+.05){const p=[main[0]-4,main[1]-10];S.rel=p;if(rc>.4)k3star(c,p[0],p[1],14+16*rc,9,tm*5,'rgba(255,154,53,'+(.3+.3*rc)+')',.55);k3coeur(c,p[0],p[1],reduce?0:Math.sin(tm*20)*.1,.25+.35*rc,tm,1,.55+.15*rc)}
    return}
  const P0=S.rel||[R.bx-130,DECK-300];
  /* en l'air : il part petit, haut et loin, grossit en venant vers le Veilleur ; son ombre court sur le dallage */
  if(d<T.t5){const u=(d-T.t4)/B.vol,e=u*u*.35+u*.65,x=k3l(P0[0],L1[0],e),yy=k3l(P0[1],L1[1],e)-170*Math.sin(Math.PI*e),sc=.62+.5*e;
    const sh=k3cl((yy-(DECK-330))/310);c.fillStyle='rgba(8,4,22,'+(.12+.3*sh)+')';c.beginPath();c.ellipse(x,DECK+3,(9+18*e)*(.6+.4*sh),2.5+2.5*e,0,0,K3TAU);c.fill();
    for(let j=6;j>0;j--){const v=e-j*.04;if(v>0){const xx=k3l(P0[0],L1[0],v),yv=k3l(P0[1],L1[1],v)-170*Math.sin(Math.PI*v);k3star(c,xx,yv,(15-j*2)*(.62+.5*v),5,j+tm*9,'rgba(255,140,50,'+(.75-j*.11)+')',.5)}}
    k3coeur(c,x,yy,u*7,.55,tm,1,sc);return}
  /* rebond : il touche le dallage (gerbe d'étincelles), saute une fois et vient se poser à ses pieds */
  if(d<T.t6){const u=(d-T.t5)/B.rebond,x=k3l(L1[0],L[0],u),y=k3l(L1[1],L[1],u)-34*Math.sin(Math.PI*u);
    k3eclats(c,L1[0],DECK-4,(d-T.t5)*1.4,8,['#ff9a35','#ffe08a','#2c1534'],150,63,DECK+5);
    c.fillStyle='rgba(8,4,22,.4)';c.beginPath();c.ellipse(x,DECK+3,26,5,0,0,K3TAU);c.fill();
    k3coeur(c,x,y,7+u*1.4,.6,tm,1,1.12);return}
  /* posé : il scintille de plus en plus vite, ses fissures et la lueur au sol grandissent jusqu'au coup ; mouvement réduit : lueur qui monte sans clignoter */
  k3eclats(c,L1[0],DECK-4,(d-T.t5)*1.4,8,['#ff9a35','#ffe08a','#2c1534'],150,63,DECK+5);
  const W=k3cl((d-T.t6)/(0-T.t6)),pl=reduce?.5+.5*W:.5+.5*Math.sin(R.time*(18+46*W*W)),rot=8.4+(reduce?0:Math.sin(tm*44)*.07*W);
  c.fillStyle='rgba(233,86,27,'+(.18+.4*W)+')';c.beginPath();c.ellipse(L[0],DECK+3,24+22*W,5+4*W,0,0,K3TAU);c.fill();
  k3star(c,L[0],L[1],26+34*W*(.55+.45*pl),10,tm*2,'rgba(255,154,53,'+(.3+.5*W*pl)+')',.55);if(pl>.6)k3star(c,L[0],L[1],20+24*W,10,-tm*2,'rgba(255,246,216,'+(.25+.5*W)+')',.55);
  if(!reduce){const r=k3rnd(90+((R.time*(10+22*W))|0));for(let i=0;i<2+Math.round(4*W);i++){const an=-Math.PI*(.15+.7*r()),q=r(),x=L[0]+Math.cos(an)*(16+30*q),y=L[1]+Math.sin(an)*(16+30*q);k3poly(c,[[x,y-4],[x+2,y],[x,y+4],[x-2,y]],r()<.5?'#fff6d8':'#ffe08a')}}   /* étincelles qui crépitent */
  k3coeur(c,L[0],L[1]+(reduce?0:Math.sin(tm*50)*1.6*W),rot,W*pl,tm,1,1.12+.08*W)}
const k3feuAvant=k3feu;k3feu=function(c,a,h,tm){return window.__bm.on?k3bombe(c,a,h,tm):k3feuAvant(c,a,h,tm)};
/* ondes et souffle : leur bombe n'est pas dessinée par drawHits3a (sorts de pluie seulement) */
const drawHits3aAvant=drawHits3a;drawHits3a=function(){drawHits3aAvant();const a=R&&R.atk;if(!a||R.mode!=='play'||col3PluieA(a)||!window.__bm.on)return;const tm=reduce?0:R.time;ctx.save();a.hits.forEach(h=>{if(h.k==='fire')k3bombe(ctx,a,h,tm)});ctx.restore()};
/* annonce sonore au lâcher (au lieu du début de l'étoile à la gueule) */
const feuTellAvant=feuTell;feuTell=function(a,h){if(!window.__bm.on)return feuTellAvant(a,h);if(h.k==='fire'&&!h.tl&&a.t>=h.at+bmT().t4){h.tl=true;snd(SPELL_L.fire)}};
