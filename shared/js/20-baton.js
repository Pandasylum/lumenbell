/* ---------- LB.baton : le métal du bâton du Veilleur, forgé (Kevin, 28 déc. 2026 : « penser à refaire la dorure du baton ») ----------
   Crosse, feuilles, bagues, talon, toit, socle et clochette de la lanterne, dans la dorure commune (LB.laiton) : des pans martelés, une tranche, des bords au jour cassés. Plus de dégradé lisse ni de reflet continu.
   Le Veilleur est dessiné à chaque image : chaque pièce est calculée une fois, puis rangée en quelques tracés, un par ton. Net à toute taille, aucun calque.
   Repère : celui de 20-watcher.js (la lumière en 0,0, la hampe vers le bas). Le jour vient de la lanterne : le dedans de la crosse est clair, son dos est dans la nuit.
   .crosse(c,lp) la crosse et ses feuilles, lp la lampe (0 à 1) ; .fut(c,L) les bagues et le talon d'une hampe longue de L ; .toit(c), .cloche(c) : la monture de la lanterne et sa clochette.
   .tour(c,f,w) : pendant un demi-tour, la pièce et son miroir se relaient (w : 0 à 1). */
LB.baton=(()=>{const TONS=['#24130f','#53331f','#865a2d','#b98542','#dcab5c','#ffe9b0'],cl=v=>v<0?0:v>1?1:v,lp=(a,b,u)=>a+(b-a)*u,
  bruit=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
let LA=null;const or=()=>LA||(LA=LB.laiton.de(TONS)),T=v=>or().T('laiton',Math.round(cl(v)*10)/10);
/* note un dessin : un tracé par couleur, dans l'ordre où elles arrivent ; rejoue : le repasse */
const note=f=>{const M=new Map();let p=new Path2D();const pose=(k,o)=>{let m=M.get(k);if(!m)M.set(k,m=Object.assign({p:new Path2D()},o));m.p.addPath(p)};
  const c={save(){},restore(){},beginPath(){p=new Path2D()},moveTo(x,y){p.moveTo(x,y)},lineTo(x,y){p.lineTo(x,y)},closePath(){p.closePath()},quadraticCurveTo(a,b,x,y){p.quadraticCurveTo(a,b,x,y)},arc(...a){p.arc(...a)},
    fill(q){if(q)p=new Path2D(q);pose('f'+c.fillStyle,{f:c.fillStyle})},stroke(q){if(q)p=new Path2D(q);pose('s'+c.strokeStyle+c.lineWidth,{s:c.strokeStyle,l:c.lineWidth})}};f(c);return[...M.values()]},
 rejoue=(c,L)=>{c.lineCap='butt';c.lineJoin='round';for(const o of L)if(o.f){c.fillStyle=o.f;c.fill(o.p)}else{c.strokeStyle=o.s;c.lineWidth=o.l;c.stroke(o.p)}};
const F={},fait=(k,f)=>F[k]||(F[k]=note(f)),plein=(c,v,d)=>{c.fillStyle=T(v);c.fill(d)};
/* ---- la crosse : une barre forgée, quatre pans dans la longueur, martelée ; elle s'affine vers le crochet, dont le bout est aplati ---- */
const ARC=(()=>{const P=[[0,54.5],[0,52.2]],B=[[0,50,0,37,-20,34,-20.6,10],[-20.6,10,-21,-14,-15,-33,-2.4,-35.4],[-2.4,-35.4,3,-36,4.4,-32,1.4,-30.6]];
  B.forEach((b,j)=>{const n=[15,16,6][j];for(let i=j?1:0;i<=n;i++){const u=i/n,v=1-u,q=k=>v*v*v*b[k]+3*v*v*u*b[k+2]+3*v*u*u*b[k+4]+u*u*u*b[k+6];P.push([q(0),q(1)])}});
  const n=P.length-1;return P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)],x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1,t=i/n;/* le dedans (vers la lanterne) est à droite du chemin */return{x:p[0],y:p[1],nx:-y/l,ny:x/l,t,h:t<.82?lp(2.35,1.95,t/.82):lp(1.95,1.6,(t-.82)/.18)+.5*Math.sin(Math.PI*cl((t-.86)/.14))+1.8*Math.pow(cl((p[1]-39)/14),1.5)*(p[0]>-6?1:0)}})})(),
 A=(i,k,g)=>{const a=ARC[i],q=a.h*k+(g||0)*Math.sign(k);return[a.x+a.nx*q,a.y+a.ny*q]},
 /* une bande de la barre, de k0 à k1 en travers ; les pans voisins du même ton ne font qu'une forme */
 bande=(c,k0,k1,ton,g,de,a)=>{const z=a||ARC.length-1,C=i=>{const v=ton(ARC[i],i);return v==null?null:T(v)};for(let i=de||0;i<z;){const v=C(i);let j=i+1;while(j<z&&C(j)===v)j++;
   if(v){c.fillStyle=v;c.beginPath();for(let k=i;k<=j;k++)c[k>i?'lineTo':'moveTo'](...A(k,k0,g));for(let k=j;k>=i;k--)c.lineTo(...A(k,k1,g));c.closePath();c.fill()}i=j}},
 coup=(i,s)=>bruit(Math.floor(i/2.6+s),s)-.5,
 /* racine, pointe, flanc du dehors, flanc du dedans */FEU=[[-20.1,20,-27.4,7,-28,18,-21.6,11],[-20.4,-6,-26,-20,-29,-10,-20.4,-15],[-10.3,36,-25,33,-20,41,-17,29.6],[-11.6,-30,-9,-42.6,-17,-37.4,-7,-36.4]];
