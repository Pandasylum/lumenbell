/* ---------- Décors du Chapitre II en volume et vivants (DEC) ----------
   Planche validée par Kevin le 19 décembre 2026 : docs/planches/c2-decors-vivants.html ; décision docs/decisions/2026-12-19-decors-c2-vivants.md.
   Méthode des décors du C1 (docs/decisions/2026-12-18-decors-c1-vivants.md) : chaque scène composée comme un tableau (premier plan, plan moyen, lointain),
   un point de fuite par scène, toute masse à trois faces (dessus, face, flanc tourné vers le point de fuite), pierre et bois pièce par pièce, pieds posés
   (socle, ombre de contact), plans séparés par la brume, tout le fixe cuit en calques (DA2.plane : libérés quand on quitte la phase), vie = peu de pièces froides
   et lentes. Une seule lumière chaude : la lanterne du Veilleur. Rien ici ne touche au combat : mêmes places, mêmes repères (GY, trappe, treuil, brèche, tour),
   mêmes effets d'eau. DEC.T : tous les réglages de la vie (périodes en s, amplitudes en px). Mouvement réduit : horloge à 0, chutes et vols coupés.
   Aucun canvas ni tableau créé pendant une image (calques et sprites faits une fois). */
const DEC=(()=>{
const TAU=Math.PI*2,rnd=LB.fx.rnd,B=LB.da.brush,P=d=>new Path2D(d);
/* ailes (LB.ailes, paysage sur téléphone) : les calques pleine largeur vont de XL à XR (X = 0 ailleurs : dessin inchangé) */
const AX=LB.ailes.X,XL=-AX,XR=W+AX,XW=W+2*AX;
const still=()=>LB.motion.reduced();
const lg=(c,x0,y0,x1,y1,st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(s=>g.addColorStop(s[0],s[1]));return g};
const rect=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
const pp=p=>{const t=new Path2D();p.forEach((q,i)=>i?t.lineTo(q[0],q[1]):t.moveTo(q[0],q[1]));t.closePath();return t};
const poly=(c,p,col)=>{c.fillStyle=col;c.fill(pp(p))};
const line=(c,p,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()};
/* calques : un par nom, dans la scène de leur phase (DA2.plane : refait si l'échelle change, libéré hors de la phase) ; dessinés en repère logique.
   (y0..y1) : rangées utiles ; (x0..x1) : colonnes utiles (un calque de coin ne recopie pas tout l'écran) */
const SCN={s:'p2',c:'p1',r:'p3'};
function put(c,id,fn,y0,y1,x0,x1){const k=SC;y0=y0||0;y1=y1||H;x0=Math.floor((x0||0)*k)/k;x1=x1||W;
  /* pleine largeur : calque élargi des ailes (LB.ailes, paysage sur téléphone) ; un calque de coin part au bord de l'écran */
  const full=!x0&&x1===W,X=LB.ailes.X;
  const e=DA2.plane(SCN[id[0]],'dec-'+id,k,()=>full?LB.ailes.layer(W,y1,fn,{k,y0}):LB.cacheLayer(x1-x0,y1,q=>{q.translate(-x0,0);fn(q)},{k,y0}));
  c.drawImage(e,full?0:x0+(x0<W/2?-X:X),Math.floor(y0*k)/k,full?W:e.width/k,e.height/k)}
/* petit sprite recopié (taille logique w x h, échelle 2) */
const SPR={};
function spr(id,w,h,fn){return SPR[id]||(SPR[id]=LB.cacheLayer(w,h,fn,{k:2}))}
const puff=rgb=>(id=>spr(id,64,32,c=>{const g=c.createRadialGradient(32,16,0,32,16,32);g.addColorStop(0,'rgba('+rgb+',1)');g.addColorStop(1,'rgba('+rgb+',0)');c.translate(32,16);c.scale(1,.5);c.translate(-32,-16);c.fillStyle=g;c.fillRect(0,-16,64,64)}))('puff'+rgb);
/* point de fuite : met un point du plan de référence (k = 1) à la profondeur k (k > 1 : plus près de nous) */
const vp=V=>(x,y,k)=>[V[0]+(x-V[0])*k,V[1]+(y-V[1])*k];
/* assises : pierres une à une, joints décalés, chaque pierre claire ou sombre, filet clair en haut, joint sombre. clip = Path2D ou null.
   o : h hauteur d'assise, w [min, max], hi / lo couleurs « r,g,b », a opacité, tint(x,y) -> « r,g,b » ou null (pierres réchauffées par la lanterne) */
function assises(c,clip,box,seed,o){const r=rnd(seed),[x0,y0,w,h]=box;c.save();if(clip)c.clip(clip);
  for(let y=y0,row=0;y<y0+h;y+=o.h,row++){let x=x0-r()*o.w[1];while(x<x0+w){const sw=o.w[0]+r()*(o.w[1]-o.w[0]),k=r(),t=o.tint&&o.tint(x+sw/2,y+o.h/2);
      if(t){c.fillStyle='rgba('+t[0]+','+(t[1]*(.5+k*.5))+')';c.fillRect(x+1,y+1,sw-2,o.h-2)}
      c.fillStyle='rgba('+(k<.5?o.hi:o.lo)+','+(o.a*(.35+r()*.65))+')';c.fillRect(x+1,y+1,sw-2,o.h-2);
      c.fillStyle='rgba('+o.hi+','+(o.a*.9)+')';c.fillRect(x+1,y+1,sw-2,1);
      if(r()<.12){c.fillStyle='rgba('+o.lo+','+(o.a*1.6)+')';c.beginPath();c.moveTo(x+sw*.2,y+1);c.lineTo(x+sw*.5,y+o.h*.6);c.lineTo(x+sw*.42,y+o.h-1);c.lineTo(x+sw*.3,y+o.h*.5);c.fill()}
      x+=sw}
    c.fillStyle='rgba('+o.lo+','+(o.a*1.5)+')';c.fillRect(x0,y+o.h-1,w,1)}
  c.restore()}
/* planches : comme les assises, en long, avec fil du bois et clous */
function planches(c,clip,box,seed,o){const r=rnd(seed),[x0,y0,w,h]=box;c.save();if(clip)c.clip(clip);
  for(let y=y0;y<y0+h;y+=o.h){let x=x0-r()*o.w[1];while(x<x0+w){const sw=o.w[0]+r()*(o.w[1]-o.w[0]),k=r();
      c.fillStyle='rgba('+(k<.5?o.hi:o.lo)+','+(o.a*(.3+r()*.7))+')';c.fillRect(x+1,y+1,sw-2,o.h-1.6);
      c.fillStyle='rgba('+o.hi+','+(o.a*.8)+')';c.fillRect(x+2,y+1,sw-4,1);
      for(let i=0;i<3;i++){c.fillStyle='rgba('+o.lo+','+(o.a*.7)+')';c.fillRect(x+3+r()*(sw-16),y+3+r()*(o.h-6),6+r()*18,.8)}
      c.fillStyle='rgba('+o.lo+','+(o.a*2)+')';c.fillRect(x+3,y+o.h*.3,1.6,1.6);c.fillRect(x+sw-5,y+o.h*.6,1.6,1.6);x+=sw}
    c.fillStyle='rgba('+o.lo+','+(o.a*2)+')';c.fillRect(x0,y+o.h-1,w,1.2)}
  c.restore()}
/* bloc à trois faces posé : face [x0,x1] x [y0,y1] au plan k0, dessus et flanc fuyant jusqu'au plan k1 (vers le fond si k1 < k0). V = point de fuite. cols = [face, dessus, flanc, liseré] */
function bloc(c,V,x0,x1,y0,y1,k0,k1,cols){const f=vp(V),a=f(x0,y0,k0),b=f(x1,y0,k0),d=f(x0,y1,k0),e=f(x1,y1,k0),a2=f(x0,y0,k1),b2=f(x1,y0,k1),d2=f(x0,y1,k1),e2=f(x1,y1,k1);
  if(a[1]>V[1])poly(c,[a,b,b2,a2],cols[1]);else if(d[1]<V[1])poly(c,[d,e,e2,d2],cols[2]);
  if(b[0]<V[0])poly(c,[b,e,e2,b2],cols[2]);else if(a[0]>V[0])poly(c,[a,d,d2,a2],cols[2]);
  poly(c,[a,b,e,d],cols[0]);if(cols[3]){c.fillStyle=cols[3];c.fillRect(a[0],a[1],b[0]-a[0],1.4)}
  return{a,b,d,e,a2,b2,d2,e2}}
/* brume basse qui dérive : bandes [y, largeur, vitesse px/s, opacité], un seul sprite */
function brumes(c,list,sp,t){const AX=LB.ailes.X;for(let i=0;i<list.length;i++){const [y,w,v,a]=list[i],span=W+2*AX+w*1.4,x=((i*span*.37+t*v)%span+span)%span-w*1.2-AX;c.globalAlpha=a;c.drawImage(sp,x,y-w*.11,w,w*.22)}c.globalAlpha=1}
/* chaîne pendue qui balance : maillons alternés, sombre + filet */
function chaineP(c,x,y,len,ang,col,hi,s){c.save();c.translate(x,y);c.rotate(ang);c.lineCap='round';const n=Math.round(len/(s*2.2));
  for(let i=0;i<n;i++){const yy=i*s*2.2+s;c.strokeStyle=col;c.lineWidth=s*.55;c.beginPath();if(i%2)c.ellipse(0,yy,s*.28,s*1.25,0,0,TAU);else c.ellipse(0,yy,s*.8,s*1.25,0,0,TAU);c.stroke();
    if(!(i%2)){c.strokeStyle=hi;c.lineWidth=s*.22;c.beginPath();c.ellipse(.4,yy,s*.8,s*1.25,0,-1.2,.3);c.stroke()}}
  c.restore();return[x-Math.sin(ang)*len,y+Math.cos(ang)*len]}
const T={};
/* ================= Phase I · la salle des miroirs (S.phase 2, bg2) =================
   Le tableau : au premier plan l'eau noire sur les dalles (on se tient dedans, au pied du quai) et l'arc proche de la voûte ; au plan moyen le quai de pierre
   (dessus dallé en fuite, la trappe y est posée), les deux piliers à trois faces, l'escalier maçonné qui monte à la galerie, la travée du treuil creusée en profondeur ;
   au fond le grand miroir éclairé (seule grande source froide, inchangé), les miroirs de la galerie. La lanterne réchauffe l'escalier et le miroir de gauche (inchangé).
   Point de fuite V. Plan de référence k = 1 : le mur, pied à y 402 (bord loin du quai). Le bord proche du quai (y 414) est à k 1,086 : rien de posé ne dépasse. */
T.salle={V:[470,262],quai:[402,414],
  reflets:[[62,96,52,84,9,0],[142,90,52,90,13,3.1],[222,96,52,84,11,6.4],[246,214,68,180,15,9]],   /* miroirs où passe un reflet : x, y, largeur, hauteur, période (s), décalage */
  reflet:{dur:2.2,a:.16},
  grains:{n:16,x:[612,858],y:[60,400],v:7,a:.5},                 /* poussière dans la lumière du grand miroir */
  chaines:[[150,190,54,6.1,.05],[866,64,120,7.4,.04],[905,64,70,5.3,.05]],   /* x, y d'accroche, longueur, période, amplitude (rad) */
  tenture:{x:296,y:186,w:26,h:64,f:.9,amp:3},
  algues:[[38,54,30,5.2],[96,70,22,6.4],[196,82,34,7.1],[452,96,18,5.8],[520,104,26,6.6],[872,74,30,7.7],[930,86,20,5.1]],   /* x, y d'accroche (arc proche), longueur, période */
  clapot:{n:9,v:5,a:.3},
  brume:[[404,300,5,.2],[410,380,-4,.16]]};
const SALLE=(()=>{const K=T.salle,V=K.V,f=vp(V),Q0=K.quai[0],Q1=K.quai[1],KS=1.08,KP=1.04;
  /* teintes : pierre de mer (4 tons), liseré froid, pierre réchauffée, bois, fer */
  const C={mur:['#0b1d24','#122a31','#1a3a41','#24484e'],lis:'rgba(190,235,215,',chaud:'214,150,78',bois:['#1a110d','#2a1c14','#4e3d2c'],fer:['#0d0a08','#4a3022']};
  const chaud=(x,y)=>{const d=Math.hypot((x-262)/1.25,y-330);return d<300?[C.chaud,.34*(1-d/300)*(1-d/300)]:null};
  const ogive=(x0,x1,s,a,b)=>{const m=(x0+x1)/2;return P(`M${x0} ${b}V${s}Q${x0} ${(s+a)/2} ${m} ${a}Q${x1} ${(s+a)/2} ${x1} ${s}V${b}Z`)};
  const ogiveK=(x0,x1,s,a,b,k)=>{const A=f(x0,b,k),S0=f(x0,s,k),M=f((x0+x1)/2,a,k),C0=f(x0,(s+a)/2,k),C1=f(x1,(s+a)/2,k),S1=f(x1,s,k),B1=f(x1,b,k);return P(`M${A[0]} ${A[1]}L${S0[0]} ${S0[1]}Q${C0[0]} ${C0[1]} ${M[0]} ${M[1]}Q${C1[0]} ${C1[1]} ${S1[0]} ${S1[1]}L${B1[0]} ${B1[1]}Z`)};
  /* miroir dans son cadre d'ogive : cadre épais (flanc intérieur vu du côté du point de fuite), verre sombre, fêlures depuis un point */
  function miroir(c,x0,x1,y0,y1,seed,warm,k){const r=rnd(seed),w=x1-x0,s=y0+w*.8,F=ogive(x0,x1,s,y0,y1),cx=(x0+x1)/2;
    c.fillStyle='#07141a';c.fill(ogive(x0-7,x1+7,s-2,y0-9,y1));
    c.fillStyle=lg(c,x0,y0,x1,y1,[[0,'#1b4048'],[.5,'#0d262c'],[1,'#061418']]);c.fill(F);
    c.save();c.clip(F);
    if(warm){c.fillStyle=lg(c,x0,y0,x1,y1,[[0,'rgba(255,190,100,.5)'],[1,'rgba(255,150,70,.12)']]);c.fillRect(x0,y0,w,y1-y0)}
    /* le verre renvoie la salle : une ogive pâle, un sol, à peine */
    c.fillStyle=warm?'rgba(255,214,150,.1)':'rgba(160,225,210,.07)';c.fill(ogive(x0+w*.26,x1-w*.2,s+18,y0+26,y1));c.fillRect(x0,y1-(y1-y0)*.16,w,2);
    c.fillStyle='rgba(200,245,232,.07)';c.beginPath();c.moveTo(x0+w*.1,y1);c.lineTo(x0+w*.45,y0);c.lineTo(x0+w*.62,y0);c.lineTo(x0+w*.27,y1);c.fill();
    const ox=cx+(r()-.5)*w*.3,oy=y0+(y1-y0)*(.4+r()*.2);c.lineCap='round';
    for(let i=0;i<(k||7);i++){const a=i/(k||7)*TAU+r()*.5;let px=ox,py=oy;c.beginPath();c.moveTo(px,py);for(let j=0;j<3;j++){const l=w*(.25+r()*.4);px+=Math.cos(a+(r()-.5)*.6)*l;py+=Math.sin(a+(r()-.5)*.6)*l*1.3;c.lineTo(px,py)}
      c.strokeStyle='rgba(2,10,12,.7)';c.lineWidth=2;c.stroke();c.strokeStyle=warm?'rgba(255,224,170,.55)':'rgba(200,240,230,.3)';c.lineWidth=.8;c.save();c.translate(1,-.8);c.stroke();c.restore()}
    /* flanc intérieur du cadre, du côté opposé au point de fuite (on le voit par la tranche) */
    const sd=cx<V[0]?-1:1,xe=sd<0?x0:x1;c.fillStyle=warm?'rgba(120,80,44,.8)':'rgba(30,62,68,.9)';c.fillRect(sd<0?xe:xe-4,s,4,y1-s);
    c.restore();
    c.strokeStyle='#0a1a1e';c.lineWidth=5;c.stroke(F);c.strokeStyle=warm?'rgba(236,176,104,.55)':C.lis+'.42)';c.lineWidth=1.2;c.stroke(F);
    rect(c,x0-9,y1-3,w+18,5,'#0a1a1e');rect(c,x0-9,y1-3,w+18,1.2,warm?'rgba(236,176,104,.4)':C.lis+'.3)')}
  /* pilier : socle, fût à tambours, chapiteau ; face au plan KP, flanc fuyant jusqu'au mur */
  function pilier(c,x,lit){const hw=12,fl=lit?'#2c5a5e':'#0a1c22',dessus='#2a5056';
    const sh=bloc(c,V,x-hw,x+hw,100,388,KP,1,['#19383f','#000',fl,null]);
    c.save();c.clip(pp([sh.a,sh.b,sh.e,sh.d]));
    rect(c,sh.a[0],sh.a[1],(sh.b[0]-sh.a[0])*.3,300,'rgba(0,0,0,.22)');
    if(x<V[0])rect(c,sh.a[0],sh.a[1]+120,(sh.b[0]-sh.a[0])*.55,300,'rgba(214,150,78,.2)');
    for(let y=sh.a[1]+34;y<sh.d[1];y+=38){rect(c,sh.a[0],y,40,1.3,'rgba(0,0,0,.5)');rect(c,sh.a[0],y+1.3,40,1,C.lis+'.1)')}
    B(c,null,[sh.a[0],sh.a[1],30,300],36,'rgba(120,190,176,.09)',x,1.5,26,3);B(c,null,[sh.a[0],sh.d[1]-70,30,70],22,'rgba(70,150,120,.2)',x+3,1.5,16,3);
    c.restore();
    rect(c,sh.b[0]-1.8,sh.b[1],1.8,sh.e[1]-sh.b[1],C.lis+(x>V[0]?'.55)':'.3)'));
    /* chapiteau : gorge évasée, tailloir */
    {const a=f(x-hw,100,KP),b=f(x+hw,100,KP),a2=f(x-hw-7,90,KP),b2=f(x+hw+7,90,KP);poly(c,[a,a2,b2,b],'#1f434a');
      const t=bloc(c,V,x-hw-9,x+hw+9,82,90,KP,1,['#274e55','#000',fl,C.lis+'.45)']);poly(c,[t.d,t.e,t.e2,t.d2],'#0a1c22')}
    /* base : moulure puis socle posé sur le quai (ombre de contact) */
    bloc(c,V,x-hw-4,x+hw+4,381,388,KP,1,['#1f434a',dessus,fl,C.lis+'.25)']);
    const s=bloc(c,V,x-hw-8,x+hw+8,388,Q0,KP,1,['#234850',dessus,fl,C.lis+'.4)']);
    c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(x+(x<V[0]?-3:3),s.d[1]+1.5,hw+16,2.6,0,0,TAU);c.fill()}
  function fond(c){const r=rnd(22);
    /* ---- le mur : pierre de mer à assises, réchauffée à gauche par la lanterne ---- */
    rect(c,XL,0,XW,Q0+2,lg(c,0,0,0,Q0,[[0,C.mur[0]],[.6,'#15323a'],[1,'#1f3e45']]));
    assises(c,null,[XL,4,XW,Q0],22,{h:23,w:[38,84],hi:'96,150,146',lo:'2,8,12',a:.13,tint:chaud});
    B(c,null,[XL,0,XW,Q0],200,'rgba(79,150,120,.07)',5,1.5,34,5);
    B(c,null,[XL,300,XW,100],90,'rgba(60,140,110,.13)',7,1.5,18,4);                       /* mousse et coulures au pied du mur */
    c.fillStyle=lg(c,0,0,0,150,[[0,'rgba(2,8,12,.75)'],[1,'rgba(2,8,12,0)']]);c.fillRect(XL,0,XW,150);
    {const g=c.createRadialGradient(735,230,120,735,230,330);g.addColorStop(0,'rgba(120,210,196,.26)');g.addColorStop(1,'rgba(120,210,196,0)');c.fillStyle=g;c.fillRect(380,0,580,Q0)}
    /* ---- le grand miroir éclairé derrière la Voix : dessin d'origine (lumière, salle qui fuit dans le verre, fêlures), claveaux et cadre repris en volume ---- */
    c.save();c.translate(MIR_DX,MIR_DY);{const G0=424,OUV=OUV_P,MX=MIR_MX;
      c.save();c.clip(OUV);
      c.fillStyle=lg(c,0,30,0,G0,[[0,'#1c5a62'],[.4,'#4ea79e'],[.62,'#a6e3cc'],[1,'#2a7470']]);c.fillRect(-200,-100,1400,800);
      {const g=c.createRadialGradient(MX,206,0,MX,206,200);g.addColorStop(0,'rgba(220,255,238,.8)');g.addColorStop(1,'rgba(220,255,238,0)');c.fillStyle=g;c.fillRect(MX-200,6,400,400)}
      for(let i=1;i<6;i++){const k=Math.pow(.76,i),w=250*k,top=226-188*k,base=226+176*k;c.strokeStyle=`rgba(8,48,56,${.55-i*.07})`;c.lineWidth=13*k;c.beginPath();c.moveTo(MX-w/2,base);c.lineTo(MX-w/2,226-60*k);c.quadraticCurveTo(MX-w/2,top+36*k,MX,top);c.quadraticCurveTo(MX+w/2,top+36*k,MX+w/2,226-60*k);c.lineTo(MX+w/2,base);c.stroke();
        c.strokeStyle=`rgba(210,250,236,${.22-i*.03})`;c.lineWidth=1.2*k;c.beginPath();c.moveTo(MX-w/2+7*k,base);c.lineTo(MX-w/2+7*k,226-60*k);c.quadraticCurveTo(MX-w/2+7*k,top+40*k,MX,top+7*k);c.stroke();
        rect(c,MX-w/2,base-2*k,w,2.4*k,`rgba(8,48,56,${.4-i*.05})`)}
      for(const[d,a]of[['M548 60L660 38L584 402L548 402Z',.12],['M742 60L804 140L718 402L690 402Z',.08]]){c.fillStyle=`rgba(235,255,248,${a})`;c.fill(P(d))}
      for(const d of['M722 120L700 164L710 200L682 238L690 292L668 330L672 402','M700 164L654 142L626 150L596 124L548 118','M710 200L752 222L804 214','M682 238L636 256L612 300L548 318','M690 292L736 318L750 360L792 402','M700 164L742 150L762 112L804 96']){
        const p=P(d);c.strokeStyle='rgba(4,30,36,.7)';c.lineWidth=2.4;c.stroke(p);c.save();c.translate(1.4,-1);c.strokeStyle='rgba(240,255,250,.55)';c.lineWidth=1;c.stroke(p);c.restore()}
      /* ébrasement : flanc droit du cadre (le point de fuite est à gauche), pierre claire prise par la lumière */
      c.strokeStyle='rgba(12,40,46,.85)';c.lineWidth=20;c.save();c.translate(7,0);c.stroke(OUV);c.restore();
      c.strokeStyle='rgba(190,240,224,.28)';c.lineWidth=1.4;c.save();c.translate(-3,0);c.stroke(OUV);c.restore();
      c.restore();
      /* claveaux un à un */
      c.strokeStyle='#07141a';c.lineWidth=28;c.stroke(OUV);c.strokeStyle='#1d3a40';c.lineWidth=20;c.setLineDash([27,2.5]);c.stroke(OUV);c.strokeStyle='rgba(60,110,112,.35)';c.lineWidth=20;c.setLineDash([27,61.5]);c.stroke(OUV);
      c.strokeStyle='rgba(2,10,14,.3)';c.setLineDash([27,91]);c.lineDashOffset=30;c.stroke(OUV);c.setLineDash([]);c.lineDashOffset=0;
      c.strokeStyle='rgba(180,245,222,.6)';c.lineWidth=1.8;c.stroke(OUV);
      c.save();c.translate(0,0);c.strokeStyle='rgba(180,245,222,.16)';c.lineWidth=1.2;c.stroke(P(`M534 ${G0-22}L534 218C536 126 596 58 ${MX} 24`));c.restore();
      /* clef de l'arc */
      poly(c,[[MX-11,20],[MX+11,20],[MX+8,50],[MX-8,50]],'#24484e');rect(c,MX-11,20,22,1.6,'rgba(190,240,224,.5)');poly(c,[[MX+8,50],[MX+11,20],[MX+14,22],[MX+10,50]],'#0a1c22');
      /* appui */
      poly(c,[[526,G0-22],[538,G0-34],[814,G0-34],[826,G0-22]],'#1d3c42');rect(c,538,G0-35,276,1.6,'rgba(180,245,222,.5)')}
    c.restore();
    /* ---- la travée du treuil : creusée en profondeur entre les deux piliers (berceau brisé, mur du fond, niche au miroir vide) ---- */
    {const x0=364,x1=572,s=136,a=42,kb=.84,AL=ogive(x0,x1,s,a,Q0),AB=ogiveK(x0,x1,s,a,Q0,kb),q=rnd(77);
      c.save();c.clip(AL);
      rect(c,x0,0,x1-x0,Q0,lg(c,x0,0,x1,0,[[0,'#21464c'],[.16,'#16343b'],[.84,'#0c2228'],[1,'#07161b']]));
      /* joints du berceau : ils fuient vers le fond */
      for(let i=0;i<=16;i++){const u=i/16,y=Q0-(Q0-a)*u,xa=u<.6?x0:x0+(V[0]-2-x0)*Math.pow((u-.6)/.4,1.7),A=[xa,Math.max(a,y)],Bq=f(A[0],A[1],kb);
        for(const sd of[0,1]){const ax=sd?x0+x1-A[0]:A[0],bx=sd?x0+x1-Bq[0]:Bq[0];line(c,[[ax,A[1]],[bx,Bq[1]]],'rgba(2,10,14,.5)',1.1);line(c,[[ax,A[1]+1.2],[bx,Bq[1]+1]],sd?C.lis+'.05)':C.lis+'.12)',.8)}}
      /* sol de la travée : dalles qui fuient */
      {const A=[x0,Q0],Bp=[x1,Q0],A2=f(x0,Q0,kb),B2=f(x1,Q0,kb);poly(c,[A,Bp,B2,A2],'#1c3a40');
        for(let i=1;i<6;i++){const x=x0+(x1-x0)*i/6,e=f(x,Q0,kb);line(c,[[x,Q0],e],'rgba(2,10,14,.55)',1.1)}
        for(const u of[.38,.7]){const k=1-(1-kb)*u,a1=f(x0,Q0,k),b1=f(x1,Q0,k);line(c,[a1,b1],'rgba(2,10,14,.5)',1)}
        rect(c,A2[0],A2[1]-1,B2[0]-A2[0],1.4,'rgba(0,0,0,.55)')}
      /* mur du fond : assises plus petites, plus sombres, voile de brume */
      c.save();c.clip(AB);const A2=f(x0,Q0,kb),B2=f(x1,Q0,kb),top=f(V[0],a,kb)[1];
      rect(c,A2[0],top,B2[0]-A2[0],A2[1]-top,lg(c,0,top,0,A2[1],[[0,'#081a20'],[1,'#15333a']]));
      assises(c,null,[A2[0],top,B2[0]-A2[0],A2[1]-top],31,{h:19,w:[30,62],hi:'110,160,150',lo:'2,10,14',a:.13});
      /* la niche : un cadre de miroir vide, trois éclats restés dans la feuillure */
      {const n0=440,n1=500,N=ogive(n0,n1,238,196,A2[1]);c.fillStyle='#040d11';c.fill(N);c.strokeStyle='#0d2228';c.lineWidth=7;c.stroke(N);c.strokeStyle=C.lis+'.3)';c.lineWidth=1.1;c.stroke(N);
        c.fillStyle='rgba(170,230,214,.22)';[[446,330,10,26],[488,262,8,22],[462,214,12,14]].forEach(([x,y,w,h])=>{c.beginPath();c.moveTo(x,y+h);c.lineTo(x+w*.3,y);c.lineTo(x+w,y+h*.6);c.closePath();c.fill()})}
      rect(c,A2[0],A2[1]-52,B2[0]-A2[0],52,lg(c,0,A2[1]-52,0,A2[1],[[0,'rgba(120,196,180,0)'],[1,'rgba(120,196,180,.13)']]));
      c.restore();
      c.strokeStyle='rgba(2,10,14,.7)';c.lineWidth=3;c.stroke(AB);
      c.restore();
      c.strokeStyle='#102a32';c.lineWidth=11;c.stroke(AL);c.strokeStyle='#1c3f46';c.lineWidth=7;c.setLineDash([22,2]);c.stroke(AL);c.setLineDash([]);c.strokeStyle=C.lis+'.4)';c.lineWidth=1.3;c.stroke(AL)}
    /* ---- à gauche : la galerie, ses miroirs, l'escalier ---- */
    /* miroirs de la galerie (hauts, sombres, sous l'arc formeret) */
    {const FO=ogive(4,332,104,26,Q0);c.strokeStyle='rgba(4,14,18,.8)';c.lineWidth=12;c.stroke(FO);c.strokeStyle=C.lis+'.14)';c.lineWidth=1.2;c.stroke(ogive(11,325,106,35,Q0))}
    miroir(c,62,114,96,180,51,0,5);miroir(c,142,194,90,180,52,0,6);miroir(c,222,274,96,180,53,0,5);
    /* porte du palier : noire, arc brisé, vantail de fer entrouvert */
    {const D=ogive(6,38,226,206,274);c.fillStyle='#03090c';c.fill(D);c.strokeStyle='#0c2026';c.lineWidth=6;c.stroke(D);c.strokeStyle='rgba(236,176,104,.25)';c.lineWidth=1;c.stroke(D);
      poly(c,[[24,274],[24,214],[38,222],[38,274]],'#15100c');rect(c,24,236,14,1.5,'rgba(236,176,104,.25)');rect(c,24,256,14,1.5,'rgba(236,176,104,.2)')}
    /* le grand miroir sous la galerie : la lanterne s'y reflète */
    miroir(c,246,314,214,396,41,1,7);
    /* galerie : dalle (face, dessous visible : on la voit par en dessous), corbeaux à trois faces */
    {const GA=180,x0=188,x1=339,warm='rgba(214,150,78,.16)';
      for(let x=200;x<x1;x+=34){bloc(c,V,x,x+9,GA+9,GA+21,KS,1,['#1a3940','#000','#0b1f25',null]);const b=f(x,GA+21,KS),e=f(x+9,GA+21,KS);poly(c,[b,e,[e[0]+1,GA+13],[b[0]+3,GA+13]],'#0b1f25')}
      const s=bloc(c,V,x0,x1,GA,GA+9,KS,1,['#24484e','#000','#0a1c22',C.lis+'.4)']);
      poly(c,[s.d,s.e,[x1,GA+9],[x0,GA+9]],'#07161b');
      c.fillStyle=warm;c.fill(pp([s.a,s.b,s.e,s.d]));
      for(let x=s.a[0]+18;x<s.b[0];x+=30)rect(c,x,s.a[1],1,s.d[1]-s.a[1],'rgba(0,0,0,.45)')}
    /* second vol : limon de pierre porté par des corbeaux, du palier à la galerie */
    {const n=6,xa=40,ya=274,xb=188,yb=180,dx=(xb-xa)/n,dy=(ya-yb)/n,prof=[];
      for(let i=0;i<n;i++){const x=xa+i*dx,y=ya-(i+1)*dy;prof.push(f(x,y,KS),f(x+dx,y,KS))}
      const lo=[f(xb,yb+22,KS),f(xa,ya+14,KS)],face=[f(xa,ya,KS),...prof,...lo];
      poly(c,[f(xb,yb+22,KS),f(xa,ya+14,KS),[xa,ya+14],[xb,yb+22]],'#07161b');
      poly(c,face,'#1e4047');c.save();c.clip(pp(face));assises(c,null,[20,150,200,150],63,{h:13,w:[18,34],hi:'214,150,78',lo:'2,8,12',a:.2});c.restore();
      for(let i=0;i<n;i++){const p=prof[i*2],q=prof[i*2+1];rect(c,p[0],p[1],q[0]-p[0],1.5,'rgba(255,196,120,.5)')}
      for(let i=1;i<n;i+=2){const x=xa+i*dx;bloc(c,V,x,x+8,ya-i*dy+16,ya-i*dy+27,KS,1,['#173238','#000','#0a1c22',null])}}
    /* premier vol : massif maçonné, marches à trois faces (dessus éclairé par la lanterne, contremarche tournée vers nous) */
    {const n=8,xr=212,run=21,rise=16,yT=i=>Q0-rise*(i+1);
      const face=[f(xr,Q0,KS)];for(let i=0;i<n;i++){face.push(f(xr-run*i,yT(i),KS),f(xr-run*(i+1),yT(i),KS))}face.push(f(-30,yT(n-1),KS),f(-30,Q0,KS));
      for(let i=n-1;i>=0;i--){const x0=xr-run*(i+1),x1=xr-run*i,y=yT(i),a=[x0,y],b=[x1,y],a2=f(x0,y,KS),b2=f(x1,y,KS);
        poly(c,[a,b,b2,a2],'#6a5238');rect(c,a[0],a[1],b[0]-a[0],1,'rgba(255,214,150,.5)');                                   /* dessus */
        const yl=i?yT(i-1):Q0,d=[x1,yl],d2=f(x1,yl,KS);poly(c,[b,b2,d2,d],'#2e2318');line(c,[b,b2],'rgba(255,206,140,.6)',1.2)}   /* contremarche */
      poly(c,[[-30,yT(n-1)],[xr-run*n,yT(n-1)],f(xr-run*n,yT(n-1),KS),f(-30,yT(n-1),KS)],'#6a5238');
      const FP=pp(face);c.fillStyle='#3a2c20';c.fill(FP);
      assises(c,FP,[-30,250,260,170],61,{h:14,w:[20,44],hi:'226,160,90',lo:'10,6,4',a:.26});
      B(c,FP,[0,330,230,90],40,'rgba(70,150,120,.22)',19,1.5,14,3);
      c.save();c.clip(FP);c.fillStyle=lg(c,0,0,230,0,[[0,'rgba(4,10,12,.75)'],[.5,'rgba(4,10,12,.1)'],[1,'rgba(4,10,12,0)']]);c.fillRect(-30,250,260,170);
      /* arche de décharge sous l'escalier : un creux noir, un tonneau dedans */
      {const A=ogive(54,104,372,350,420);c.fillStyle='#070b0c';c.fill(A);c.strokeStyle='#1c140e';c.lineWidth=6;c.stroke(A);c.strokeStyle='rgba(255,200,130,.4)';c.lineWidth=1;c.stroke(A);
        c.fillStyle='#1c130c';c.beginPath();c.ellipse(80,398,13,16,0,0,TAU);c.fill();rect(c,67,390,26,1.6,'rgba(214,150,78,.4)');rect(c,67,403,26,1.6,'rgba(214,150,78,.3)')}
      c.restore();
      for(let i=0;i<n;i++){const p=f(xr-run*(i+1),yT(i),KS),q=f(xr-run*i,yT(i),KS);rect(c,p[0],p[1],q[0]-p[0],1.6,'rgba(255,214,150,.6)');rect(c,q[0]-.8,q[1],1.4,rise*KS,'rgba(255,206,140,.35)')}
      c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(100,f(0,Q0,KS)[1]+1,130,3,0,0,TAU);c.fill();
      /* rampe de fer : fine, tordue, rompue par endroits (comme avant), au bord du vide */
      const q=rnd(91),tops=[];c.lineCap='round';
      const post=(x,y,lean)=>{const p=f(x,y,KS);line(c,[p,[p[0]+lean,p[1]-30]],C.fer[0],2.6);line(c,[p,[p[0]+lean,p[1]-30]],C.fer[1],1.1);return[p[0]+lean,p[1]-30]};
      for(let i=0;i<n;i+=2)tops.push(post(xr-run*i-4,yT(i),i===4?6:0));
      tops.push(post(34,274,0));for(let i=1;i<6;i+=2)tops.push(post(40+i*24.7+10,274-(i+1)*15.7,i===3?-6:0));
      for(const x of[196,236,276,316])tops.push(post(x,180,x===276?5:0));
      const rompu=[1,6,9];for(let i=0;i<tops.length-1;i++){if(rompu.includes(i)){line(c,[tops[i],[tops[i][0]+(i<4?-5:5),tops[i][1]+7]],C.fer[1],1.2);continue}
        const a=tops[i],b=tops[i+1],m=[(a[0]+b[0])/2+(q()-.5)*4,(a[1]+b[1])/2+(q()-.5)*4+2];c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(m[0],m[1],b[0],b[1]);c.strokeStyle=C.fer[0];c.lineWidth=2.6;c.stroke();c.strokeStyle='#5a3a26';c.lineWidth=1.1;c.stroke();c.strokeStyle='rgba(255,190,120,.3)';c.lineWidth=.6;c.stroke()}}
    /* le grand halo chaud de la lanterne sur le mur (ambre, fixe, comme avant) : escalier, pierres, miroir et pilier de gauche le prennent */
    {c.save();c.beginPath();c.rect(XL,0,XW,Q1);c.clip();c.globalCompositeOperation='screen';c.translate(262,324);c.scale(1,.8);const h=c.createRadialGradient(0,0,0,0,0,330);h.addColorStop(0,'rgba(255,176,80,.46)');h.addColorStop(.4,'rgba(230,140,60,.24)');h.addColorStop(1,'rgba(200,110,40,0)');c.fillStyle=h;c.fillRect(-330,-330,660,660);c.restore()}
    /* petit miroir de droite, dans son cadre */
    miroir(c,904,942,206,298,43,0,6);
    /* ---- les piliers (trois faces, chapiteau, socle posé) ---- */
    pilier(c,351,true);pilier(c,585,false);
    /* nervures de la voûte : elles partent des chapiteaux et viennent vers nous */
    {const nerv=(d,w)=>{const p=P(d);c.strokeStyle='#07161b';c.lineWidth=w+3;c.stroke(p);c.strokeStyle='#143038';c.lineWidth=w;c.stroke(p);c.save();c.translate(-1.2,1.2);c.strokeStyle=C.lis+'.2)';c.lineWidth=1;c.stroke(p);c.restore()};c.lineCap='butt';
      nerv('M339 82Q318 34 262 -8',9);nerv('M344 82Q300 60 170 -8',6);nerv('M358 82Q392 48 430 -8',6);
      nerv('M603 82Q626 34 688 -8',9);nerv('M598 82Q650 58 792 -8',6);nerv('M584 82Q552 48 512 -8',6)}
    /* ---- la poutre et les montants du treuil (la roue vit en direct) : bois à trois faces, ferrures ---- */
    {const x0=352,x1=584,y0=104,y1=118,W0=WINCH;
      bloc(c,V,x0,x1,y0,y1,KP,1,[C.bois[0],'#000','#0b0706',null]);const a=f(x0,y0,KP),b=f(x1,y1,KP),d=f(x0,y1,KP);
      poly(c,[d,[b[0],d[1]],[x1,y1],[x0,y1]],'#070403');rect(c,a[0],a[1],b[0]-a[0],1.4,'rgba(255,190,130,.16)');
      for(let x=a[0]+10;x<b[0];x+=26+((x*7)%9))rect(c,x,a[1]+4+((x*3)%5),14,.8,'rgba(0,0,0,.5)');
      c.fillStyle='#0b0706';for(const sx of[x0+22,W0.x-52,W0.x+52,x1-22]){const p=f(sx,y0,KP);c.fillRect(p[0]-4,p[1]-1,8,d[1]-a[1]+2);rect(c,p[0]-4,p[1]-1,8,1,'rgba(220,160,110,.25)');c.fillStyle='#0b0706'}
      for(const sx of[W0.x-42,W0.x+42]){rect(c,sx-5,d[1],10,W0.y+MIR_DY-d[1]+6,C.bois[0]);rect(c,sx+(sx<V[0]?5:-8),d[1],3,W0.y+MIR_DY-d[1]+6,'#0b0706');rect(c,sx-5,d[1],1.2,W0.y+MIR_DY-d[1]+6,'rgba(220,160,110,.14)')}
      rect(c,W0.x-47,W0.y+MIR_DY-4,94,8,'#0b0706');rect(c,W0.x-47,W0.y+MIR_DY-4,94,1.2,'rgba(200,150,110,.22)')}
    /* ---- le quai : dessus dallé en fuite, face à assises, liseré au bord, pied dans l'eau ---- */
    {rect(c,XL,Q0,XW,Q1-Q0,lg(c,0,Q0,0,Q1,[[0,'#1a3338'],[1,'#274449']]));
      c.fillStyle='rgba(214,150,78,.2)';c.fillRect(120,Q0,280,Q1-Q0);
      for(let x=-400;x<W+400;x+=52){const e=[V[0]+(x-V[0])*(Q0-V[1])/(Q1-V[1]),Q0];line(c,[[x,Q1],e],'rgba(2,10,14,.55)',1.1);line(c,[[x+1.3,Q1],[e[0]+1.2,Q0]],C.lis+'.09)',.8)}
      rect(c,XL,Q0+5,XW,1,'rgba(2,10,14,.4)');rect(c,XL,Q0,XW,1.2,'rgba(0,0,0,.5)');
      rect(c,XL,Q1,XW,G_-Q1+2,lg(c,0,Q1,0,G_,[[0,'#162b30'],[1,'#081417']]));
      assises(c,null,[XL,Q1,XW,16],9,{h:8,w:[30,58],hi:'120,180,168',lo:'0,4,6',a:.2});
      B(c,null,[XL,Q1+3,XW,14],120,'rgba(60,150,120,.2)',13,1.57,9,2.5);
      rect(c,XL,Q1-.6,XW,1.5,C.lis+'.5)');c.fillStyle='rgba(255,206,140,.4)';c.fillRect(150,Q1-.6,200,1.5);
      /* anneaux d'amarrage, gravats au pied du mur */
      for(const x of[168,640,870]){c.strokeStyle='#0a0605';c.lineWidth=3;c.beginPath();c.arc(x,Q1+9,4.5,0,TAU);c.stroke();c.strokeStyle='#5a3a26';c.lineWidth=1.2;c.stroke();rect(c,x-2,Q1+2,4,4,'#0a0605')}
      for(const[x,s,a]of[[228,5,2.2],[322,4,1.3],[616,6,.7],[884,7,2.6],[702,4,1.9],[40,6,1],[936,5,2]]){c.save();c.translate(x,Q0+7-s*.3);c.rotate(a*.12);c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(1,s*.8,s*2.4,1.6,0,0,TAU);c.fill();
        poly(c,[[-s*2.2,s*.7],[-s*1.5,-s*.8],[s*.4,-s],[s*2,s*.2],[s*1.5,s*.8]],x<400?'#4a3828':'#21434a');poly(c,[[s*.4,-s],[s*2,s*.2],[s*1.5,s*.8],[s*.2,s*.8]],x<400?'#2a1e14':'#0c2026');rect(c,-s*1.5,-s*.8,s*1.9,1.3,x<400?'rgba(255,196,120,.5)':C.lis+'.4)');c.restore()}}
  }
  const G_=GY;
  /* le sol noyé : dalles sous l'eau, en fuite ; reflet froid du grand miroir (comme avant), éclats tombés */
  function sol(c){const r=rnd(17);
    rect(c,XL,G_,XW,H-G_,'#061418');rect(c,XL,G_,XW,H-G_,lg(c,0,G_,0,H,[[0,'rgba(22,84,92,.34)'],[.5,'rgba(10,40,46,.2)'],[1,'rgba(2,8,10,.85)']]));
    /* joints : ceux qui fuient vers le point de fuite, ceux en travers qui se resserrent vers le fond */
    const ys=[];for(let i=1;i<7;i++)ys.push(G_+110*Math.pow(i/6.4,1.7));
    const xa=(x,y)=>V[0]+(x-V[0])*(y-V[1])/(H-V[1]);
    for(let i=-9;i<=9;i++)for(let j=0;j<ys.length;j++){const x0=V[0]+i*150,y0=j?ys[j-1]:G_,y1=ys[j];if((i+j)%2&&r()<.8){poly(c,[[xa(x0,y0),y0],[xa(x0+150,y0),y0],[xa(x0+150,y1),y1],[xa(x0,y1),y1]],'rgba(120,190,180,'+(.06+r()*.07)+')')}}
    for(let i=-9;i<=10;i++){const x=V[0]+i*150-75;line(c,[[xa(x,G_),G_],[x,H]],'rgba(1,6,9,.6)',1.6);line(c,[[xa(x,G_)+1.4,G_],[x+2.4,H]],'rgba(150,220,206,.12)',1)}
    ys.forEach((y,j)=>{rect(c,XL,y,XW,1.4+j*.25,'rgba(1,6,9,.55)');rect(c,XL,y+1.6+j*.25,XW,.9,'rgba(150,220,206,.1)')});
    /* éclats de miroir tombés au fond */
    for(let i=0;i<14;i++){const y=G_+14+r()*90,x=r()*W,s=(4+r()*8)*(.6+(y-G_)/110);c.fillStyle='rgba(190,240,228,'+(.08+r()*.14)+')';c.beginPath();c.moveTo(x,y);c.lineTo(x+s,y-s*.2);c.lineTo(x+s*.7,y+s*.3);c.lineTo(x-s*.2,y+s*.25);c.fill()}
    c.save();c.globalCompositeOperation='screen';
    for(let i=0;i<120;i++){const y=G_+3+r()*r()*(H-G_),x=MIR_CX+(r()-.5)*(280+(y-G_)*2);c.strokeStyle=`rgba(130,230,206,${.06+r()*.22})`;c.lineWidth=1+r();c.beginPath();c.moveTo(x,y);c.lineTo(x+12+r()*44,y);c.stroke()}
    for(let i=0;i<40;i++){const y=G_+3+r()*r()*70,x=262+(r()-.5)*(150+(y-G_)*1.4);c.strokeStyle=`rgba(255,190,110,${.05+r()*.16})`;c.lineWidth=1+r();c.beginPath();c.moveTo(x,y);c.lineTo(x+10+r()*30,y);c.stroke()}
    c.restore();rect(c,XL,G_,XW,1.4,'rgba(200,250,236,.4)')}
  /* premier plan : l'arc proche de la voûte (claveaux sombres, liseré dessous), un tambour de colonne et un cadre brisé dans l'eau */
  function avant(c){
    const A=P('M-20 -20H980V54Q930 40 884 76Q850 30 676 12Q520 28 498 100Q464 36 386 76Q340 26 214 82Q170 34 42 88Q20 56 -20 60Z');
    c.fillStyle='#040d11';c.fill(A);c.save();c.clip(A);assises(c,null,[-20,-20,1000,130],71,{h:17,w:[34,70],hi:'70,120,118',lo:'0,0,0',a:.14});c.restore();
    c.strokeStyle='rgba(150,215,198,.2)';c.lineWidth=1.3;c.stroke(P('M-20 60Q20 56 42 88Q170 34 214 82Q340 26 386 76Q464 36 498 100Q520 28 676 12Q850 30 884 76Q930 40 980 54'));
    /* tambour de colonne tombé, à gauche (dessus rond visible, flanc dans l'eau) */
    {const x=58,y=500;c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(x+4,y+30,64,8,0,0,TAU);c.fill();
      poly(c,[[x-50,y-4],[x+34,y-14],[x+40,y+26],[x-46,y+34]],'#081418');c.fillStyle='#0d2228';c.beginPath();c.ellipse(x+37,y+6,11,20,-.1,0,TAU);c.fill();c.strokeStyle='rgba(170,235,218,.4)';c.lineWidth=1.3;c.beginPath();c.ellipse(x+37,y+6,11,20,-.1,-1.9,.6);c.stroke();
      line(c,[[x-50,y-4],[x+34,y-14]],'rgba(255,196,120,.35)',1.3);for(const u of[.3,.62])line(c,[[x-50+84*u,y-4-10*u],[x-46+86*u,y+34-8*u]],'rgba(0,0,0,.5)',1.2)}
    /* cadre de miroir brisé, à droite, couché dans l'eau */
    {c.save();c.translate(898,512);c.rotate(-.16);c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(0,22,70,7,0,0,TAU);c.fill();
      const F=P('M-58 18L-50 -22Q-20 -44 16 -30L52 -8L60 20Z');c.fillStyle='#07141a';c.fill(F);c.fillStyle='#0d2a31';c.fill(P('M-46 16L-40 -16Q-18 -32 12 -22L40 -4L46 16Z'));
      c.fillStyle='rgba(190,240,228,.2)';c.fill(P('M-30 14L-22 -14L-4 -20L-12 14Z'));c.fillStyle='rgba(190,240,228,.1)';c.fill(P('M6 14L14 -12L30 -2L22 14Z'));
      c.strokeStyle='rgba(170,235,218,.45)';c.lineWidth=1.3;c.stroke(P('M-50 -22Q-20 -44 16 -30L52 -8'));c.restore()}
  }
  /* ---- vie ---- */
  const tenture=()=>spr('tenture',30,70,c=>{const F=P('M2 0H28V52L22 64L17 50L12 68L7 54L2 62Z');c.fillStyle='#15343c';c.fill(F);c.save();c.clip(F);rect(c,2,0,8,70,'rgba(0,0,0,.3)');rect(c,20,0,8,70,'rgba(170,230,214,.1)');
    c.strokeStyle='rgba(200,170,110,.35)';c.lineWidth=1.2;c.beginPath();c.moveTo(15,14);c.lineTo(15,34);c.moveTo(9,20);c.quadraticCurveTo(15,12,21,20);c.stroke();c.restore();rect(c,0,0,30,2.4,'#0a0605')});
  function vie(c,t){const R=still(),tm=R?0:t;
    /* un reflet pâle traverse les miroirs, l'un après l'autre */
    for(const[x,y,w,h,per,off]of K.reflets){const u=((tm+off)%per)/K.reflet.dur;if(u>=1||R)continue;const X=x-w*.6+u*w*2.2;c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.globalAlpha=K.reflet.a*Math.sin(Math.PI*u);c.fillStyle='#d8fff2';
      c.beginPath();c.moveTo(X,y+h);c.lineTo(X+h*.35,y);c.lineTo(X+h*.35+w*.22,y);c.lineTo(X+w*.22,y+h);c.fill();c.restore()}
    /* poussière dans la lumière du grand miroir */
    if(!R){const Gn=K.grains,r=rnd(8);c.fillStyle='#e6fff6';for(let i=0;i<Gn.n;i++){const x=Gn.x[0]+r()*(Gn.x[1]-Gn.x[0]),sp=Gn.v*(.5+r()),y=Gn.y[0]+((r()*400+tm*sp)%(Gn.y[1]-Gn.y[0]));c.globalAlpha=Gn.a*(.3+.7*Math.abs(Math.sin(tm*.7+i)));c.fillRect(x+Math.sin(tm*.5+i)*6,y,1.4,1.4)}c.globalAlpha=1}
    /* chaînes pendues, tenture de la galerie */
    for(const[x,y,l,per,am]of K.chaines)chaineP(c,x,y,l,Math.sin(tm*TAU/per+x)*am,'#0a0605','rgba(220,160,110,.3)',2.6);
    {const Tn=K.tenture,s=tenture(),sw=Math.sin(tm*Tn.f)*Tn.amp;c.save();c.translate(Tn.x,Tn.y);c.transform(1,0,sw/Tn.h,1,0,0);c.drawImage(s,0,0,30,70);c.restore()}
    /* brume qui glisse sur le quai, clapot au pied */
    brumes(c,K.brume,puff('140,214,198'),tm);
    if(!R){const Cl=K.clapot;c.fillStyle='#c8faec';for(let i=0;i<Cl.n;i++){const x=((i*131+tm*Cl.v*(i%2?1:-1))%W+W)%W,a=Cl.a*(.5+.5*Math.sin(tm*1.3+i*2));c.globalAlpha=a;c.fillRect(x,G_+1.5,10+i%3*6,1)}c.globalAlpha=1}}
  function vieAvant(c,t){const tm=still()?0:t;c.lineCap='round';
    for(const[x,y,l,per]of K.algues){const s=Math.sin(tm*TAU/per+x)*l*.16;for(const d of[-3,0,4]){c.beginPath();c.moveTo(x+d,y-4);c.quadraticCurveTo(x+d+s*.3,y+l*.5,x+d*1.4+s,y+l*(1-Math.abs(d)*.08));c.strokeStyle='#040d11';c.lineWidth=2.4;c.stroke()}
      c.beginPath();c.moveTo(x,y-4);c.quadraticCurveTo(x+s*.3,y+l*.5,x+s,y+l);c.strokeStyle='rgba(90,170,140,.35)';c.lineWidth=.8;c.stroke()}}
  return{fond:c=>put(c,'s-fond',fond,0,GY+2),sol:c=>put(c,'s-sol',sol,GY-2,H),avant:c=>{put(c,'s-avH',avant,0,112);put(c,'s-avG',avant,470,H+6,0,124);put(c,'s-avD',avant,470,H+6,816,W)},vie,vieAvant}})();
/* ================= Phase II · la cale de l'épave (S.phase 1, bg1) =================
   Le tableau : une vraie cale vue en travers. Premier plan : une épontille et un crochet pendu, des caisses noires dans les coins ; plan moyen : le plancher noyé
   (bordages en fuite, on se tient au milieu), les caisses, les tonneaux et le hamac au pied de la muraille ; fond : la muraille de bois (bordé à planches une à une,
   membrures et serres à trois faces, courbes sous le pont), éventrée par la brèche. La brèche garde son rôle de lune : grande source froide derrière l'Ancien,
   elle montre le large (le même lointain que la phase III), on voit l'épaisseur de la coque sur sa tranche et les membrures rompues en contre-jour.
   Repère de l'écran (sol GY). Point de fuite V = celui du plafond existant (86-cine-ancien.js : 480, 250). Plan de référence k = 1 : la muraille. */
T.cale={V:[480,250],
  membrures:[22,150,286,400,946],                                                    /* x des membrures entières */
  caustiques:{n:5,y:[376,426],v:.7,a:.16},
  gouttes:[[132,3.3,446],[300,4.6,470],[420,5.4,452],[566,3.9,486],[760,4.9,444],[872,6.1,476]],   /* x, période (s), y de chute */
  goutte:{fall:.6,ring:.9},
  hamac:{x0:160,x1:276,y:206,sag:36,f:.7,amp:4},
  embruns:{n:16,v:26,a:.5},
  flots:[[306,436,.05,30],[584,438,-.07,22]],flot:{a:1.4,v:.8},
  oiseaux:{n:4,every:27,dur:11,size:3.6,flap:7,y:170},
  crochet:{x:66,y:0,len:148,per:7.6,amp:.05}};
const CALE_D=(()=>{const K=T.cale,V=K.V,f=vp(V),G0=GY,PL=58,KM=1.07,KS=1.035,DYM=GY-424;
  const TROU='M526 106L520 62L584 84L628 52L668 78L724 50L770 74L842 54L866 84L912 74L898 118L934 134L884 154L920 192L896 262L934 300L902 372L930 424H500L486 372L452 384L476 316L428 290L470 236L440 188L492 170L470 112Z';
  const C={bois:['#070d12','#111c22','#1c2a2e','#2c3636'],lis:'rgba(176,244,220,',rouille:'120,70,48'};
  const trou=k=>{const p=new Path2D();p.addPath(P(TROU),new DOMMatrix().translate(0,DYM).translate(V[0],V[1]-DYM).scale(k).translate(-V[0],-(V[1]-DYM)));return p};
  /* membrure : face au plan KM, flanc fuyant jusqu'à la muraille ; y0..y1 dans le plan de référence. lit = prise par la brèche (liseré froid à droite) */
  function membrure(c,x,y0,y1,w,lit,seed){const s=bloc(c,V,x-w/2,x+w/2,y0,y1,KM,1,['#17252b',C.bois[2],lit>.6?'#35524f':lit>0?'#22383a':C.bois[0],null]),F=pp([s.a,s.b,s.e,s.d]);
    c.save();c.clip(F);B(c,null,[s.a[0],s.a[1],s.b[0]-s.a[0],s.d[1]-s.a[1]],60,'rgba(0,4,8,.4)',seed,1.57,60,2.6);B(c,null,[s.a[0],s.a[1],s.b[0]-s.a[0],s.d[1]-s.a[1]],26,'rgba(130,190,176,.1)',seed+1,1.57,40,2);
    B(c,null,[s.a[0],s.d[1]-90,s.b[0]-s.a[0],90],24,'rgba(60,140,112,.24)',seed+2,1.57,22,3);
    for(let y=s.a[1]+30;y<s.d[1];y+=58){c.fillStyle='rgba(0,4,8,.7)';c.fillRect(s.a[0]+4,y,2.4,2.4);c.fillRect(s.b[0]-7,y+14,2.4,2.4);c.fillStyle=C.lis+'.2)';c.fillRect(s.a[0]+4,y-.8,2.4,.8)}
    c.restore();
    rect(c,s.b[0]-1.6,s.b[1],1.6,s.e[1]-s.b[1],C.lis+(lit>0?.6*lit:.14)+')');rect(c,s.a[0],s.a[1],1,s.d[1]-s.a[1],'rgba(0,0,0,.4)');
    c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse((s.d[0]+s.e[0])/2,s.d[1]+1,w,2.4,0,0,TAU);c.fill();return s}
  /* membrure rompue en contre-jour dans la brèche : moignon du haut (sens 1) ou du bas (sens -1), bout éclaté */
  function moignon(c,x,y,l,w,sens,seed){const r=rnd(seed),y1=y+sens*l,F=pp([[x-w/2,y],[x+w/2,y],[x+w/2-1,y1-sens*4],[x+w*.2,y1+sens*(6+r()*8)],[x,y1-sens*3],[x-w*.25,y1+sens*(10+r()*8)],[x-w/2+1,y1-sens*6]]);
    poly(c,[[x+w/2,y],[x+w/2+5,y],[x+w/2+4,y1-sens*8],[x+w/2-1,y1-sens*4]],'#03070a');c.fillStyle='#081218';c.fill(F);c.save();c.clip(F);B(c,null,[x-w,Math.min(y,y1)-16,w*2,l+32],14,'rgba(0,0,0,.4)',seed,1.57,30,2);c.restore();
    line(c,[[x-w/2,y],[x-w/2+1,y1-sens*6]],C.lis+'.5)',1.2);line(c,[[x+w/2+5,y],[x+w/2+4,y1-sens*8]],C.lis+'.28)',1)}
  function caisse(c,x0,x1,y0,y1,seed){const s=bloc(c,V,x0,x1,y0,y1,1.09,1.01,['#1b2426','#2c3a3a','#0a1114',C.lis+'.3)']),F=pp([s.a,s.b,s.e,s.d]),w=s.b[0]-s.a[0],h=s.d[1]-s.a[1];
    planches(c,F,[s.a[0],s.a[1],w,h],seed,{h:h/3.01,w:[w*.9,w*1.4],hi:'150,170,150',lo:'0,4,6',a:.14});
    c.strokeStyle='#0a1114';c.lineWidth=4;c.strokeRect(s.a[0]+2,s.a[1]+2,w-4,h-4);line(c,[[s.a[0]+4,s.a[1]+4],[s.b[0]-4,s.d[1]-4]],'#0a1114',4);line(c,[[s.a[0]+3,s.a[1]+2.6],[s.b[0]-3,s.a[1]+2.6]],C.lis+'.16)',1);
    c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse((s.d[0]+s.e[0])/2,s.d[1]+1.5,w*.6,3,0,0,TAU);c.fill()}
  function tonneau(c,x,y,rx,h,seed){const ry=rx*.3;c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(x,y+1,rx*1.3,ry*1.1,0,0,TAU);c.fill();
    const Bp=P(`M${x-rx} ${y-h}Q${x-rx*1.22} ${y-h/2} ${x-rx} ${y}A${rx} ${ry} 0 0 0 ${x+rx} ${y}Q${x+rx*1.22} ${y-h/2} ${x+rx} ${y-h}Z`);c.fillStyle=lg(c,x-rx,0,x+rx,0,[[0,'#0c1416'],[.45,'#242c2a'],[.8,'#343a34'],[1,'#141c1c']]);c.fill(Bp);
    c.save();c.clip(Bp);for(let i=-3;i<=3;i++)rect(c,x+i*rx*.3,y-h-4,1,h+12,'rgba(0,4,6,.5)');for(const u of[.18,.5,.82]){c.strokeStyle='#070b0c';c.lineWidth=3.4;c.beginPath();c.ellipse(x,y-h*u,rx*(1+.2*Math.sin(Math.PI*u)),ry,0,0,Math.PI);c.stroke();c.strokeStyle='rgba('+C.rouille+',.5)';c.lineWidth=1;c.stroke()}c.restore();
    c.fillStyle='#2e3a38';c.beginPath();c.ellipse(x,y-h,rx,ry,0,0,TAU);c.fill();c.fillStyle='#141c1e';c.beginPath();c.ellipse(x,y-h,rx*.8,ry*.74,0,0,TAU);c.fill();c.strokeStyle=C.lis+'.35)';c.lineWidth=1.1;c.beginPath();c.ellipse(x,y-h,rx,ry,0,Math.PI*.9,Math.PI*2.1);c.stroke()}
  function fond(c){const r=rnd(22),TR=trou(1),TS=trou(.965);
    /* ---- par la brèche : le large (lointain de la phase III), puis la tranche de la coque ---- */
    c.save();c.translate(0,DYM);RECIFS.lointain(c);c.restore();
    c.save();c.clip(TR);{const A=new Path2D();A.rect(XL,0,XW,G0+4);A.addPath(TS);c.fillStyle=lg(c,0,50,0,G0,[[0,'#0a1418'],[.5,'#1e2c2e'],[1,'#33403c']]);c.fill(A,'evenodd');c.save();c.clip(A,'evenodd');
      for(let y=40;y<G0;y+=9){rect(c,400,y,560,1.4,'rgba(0,4,8,.55)');rect(c,400,y+1.4,560,.8,C.lis+'.14)')}B(c,null,[400,40,560,400],90,'rgba(190,240,220,.12)',3,0,14,2);c.restore();
      c.strokeStyle='rgba(0,6,10,.7)';c.lineWidth=2;c.stroke(TS);c.strokeStyle=C.lis+'.34)';c.lineWidth=1;c.save();c.translate(-1,0);c.stroke(TS);c.restore()}c.restore();
    /* membrures rompues dans la brèche, en contre-jour (une seule entière, mince, comme avant) */
    {c.save();c.clip(TS);const x=606;poly(c,[[x-5,40],[x+5,40],[x+1,G0],[x-9,G0]],'rgba(6,22,28,.86)');line(c,[[x+5,40],[x+1,G0]],C.lis+'.3)',1);c.restore();
      moignon(c,548,56,44,16,1,5);moignon(c,790,50,70,18,1,6);moignon(c,884,70,36,14,1,7);moignon(c,540,G0,30,16,-1,8);moignon(c,856,G0,48,18,-1,9)}
    /* ---- la muraille : bordé à planches une à une, rouille, algues au pied, froid de la brèche sur le bois ---- */
    const MUR=new Path2D();MUR.rect(XL-10,-22,XW+20,G0+26);MUR.addPath(TR);
    c.save();c.clip(MUR,'evenodd');
    rect(c,XL-10,-22,XW+20,G0+26,lg(c,0,0,0,G0,[[0,'#070d12'],[.6,'#132028'],[1,'#20282a']]));
    planches(c,null,[XL-10,PL-2,XW+20,G0-PL+2],5,{h:26,w:[150,330],hi:'128,112,96',lo:'2,6,10',a:.24});
    for(let i=0;i<220;i++){const x=r()*W,y=PL+r()*(G0-PL);c.strokeStyle='rgba('+C.rouille+',.1)';c.lineWidth=5;c.beginPath();c.moveTo(x,y);c.lineTo(x+r()*4,y+14+r()*30);c.stroke()}
    B(c,null,[XL,330,XW,100],110,'rgba(60,140,112,.16)',7,1.5,20,4);
    {const g=c.createRadialGradient(690,240,170,690,240,430);g.addColorStop(0,'rgba(130,214,198,.34)');g.addColorStop(1,'rgba(130,214,198,0)');c.fillStyle=g;c.fillRect(200,0,760,G0)}
    c.fillStyle=lg(c,0,PL,0,PL+70,[[0,'rgba(0,2,6,.7)'],[1,'rgba(0,2,6,0)']]);c.fillRect(XL,PL,XW,70);
    c.restore();
    /* éclats du bordé au bord de la brèche : liseré froid, planches arrachées qui dépassent */
    c.strokeStyle=C.lis+'.55)';c.lineWidth=1.8;c.stroke(TR);
    [[470,118,-22,6],[428,292,-26,-4],[934,300,20,8],[920,196,18,-8],[866,90,14,-16]].forEach(([x,y,dx,dy])=>{poly(c,[[x,y-5],[x+dx,y+dy-2],[x+dx*1.2,y+dy+3],[x,y+6]],'#0c151a');line(c,[[x,y-5],[x+dx,y+dy-2]],C.lis+'.4)',1)});
    /* ---- serres : deux longues pièces sur les membrures, rompues à la brèche ---- */
    for(const[y0,y1]of[[118,132],[318,334]]){for(const[x0,x1]of[[-20,438],[930,990]]){const s=bloc(c,V,x0,x1,y0,y1,KS,1,[C.bois[2],'#34423f','#0a1216',C.lis+'.3)']);
        if(y0<V[1])poly(c,[s.d,s.e,[x1,y1],[x0,y1]],'#05090d');planches(c,pp([s.a,s.b,s.e,s.d]),[s.a[0],s.a[1],s.b[0]-s.a[0],s.d[1]-s.a[1]],y0,{h:20,w:[120,260],hi:'150,170,150',lo:'0,4,6',a:.16});
        if(x0<0)poly(c,[s.b,[s.b[0]+16,(s.b[1]+s.e[1])/2-2],[s.b[0]+4,(s.b[1]+s.e[1])/2+1],[s.b[0]+12,s.e[1]],s.e],C.bois[2])}}
    /* hublots : cercle de bronze épais, verre froid */
    [[96,302],[232,258]].forEach(([x,y])=>{{const g=c.createRadialGradient(x,y,0,x,y,44);g.addColorStop(0,'rgba(90,220,200,.26)');g.addColorStop(1,'rgba(90,220,200,0)');c.fillStyle=g;c.fillRect(x-44,y-44,88,88)}
      c.fillStyle='#120c0a';c.beginPath();c.arc(x,y,23,0,TAU);c.fill();c.fillStyle='#3a2620';c.beginPath();c.arc(x-1.5,y,21,0,TAU);c.fill();c.fillStyle='#0a0605';c.beginPath();c.arc(x,y,16.5,0,TAU);c.fill();
      c.fillStyle=lg(c,0,y-15,0,y+15,[[0,'#8fe6d2'],[1,'#14585a']]);c.beginPath();c.arc(x+1.5,y,14,0,TAU);c.fill();c.fillStyle='rgba(230,255,246,.3)';c.beginPath();c.ellipse(x-3,y-6,6,3,-.5,0,TAU);c.fill();
      for(let i=0;i<6;i++){const a=i*TAU/6+.4;c.fillStyle='#0a0605';c.fillRect(x+Math.cos(a)*19-1.2,y+Math.sin(a)*19-1.2,2.4,2.4)}c.strokeStyle=C.lis+'.3)';c.lineWidth=1;c.beginPath();c.arc(x-1.5,y,21.5,2.4,4.6);c.stroke()});
    /* ---- membrures entières (trois faces, pied posé) ---- */
    K.membrures.forEach((x,i)=>{const lit=x===400?1:x===286?.5:x>900?0:.25;membrure(c,x,PL-4,G0,22,lit,60+i);
      /* courbe de pied : l'équerre qui lie la membrure au plancher vient vers nous (trois faces) */
      const w=11,a=f(x-w,G0-56,KM),b=f(x+w,G0-56,KM),d=f(x-w,G0,KM),e=f(x+w,G0,KM),t=f(x-w,G0,1.2),t2=f(x+w,G0,1.2),sd=x<V[0]?1:-1;
      poly(c,sd>0?[b,e,t2]:[a,d,t],lit>.6?'#2a4442':'#0a1216');poly(c,[a,b,t2,t],'#1d2e33');line(c,[a,t],'rgba(0,4,8,.6)',1);line(c,[b,t2],C.lis+(lit>.6?'.5)':'.2)'),1.1);
      c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse((t[0]+t2[0])/2,t[1]+1.5,18,3,0,0,TAU);c.fill()});
    /* échelle de cale rompue, appuyée à la muraille sous le pont ; anneaux et bouts de chaîne ; cordage sur un taquet */
    {const xa=322,xb=352;for(const x of[xa,xb]){poly(c,[[x-3,PL+8],[x+3,PL+8],[x+7,G0+4],[x+1,G0+4]],'#0e181c');line(c,[[x+3,PL+8],[x+7,G0+4]],C.lis+'.22)',1)}
      for(let i=0;i<11;i++){if(i===3||i===4||i===8)continue;const y=PL+34+i*31,k=(y-PL)/(G0-PL)*4;rect(c,xa+k-1,y,xb-xa+4,4,'#131f24');rect(c,xa+k-1,y,xb-xa+4,1,C.lis+'.2)')}
      poly(c,[[xa+1,PL+34+3*31],[xa+14,PL+34+3*31+3],[xa+2,PL+34+3*31+5]],'#131f24')}
    for(const[x,y,l]of[[196,150,46],[610,0,0],[60,150,30]]){if(!l)continue;c.strokeStyle='#070b0c';c.lineWidth=3;c.beginPath();c.arc(x,y,5,0,TAU);c.stroke();c.strokeStyle='rgba('+C.rouille+',.6)';c.lineWidth=1;c.stroke();chaineP(c,x,y+5,l,0,'#070b0c','rgba('+C.rouille+',.5)',2.4)}
    {const x=226,y=338;rect(c,x-2,y-8,5,12,'#0a1114');for(let i=0;i<3;i++){c.strokeStyle='#0c1416';c.lineWidth=5;c.beginPath();c.ellipse(x,y+14+i*2,9-i,16,0,0,TAU);c.stroke();c.strokeStyle='#3a4038';c.lineWidth=2.6;c.stroke()}}
    /* ---- au pied de la muraille : caisses, tonneaux, glène de cordage (plus sombres que les personnages) ---- */
    caisse(c,44,112,368,G0,31);caisse(c,54,100,332,368,32);tonneau(c,196,G0+6,19,56,3);tonneau(c,285,G0+8,17,48,4);
    {const x=404,y=G0+6;c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(x,y+2,30,6,0,0,TAU);c.fill();for(let i=0;i<4;i++){c.strokeStyle='#0c1416';c.lineWidth=7;c.beginPath();c.ellipse(x,y-i*5,24-i,6,0,0,TAU);c.stroke();c.strokeStyle='#3a4038';c.lineWidth=4;c.stroke();c.strokeStyle=C.lis+'.16)';c.lineWidth=1;c.beginPath();c.ellipse(x,y-i*5-1.5,24-i,6,0,Math.PI,TAU);c.stroke()}}
    /* la ligne d'eau au pied de la muraille */
    rect(c,XL,G0-3,XW,5,lg(c,0,G0-3,0,G0+2,[[0,'rgba(0,4,8,0)'],[1,'rgba(0,4,8,.6)']]));
    brumeF(c,404+DYM,44,.22,4)}
  const brumeF=(c,y,h,a,k)=>{const q=rnd(k);for(let i=0;i<8;i++){const x=q()*1100-60,w=90+q()*170;c.save();c.translate(x,y+q()*h*.4);c.scale(w,h*.6);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(140,214,198,${a})`);g.addColorStop(1,'rgba(140,214,198,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,1,0,TAU);c.fill();c.restore()}};
  /* sous le pont : les courbes (équerres de bois) qui lient chaque membrure au plafond, la bauquière ; posé après le plafond existant */
  function haut(c){
    rect(c,XL-10,PL-3,XW+20,13,'#0b161b');rect(c,XL-10,PL-3,XW+20,1.3,C.lis+'.22)');rect(c,XL-10,PL+10,XW+20,2,'rgba(0,0,0,.5)');
    K.membrures.forEach(x=>{const w=11,a=f(x-w,PL,KM),b=f(x+w,PL,KM),t=f(x,PL,1.26),d=f(x-w,PL+62,KM),e=f(x+w,PL+62,KM),sd=x<V[0]?1:-1;
      poly(c,sd>0?[b,[t[0]+w,t[1]],[t[0]+w+5,t[1]+2],[e[0]+5,e[1]-2],e]:[a,[t[0]-w,t[1]],[t[0]-w-5,t[1]+2],[d[0]-5,d[1]-2],d],'#05090d');
      const F=pp([[t[0]-w,t[1]],[t[0]+w,t[1]],b,e,d,a]);c.fillStyle='#182830';c.fill(F);c.save();c.clip(F);B(c,null,[t[0]-30,t[1],60,110],16,'rgba(0,4,8,.4)',x,1.2,30,2.4);c.restore();
      c.strokeStyle=C.lis+'.4)';c.lineWidth=1.2;c.beginPath();c.moveTo(t[0]+sd*w,t[1]);c.lineTo((sd>0?b:a)[0],(sd>0?b:a)[1]);c.lineTo((sd>0?e:d)[0],(sd>0?e:d)[1]);c.stroke();
      c.fillStyle='rgba(0,4,8,.7)';c.fillRect((a[0]+b[0])/2-1.5,a[1]+14,3,3);c.fillRect((a[0]+b[0])/2-1.5,a[1]+40,3,3)})}
  /* le plancher noyé : bordages en fuite, un à un, abouts décalés ; reflet froid de la brèche (comme avant) */
  function sol(c){const r=rnd(17),xa=(x,y)=>V[0]+(x-V[0])*(y-V[1])/(H-V[1]);
    rect(c,XL,G0,XW,H-G0+12,lg(c,0,G0,0,H,[[0,'#27363a'],[.35,'#121b20'],[1,'#05090d']]));
    for(let i=-14;i<=14;i++){const xb=V[0]+i*74,k=r();poly(c,[[xa(xb,G0),G0],[xa(xb+74,G0),G0],[xb+74,H],[xb,H]],'rgba('+(k<.5?'150,200,186':'0,4,8')+','+(.04+r()*.1)+')');
      for(let j=0;j<2;j++){const y=G0+8+r()*96,a=xa(xb,y),b=xa(xb+74,y);rect(c,a,y,b-a,1.3+(y-G0)*.012,'rgba(1,4,8,.7)');rect(c,a,y+1.6+(y-G0)*.012,b-a,.9,'rgba(170,236,216,.1)');c.fillStyle='rgba(1,4,8,.8)';c.fillRect(a+(b-a)*.2,y-4,1.8,1.8);c.fillRect(a+(b-a)*.75,y+5,1.8,1.8)}
      for(let j=0;j<4;j++){const y=G0+4+r()*104,a=xa(xb+10+r()*54,y);line(c,[[a,y],[a+(a-V[0])*.1,y+12+r()*14]],'rgba(1,4,8,.3)',.8)}}
    for(let i=-14;i<=15;i++){const xb=V[0]+i*74;line(c,[[xa(xb,G0),G0],[xb,H+12]],'rgba(2,4,8,.75)',2);line(c,[[xa(xb,G0)+1.3,G0],[xb+2.4,H+12]],'rgba(170,236,216,.08)',.9)}
    c.save();c.globalCompositeOperation='screen';for(let i=0;i<150;i++){const y=G0+4+r()*r()*(H-G0),x=668+(r()-.5)*(300+(y-G0)*2);c.strokeStyle=`rgba(130,230,206,${.08+r()*.28*(1-(y-G0)/140)})`;c.lineWidth=1+r()*1.6;c.beginPath();c.moveTo(x,y);c.lineTo(x+14+r()*50,y);c.stroke()}c.restore();
    /* le pied de la muraille se devine dans l'eau */
    rect(c,XL,G0,XW,12,lg(c,0,G0,0,G0+12,[[0,'rgba(0,4,8,.55)'],[1,'rgba(0,4,8,0)']]));rect(c,XL,G0,XW,1.2,C.lis+'.3)');
    brumeF(c,448+DYM,30,.12,9);brumeF(c,514+DYM,40,.08,12)}
  /* premier plan (devant les personnages, dans les coins) : épontille à trois faces, caisse et barrot tombé */
  function avant(c){
    {const x0=-8,x1=22;poly(c,[[x1,-10],[x1+9,-10],[x1+7,H+10],[x1,H+10]],'#020507');rect(c,x0,-10,x1-x0,H+20,'#060b0f');B(c,null,[x0,0,x1-x0,H],40,'rgba(120,180,170,.07)',3,1.57,70,2.4);
      rect(c,x1-1.4,-10,1.4,H+20,C.lis+'.3)');for(const y of[90,300])rect(c,x0,y,x1-x0+9,7,'#020507');poly(c,[[x1,26],[x1+50,-4],[x1+60,-4],[x1+9,42],[x1,42]],'#060b0f');line(c,[[x1+9,42],[x1+60,-4]],C.lis+'.22)',1.1)}
    {const F=P('M0 546V478L44 470L96 484L104 546Z');c.fillStyle='#04080c';c.fill(F);poly(c,[[0,478],[44,470],[62,462],[14,468]],'#0c151a');poly(c,[[44,470],[62,462],[112,476],[96,484]],'#0a1216');line(c,[[0,478],[44,470],[96,484]],C.lis+'.28)',1.2);line(c,[[14,468],[62,462],[112,476]],C.lis+'.14)',1);
      rect(c,6,492,84,2,'rgba(0,0,0,.6)');rect(c,6,512,88,2,'rgba(0,0,0,.6)')}
    {const F=P('M960 546V456L912 480L790 530L784 546Z');c.fillStyle='#04080c';c.fill(F);poly(c,[[960,456],[960,444],[906,470],[912,480]],'#0c151a');line(c,[[960,444],[906,470]],C.lis+'.3)',1.2);line(c,[[912,480],[790,530]],C.lis+'.14)',1);
      for(const u of[.25,.55,.8]){const x=960-170*u,y=456+74*u*.98;c.fillStyle='rgba(0,0,0,.7)';c.fillRect(x,y+6,3,3)}}}
  /* ---- vie ---- */
  function vie(c,t){const R=still(),tm=R?0:t;
    /* oiseaux au large, vus par la brèche */
    if(!R){const O=K.oiseaux,tt=tm%O.every;if(tt<O.dur){const k=tt/O.dur,bx=500+k*460,by=O.y-26*Math.sin(k*Math.PI);c.save();c.clip(trouL||(trouL=trou(.965)));c.strokeStyle='#0b3038';c.lineWidth=1.3;c.lineCap='round';
      for(let i=0;i<O.n;i++){const x=bx-i*12-(i%2)*5,y=by+((i*7)%11-5)*1.5,z=O.size*(.8+(i%3)*.15),a=.25+.5*Math.sin(tm*O.flap+i*1.7);c.beginPath();c.moveTo(x-z,y-z*a);c.quadraticCurveTo(x-z*.4,y-z*.1,x,y);c.quadraticCurveTo(x+z*.4,y-z*.1,x+z,y-z*a);c.stroke()}c.restore()}}
    /* reflets de l'eau qui dansent au pied de la muraille (froids, fins) */
    {const Q=K.caustiques;c.lineCap='round';for(let i=0;i<Q.n;i++){const y=Q.y[0]+(Q.y[1]-Q.y[0])*i/(Q.n-1);c.strokeStyle='rgba(170,240,222,'+(Q.a*(.4+.6*i/Q.n))+')';c.lineWidth=1.1;c.beginPath();for(let x=XL-10;x<=XR+10;x+=48){const yy=y+Math.sin(x*.045+tm*Q.v*(1+i*.2)+i*2)*3*Math.sin(x*.011+tm*.3+i);x<0?c.moveTo(x,yy):c.lineTo(x,yy)}c.stroke()}}
    /* hamac pendu entre deux membrures : il balance à peine */
    {const Hm=K.hamac,s=Math.sin(tm*Hm.f)*Hm.amp,mx=(Hm.x0+Hm.x1)/2+s,my=Hm.y+Hm.sag;c.fillStyle='#0e181c';c.beginPath();c.moveTo(Hm.x0,Hm.y);c.quadraticCurveTo(mx,my+14,Hm.x1,Hm.y-6);c.quadraticCurveTo(mx,my-6,Hm.x0,Hm.y);c.fill();
      c.strokeStyle=C.lis+'.26)';c.lineWidth=1.1;c.beginPath();c.moveTo(Hm.x0,Hm.y);c.quadraticCurveTo(mx,my-6,Hm.x1,Hm.y-6);c.stroke();c.strokeStyle='rgba(0,4,8,.6)';c.lineWidth=.8;for(let i=1;i<6;i++){const u=i/6,x=Hm.x0+(Hm.x1-Hm.x0)*u+s*Math.sin(Math.PI*u);c.beginPath();c.moveTo(x,Hm.y-6*u+(Hm.sag-6)*Math.sin(Math.PI*u)*.5);c.lineTo(x+1,Hm.y-6*u+(Hm.sag+14)*Math.sin(Math.PI*u)*.5);c.stroke()}}
    /* épaves qui flottent au pied de la muraille */
    for(const[x,y,a,l]of K.flots){const dy=Math.sin(tm*K.flot.v+x*.03)*K.flot.a;c.save();c.translate(x,y+dy);c.rotate(a+Math.sin(tm*K.flot.v+x)*.04);rect(c,-l/2,-2.5,l,5,'#0a1216');rect(c,-l/2,-2.5,l,1,C.lis+'.3)');c.restore();
      c.strokeStyle=C.lis+'.16)';c.lineWidth=1;c.beginPath();c.ellipse(x,y+3,l*.7,2.4,0,0,TAU);c.stroke()}
    if(R)return;
    /* gouttes du pont : elles tombent, un rond s'ouvre sur l'eau */
    for(const[x,per,yf]of K.gouttes){const u=(tm+x*.013)%per,q=u/K.goutte.fall;if(q<1){c.fillStyle='rgba(180,240,224,.5)';c.fillRect(x-.7,PL+10+q*q*(yf-PL-10),1.4,7)}else{const k=(u-K.goutte.fall)/K.goutte.ring;if(k<1){c.strokeStyle='rgba(190,240,232,'+(.4*(1-k))+')';c.lineWidth=1.2;c.beginPath();c.ellipse(x,yf,3+18*k,1+4*k,0,0,TAU);c.stroke()}}}
    /* embruns qui entrent par la brèche */
    {const E=K.embruns,q=rnd(12);c.fillStyle='#dcfff2';for(let i=0;i<E.n;i++){const life=3+q()*3,u=((tm+q()*9)%life)/life,x=900-q()*300-u*E.v*life*(.6+q()),y=120+q()*230+u*u*60;c.globalAlpha=E.a*Math.sin(Math.PI*u)*(.4+q()*.6);c.fillRect(x,y,1.5,1.5)}c.globalAlpha=1}}
  let trouL=null;
  function vieAvant(c,t){const tm=still()?0:t,Cr=K.crochet,a=Math.sin(tm*TAU/Cr.per)*Cr.amp,[ex,ey]=chaineP(c,Cr.x,Cr.y,Cr.len,a,'#04080c','rgba(150,200,190,.22)',3);
    c.save();c.translate(ex,ey);c.rotate(a);c.strokeStyle='#04080c';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(0,-2);c.lineTo(0,10);c.arc(-7,10,7,0,Math.PI*.9);c.stroke();c.strokeStyle='rgba(150,200,190,.25)';c.lineWidth=1;c.beginPath();c.arc(-7,10,7,.2,1.6);c.stroke();c.restore()}
  return{fond:c=>put(c,'c-fond',fond,0,GY+3),haut:c=>put(c,'c-haut',haut,0,160),sol:c=>put(c,'c-sol',sol,GY-4,H+12),avant:c=>{put(c,'c-avG',avant,0,H+12,0,120);put(c,'c-avD',avant,436,H+12,776,W)},vie,vieAvant}})();
/* ================= Phase III · les récifs (S.phase 3, decor de 42-p3-da.js) =================
   Le tableau : la même coque que la cale, maintenant ouverte à la nuit. Premier plan : les grandes membrures proches (sombres, à trois faces) et le pont de l'épave
   où l'on se tient (planches en fuite, mouillées, pics de récif qui le percent, cloches tombées) ; plan moyen : le bord rompu du pont, les membrures restées debout,
   les récifs et leur écume ; lointain : la mer en fuite, les épaves, le Phare de pierre, les îlots, la lune peinte et les nuages mats devant elle.
   Repère de la maquette A19 (sol 424, horizon 382 ; le jeu décale le tout de GY - 424). Point de fuite V sur l'horizon. Même lune, même Phare, mêmes places qu'avant. */
T.recifs={V:[480,382],HZ:382,pont:424,
  etoiles:{n:14,f:[.6,1.4]},filante:{every:19,dur:.9},
  nuages:[[70,360,4,.7,0],[128,460,2.6,.75,1],[186,320,6,.5,0],[236,400,3.4,.6,1]],      /* y, largeur, vitesse (px/s), opacité, sprite */
  oiseaux:{n:5,every:23,dur:14,size:4.5,flap:7,y:150},
  houle:{n:9,v:.5},                                                                   /* crêtes en fuite : nombre, vitesse */
  reflet:{n:26,x:700,w:[26,170],f:1.8},                                               /* paillettes de lune sur la mer */
  ecume:[[40,96],[222,58],[470,44],[850,62],[952,60]],ecumeF:.45,
  brume:[[388,320,7,.2],[396,420,-5,.16],[404,300,10,.18]],
  voile:{x:118,y:214,f:1.1,amp:5},cordes:[[30,150,120,6.3,.06],[934,118,150,7.1,.05]],  /* cordage pendu : x, y, longueur, période, amplitude (rad) */
  gerbe:{every:8.5,dur:1.5,n:12,xs:[310,598,770,150]},                                 /* la vague qui tape le bord du pont */
  flots:[[330,404,.06,22],[610,410,.1,26],[786,402,-.05,18]],flot:{a:1.6,v:.9}};
const RECIFS=(()=>{const K=T.recifs,V=K.V,HZ=K.HZ,PG=K.pont,MX=700,MY=238,MR=150;
  const C={bois:['#05090d','#16262d','#1a2a30','#27383c'],lis:'rgba(176,244,220,',roc:['#0b2b33','#11404a','#1a5a60']};
  const fx=(x,y)=>V[0]+(x-V[0])*(y-V[1])/(H-V[1]);                     /* x donné en bas de l'écran, ramené à la hauteur y */
  /* ---- lointain : ciel, lune peinte, îlots, Phare de pierre (dessin A17 inchangé) ---- */
  function ciel(c){const r=rnd(22);
    rect(c,XL-20,-80,XW+40,HZ+90,lg(c,0,0,0,HZ,[[0,'#04141c'],[.45,'#0d4750'],[.8,'#3d9a94'],[1,'#a6e3cc']]));
    B(c,null,[XL,150,XW,220],18,'rgba(190,255,232,.035)',41,.03,220,8);
    for(let i=0;i<150;i++){c.fillStyle=`rgba(210,255,236,${.1+r()*.45})`;c.fillRect(r()*W,r()*r()*300,r()<.85?1:1.8,1)}
    if(AX){const q=rnd(55);for(let i=0;i<Math.round(150*AX/480);i++){c.fillStyle=`rgba(210,255,236,${.1+q()*.45})`;const u=q()*2*AX;c.fillRect(u<AX?XL+u:W+u-AX,q()*q()*300,q()<.85?1:1.8,1)}}
    {const g=c.createRadialGradient(MX,MY,MR*.6,MX,MY,330);g.addColorStop(0,'rgba(170,240,220,.3)');g.addColorStop(1,'rgba(170,240,220,0)');c.fillStyle=g;c.fillRect(MX-330,MY-330,660,660)}
    const moon=new Path2D();moon.arc(MX,MY,MR,0,TAU);c.fillStyle=lg(c,0,MY-MR,0,MY+MR,[[0,'#d2f3e4'],[.6,'#a2d8c8'],[1,'#7dbfb2']]);c.fill(moon);
    c.save();c.clip(moon);c.fillStyle='rgba(70,140,134,.2)';[[-.42,-.28,.3],[.28,.06,.22],[-.1,.4,.2],[.2,-.5,.12],[.55,.42,.14],[-.6,.2,.1]].forEach(([x,y,s])=>{c.beginPath();c.ellipse(MX+x*MR,MY+y*MR,s*MR,s*MR*.7,.4,0,TAU);c.fill()});
    B(c,null,[MX-MR,MY-MR,MR*2,MR*2],90,'rgba(70,140,134,.16)',9,0,60,9);
    c.strokeStyle='rgba(244,255,250,.6)';c.lineWidth=3;c.beginPath();c.arc(MX,MY,MR-1.5,3.4,5.3);c.stroke();c.restore();
    /* îlots lointains : crêtes à liseré, pied dans la brume */
    const crete=(base,amp,seed,col,k)=>{const q=rnd(seed),p=new Path2D();p.moveTo(XL,HZ+4);let y=base,x=XL;p.lineTo(XL,y);while(x<XR){const st=22+q()*46,ny=base+(q()-.6)*amp*2.6;p.quadraticCurveTo(x+st*.55,(y+ny)/2+(q()-.35)*10,x+st,ny);x+=st;y=ny}p.lineTo(XR+40,HZ+4);p.closePath();c.fillStyle=col;c.fill(p);
      c.save();c.clip(p);B(c,null,[XL,base-amp*1.4,XW,amp*2.4],22,'rgba(200,255,236,'+(.08*k)+')',seed*3,.16,amp*2.6,4);c.strokeStyle='rgba(210,255,240,'+(.34*k)+')';c.lineWidth=2;c.stroke(p);
      rect(c,XL,HZ-14,XW,18,lg(c,0,HZ-14,0,HZ+2,[[0,'rgba(166,227,204,0)'],[1,'rgba(166,227,204,.5)']]));c.restore()};
    crete(372,20,8,'#2c7c7a',.7)}
  /* épave lointaine en volume : coque (bordés, flanc de lune, flanc d'ombre), mâts, vergues, haubans, voile déchirée */
  function epave(c,px,w,a,mats){c.save();c.translate(px,392);c.rotate(a);c.lineCap='round';
    for(const[mx,h,ma,voile]of mats){c.save();c.translate(mx,-10);c.rotate(ma);line(c,[[0,0],[0,-h]],'#0b2d34',3.4);line(c,[[1.2,0],[1.2,-h]],C.lis+'.3)',.8);
      [.55,.82].forEach(k=>{line(c,[[-h*.2*(1.3-k),-h*k],[h*.2*(1.3-k),-h*k-3]],'#0b2d34',2)});line(c,[[0,-h],[-h*.34,0]],'#0b2d34',.7);line(c,[[0,-h],[h*.3,0]],'#0b2d34',.7);
      if(voile){c.fillStyle='rgba(11,45,52,.88)';c.fill(P(`M1 ${-h*.8}L${h*.17} ${-h*.77}L${h*.1} ${-h*.66}L${h*.15} ${-h*.57}L${h*.05} ${-h*.6}L1 ${-h*.54}Z`))}c.restore()}
    const HP=P(`M${-w} -6L${-w*.8} -22L${-w*.55} -14L${-w*.2} -19L${w*.45} -16L${w} -30L${w*.78} 6L${-w*.7} 8Z`);c.fillStyle='#0a2830';c.fill(HP);c.save();c.clip(HP);
    rect(c,-w,-32,2*w,42,lg(c,-w,0,w,0,[[0,'rgba(0,10,16,.5)'],[.5,'rgba(40,60,60,.2)'],[1,'rgba(110,180,164,.55)']]));
    for(let y=-16;y<6;y+=5){c.strokeStyle='rgba(2,14,20,.8)';c.lineWidth=1;c.beginPath();c.moveTo(-w,y);c.quadraticCurveTo(0,y+4,w,y-5);c.stroke();c.strokeStyle='rgba(160,230,208,.22)';c.beginPath();c.moveTo(-w,y+1.2);c.quadraticCurveTo(0,y+5.2,w,y-3.8);c.stroke()}
    for(let x=-w*.7;x<w*.8;x+=w*.3)rect(c,x,-30,2.4,40,'rgba(2,14,20,.5)');c.restore();
    c.strokeStyle=C.lis+'.6)';c.lineWidth=1.3;c.stroke(P(`M${-w*.8} -22L${-w*.55} -14L${-w*.2} -19L${w*.45} -16L${w} -30`));c.restore()}
  /* récif : facettes (dessus pris par la lune, face sombre), liseré, berniques */
  function roc(c,px,w,h,seed,col,base){const r=rnd(seed),Pt=[[px-w,base]];for(let i=1;i<9;i++){const u=i/9;Pt.push([px-w+2*w*u+(r()-.5)*w*.12,base-h*Math.sin(Math.PI*u)*(.55+r()*.75)])}Pt.push([px+w,base]);
    const F=pp(Pt);c.fillStyle=col;c.fill(F);c.save();c.clip(F);
    for(let i=1;i<Pt.length-2;i++){const [a,b]=Pt[i],[e,g]=Pt[i+1],lit=(a+e)/2>MX-w?i%2:!(i%2);
      c.fillStyle=lit?'rgba(150,220,200,.2)':'rgba(0,12,18,.36)';c.beginPath();c.moveTo(a,b);c.lineTo(e,g);c.lineTo(e+(r()-.5)*w*.2,base);c.lineTo(a+(r()-.5)*w*.2,base);c.closePath();c.fill()}
    B(c,null,[px-w,base-h,2*w,h],Math.round(w/3),'rgba(0,12,18,.3)',seed+2,1.2,h*.5,3);
    for(let i=0;i<w/3;i++){c.fillStyle='rgba(180,236,220,'+(.1+r()*.2)+')';c.fillRect(px-w+r()*2*w,base-r()*h*.5,1.6,1.2)}
    rect(c,px-w,base-7,2*w,7,'rgba(0,10,14,.4)');c.restore();
    c.strokeStyle=C.lis+'.42)';c.lineWidth=1.2;c.beginPath();Pt.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b));c.stroke()}
  function mer(c,phare){
    if(phare){try{c.drawImage(DA3().phare(872,402,.7),0,0,W,H)}catch(e){}}
    epave(c,145,62,-.07,[[-17,128,-.13,1],[23,86,-.27,0]]);epave(c,430,36,.1,[[-8,74,.17,1]]);
    /* la mer : bandes de houle qui se resserrent vers l'horizon */
    rect(c,XL-20,HZ,XW+40,PG+8-HZ,lg(c,0,HZ,0,PG+8,[[0,'#6fbcae'],[.2,'#256a6e'],[1,'#0a2c36']]));rect(c,XL-20,HZ,XW+40,1,'rgba(200,255,232,.5)');
    for(let i=1;i<9;i++){const y=HZ+46*Math.pow(i/9,1.8);rect(c,XL-20,y,XW+40,1+i*.3,'rgba(4,30,38,'+(.1+i*.03)+')');rect(c,XL-20,y+1+i*.3,XW+40,.8,'rgba(160,230,210,'+(.05+i*.012)+')')}
    /* chemin de lune sur l'eau */
    c.fillStyle=lg(c,0,HZ,0,PG,[[0,'rgba(206,255,234,.34)'],[1,'rgba(206,255,234,.04)']]);c.beginPath();c.moveTo(MX-36,HZ);c.lineTo(MX+36,HZ);c.lineTo(MX+150,PG+6);c.lineTo(MX-150,PG+6);c.fill();
    roc(c,40,96,74,3,C.roc[0],398);roc(c,222,58,34,8,C.roc[1],398);roc(c,470,44,22,12,'#144a52',398);roc(c,850,62,42,21,C.roc[1],398);roc(c,952,60,86,27,C.roc[0],398)}
  /* tout le lointain d'un coup, figé : c'est aussi ce que montre la brèche de la cale */
  function lointain(c){ciel(c);mer(c,true)}
  /* ---- le pont de l'épave et ce qui reste de la coque ---- */
  /* membrure à trois faces : pied (x, y), penchée de dx vers l'intérieur à la hauteur h, épaisseur e ; s = côté du flanc visible (vers le point de fuite) ; cassée en haut */
  function membrure(c,x,y,h,e,dx,s,seed,o){o=o||{};const r=rnd(seed),n=10,L=[],Rr=[];
    for(let i=0;i<=n;i++){const u=i/n,cx=x+dx*u*u,yy=y-h*u,w=e*(1-.35*u);L.push([cx-w/2,yy]);Rr.push([cx+w/2,yy])}
    const tip=[[L[n][0]+e*.1,L[n][1]-10-r()*10],[(L[n][0]+Rr[n][0])/2,L[n][1]-2],[Rr[n][0]-e*.15,Rr[n][1]-16-r()*8]];
    const fl=(s>0?Rr:L).map(([a,b],i)=>[a+s*e*.34*(1-.3*i/n),b+3]);
    poly(c,[...(s>0?Rr:L),...fl.slice().reverse()],o.flanc||C.bois[0]);
    const F=pp([...L,...tip,...Rr.slice().reverse()]);c.fillStyle=o.face||C.bois[1];c.fill(F);c.save();c.clip(F);
    B(c,null,[x-e+Math.min(0,dx),y-h-20,e*2+Math.abs(dx),h+20],Math.round(h/7),'rgba(0,4,8,.4)',seed+1,1.57,h*.22,2.5);B(c,null,[x-e+Math.min(0,dx),y-h,e*2+Math.abs(dx),h],Math.round(h/12),o.touche||'rgba(120,190,176,.12)',seed+2,1.57,h*.16,2);
    for(let i=2;i<n;i+=3){const q=L[i],p=Rr[i];rect(c,q[0],q[1],p[0]-q[0],1.2,'rgba(0,4,8,.5)');c.fillStyle='rgba(0,4,8,.6)';c.fillRect(q[0]+e*.25,q[1]+5,2,2);c.fillRect(p[0]-e*.3,q[1]+5,2,2)}
    rect(c,x-e,y-h*.16,e*2+Math.abs(dx),h*.16,'rgba(60,140,120,.16)');c.restore();
    line(c,(o.lune>0?Rr:L),C.lis+(o.rim||'.42')+')',1.4);line(c,(o.lune>0?fl:L),C.lis+'.14)',1);return F}
  function cloche(c,px,py,s,a){c.save();c.translate(px,py);c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(0,6,34*s,5*s,0,0,TAU);c.fill();c.rotate(a);c.scale(s,s);c.translate(0,-24);
    const b=P('M-28 46C-22 36 -22 6 -9 1Q0 -3 9 1C22 6 22 36 28 46Z');c.fillStyle=lg(c,-26,0,26,0,[[0,'#241410'],[.45,'#5a3222'],[1,'#2a1a15']]);c.fill(b);B(c,b,[-28,0,56,46],22,'rgba(79,170,150,.34)',px,1.6,12,3);
    c.fillStyle='#0c0605';c.beginPath();c.ellipse(0,46,28,7,0,0,TAU);c.fill();c.strokeStyle='rgba(150,225,205,.5)';c.lineWidth=1.4;c.stroke(b);c.fillStyle='#1a0e0a';c.fillRect(-30,41,60,4);c.restore()}
  function pont(c){const r=rnd(17),Y0=PG+2;
    /* membrures restées debout au bord loin (plan moyen : plus petites, plus pâles, pied derrière le pont) */
    [[188,96,11,10,1],[262,54,10,6,1],[352,30,9,4,1],[594,26,9,-3,-1],[820,60,10,-8,-1],[886,112,12,-12,-1]].forEach(([x,h,e,dx,s],i)=>membrure(c,x,Y0+2,h,e,dx,s,40+i,{face:'#14323a',flanc:'#0a2028',lune:x<MX?1:-1,rim:'.5'}));
    /* bordé resté entre les membrures, à gauche et à droite */
    {const bord=(x0,x1,y0,y1,seed)=>{const F=pp([[x0,Y0+2],[x0,y0],[x1,y1],[x1,Y0+2]]);c.fillStyle='#0f2a31';c.fill(F);planches(c,F,[x0,Math.min(y0,y1),x1-x0,Y0+2-Math.min(y0,y1)],seed,{h:9,w:[26,60],hi:'120,190,176',lo:'0,6,10',a:.16});line(c,[[x0,y0],[x1,y1]],C.lis+'.4)',1.2)};
      bord(120,190,372,392,5);bord(194,262,398,408,6);bord(822,884,404,384,7)}
    /* ---- le pont : planches en fuite, une à une ---- */
    const bordLoin=[];{let x=XL-10;while(x<XR+10){const w=14+r()*22;bordLoin.push([x,Y0+(r()-.5)*5],[x+w,Y0+(r()-.5)*5]);x+=w+(r()<.14?5:0)}}
    const PP=pp([[XL-10,H+10],...bordLoin,[XR+10,H+10]]);
    c.fillStyle=lg(c,0,PG,0,H,[[0,'#27363a'],[.3,'#152127'],[1,'#05090d']]);c.fill(PP);
    c.save();c.clip(PP);
    for(let i=-22;i<=22;i++){const xb=V[0]+i*66,x0=fx(xb,PG-4),x1=fx(xb+66,PG-4),k=r();
      poly(c,[[x0,PG-4],[x1,PG-4],[xb+66,H],[xb,H]],'rgba('+(k<.5?'150,210,196':'0,4,8')+','+(.05+r()*.09)+')');
      /* abouts décalés, clous, fil du bois */
      for(let j=0;j<2;j++){const y=PG+10+r()*100,a=fx(xb,y),b=fx(xb+66,y);rect(c,a,y,b-a,1.3+(y-PG)*.012,'rgba(1,4,8,.7)');rect(c,a,y+1.6+(y-PG)*.012,b-a,.9,'rgba(170,236,216,.1)');c.fillStyle='rgba(1,4,8,.8)';c.fillRect(a+(b-a)*.2,y-4,1.6,1.6);c.fillRect(a+(b-a)*.75,y+5,1.6,1.6)}
      for(let j=0;j<4;j++){const y=PG+4+r()*108,a=fx(xb+10+r()*46,y);line(c,[[a,y],[a+(a-V[0])*.12,y+12+r()*14]],'rgba(1,4,8,.3)',.8)}}
    for(let i=-22;i<=23;i++){const xb=V[0]+i*66;line(c,[[fx(xb,PG-4),PG-4],[xb,H]],'rgba(1,4,8,.75)',1.8);line(c,[[fx(xb,PG-4)+1.2,PG-4],[xb+2.2,H]],'rgba(170,236,216,.09)',.9)}
    /* la lune sur le bois mouillé */
    c.globalCompositeOperation='screen';for(let i=0;i<150;i++){const y=PG+4+r()*r()*(H-PG),x=MX-14+(r()-.5)*(300+(y-PG)*2);c.strokeStyle=`rgba(130,230,206,${.08+r()*.28*(1-(y-PG)/140)})`;c.lineWidth=1+r()*1.6;c.beginPath();c.moveTo(x,y);c.lineTo(x+14+r()*50,y);c.stroke()}
    c.globalCompositeOperation='source-over';
    /* deux planches manquantes : l'eau noire dessous */
    for(const[i,y0,y1]of[[-5,PG-4,PG+26],[3,PG+30,PG+58]]){const xb=V[0]+i*66;poly(c,[[fx(xb,y0),y0],[fx(xb+66,y0),y0],[fx(xb+66,y1),y1],[fx(xb,y1),y1]],'#02070a');rect(c,fx(xb,y0),y0+3,fx(xb+66,y0)-fx(xb,y0),1,'rgba(150,225,205,.3)');rect(c,fx(xb,y1),y1,fx(xb+66,y1)-fx(xb,y1),2,'rgba(170,236,216,.2)')}
    c.restore();
    /* bord rompu : tranche claire des planches, liseré */
    c.strokeStyle=C.lis+'.5)';c.lineWidth=1.4;c.beginPath();bordLoin.forEach(([a,b],i)=>i%2?c.lineTo(a,b):c.moveTo(a,b));c.stroke();
    /* pics de récif qui percent le pont (mêmes places : 462 et 912), ombre de contact, écume figée au pied */
    [[462,5],[912,9]].forEach(([px,s])=>{const q=rnd(s),R=P(`M${px-46} 462L${px-34} 444L${px-18} 448L${px-6} 430L${px+10} 440L${px+24} 434L${px+36} 449L${px+48} 462Z`);
      c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(px,463,56,5,0,0,TAU);c.fill();c.fillStyle='#13303a';c.fill(R);
      c.fillStyle='rgba(150,220,200,.2)';c.fill(P(`M${px-34} 444L${px-18} 448L${px-22} 462L${px-40} 462Z`));c.fill(P(`M${px-6} 430L${px+10} 440L${px+4} 462L${px-10} 462Z`));c.fillStyle='rgba(0,10,16,.4)';c.fill(P(`M${px+10} 440L${px+24} 434L${px+36} 449L${px+48} 462L${px+16} 462Z`));
      c.strokeStyle=C.lis+'.5)';c.lineWidth=1.2;c.stroke(P(`M${px-34} 444L${px-18} 448L${px-6} 430L${px+10} 440L${px+24} 434L${px+36} 449`));
      for(let i=0;i<26;i++){c.fillStyle=`rgba(210,255,240,${.2+q()*.45})`;c.fillRect(px-50+q()*100,459+q()*6,2+q()*5,1.3)}});
    /* cloches tombées de la cale (mêmes places), posées avec leur ombre */
    cloche(c,132,446,.8,-1.2);cloche(c,34,448,.55,.5);cloche(c,868,450,.6,1.35);
    /* ---- premier plan : les grandes membrures proches, leurs courbes, le plat-bord rompu ; dans les ailes (LB.ailes), chaque groupe part au bord de l'écran ---- */
    c.save();c.translate(XL,0);
    membrure(c,14,H+6,404,34,44,1,61,{lune:1,rim:'.5',touche:'rgba(120,190,176,.1)'});
    membrure(c,74,H+6,318,26,30,1,62,{lune:1,face:'#12222a',rim:'.5'});
    membrure(c,120,470,150,18,14,1,63,{lune:1,face:'#17303a',rim:'.5'});
    c.restore();c.save();c.translate(AX,0);
    membrure(c,958,H+6,372,34,-36,-1,64,{lune:-1,rim:'.3'});
    c.restore();
    /* serre (longue pièce qui lie les membrures de gauche), à trois faces */
    c.save();c.translate(XL,0);poly(c,[[-12,398],[132,424],[130,438],[-12,416]],'#0a1218');poly(c,[[-12,392],[134,418],[132,424],[-12,398]],'#1c2c33');line(c,[[-12,392],[134,418]],C.lis+'.34)',1.2);c.restore();
    c.save();c.translate(AX,0);poly(c,[[866,440],[974,406],[974,424],[870,452]],'#0a1218');poly(c,[[864,434],[974,400],[974,406],[866,440]],'#1c2c33');line(c,[[864,434],[974,400]],C.lis+'.3)',1.2);c.restore();
    /* haubans restés pris en haut à gauche : enfléchures en contre-jour */
    c.save();c.translate(XL,0);{const A=[40,-6],Bq=[232,-6],Cq=[96,236];c.lineCap='round';for(let i=0;i<=6;i++){const u=i/6,x=A[0]+(Bq[0]-A[0])*u;line(c,[[x,-6],[Cq[0]+(u-.5)*14,Cq[1]]],'#04090c',2.2);line(c,[[x+.8,-6],[Cq[0]+(u-.5)*14+.8,Cq[1]]],C.lis+'.12)',.7)}
      for(let j=1;j<9;j++){const v=j/9,y=-6+(Cq[1]+6)*v,xa=A[0]+(Cq[0]-7-A[0])*v,xb=Bq[0]+(Cq[0]+7-Bq[0])*v;c.strokeStyle='#04090c';c.lineWidth=1.4;c.beginPath();c.moveTo(xa,y);c.quadraticCurveTo((xa+xb)/2,y+5,xb,y);c.stroke()}}c.restore();
    /* les coins proches : bordé arraché, noir */
    c.fillStyle='#04080c';c.save();c.translate(XL,0);c.fill(P('M0 546V468L58 490L74 462L96 504L190 518L214 546Z'));c.translate(XR-XL-W,0);c.fill(P('M960 546V454L918 484L902 458L884 512L792 528L772 546Z'));c.restore();
    c.strokeStyle=C.lis+'.16)';c.lineWidth=1.2;c.save();c.translate(XL,0);c.stroke(P('M0 468L58 490L74 462L96 504L190 518'));c.translate(XR-XL-W,0);c.stroke(P('M960 454L918 484L902 458L884 512L792 528'));c.restore()}
  /* ---- vie ---- */
  const nuage=(id,col,hi,lo,seed)=>spr(id,320,96,q=>{const r=rnd(seed),sh=new Path2D();for(let i=0;i<9;i++){const x=30+i*32+r()*14,rx=30+r()*26,ry=10+r()*14*Math.sin((i+.5)/9*Math.PI);sh.ellipse(x,62,rx,ry,0,0,TAU)}
    q.save();q.beginPath();q.rect(0,0,320,66);q.clip();q.fillStyle=col;q.fill(sh);q.clip(sh);B(q,null,[0,30,320,20],26,hi,3+seed,.05,40,3);B(q,null,[0,50,320,18],20,lo,4+seed,.05,46,5);q.restore();
    q.globalCompositeOperation='destination-out';q.fillStyle=lg(q,0,0,320,0,[[0,'rgba(0,0,0,1)'],[.18,'rgba(0,0,0,0)'],[.82,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);q.fillRect(0,0,320,96)});
  function vieCiel(c,t){const R=still(),tm=R?0:t,E=K.etoiles,q=rnd(77);
    for(let i=0;i<E.n;i++){const x=q()*(W+2*AX)-AX,y=q()*200,ff=E.f[0]+q()*(E.f[1]-E.f[0]);if(Math.hypot(x-MX,y-MY)<MR+8)continue;c.globalAlpha=.25+.6*Math.abs(Math.sin(tm*ff+i));c.fillStyle='#e8fff6';c.fillRect(x,y,1.8,1.8)}c.globalAlpha=1;
    if(!R){const Fz=K.filante,u=(tm%Fz.every)/Fz.dur;if(u<1){const n=Math.floor(tm/Fz.every),x=160+(n*197)%420,y=30+(n*53)%70;c.strokeStyle='rgba(232,255,246,'+(.7*Math.sin(Math.PI*u))+')';c.lineWidth=1.3;c.beginPath();c.moveTo(x+u*120,y+u*42);c.lineTo(x+u*120-30,y+u*42-10.5);c.stroke()}}
    const S2=[nuage('rn0','#0a3a44','rgba(190,255,232,.22)','rgba(0,10,16,.4)',1),nuage('rn1','#104650','rgba(190,255,232,.2)','rgba(0,10,16,.36)',5)];
    for(let i=0;i<K.nuages.length;i++){const [y,w,sp,a,k]=K.nuages[i],h=w*.3,span=W+2*AX+w*1.4,x=span-((i*span*.37+tm*sp)%span)-w*1.2-AX;c.globalAlpha=a;c.drawImage(S2[k],x,y-h*.6,w,h)}c.globalAlpha=1;
    if(!R){const O=K.oiseaux,tt=tm%O.every;if(tt<O.dur){const k=tt/O.dur,dir=Math.floor(tm/O.every)%2?1:-1,bx=dir>0?-40+k*(W+80):W+40-k*(W+80),by=O.y-40*Math.sin(k*Math.PI);c.strokeStyle='#062a32';c.lineWidth=1.4;c.lineCap='round';
      for(let i=0;i<O.n;i++){const x=bx-dir*(i*13+(i%2)*5),y=by+((i*7)%11-5)*1.6+Math.sin(tm*1.3+i)*2,z=O.size*(.8+(i%3)*.15),a=.25+.5*Math.sin(tm*O.flap+i*1.7);c.beginPath();c.moveTo(x-z,y-z*a);c.quadraticCurveTo(x-z*.4,y-z*.1,x,y);c.quadraticCurveTo(x+z*.4,y-z*.1,x+z,y-z*a);c.stroke()}}}}
  function vieMer(c,t){const R=still(),tm=R?0:t,Hl=K.houle;c.lineCap='round';
    /* crêtes de houle : elles naissent à l'horizon et viennent vers nous en s'allongeant */
    for(let i=0;i<Hl.n;i++){const u=((i/Hl.n+tm*Hl.v/Hl.n)%1),d=u*u,y=HZ+3+d*40,a=Math.sin(Math.PI*u)*.34;for(let j=0;j<5;j++){const x=((j*233+i*97)%(1040+2*AX))-40-AX+Math.sin(tm*.3+i+j)*8,l=10+d*70;c.strokeStyle='rgba(190,246,228,'+a+')';c.lineWidth=.8+d*1.4;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+l/2,y-1.5-d*3,x+l,y);c.stroke()}}
    {const Rf=K.reflet,q=rnd(63);for(let i=0;i<Rf.n;i++){const d=q(),y=HZ+2+d*d*42,w=Rf.w[0]+d*(Rf.w[1]-Rf.w[0]),x=Rf.x+(q()-.5)*w+Math.sin(tm*1.7+i)*5,l=5+d*24;c.strokeStyle='rgba(214,255,238,'+(.25+.4*Math.abs(Math.sin(tm*Rf.f+i*1.3)))+')';c.lineWidth=.9+d*1.2;c.beginPath();c.moveTo(x,y);c.lineTo(x+l,y);c.stroke()}}
    /* écume au pied des récifs, épaves qui flottent */
    {const s=puff('214,255,244');K.ecume.forEach(([px,w],i)=>{const k=(tm*K.ecumeF+i*.27)%1,a=.55*Math.sin(Math.PI*k),rx=w*(.5+.6*k);c.globalAlpha=a;c.drawImage(s,px-rx,398-5,rx*2,10)});c.globalAlpha=1}
    for(const[x,y,a,l]of K.flots){const dy=Math.sin(tm*K.flot.v+x*.03)*K.flot.a;c.save();c.translate(x,y+dy);c.rotate(a+Math.sin(tm*K.flot.v+x)*.04);rect(c,-l/2,-2,l,4,'#082028');rect(c,-l/2,-2,l,1,'rgba(176,244,220,.35)');c.restore()}
    brumes(c,K.brume,puff('160,225,208'),tm)}
  const voile=()=>spr('rvoile',64,84,c=>{const F=P('M2 2L58 10L50 30L60 44L42 50L48 70L28 60L20 80L12 56L2 60Z');c.fillStyle='#12262d';c.fill(F);c.save();c.clip(F);rect(c,0,0,20,84,'rgba(0,0,0,.3)');B(c,null,[0,0,64,84],16,'rgba(150,220,200,.12)',5,1.3,30,3);
    for(const y of[22,44])rect(c,0,y,64,1,'rgba(0,4,8,.4)');c.restore();c.strokeStyle='rgba(176,244,220,.34)';c.lineWidth=1.2;c.stroke(P('M2 2L58 10L50 30L60 44'))});
  function vieAvant(c,t){const R=still(),tm=R?0:t;
    /* lambeau de voile pris dans la membrure de gauche, cordages pendus */
    {const Vl=K.voile,s=voile(),sw=Math.sin(tm*Vl.f)*Vl.amp,sw2=Math.sin(tm*Vl.f*1.7+1)*Vl.amp*.4;c.save();c.translate(Vl.x+XL,Vl.y);c.transform(1,sw2*.01,(sw+sw2)/84,1,0,0);c.drawImage(s,0,0,64,84);c.restore()}
    c.lineCap='round';for(const[x0,y,l,per,am]of K.cordes){const x=x0+(x0<W/2?XL:AX),a=Math.sin(tm*TAU/per+x0)*am,ex=x-Math.sin(a)*l,ey=y+Math.cos(a)*l;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-Math.sin(a)*l*.4,y+l*.55,ex,ey);c.strokeStyle='#04080c';c.lineWidth=3.4;c.stroke();c.strokeStyle='rgba(120,160,150,.4)';c.lineWidth=1;c.stroke();
      c.fillStyle='#04080c';c.beginPath();c.arc(ex,ey+3,4,0,TAU);c.fill()}
    /* la vague qui tape le bord du pont : une gerbe pâle, de temps en temps */
    if(!R){const Gb=K.gerbe,n=Math.floor(tm/Gb.every),u=(tm%Gb.every)/Gb.dur;if(u<1){const x0=Gb.xs[n%Gb.xs.length],q=rnd(n+3);c.fillStyle='#e0fff4';for(let i=0;i<Gb.n;i++){const vx=(q()-.5)*60,vy=24+q()*34,x=x0+vx*u,y=PG-vy*4*u*(1-u)*1.1;c.globalAlpha=(1-u)*.8;c.fillRect(x,y,2+q()*2,2+q()*2)}
      c.globalAlpha=.5*Math.sin(Math.PI*u);c.drawImage(puff('214,255,244'),x0-50,PG-8,100,14);c.globalAlpha=1}}}
  /* le décor entier, dans le repère de la maquette (le jeu a déjà posé son décalage) */
  function decor(c,t){put(c,'r-ciel',ciel,0,HZ+4);vieCiel(c,t);put(c,'r-mer',x=>mer(x,true),150,PG+8);vieMer(c,t);put(c,'r-pont',pont,0,H+12);vieAvant(c,t)}
  return{decor,lointain}})();
return{T,SALLE,CALE:CALE_D,RECIFS};
})();
