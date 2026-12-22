/* Planche « décors vivants du C2 » (19 décembre 2026) : les trois décors du Chapitre II recomposés selon la méthode des décors du C1
   (docs/decisions/2026-12-18-decors-c1-vivants.md) : chaque scène pensée comme un tableau (premier plan, plan moyen, lointain), un point de fuite par scène,
   toute masse à trois faces (dessus, face, flanc tourné vers le point de fuite), pierre et bois à assises, pièce par pièce, pieds posés (socle, ombre de contact),
   plans séparés par la brume, tout le fixe cuit en calques, vie = peu de pièces froides et lentes. Une seule lumière chaude : la lanterne du Veilleur.
   Rien ici ne touche au combat : mêmes places, mêmes repères (GY, trappe, treuil, brèche, tour), mêmes effets d'eau.
   DEC_T : tous les réglages de la vie (périodes en s, amplitudes en px). Mouvement réduit : horloge à 0, chutes et vols coupés. */
const DEC=(()=>{
let on=true;
const TAU=Math.PI*2,rnd=LB.fx.rnd,B=LB.da.brush,P=d=>new Path2D(d);
const still=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const lg=(c,x0,y0,x1,y1,st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(s=>g.addColorStop(s[0],s[1]));return g};
const rect=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
const pp=p=>{const t=new Path2D();p.forEach((q,i)=>i?t.lineTo(q[0],q[1]):t.moveTo(q[0],q[1]));t.closePath();return t};
const poly=(c,p,col)=>{c.fillStyle=col;c.fill(pp(p))};
const line=(c,p,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()};
/* calques : un par nom, refait si l'échelle du canvas change ; dessiné en repère logique */
const L={};
/* (y0..y1) : rangées utiles ; (x0..x1) : colonnes utiles (un calque de coin ne recopie pas tout l'écran) */
function layer(id,fn,y0,y1,x0,x1){const k=SC,e=L[id];if(e&&e.k===k)return e.c;y0=y0||0;y1=y1||H;x0=Math.floor((x0||0)*k)/k;x1=x1||W;const c=LB.cacheLayer(x1-x0,y1,q=>{q.translate(-x0,0);fn(q)},{k,y0});L[id]={k,c,y0,x0};return c}
function put(c,id,fn,y0,y1,x0,x1){const e=layer(id,fn,y0,y1,x0,x1),o=L[id];c.drawImage(e,o.x0,Math.floor(o.y0*o.k)/o.k,e.width/o.k,e.height/o.k)}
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
function brumes(c,list,sp,t){for(let i=0;i<list.length;i++){const [y,w,v,a]=list[i],span=W+w*1.4,x=((i*span*.37+t*v)%span+span)%span-w*1.2;c.globalAlpha=a;c.drawImage(sp,x,y-w*.11,w,w*.22)}c.globalAlpha=1}
/* chaîne pendue qui balance : maillons alternés, sombre + filet */
function chaineP(c,x,y,len,ang,col,hi,s){c.save();c.translate(x,y);c.rotate(ang);c.lineCap='round';const n=Math.round(len/(s*2.2));
  for(let i=0;i<n;i++){const yy=i*s*2.2+s;c.strokeStyle=col;c.lineWidth=s*.55;c.beginPath();if(i%2)c.ellipse(0,yy,s*.28,s*1.25,0,0,TAU);else c.ellipse(0,yy,s*.8,s*1.25,0,0,TAU);c.stroke();
    if(!(i%2)){c.strokeStyle=hi;c.lineWidth=s*.22;c.beginPath();c.ellipse(.4,yy,s*.8,s*1.25,0,-1.2,.3);c.stroke()}}
  c.restore();return[x-Math.sin(ang)*len,y+Math.cos(ang)*len]}
const T={};