const q2=(a,b,d,u)=>{const v=1-u;return v*v*a+2*v*u*b+u*u*d};
const crosse=note_=>{const c=note_;
  bande(c,-1,1,()=>.03,.42);bande(c,-1,1,()=>.5,0,1);
  bande(c,-1,-.42,(a,i)=>.2*Math.round((.26+.34*Math.max(0,-a.nx*-.35+a.ny*.94)+.12*coup(i,3))*5),0,1);   /* le dos : la lune ne le touche qu'en haut */
  bande(c,-.42,.3,(a,i)=>.56+.22*coup(i,5),0,1);
  bande(c,.3,1,(a,i)=>.68+.16*coup(i,7),0,1);
  /* le pied, dans la même note : il coiffe la barre, qui s'arrête juste au-dessus */collier(c,53,3.6,4.3,-1)},
 jour=c=>{bande(c,.42,1,(a,i)=>bruit(Math.floor(i/1.9),11)<.3?null:.86+.14*bruit(i>>1,13),0,1);   /* le bord que la lanterne éclaire, rongé */
  bande(c,-.42,-.2,(a,i)=>bruit(Math.floor(i/2.3),17)<.62?null:.78,0,1)},
 feuilles=c=>{for(const [x,y,X,Y,a,b,d,e] of FEU){const m=(a+d)/2,n=(b+e)/2,D=`M${x} ${y}Q${a} ${b} ${X} ${Y}Q${d} ${e} ${x} ${y}Z`;c.strokeStyle=T(.12);c.lineWidth=1.2;c.stroke(D);c.fillStyle=T(.72);c.fill(D);
    /* pliée sur sa nervure : un versant dans l'ombre, l'autre au jour */plein(c,.5,`M${x} ${y}Q${a} ${b} ${X} ${Y}Q${m} ${n} ${x} ${y}Z`)}
  for(const [x,y,X,Y,a,b,d,e] of FEU){const m=(a+d)/2,n=(b+e)/2,tr=(p,q,k0,k1,v,l)=>{c.strokeStyle=T(v);c.lineWidth=l;c.beginPath();for(let i=0;i<=5;i++){const u=lp(k0,k1,i/5);c[i?'lineTo':'moveTo'](q2(x,p,X,u),q2(y,q,Y,u))}c.stroke()};
    tr(m,n,.12,.86,.1,.6);tr(d,e,.3,.62,.92,.7);tr(d,e,.7,.92,.92,.7)}},
 /* la feuille est soudée sous un lien qui serre la crosse */liens=c=>{for(const [x,y] of FEU){let k=0;ARC.forEach((p,i)=>{if(Math.hypot(p.x-x,p.y-y)<Math.hypot(ARC[k].x-x,ARC[k].y-y))k=i});k=Math.min(k,ARC.length-3);const n=(u,v,g)=>bande(c,u,v,()=>g,0,k,k+2);n(-1.3,1.3,.2);const L=(u,v,g)=>{const a=ARC[k],b=ARC[k+2],P=(q,w)=>{const x=lp(a.x,b.x,q),y=lp(a.y,b.y,q),m=lp(a.nx,b.nx,q),z=lp(a.ny,b.ny,q),h=a.h*w;return[x+m*h,y+z*h]};c.fillStyle=T(g);c.beginPath();c.moveTo(...P(.1,u));c.lineTo(...P(.8,u));c.lineTo(...P(.8,v));c.lineTo(...P(.1,v));c.closePath();c.fill()};L(-1.22,-.4,.4);L(-.4,.4,.7);L(.4,1.22,.9)}};
/* ---- un collier forgé : cinq pans autour de la hampe, un bord au jour, son ombre dessous ---- */
const PANS=[[-1,-.72,.2],[-.72,-.2,.4],[-.2,.42,.7],[.42,.8,.5],[.8,1,.24]],
 /* m : -1, le jour de l'autre côté */collier=(c,y,h,w,m)=>{m=m||1;const r=(a,b,y0,y1,v)=>{c.fillStyle=T(v);c.beginPath();c.moveTo(a,y0);c.lineTo(b,y0);c.lineTo(b,y1);c.lineTo(a,y1);c.closePath();c.fill()};r(-w-.3,w+.3,y-.35,y+h+.55,.03);
  for(const [a,b,v] of PANS)r(a*w*m,b*w*m+.04*m,y,y+h*.8,v);r(-.12*w*m,.5*w*m,y,y+h*.3,.95)},
 /* la goupille du pied, posée avec les liens : par-dessus la barre */goupille=c=>{plein(c,.2,'M-1.1 48.9L.2 48.4L1.4 49.2L1.3 50.6L0 51.2L-1.2 50.4Z');plein(c,.7,'M-.8 49L.2 48.7L.9 49.3L.7 50.2L-.2 50.5L-.9 50Z')},
 FU=new Map(),fut=(c,L)=>{const k=Math.round(L*4);let f=FU.get(k);if(!f){if(FU.size>60)FU.clear();const l=k/4;FU.set(k,f=note(q=>{if(l>112)collier(q,l-47,3,4);collier(q,l-12,3,3.8);
   /* le talon : une pointe à trois pans, usée au bout */plein(q,.03,`M-3.8 ${l-9}H3.8L2.7 ${l-2.8}L0 ${l+2}L-2.7 ${l-2.8}Z`);plein(q,.24,`M-3.4 ${l-9}H-1L-.6 ${l-2.6}L0 ${l+1.6}L-2.4 ${l-3}Z`);plein(q,.58,`M-1 ${l-9}H1.6L1 ${l-3}L0 ${l+1.6}L-.6 ${l-2.6}Z`);plein(q,.4,`M1.6 ${l-9}H3.4L2.4 ${l-3}L0 ${l+1.6}L1 ${l-3}Z`);plein(q,.95,`M.3 ${l-9}H1.5L1.2 ${l-5.6}H.5Z`)}))}rejoue(c,f)};
/* ---- la monture : un toit à pans, un faîte martelé, un socle ; mêmes contours qu'avant ---- */
const toit=c=>{plein(c,.03,'M-14.4 -8.3Q-9 -11.6 -6.8 -17.2Q-3.4 -20.6 -2 -26.2H2Q3.4 -20.6 6.8 -17.2Q9 -11.6 14.4 -8.3Q0 -5 -14.4 -8.3ZM-11 11.2Q0 14.2 11 11.2L8.3 16.7Q0 19.2 -8.3 16.7Z');
  plein(c,.2,'M-14 -8.6Q-8.6 -11.6 -6.2 -17.4H-2.4Q-3.4 -11 -5 -7Q-10 -7.4 -14 -8.6ZM-6.8 -17Q-3 -20.6 -1.6 -26H-.5Q-1 -20 -2.6 -16.2ZM-10.6 11.4Q-7 12.5 -3.8 12.9L-3 17.4Q-6 17.2 -8 16.4Z');
  plein(c,.6,'M-2.4 -17.4H2.6Q3.6 -12 5 -7.2Q0 -6.6 -5 -7Q-3.4 -11 -2.4 -17.4ZM-.5 -26H1Q1.4 -20 2.4 -16.2Q0 -15.7 -2.6 -16.2Q-1 -20 -.5 -26ZM-3.8 12.9Q0 13.2 3.8 12.9L3 17.4Q0 17.8 -3 17.4Z');
  plein(c,.44,'M2.6 -17.4H6.2Q8.6 -11.6 14 -8.6Q9.6 -7.4 5 -7.2Q3.6 -12 2.6 -17.4ZM1 -26H1.6Q3 -20.6 6.8 -17Q4.6 -16.4 2.4 -16.2Q1.4 -20 1 -26ZM3.8 12.9Q7 12.5 10.6 11.4L8 16.4Q6 17.2 3 17.4Z');
  /* arêtes au jour, courtes ; coups de marteau */c.strokeStyle=T(.86);c.lineWidth=.7;c.beginPath();for(const [a,b,x,y] of[[2.7,-16.6,3.4,-12.8],[4.1,-10.4,4.8,-8],[1.05,-25,1.5,-20.6],[3.7,13.4,3.3,15.8]]){c.moveTo(a,b);c.lineTo(x,y)}c.stroke();
  plein(c,.5,'M-1.6 -14.6L.8 -15L1 -12.6L-1.2 -12.2ZM.6 -10.6L2.8 -10.8L3.2 -8.6L1 -8.4Z');plein(c,.3,'M7 -13L8.2 -11.6L7.2 -10.4L6 -11.8ZM8.6 -10.4L10.6 -9.2L9 -8.6Z');
  /* les rebords : la dorure commune */const O=or(),b=(P,sd)=>O.filet(c,P,2,.6,null,{sd});b([[-14,-8.6],[-7,-7.2],[0,-6.9],[7,-7.2],[14,-8.6]],4);b([[-6.7,-17],[0,-15.9],[6.7,-17]],9);b([[-10.6,11.5],[-5,12.8],[0,13.1],[5,12.8],[10.6,11.5]],6);
  /* le faîte et l'anneau où passe le crochet */O.clous(c,[[0,-26.6]],.56,2.4);const an=(v,l,a,z)=>{c.strokeStyle=T(v);c.lineWidth=l;c.beginPath();c.arc(0,-30.6,2.8,a,z);c.stroke()};an(.03,2.1,0,6.29);an(.6,1.4,0,6.29);an(.92,.6,-2.5,-1.7);an(.92,.6,-.9,-.1);
  plein(c,.24,'M-3 17.4H3L1.4 20.4H-1.4Z')},
 cloche=c=>{plein(c,.03,'M-4.2 10C-4 1.2 4 1.2 4.2 10L6.5 13.3H-6.5Z');plein(c,.6,'M-3.8 10C-3.6 1.6 3.6 1.6 3.8 10L6 12.8H-6Z');plein(c,.22,'M-3.8 10C-3.7 6 -2.4 4 -1.4 3.8Q-2.2 7 -2.2 10L-3.4 12.8H-6Z');plein(c,.36,'M3.8 10C3.7 6 2.6 4.2 1.8 3.9Q2.5 7 2.5 10L4 12.8H6Z');
  plein(c,.92,'M.2 4.6L1.1 4.8L1.4 7.2L.5 7.2ZM.6 8L1.5 8L1.6 9.4L.7 9.4ZM-.4 11.4H2.6L3 12.4H-.4Z');c.strokeStyle=T(.12);c.lineWidth=.7;c.beginPath();c.moveTo(-3.9,10);c.lineTo(3.9,10);c.stroke()};
return{crosse(c,l){rejoue(c,fait('crosse',crosse));const a=c.globalAlpha;c.globalAlpha=a*(.35+.65*(l==null?1:cl(l)));rejoue(c,fait('jour',jour));c.globalAlpha=a;rejoue(c,fait('feuilles',feuilles));rejoue(c,fait('liens',q=>{liens(q);goupille(q)}))},
 fut,toit:c=>rejoue(c,fait('toit',toit)),cloche:c=>rejoue(c,fait('cloche',cloche)),
 tour(c,f,w){f();if(w>.004){c.save();c.globalAlpha*=w;c.scale(-1,1);f();c.restore()}}}})();
