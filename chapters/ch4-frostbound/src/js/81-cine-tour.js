/* ---------- CI : ce que les films partagent (planche docs/planches/c4-cines-da.html) ----------
   Pièces : piece(nom, recette, plans) ; Q.nom cuit la pièce à son premier usage. plan(p) rend les pièces dont le film n'a plus besoin et cuit celles qui manquent au plan p.
   tout(L) : avant le film, sous un écran calme, les pièces de tous ses plans, une par yield (LB.prep) : rien ne se cuit pendant qu'il joue (docs/decisions/2026-12-30-premier-lancement.md). prepare(p) en cuit une seule et rend vrai tant qu'il en reste.
   E : les pièces des films sont composées une fois pour toutes sur 1300 unités (960 et deux ailes de 170), quel que soit l'écran ; celles de la terrasse gardent la largeur de l'écran (K4.E).
   Finesse : kM(m, z), jamais plus que l'image du film ne montre (LB.CINE_T.kCoarse sur téléphone), z étant l'agrandissement du plan. */
const CI=(()=>{
const {R,T,V,TAU,cl,ez,lp,rn,lg,poly,lisse,ligne,brise,forme,rangs,neige,glacon,glacons,cristal,voile}=K4,E=170,B4=K4.B,D=LB.da,FX=LB.fx;
const papier=['#13294c','#2f5076','#6189a5','#a5c4cd','#dfe8de','#fdf9e8'];
Object.assign(R,{papier,encre:['#03060f','#0c1830','#1d3a63','#4b7196'],cuir3:['#150f1e','#3a2430','#6a4242','#a9786a','#e3c4a8'],verre:['#0d2c58','#1c5488','#3a86b4','#78bcd4','#bfe8ea','#f8fff4'],main:['#132338','#33586f','#6a92a4','#a6c8d0','#e4f2ea'],
  cendre:['#101118','#25262f','#454550','#6f6e78','#a3a2a8','#d5d6d8','#f2f3f1'],suie:['#0b0a0d','#1a171b','#322b2e','#544a4a','#82746e','#b5a89e'],loin5:['#34353f','#50505a','#74727a','#9b979a','#c0bab6','#e6e0d6']});
const kM=(m,z)=>Math.min(m,(LB.coarse?LB.CINE_T.kCoarse:LB.dpr)*(z||1.1)),sg=(t,a,b)=>ez((t-a)/(b-a));
/* cadre : z, x, y sont des pistes (CT4) ; jamais au-delà du dessin (les ailes de l'écran comprises) ; mouvements réduits : le plan entier, immobile */
const cadre=(c,{z:Z,x:X,y:Y},t)=>{let z=Z(t),x=X(t),y=Y(t);const w=480/z,h=270/z;z=LB.motion.reduced()?1:z;D.cam(c,z,z<=1?480:Math.max(w,Math.min(960-w,x)),z<=1?270:Math.max(h,Math.min(540-h,y)))};
/* rafale : la neige du sol file au ras du cadre ; a : force, v : couleur */
/* un grand calque dont l'écran ne montre qu'une part : ne recopier que celle-là (ailes du téléphone comprises) */
const coupe=(c,I,x,y,w,h)=>{const M=c.getTransform();if(M.b||M.c)return c.drawImage(I,x,y,w,h);const k=c.canvas.width/960,p=I.width/w,q=I.height/h,X=v=>(v*k-M.e)/M.a,Y=v=>(v*k-M.f)/M.d,x0=Math.max(0,Math.floor((X(-E)-x)*p)-1),x1=Math.min(I.width,Math.ceil((X(960+E)-x)*p)+1),y0=Math.max(0,Math.floor((Y(0)-y)*q)-1),y1=Math.min(I.height,Math.ceil((Y(540)-y)*q)+1);if(x1>x0&&y1>y0)c.drawImage(I,x0,y0,x1-x0,y1-y0,x+x0/p,y+y0/q,(x1-x0)/p,(y1-y0)/q)};
const rafale=(c,t,a,y0,h,g)=>{if(a<=.02)return;const r=rn(g||91);for(let j=0;j<2;j++){c.fillStyle=j?'rgba(250,255,250,'+.75*a+')':'rgba(176,212,228,'+.6*a+')';c.beginPath();for(let i=0;i<26;i++){const v=330+r()*420,x=((r()*1500+t*v)%1500)-270,y=y0+r()*h+Math.sin(t*2+i)*5,l=26+r()*70,w=.8+r()*1.8;c.moveTo(x,y);c.quadraticCurveTo(x-l*.4,y-w*2,x-l,y+3);c.quadraticCurveTo(x-l*.4,y+w,x,y)}c.fill()}};
/* bosse : de 0 à 0 depuis a, en d secondes, 1 au milieu */
const bosse4=(t,a,d)=>Math.sin(Math.PI*avancee(t,a,d));
const REC={},Q={};let C={};
const rend=k=>{[].concat(C[k]).forEach(LB.mem.zero);delete C[k]};
LB.mem.set('cine',{uses:['intro','outro'],free(){Object.keys(C).forEach(rend)}});
const piece=(nom,f,plans)=>{REC[nom]={f,plans};Object.defineProperty(Q,nom,{get(){LB.mem.use('cine');return C[nom]||(C[nom]=f())}})};
const prepare=p=>{for(const k in REC)if(!C[k]&&REC[k].plans.includes(p)){void Q[k];return true}return false};
/* la salle des archives et le Scribe viennent de la phase III (P3.SALLE) : gardés le temps des plans qui les montrent */
const plan=p=>{for(const k in C)if(!REC[k].plans.some(q=>q[0]===p[0]&&q>=p))rend(k);while(prepare(p));if(p==='i2'||p==='o1')while(P3.SALLE.prepare(p==='o1'));else if(p!=='i1')P3.SALLE.vide()};
const tout=function*(L){for(const p of L){while(prepare(p))yield;if(p==='i2'||p==='o1')while(P3.SALLE.prepare(p==='o1'))yield}};
/* une ouverture creusée dans un fût : claveaux en relief, épaisseur du mur vue du côté qui prend la lune, le noir au fond, l'appui et sa neige. x, y pied, w demi-largeur, h hauteur, ep épaisseur ; dedans(c, B) peint le fond */
function ouvre4(c,x,y,w,h,ep,q,dedans){const {arc,creux,chemin,css,ramp}=LB.vol,p=(X,Y,Z)=>{const v=y-Y;return[x+X*(1-Z/160)+Z*.42,v+(-60-v)*Z/300]},e=w*.42+1,A=arc(0,0,w,h,6),E=arc(0,-.6,w+e,h+e*1.25+.6,6),r=rn(x*7+h*3|0),n=A.length,K=(a,b,u)=>[lp(a[0],b[0],u),lp(a[1],b[1],u)];
  poly(c,E.map(([X,Y])=>p(X-1.3,Y-1.2,0)),'rgba(3,9,30,.5)');poly(c,E.map(q=>p(...q,0)),T('pierre',.04));
  for(let i=0;i<n-1;i++){const m=i===0||i===n-2?Math.max(3,Math.round(h/9)):1;for(let j=0;j<m;j++){const t=q+(i<n/2?-.06:.14)+(r()-.5)*.12,a=K(E[i],E[i+1],(j+.06)/m),b=K(E[i],E[i+1],(j+.94)/m),d=K(A[i],A[i+1],(j+.94)/m),g=K(A[i],A[i+1],(j+.06)/m);poly(c,[a,b,d,g].map(k=>p(...k,-.6)),T('pierre',t));ligne(c,[p(...a,-.6),p(...b,-.6)],T('pierre',t+.26,.8),.5)}}
  creux(c,p,A,ep,-.6,(c,B)=>{c.fillStyle=T('pierre',.02);c.fill(B);if(dedans)dedans(c,B,p);const a=p(0,h,ep),b=p(0,h*.45,ep),g=c.createLinearGradient(0,a[1],0,b[1]);g.addColorStop(0,'rgba(2,7,24,.85)');g.addColorStop(1,'rgba(2,7,24,0)');c.fillStyle=g;c.fill(B)},(nx,ny)=>[T('pierre',q+.3-.2*Math.abs(ny)),T('pierre',q+.02),T('pierre',q+.4,.7)]);
  for(let j=1;j<h*.6/6;j++)ligne(c,[p(-w,j*6,-.6),p(-w,j*6,ep)],T('pierre',.05,.7),.5);
  const s0=p(-w-e-.6,0,-2),s1=p(w+e+.6,0,-2),k=Math.max(1.6,w*.28);poly(c,[s0,s1,[s1[0],s1[1]+k],[s0[0],s0[1]+k]],T('pierre',q+.2));poly(c,[[s0[0]+1,s0[1]+k],[s1[0],s1[1]+k],[s1[0]-1,s1[1]+k*2.2],[s0[0]+2,s0[1]+k*2.2]],'rgba(3,9,30,.5)');neige(c,s0[0],s1[0],s0[1]+.4,k*1.1,h+x|0,1)}
/* un contrefort de face : fruit, assises, flanc du côté de la lune, glacis enneigé, et l'ombre qu'il couche sur le fût */
function contref4(c,x,w,y0,y1,sd){const r=rn(sd),d=w*.42,W=y=>1+(y0-y1?(y-y1)/(y0-y1):0)*.22,X=(u,y)=>x+u*w*W(y);poly(c,[[X(-.5,y1),y1-3],[X(-.5,y0),y0],[X(-.5,y0)-w*.7,y0],[X(-.5,y1)-w*.45,y1+4]],'rgba(3,9,30,.5)');
  for(let y=y0;y>y1+.5;){const h=Math.min(8+2*r(),y-y1),a=y-h+.5,b=y-.2,m=r()<.5?.42:.6,q=.2+.1*r();for(const [u0,u1] of [[-.5,m-.5],[m-.5,.5]]){const t=q+.08*r();poly(c,[[X(u0,b)+.3,b],[X(u0,a)+.3,a],[X(u1,a)-.3,a],[X(u1,b)-.3,b]],T('pierre',t));ligne(c,[[X(u0,a)+.4,a],[X(u1,a)-.4,a]],T('pierre',t+.2,.7),.5)}poly(c,[[X(.5,b),b],[X(.5,a),a],[X(.5,a)+d,a-.6],[X(.5,b)+d,b-.6]],T('pierre',.62+.14*r()));y-=h}
  poly(c,[[X(-.6,y1),y1+1.6],[X(-.44,y1-7),y1-7],[X(.44,y1-7),y1-7],[X(.6,y1),y1+1.6]],T('pierre',.44));poly(c,[[X(.6,y1),y1+1.6],[X(.44,y1-7),y1-7],[X(.5,y1)+d*.6,y1-8],[X(.6,y1)+d,y1+.8]],T('pierre',.84));neige(c,X(-.5,y1),X(.56,y1)+d*.5,y1-4,3.6,sd,1)}
/* la glace qui pousse de la tour : le cristal commun, en grappes. pousse4 : un cristal, sa face claire toujours du côté de la lune (haut, droite).
   croute4 : la nappe de gel qui tient leurs pieds, mince, à plat sur la pierre (jamais hors d'elle) ; x, y milieu, rx, ry demi-tailles, sd tirage, v clarté.
   gerbe4 : LA touffe de la tour, la même au sommet, au pied et sur les rebords : un grand cristal mince, deux épaules, des rejets plus bas ; (x, y) coeur, a sens, l longueur du grand, n le côté où elle s'ouvre (-1, 1) ; sol : rien ne dépasse sous cette hauteur */
const pousse4=(c,x,y,a,l,w,v)=>{const g=a>.85;c.save();c.translate(x,y);c.rotate(a);if(g)c.scale(-1,1);LB.matiere.cristal(c,0,0,0,l,w,v);c.restore();if(l>23)LB.matiere.enneigeCristal(c,x,y,a,l,w)};
function croute4(c,x,y,rx,ry,sd,v){const q=rn(sd),N=19,A=[],B=[],m=[x+rx*.1,y-ry*.12];
  for(let i=0;i<N;i++){const a=i/N*TAU+.2*(q()-.5),k=(i%4===0?.98+.3*q():.7+.24*q())*(Math.sin(a)>.7?1.25:1);A.push([x+Math.cos(a)*rx*k,y+Math.sin(a)*ry*k]);B.push([x+Math.cos(a)*rx*(.36+.16*q()),y+Math.sin(a)*ry*(.36+.16*q())])}
  c.save();c.globalCompositeOperation='source-atop';
  /* du givre fin au bord, la glace épaisse au coeur ; chaque pan prend la lune selon sa pente */for(let i=0;i<N;i++){const j=(i+1)%N,e=(((A[i][0]+A[j][0])/2-x)/rx*.6-((A[i][1]+A[j][1])/2-y)/ry*.8);poly(c,[A[i],A[j],B[j],B[i]],T('glace',cl(.5+v+.2*e+.08*q()),.42));/* le bord se perd dans la pierre : des aiguilles de givre, jamais un bord net */for(let k=0;k<2;k++){const u=q(),X=lp(A[i][0],A[j][0],u),Y=lp(A[i][1],A[j][1],u),h=lp(.7,1.35,q()),x2=lp(x,X,h),y2=lp(y,Y,h),z=.35+.3*q();poly(c,[[lp(x,X,.45)-z,lp(y,Y,.45)],[lp(x,X,.45)+z,lp(y,Y,.45)+z],[x2,y2]],T('glace',cl(.62+v+.2*q()),.6))}poly(c,[B[i],B[j],m],T('glace',cl(.6+v+.3*e+.1*q())))}
  c.fillStyle=T('neige',1,.7);c.beginPath();for(let i=0;i<N;i+=2){const a=A[i],b=B[i];c.moveTo(a[0],a[1]);c.lineTo(b[0]+.45,b[1]);c.lineTo(b[0]-.45,b[1]+.3)}/* des grains de givre, plus loin sur la pierre */for(let i=0;i<16;i++){const a=q()*TAU,d=1+.7*q(),X=x+Math.cos(a)*rx*d,Y=y+Math.sin(a)*ry*d,z=.3+.45*q();c.moveTo(X+z,Y);c.lineTo(X,Y+z);c.lineTo(X-z,Y);c.lineTo(X,Y-z)}c.fill();c.restore()}
const gerbe4=(c,x,y,a,l,n,sd,v,sol)=>{c.save();if(sol!=null){c.beginPath();c.rect(-100,-392,200,392+sol);c.clip()}const q=rn(sd),C=Math.cos(a),S=Math.sin(a);for(const [dx,dy,b,k,e] of [[-.08,.12,-.5,.5,.115],[.05,.04,.24,.68,.1],[-.13,.05,-.2,.76,.095],[0,0,.02,1,.086],[.13,.2,.46,.46,.12],[-.05,-.02,-.12,.42,.13],[.03,.14,.32,.26,.17],[-.1,.22,-.34,.28,.16],[.2,.26,.8,.2,.18]]){const X=dx*n*l,Y=dy*l,L=l*k*(.9+.2*q());pousse4(c,x+X*C-Y*S,y+X*S+Y*C,a+n*(b+(q()-.5)*.1),L,Math.max(1.2,L*e),v+.14*(q()-.5))}c.restore()};
/* mur4 : une grappe qui sort du mur, côté n (-1, 1), à la hauteur y, l longueur du plus grand, f sa composition (MUR4 : [décalage le long du mur, angle, longueur, largeur], du fond vers l'avant) ; bord(y) : où finit la pierre.
   Les pieds sont dans le mur, le gel les recouvre ; tout monte vers le dehors, rien à l'horizontale */
const MUR4=[[[-.2,.24,.7,.115],[.17,.9,.56,.125],[0,.58,1,.105],[-.1,.42,.5,.135],[.1,.74,.36,.16]],[[.15,.86,.62,.125],[-.14,.3,.5,.14],[0,.55,1,.115],[.05,.7,.36,.17]],[[-.24,.12,.46,.135],[-.12,.36,.84,.11],[.06,.72,1,.105],[.2,.98,.44,.15],[-.02,.52,.4,.16]],[[.13,.78,.68,.13],[-.03,.4,1,.12],[.06,.6,.4,.17]]];
function mur4(c,bord,y,n,l,f,sd,v){const q=rn(sd),b=bord(y);c.save();c.globalCompositeOperation='source-atop';poly(c,[[n*b,y-l*.1],[n*(b-l*.26),y+l*.06],[n*(b-l*.32),y+l*.3],[n*(b-l*.12),y+l*.5],[n*b,y+l*.46]],'rgba(22,62,128,.4)');c.restore();
  croute4(c,n*(b-l*.06),y+l*.05,l*.19,l*.38,sd+1,v-.08);for(const [d,a,k,e] of MUR4[f]){const Y=y+d*l,z=l*.13;pousse4(c,n*(bord(Y)-z),Y+l*.07,n*(a+(q()-.5)*.08),l*k+z,Math.max(1.5,l*k*e),v+.12*(q()-.5))}
  /* le gel repasse sur les pieds, de petits éclats y percent */croute4(c,n*(b-l*.12),y+l*.1,l*.1,l*.24,sd+2,v+.04);for(let i=0;i<4;i++){const s=(i-1.5)/1.5,Y=y+l*(.07+s*.14);pousse4(c,n*(bord(Y)-l*(.05+.08*q())),Y,n*(.55+s*.22+(q()-.5)*.25),l*(.15+.09*q()),l*(.04+.012*q()),v+.05)}}
/* sous4 : le dessous d'une ogive (ouvre4), pour y pendre des glaçons */
const sous4=(X,Y,w,h)=>{const A=LB.vol.arc(0,0,w,h,14);return x=>{let m=0;for(let i=1;i<A.length;i++){const a=A[i-1],b=A[i],u=(x-X-a[0])/(b[0]-a[0]);if(u>=0&&u<=1)m=Math.max(m,lp(a[1],b[1],u))}return Y-(m||h*.6)}};
/* ---------- la tour IV : la tour des archives prise dans le givre. Pied en 0, 352 de haut ; g : la version toute givrée de l'outro 3 ; z : agrandissement des gros plans ---------- */
function tourIV(g,z){return LB.cacheLayer(200,420,c=>{
  /* la tour gelée et celle du lointain partent du gros plan déjà cuit : elles ne coûtent presque rien au milieu d'une scène */if(g||!z){c.save();c.setTransform(1,0,0,1,0,0);c.imageSmoothingQuality='high';c.drawImage(Q.t4z,0,0,c.canvas.width,c.canvas.height);c.restore();if(!g)return}
  c.translate(100,392);const fut=y=>27+(y+152)/152*6,haut=y=>21+(y+262)/87*4,ter=()=>31;if(!g){const base={eye:-60,D:460,side:1,R:R.pierre};let v;
  const lum=(k,b)=>a=>b+.1*Math.cos(a)+k*Math.pow(Math.max(0,(Math.sin(a)-.08)/.92),1.25);
  /* au pied, derrière : la même glace qu'au sommet, deux grandes gerbes inégales serrées contre le mur */gerbe4(c,-36,2,-.1,56,-1,201,-.14);gerbe4(c,39,4,.14,44,1,203,.02);
  V.revol(c,{...base,prof:y=>27+(y+152)/152*6,y0:6,y1:-150,hh:10,sw:14,seed:31,lum:lum(.6,.16)});
  /* un cordon à mi-hauteur, deux contreforts */v=V.revol(c,{...base,prof:y=>30.6+(y+152)/152*6,y0:-76,y1:-80,hh:4,sw:11,seed:33,lum:lum(.62,.22)});V.arete(c,v,-80,R.pierre,1,1.1,1);neige(c,-33,33,-79,3,34,1);contref4(c,-21,9,6,-54,35);contref4(c,22,9,6,-54,36);
  for(const [x,y] of [[1,-56],[-9,-106],[11,-122]])ouvre4(c,x,y,2.7,15,6,.26,(c,B)=>{ligne(c,[[x+2,y],[x+2,y-17]],T('fer',.2),.8)});
  /* les corbeaux qui portent l'anneau : chacun sa face, son flanc ; puis l'ombre de l'anneau, fondue, sur eux et sur le mur */
  for(let i=0;i<9;i++){const a=-1.25+i*2.5/8,q=28*Math.sin(a),w=5.2*Math.cos(a)+.6,t=.2+.34*cl((Math.sin(a)+.4)/1.4);poly(c,[[q-w*.5,-150],[q-w*.5,-143],[q-w*.34,-138],[q+w*.34,-138],[q+w*.5,-143],[q+w*.5,-150]],T('pierre',t));poly(c,[[q+w*.5,-150],[q+w*.5,-143],[q+w*.34,-138],[q+w*.34+1.8*Math.cos(a),-139.4],[q+w*.5+2.2*Math.cos(a),-144],[q+w*.5+2.2*Math.cos(a),-150]],T('pierre',t+.34));ligne(c,[[q-w*.5,-143],[q+w*.5,-143]],T('pierre',t+.24,.7),.5)}
  c.save();c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,-150,0,-126,[[0,'rgba(3,9,30,.6)'],[1,'rgba(3,9,30,0)']]);c.fillRect(-34,-152,68,26);c.restore();
  /* coulées de glace, collées au mur */{const q=rn(37);for(const [x,l,w] of [[-22,68,4.2],[-17.5,34,2.7],[-6,25,2.7],[2.5,64,3.8],[17,27,2.6],[21.5,54,3.4]])glacon(c,x,-153,l,w,q)}
  /* porte : ogive à voussure, battants pris */
  ouvre4(c,0,3,10.5,42,7,.34,(c,B,p)=>{c.save();c.clip(B);for(const g of [-1,1]){/* deux battants bardés, leurs planches, le jour entre eux */const x0=g<0?-11:.5,x1=g<0?-.5:11;poly(c,[p(x0,0,7),p(x0,44,7),p(x1,44,7),p(x1,0,7)],T('bois',g<0?.22:.32));for(let k=1;k<4;k++){const X=lp(x0,x1,k/4);ligne(c,[p(X,0,7),p(X,44,7)],T('bois',.04),.7);ligne(c,[p(X+.6,0,7),p(X+.6,44,7)],T('bois',.6,.5),.4)}for(const Y of [8,23,35]){poly(c,[p(x0,Y,6.6),p(x0,Y+2.4,6.6),p(x1,Y+2.4,6.6),p(x1,Y,6.6)],T('fer',.34));ligne(c,[p(x0,Y+2.4,6.6),p(x1,Y+2.4,6.6)],T('fer',.8,.8),.5);for(let k=0;k<4;k++){const q=p(lp(x0+1.2,x1-1.2,k/3),Y+1.2,6.4);c.fillStyle=T('fer',.9);c.fillRect(q[0]-.4,q[1]-.5,.9,.9)}}const q=p(g*2.2,18,6);c.strokeStyle=T('fer',.75);c.lineWidth=.8;c.beginPath();c.arc(q[0],q[1],1.5,0,TAU);c.stroke()}c.restore()});glacons(c,-8,8,-40,13,9,3,sous4(0,3,10.5,42));neige(c,-15,15,3,6,11,1);
  /* corniche et terrasse en anneau */
  v=V.revol(c,{...base,prof:y=>27+(-150-y)*.55,y0:-148,y1:-160,hh:6,sw:10,seed:41,lum:lum(.62,.22)});V.arete(c,v,-160,R.pierre,1,1.1,1.3);
  V.revol(c,{...base,prof:()=>31,y0:-160,y1:-173,hh:13,sw:7,j:1.6,seed:43,lum:lum(.62,.2)});v=V.revol(c,{...base,prof:()=>33,y0:-172,y1:-176,hh:4,sw:12,seed:45,lum:lum(.6,.3)});neige(c,-33,33,-176,5,47,1);glacons(c,-27,27,-149,29,53,5.4,x=>-148.5-5.2*Math.sqrt(Math.max(0,1-x*x/790)));
  /* fût haut, chambre de la cloche */
  V.revol(c,{...base,prof:y=>21+(y+262)/87*4,y0:-177,y1:-262,hh:9,sw:12,seed:51,lum:lum(.64,.17)});
  const cloche4=c=>{c.fillStyle='#0a2752';c.fillRect(-14,-252,34,64);/* la poutre qui la porte */poly(c,[[-14,-236],[20,-236],[20,-231],[-14,-231]],T('bois',.2));ligne(c,[[-14,-236],[20,-236]],T('bois',.6,.8),.7);

  poly(c,[[-13,-190],[-13,-232],[-4,-240],[5,-236],[13,-226],[13,-190]],T('glace',.24));poly(c,[[2,-190],[5,-236],[13,-226],[13,-190]],T('glace',.5));
  c.fillStyle=T('fer',.3);c.fill(new Path2D('M-2 -232H2V-228Q7 -226 7.4 -212L10 -204H-10L-7.4 -212Q-7 -226 -2 -228Z'));c.fillStyle=T('fer',.66);c.fill(new Path2D('M1 -228Q6 -226 6.4 -212L8.6 -205H2Z'));c.fillStyle=T('fer',.3);c.beginPath();c.arc(0,-202,2.2,0,TAU);c.fill();
  poly(c,[[-9,-190],[-11,-214],[-3,-236],[-5,-190]],T('glace',.86,.2));poly(c,[[4,-190],[8,-222],[11,-216],[9,-190]],T('glace',1,.24))};ouvre4(c,0,-190,11.5,56,7,.32,(c,B)=>{c.save();c.clip(B);cloche4(c);c.restore()});glacons(c,-8.5,9,-243,15,55,3,sous4(0,-190,11.5,56));
  /* collerette, flèche d'ardoises */
  v=V.revol(c,{...base,prof:y=>21+(-262-y)*1.1,y0:-260,y1:-271,hh:5.5,sw:9,seed:61,lum:lum(.62,.22)});V.arete(c,v,-271,R.pierre,1,1.1,1.3);glacons(c,-29,30,-270,22,63,4.6);
  V.revol(c,{...base,prof:y=>{const u=(-271-y)/82;return Math.max(1,30*(1-u)*(1-.2*Math.sin(Math.PI*u)))},y0:-271,y1:-352,hh:6,sw:6.4,j:.5,ecaille:1,seed:71,lum:lum(.6,.13)});
  /* la neige de la flèche : des plaques au bord mangé, leur épaisseur dessous, l'ombre qu'elles posent, un reste sur le versant à l'ombre */
  {const plaque=(L,sd,q)=>{const r=rn(sd),P=[];L.forEach((a,i)=>{const b=L[(i+1)%L.length],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/3.2));for(let k=0;k<n;k++)P.push([lp(a[0],b[0],k/n)+(r()-.5)*1.7,lp(a[1],b[1],k/n)+(r()-.5)*2.2])});const F=(dx,dy,f)=>{lisse(c,P.map(([x,y])=>[x+dx,y+dy]),1);c.fillStyle=f;c.fill()};F(-.8,2.6,'rgba(3,10,34,.45)');F(0,1.3,T('neige',.2+q));F(0,0,T('neige',.56+q));c.save();lisse(c,P,1);c.clip();F(1.6,-1.6,T('neige',.8+q));F(3.4,-3.4,T('neige',.97));c.restore()};
  plaque([[1,-352],[4,-338],[9,-322],[13,-309],[9,-312],[6,-304],[3,-316],[0,-308],[-1,-330]],91,.02);plaque([[12,-296],[18,-297],[24,-286],[31,-273],[20,-272],[17,-278],[13,-274],[10,-284]],93,.02);plaque([[-4,-326],[-3,-306],[-7,-296],[-9,-304],[-13,-302],[-8,-316]],95,-.3)}
  neige(c,-32,32,-272,6,73,1);
  /* la pointe : la glace a pris le bout de la flèche et pousse de lui ; un grand cristal dans l'axe, à peine penché, les autres sortent plus bas, à des hauteurs inégales */
  croute4(c,0,-332,8.5,15,77,.02);
  for(const [x,y,a,l,w,q] of [[-4,-330,-.5,25,2.9,-.14],[2.500,-334,.26,34,3.5,.04],[0,-336,.04,50,4.4,-.02],[-2,-338,-.2,17,2.3,-.06],[5,-322,.6,14,2.2,.05],[1.500,-329,.42,9,1.7,.08],[-3,-324,-.32,8,1.6,-.02],[1,-321,.1,6,1.3,.06]])pousse4(c,x,y,a,l,w,q);
  /* six grappes, trois de chaque côté, jamais face à face ni de même taille */
  mur4(c,fut,-56,-1,28,1,301,-.12);mur4(c,fut,-112,-1,36,0,303,-.16);mur4(c,haut,-234,-1,24,2,305,-.12);mur4(c,fut,-88,1,34,2,307,.02);mur4(c,fut,-136,1,21,3,309,.04);mur4(c,haut,-199,1,27,1,311,.03);
  gerbe4(c,-53,8,-.34,31,-1,211,-.08);gerbe4(c,-31,10,-.04,17,1,213,-.06);gerbe4(c,54,8,.36,25,1,217,.04);gerbe4(c,34,10,.06,15,-1,219,.03);neige(c,-66,68,12,14,75,1);/* la butte n'est pas un coussin lisse : des creux d'ombre, des crêtes de vent */{const r=rn(76);c.save();c.globalCompositeOperation='source-atop';for(let i=0;i<13;i++){const x=-58+i*9+r()*5,y=3+r()*9,l=9+9*r();c.beginPath();c.moveTo(x-l,y+1.5);c.quadraticCurveTo(x-l*.2,y-2.6,x+l,y+.6);c.quadraticCurveTo(x,y+2.4,x-l,y+1.5);c.fillStyle=i%2?'rgba(70,118,168,.4)':T('neige',1,.75);c.fill()}c.restore()}
  }else{/* tout pris : le givre couvre chaque pierre, les arêtes blanchissent */
    c.save();c.globalCompositeOperation='source-atop';c.fillStyle='rgba(196,228,234,.6)';c.fillRect(-100,-392,200,420);/* le côté ombre se fond dans l'autre */{const o=c.createLinearGradient(-30,0,14,0);o.addColorStop(0,'rgba(60,128,170,.28)');o.addColorStop(1,'rgba(60,128,170,0)');c.fillStyle=o;c.fillRect(-100,-392,114,420)}const r=rn(12);c.lineCap='round';
    for(let i=0;i<340;i++){const x=(r()-.5)*70,y=10-r()*360,l=5+r()*11,a=-1.57+(r()-.5)*1.5;c.strokeStyle=T('neige',x>-6?1:.62,.35+.5*r());c.lineWidth=.8+r()*1.3;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke();if(l>11){c.lineWidth=.8;for(const s of [-.8,.8]){const m=[x+Math.cos(a)*l*.5,y+Math.sin(a)*l*.5];c.beginPath();c.moveTo(m[0],m[1]);c.lineTo(m[0]+Math.cos(a+s)*l*.4,m[1]+Math.sin(a+s)*l*.4);c.stroke()}}}c.restore();
    glacons(c,-26,26,-150,44,81,4);glacons(c,-20,21,-262,48,83,4);glacons(c,-8.5,9,-236,30,85,3,sous4(0,-190,11.5,56));for(const [x,y,w] of [[-24,-120,14],[14,-84,18],[-20,-40,16],[-16,-206,12]])neige(c,x-w/2,x+w/2,y,6,x+90,1);
    /* le gel monte : la glace gagne d'autres coins */mur4(c,fut,-30,1,26,0,313,.14);mur4(c,ter,-164,-1,20,3,317,.08)}
  },{jet:true,k:z>1?kM(2.2,z):kM(1.5)})}
/* piton sous la tour, perdu dans la mer de nuages */
const piton4=()=>LB.cacheLayer(300,240,c=>{c.translate(150,14);V.piton(c,{w:66,h:220,y:0,n:10,seed:17,side:1,R:R.pierre,fond:'#86b9cf'});neige(c,-62,64,4,12,19,1)},{jet:true,k:kM(1.2)});
/* le pont de la phase I, vu de côté : tablier de pierre, garde-corps ajouré, gardiens et réverbères ; arches et piles qui plongent. Bout droit (la porte) en x = 0 */
const PL4=640;
/* le réverbère de la route : fût à pans, bagues, crosse, lanterne à six pans prise dans la glace ; pied en (0, 436). Le même au premier plan de l'intro et, tout petit, sur le pont */
function lampe4(c){const F=(v,a)=>T('fer',v,a),pan=(x0,x1,y0,y1,v,k)=>{const g=c.createLinearGradient(x0,0,x1,0);for(const [u,q] of [[0,.02],[.3,.1],[.31,.2],[.68,.15],[.69,.3],[.93,.42],[1,.95]])g.addColorStop(u,F(q*(v||1)));c.fillStyle=g;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y0);c.lineTo(x1+(k||0),y1);c.lineTo(x0-(k||0),y1);c.fill()};
  /* la crosse, un tube : l'ombre dessous, l'arête dessus */const cr=[[0,96],[-1,58],[-14,26],[-38,8],[-64,4],[-84,10]],tube=(L,w)=>{lisse_(L,F(.02),w+2);lisse_(L,F(.16),w);lisse_(L.map(([x,y])=>[x+w*.16,y-w*.16]),F(.34),w*.4);lisse_(L.map(([x,y])=>[x+w*.34,y-w*.36]),F(.95,.9),w*.14)},lisse_=(L,f,w)=>{c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(...L[0]);for(let i=1;i<L.length-1;i++)c.quadraticCurveTo(L[i][0],L[i][1],(L[i][0]+L[i+1][0])/2,(L[i][1]+L[i+1][1])/2);c.lineTo(...L[L.length-1]);c.stroke()};
  tube([[-2,128],[-22,112],[-34,84],[-30,58],[-16,54],[-12,66],[-20,72]],5);tube(cr,12);pan(-9,9,92,432,1,1.5);
  /* bagues : gorge, tore, listel */for(const [y,w,h] of [[92,12,7],[128,12,6],[232,12.500,9],[246,11,4],[372,14,9]]){poly(c,[[-w,y+h],[w,y+h],[9,y+h+7],[-9,y+h+7]],'rgba(1,4,16,.6)');pan(-w,w,y,y+h,1.25,0);ligne(c,[[-w+1,y+.6],[w,y+.6]],F(.8,.7),1.1)}pan(-8,8,80,92,1.2,2);poly(c,[[-5,80],[0,66],[5,80]],F(.3));ligne(c,[[1,67],[5,80]],F(.95),1.3);
  pan(-13,13,386,408,1.15,5);pan(-20,20,408,418,1.35,0);pan(-24,24,418,436,1.1,1);
  neige(c,-78,-20,9,8,5,1);neige(c,-12,12,93,4,6,1);neige(c,-13,13,233,5,7,1);neige(c,-24,24,409,7,8,1);glacons(c,-74,-26,16,24,9,6);glacons(c,-11,11,242,20,10,4);
  /* la lanterne : anneau, chapeau à pans, vitres épaissies de glace, montants, fond */c.translate(-84,12);c.strokeStyle=F(.12);c.lineWidth=4;c.beginPath();c.arc(0,6,6,0,TAU);c.stroke();c.strokeStyle=F(.8);c.lineWidth=1.2;c.beginPath();c.arc(.6,5.600,6.600,-1.2,.9);c.stroke();
  const X=[-1,-.52,.5,1],pans=(y0,w0,y1,w1,v)=>{for(let i=0;i<3;i++){const L=[[X[i]*w0,y0],[X[i+1]*w0,y0],[X[i+1]*w1,y1],[X[i]*w1,y1]];poly(c,L,typeof v==='function'?v(i):F(v[i]))}};
  pans(12,5,20,9,[.1,.2,.5]);pans(20,9,42,32,[.06,.16,.4]);for(const x of [-.52,.5])ligne(c,[[x*9,20],[x*32,42]],F(.5,.8),1);ligne(c,[[9,20],[32,42]],F(.98),1.6);pans(42,34,48,34,[.12,.24,.6]);poly(c,[[-30,48],[30,48],[28,54],[-28,54]],'rgba(1,5,20,.75)');
  pans(50,28,104,19,i=>{const g=c.createLinearGradient(0,50,0,104);g.addColorStop(0,T('glace',[.1,.2,.4][i]));g.addColorStop(.6,T('glace',[.3,.5,.72][i]));g.addColorStop(1,T('glace',[.5,.72,.95][i]));return g});
  /* la glace dedans : des éclats, clairs vers la lune */for(const [L,v,a] of [[[[-12,104],[-15,74],[-6,60],[-2,104]],.2,.7],[[[-2,104],[-6,60],[4,72],[9,104]],.62,.7],[[[9,104],[4,72],[11,62],[14,104]],.92,.8],[[[-22,60],[-17,56],[-15,80],[-19,96]],.55,.6],[[[17,56],[24,58],[20,88]],1,.7]])poly(c,L,T('glace',v,a));
  for(const x of [-1,-.52,.5,1]){ligne(c,[[x*28,50],[x*19,104]],F(.05),x*x===1?3.400:2.800);ligne(c,[[x*28+1.300,50],[x*19+1.300,104]],F(x>0?.9:.4,.9),1)}ligne(c,[[-24,76],[24,76]],F(.05),2.200);ligne(c,[[-24,75],[24,75]],F(.5,.8),.8);
  pans(102,23,109,23,[.12,.24,.6]);pans(109,20,116,9,[.05,.12,.34]);poly(c,[[-4,116],[4,116],[0,126]],F(.2));neige(c,-33,33,43,13,15,1);neige(c,-23,23,103,3,16,1);glacons(c,-32,31,48,16,17,5);glacons(c,-21,21,109,34,18,5)}
const pont4=()=>LB.cacheLayer(PL4+10,300,c=>{c.translate(PL4,70);const W0=-PL4,span=92;
  for(let x=-50;x>W0-span;x-=span){/* pile à deux faces, arche au-dessus */rangs(c,forme([[x-11,14],[x+9,14],[x+7,230],[x-9,230]]),[x-11,14,20,216],10,12,()=>.24,x*-1,{bruit:.08});poly(c,[[x+4,14],[x+9,14],[x+7,230],[x+3,230]],T('pierre',.74));poly(c,[[x-15,20],[x+13,20],[x+9,32],[x-11,32]],T('pierre',.4))}
  const p=new Path2D();p.moveTo(W0,0);p.lineTo(4,0);p.lineTo(4,28);for(let x=-50+4;x>W0-span;x-=span){p.lineTo(Math.min(4,x+span-15),44);const a=Math.min(4,x+span-15),b=x+9;p.quadraticCurveTo((a+b)/2,-6,b,44);p.lineTo(b-24,44)}p.lineTo(W0,44);p.closePath();
  rangs(c,p,[W0,0,PL4+6,46],9,18,(x,y)=>.42-y*.004,61,{bruit:.1});c.save();c.clip(p);c.strokeStyle=T('pierre',.86);c.lineWidth=2;for(let x=-50+4;x>W0-span;x-=span){const a=Math.min(4,x+span-15),b=x+9;c.beginPath();c.moveTo((a+b)/2,19);c.quadraticCurveTo((a+b)/2-(a-b)*.3,20,b+1,44);c.stroke()}c.restore();
  c.fillStyle=T('pierre',.66);c.fillRect(W0,-1,PL4+4,3);glacons(c,W0,2,4,13,63,7);
  /* garde-corps : balustres, main courante, neige */
  for(let x=W0+3;x<0;x+=7){c.fillStyle=T('pierre',.3);c.fillRect(x,-13,3.2,13);c.fillStyle=T('pierre',.46+.14*((x*5&3)/3));c.fillRect(x+2.2,-12.4+(x*3&3)*.8,1,8.6+(x&3))}c.fillStyle=T('pierre',.44);c.fillRect(W0,-16.5,PL4+3,4);c.fillStyle=T('pierre',.1);c.fillRect(W0,-12.6,PL4+3,1);for(let x=W0;x<0;x+=70)neige(c,x,Math.min(2,x+78),-16,4,x,1);
  for(let i=0;i<5;i++){const x=-40-i*122;c.save();c.translate(x-62,-14);c.scale(.36,.36);P1D.garde(c,0,0,i===2,300+i);c.restore();
    c.save();c.translate(x,1);c.scale(.17,.17);c.translate(0,-436);lampe4(c);c.restore()}
  c.save();c.globalCompositeOperation='source-atop';voile(c,60,230,'#86b9cf',0,1,W0,10);c.restore()},{jet:true,k:kM(1.4)});
/* ---------- la falaise de la route, en vraie perspective : le bord part de la tête du pont et vient vers nous ; sous lui la paroi tombe d'aplomb dans les nuages ---------- */
const BORD5=(()=>{/* trois avancées, arrondies par la neige, plus grandes près de nous */const G=[[220,337],[217,343],[207,350],[201,358],[204,368],[206,378],[199,389],[187,399],[184,410],[189,422],[186,436],[170,449],[158,462],[158,477],[164,492],[158,510],[138,526],[124,542],[120,560],[112,584]],L=[G[0]];for(let i=1;i<G.length-1;i++){const a=i>1?[(G[i-1][0]+G[i][0])/2,(G[i-1][1]+G[i][1])/2]:G[0],z=[(G[i][0]+G[i+1][0])/2,(G[i][1]+G[i+1][1])/2];for(const u of [.5,1])L.push([(1-u)*(1-u)*a[0]+2*u*(1-u)*G[i][0]+u*u*z[0],(1-u)*(1-u)*a[1]+2*u*(1-u)*G[i][1]+u*u*z[1]])}return L})();
const falaise5=()=>LB.cacheLayer(440,250,c=>{c.translate(E,-314);const r=rn(23),B=BORD5;
  /* paroi : un pan par segment qui vient vers la gauche, du plus loin au plus près ; un pan qui rentre ne se voit pas */
  const bas=620;for(let i=0;i<B.length-1;i++){const a=B[i],b=B[i+1];if(b[0]>=a[0]-.05)continue;const s=lp(.45,1.6,(a[1]-337)/245),g=(b[1]-a[1])/(a[0]-b[0]),v=.2+.4*cl(.95-g*.42)+.07*((i*5)%3-1);/* un pan qui nous fait face est clair, un pan qui file est sombre */
    poly(c,[[b[0]-.6,b[1]],[a[0]+.4,a[1]],[a[0]+.4,bas],[b[0]-.6,bas]],T('pierre',v))}
  /* éboulis de facettes, arêtes brisées, ressauts couverts de neige : larges près de nous, serrés au loin */
  for(const [xa,xb,yh,s] of [[201,219,362,.55],[184,206,404,.85],[158,188,462,1.2],[118,160,540,1.7]]){const w=xb-xa;c.save();c.beginPath();c.moveTo(xa-1,bas);const Q0=B.filter(p=>p[0]>=xa-1&&p[0]<=xb+1);c.lineTo(xa-1,yh);for(const p of Q0.slice().sort((p,q)=>p[0]-q[0]))c.lineTo(p[0],p[1]);c.lineTo(xb+.4,bas);c.clip();
    for(let k=0;k<11;k++){const y=yh+(k*15+r()*9)*s,x=xa+w*(.05+.75*r()),l=w*(.25+.3*r()),h=(12+16*r())*s;poly(c,[[x,y],[x+l,y-4*s],[x+l*.86,y+h],[x+l*.2,y+h*1.15]],T('pierre',k%2?.2:.66,.85));brise(c,[[x,y],[x+l*.2,y+h*1.15]],T('pierre',.06),1.1*s);if(k%3===1){poly(c,[[x-2*s,y+1.6*s],[x+l*.4,y-4.2*s],[x+l+2*s,y-4*s],[x+l*.7,y+.6*s]],T('neige',.97));poly(c,[[x-2*s,y+1.6*s],[x+l*.7,y+.6*s],[x+l+2*s,y-4*s],[x+l*.6,y+3*s]],T('neige',.4))}}
    let x=xa+w*.5,y=yh-20*s;const L=[[x,y]];while(y<bas){x=Math.max(xa+w*.2,Math.min(xb-w*.12,x+(r()-.5)*w*.5));y+=(14+16*r())*s;L.push([x,y])}brise(c,L,T('pierre',.05),1.7*s);brise(c,L.map(q=>[q[0]+1.2*s,q[1]]),T('pierre',.9),.9*s);
    c.fillStyle=lg(c,0,yh+30*s,0,yh+150*s,[[0,'rgba(120,176,204,0)'],[1,'rgba(120,176,204,.6)']]);c.fillRect(xa-2,yh,w+4,300);c.restore();brise(c,[[xa,yh+2],[xa,bas]],T('pierre',.04,.7),1.4*s)}
  const s=new Path2D('M-180 352C-90 338 20 342 110 336Q170 332 220 337'+B.slice(1).map(p=>'L'+p[0]+' '+p[1]).join('')+'H-180Z');c.fillStyle=lg(c,0,336,0,540,[[0,T('neige',.7)],[.5,T('neige',.5)],[1,T('neige',.26)]]);c.fill(s);c.save();c.clip(s);
  B4(c,null,[-180,340,400,230],60,T('neige',.95,.2),25,-.12,70,7);B4(c,null,[-180,360,400,210],60,T('neige',.05,.16),27,-.2,64,8);
  /* la route : elle sort du pont et s'élargit vers nous */
  c.fillStyle=T('neige',.3,.55);c.fill(new Path2D('M-190 566C-120 470 10 390 198 342L208 347C120 392 30 460 -4 566Z'));c.fillStyle=T('neige',.62,.8);c.fill(new Path2D('M-128 566C-72 476 50 396 201 344C104 398 20 470 -42 566Z'));
  for(const P of [[[-190,566],[-110,458],[30,384],[198,342]],[[-4,566],[24,468],[104,396],[208,347]]]){ligne(c,P.map(p=>[p[0]+5,p[1]+5]),T('neige',.2,.26),11);ligne(c,P.map(p=>[p[0]+3,p[1]+3]),T('neige',.22,.34),5);ligne(c,P,T('neige',1,.34),4.6)}
  for(const [x,y,w] of [[66,470,46],[128,410,34],[92,512,44],[-60,400,60]]){lisse(c,[[x-w,y],[x-w*.4,y-w*.16],[x+w*.3,y-w*.13],[x+w,y+2],[x+w*.2,y+w*.05]],1);c.fillStyle=T('neige',.92,.7);c.fill();lisse(c,[[x-w,y+2],[x-w*.2,y+w*.04],[x+w,y+3],[x+w*.2,y+w*.16]],1);c.fillStyle=T('neige',.14,.4);c.fill()}
  /* le long du bord, la neige s'arrondit avant de tomber : un pli d'ombre douce, de plus en plus large vers nous */
  for(const [d,v,a] of [[1,.98,.8],[.45,.55,.5]]){c.beginPath();B.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));for(let i=B.length-1;i>=0;i--){const p=B[i],w=(p[1]-332)*.085*d*(1+.35*Math.sin(i*.9));c.lineTo(p[0]-w,p[1]+w*.2)}c.closePath();c.fillStyle=T('neige',v,a);c.fill()}c.restore();
  /* corniche : épaisse près de nous, mince au loin ; glaçons dessous, là où la paroi nous fait face */
  for(let i=0;i<B.length-1;i++){const a=B[i],b=B[i+1],z=lp(.5,1.9,(a[1]-337)/245);if(b[0]<a[0]-.8)for(let k=0;k<2;k++){const u=(k+.2+.6*r())/2,x=lp(a[0],b[0],u),y=lp(a[1],b[1],u)+1.5*z,l=(3+r()*r()*13)*z,w=1.3*z;poly(c,[[x-w,y],[x+w,y],[x+.2,y+l]],T('glace',.62));poly(c,[[x,y],[x+w,y],[x+.2,y+l]],T('glace',.94))}brise(c,[[a[0],a[1]+1.6*z],[b[0],b[1]+1.6*z]],T('neige',.46),3*z);brise(c,[a,b],T('neige',1),1.9*z)}
  brise(c,[[40,340.5],[110,336],[170,334.6],[220,337]],T('neige',1),1.6);
  for(const [x,y,z] of [[213,341,1],[199,349,1.18]]){c.save();c.translate(x,y);c.scale(z,z);rangs(c,forme([[-7,3],[-7,-30],[7,-30],[7,3]]),[-7,-30,14,33],8,12,()=>.3,x);poly(c,[[3,3],[3,-30],[7,-30],[7,3]],T('pierre',.8));poly(c,[[-9,-30],[9,-30],[7,-35],[-7,-35]],T('pierre',.6));neige(c,-9,9,-34,7,x,1);neige(c,-11,9,4,5,x+1,1);glacons(c,-8,8,-30,8,x,4);c.restore()}
  for(let i=0;i<5;i++){const u=i/4,q=Math.pow(1-u,1.5);borne4(c,lp(190,-92,q),lp(343,470,q),lp(.42,1.7,q),i);if(i<4)borne4(c,lp(196,58,q)+3,lp(350,506,q),lp(.42,1.7,q),i+9)}},{jet:true,k:kM(2.2,2.2)});
/* les nuages lèchent le pied de la paroi, jamais le plateau : découpe à droite du bord */
const brume5=(c,t)=>{c.save();c.beginPath();c.moveTo(1150,337);for(const p of BORD5)c.lineTo(p[0]+(p[1]-337)*.02,p[1]+(p[1]-337)*.12+6);c.lineTo(1150,590);c.clip();c.drawImage(Q.m1,-E-220+Math.sin(t*.09)*26,446,1560,150);c.restore()};
/* borne de la route : fût de pierre taillé, chapeau de neige, bourrelet au pied */
function borne4(c,x,y,s,i){c.save();c.translate(x,y);c.scale(s,s);c.rotate([-.05,.06,.02][i%3]);c.fillStyle=T('neige',.1,.4);c.beginPath();c.moveTo(-5,0);c.quadraticCurveTo(-26,8,-40,18);c.quadraticCurveTo(-16,14,5,2);c.fill();
  {/* trois assises, deux faces ; la niche est creusée, son fond au noir */const q=LB.vol.rn(i*7+3);poly(c,[[-5.4,2],[-4.8,-27],[0,-31],[4.8,-27],[5.4,2]],T('pierre',.04));for(let j=0;j<3;j++){const a=2-j*9.8,b=a-9.3;K4.bloc(c,(u,v)=>[lp(-5+.1*j,1.7,u),lp(a,b,v)],24,34,.27+.05*(q()-.5),q,1);K4.bloc(c,(u,v)=>[lp(2.1,5.1-.12*j,u),lp(a,b,v)-.6*u],12,34,.6+.07*(q()-.5),q,1)}poly(c,[[-4.6,-27.4],[1.8,-27.4],[0,-31]],T('pierre',.3));poly(c,[[1.8,-27.4],[4.8,-27.6],[0,-31]],T('pierre',.74));poly(c,[[-3.4,-13],[-3.4,-21],[-1.7,-23],[0,-21],[0,-13]],T('pierre',.03));poly(c,[[-.7,-13.4],[-.7,-21.4],[0,-20.6],[0,-13]],T('pierre',.5));poly(c,[[-3.8,-13],[.4,-13],[.4,-12],[-3.8,-12]],T('pierre',.56))}brise(c,[[4.4,-27],[5,2]],T('neige',1),.8);neige(c,-5.4,5.6,-28,6,i,1);neige(c,-13,14,2,7,i+5,1);c.restore()}
/* mer de nuages : deux rangs en volume */
const mer4=(s,z,b)=>LB.cacheLayer(1560,200,c=>V.houle(c,{x0:0,x1:1560,y:200*b+z*.72,h:z*1.35,rangs:3,R:['#1d4f84','#3a78a8','#6aa5c4','#a2cdd8','#dcefe6','#fbfcee'],seed:s,lx:860,larg:560}),{jet:true,k:kM(1)});
/* ciel, cimes et nuages de la phase I, sans les tours basses */
function dehors(c,t,o){o=o||{};const q=P1D.Q;{const X=K4.E+24;c.drawImage(q.ciel,-X,0,960+2*X,400)}   /* un peu plus large que l'écran : la caméra glisse de 20 */
  ;{const r=rn(77);c.fillStyle='#f4fbf0';for(let i=0;i<16;i++){const x=-E+r()*1300,y=r()*r()*150,f=.5+r()*1.3;c.globalAlpha=.15+.6*(.5+.5*Math.sin(t*f+i*2.1));c.fillRect(x,y,2,2)}c.globalAlpha=1}
  [[84,330,5,0],[250,430,3.4,1]].forEach(([y,w,v,k],i)=>{const h=w*.32,span=1300+w*1.2,x=1130-((i*span*.36+span*.62+t*v)%span);c.drawImage(q.nu[k],x,y-h*.6,w,h)});
  c.drawImage(q.cimes,-E-(o.dx||0),170+(o.dy||0),q.cimes.width/(q.cimes.height/220),220);c.drawImage(q.nua,-E-((t*2.2)%370),296+(o.dy||0),1500,120)}
/* VG.tu : la nuit du plan (LUX.nuit) porte déjà la vignette */
const VG={tu:false},vig4=c=>{if(!VG.tu)c.drawImage(P1D.Q.vig,-K4.E,0,960+2*K4.E,540)};
/* le pont, de la porte jusqu'à lg unités de là */
function pontVers(c,tx,tby,ts,lg_,I){const im=I||Q.pont,k=im.width/(PL4+10),x0=PL4-lg_;c.drawImage(im,x0*k,0,(lg_+10)*k,im.height,tx-(lg_+24)*ts,tby-69*ts,(lg_+10)*ts,300*ts)}
/* le plan de la tour (intro 1, outro 3) ; rime : givre qui monte, de 0 à 1 */
function planTour(c,t,rime){const [tx,tby,ts]=CT4.i1.tw,q=Q;dehors(c,t,{dy:-8});coupe(c,q.m1,-E-40-((t*3)%60),tby+18,1560,150);
  c.drawImage(q.pit,tx-150*ts,tby-14*ts,300*ts,240*ts);pontVers(c,tx,tby,ts,300);
  const im=I=>c.drawImage(I,tx-100*ts,tby-392*ts,200*ts,420*ts);im(q.t4z);
  if(rime>0){const y=lp(tby+22,tby-392*ts,rime),F=[];for(let i=0;i<=14;i++){const u=i/14*2-1;F.push([tx+u*66,y+(i%2?-9-((i*7)%5)*3.4:7)+Math.abs(u)*16])}c.save();c.beginPath();c.moveTo(tx-90,tby+30);c.lineTo(tx-90,F[0][1]);F.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(tx+90,F[14][1]);c.lineTo(tx+90,tby+30);c.clip();im(q.t4g);c.restore();
    /* le front : pointes de givre qui poussent, poudre qui tombe */
    if(rime<.985){const w=rime<.42?27:rime<.72?21:lp(24,3,(rime-.72)/.28);for(let i=0;i<7;i++){const u=i/6*2-1,g=.5+.5*Math.sin(t*5+i*2.3);cristal(c,tx+u*w*.94,y+4+Math.abs(u)*5,u*.8+Math.sin(i*5)*.2,(9+9*g)*(1-.3*Math.abs(u)),2.4,.1)}const r=rn(5);c.fillStyle=T('neige',1,.85);c.beginPath();for(let i=0;i<14;i++){const k=(t*.8+r())%1,x=tx+(r()-.5)*w*2.4,yy=y+k*46,z=1.5*(1-k);c.moveTo(x+z,yy);c.arc(x,yy,z,0,TAU)}c.fill()}}
  coupe(c,q.m2,-E-90+Math.sin(t*.06)*40,tby+58,1560,190);c.drawImage(q.fal,-E,314,440,250);brume5(c,t)}
/* la même pièce à contre-jour : la nuit la refroidit sans l'aplatir, la neige reste bleue et garde ses ombres */const froid4=(I,w,h,k)=>LB.cacheLayer(w,h,c=>{c.drawImage(I,0,0,w,h);c.globalCompositeOperation='multiply';c.fillStyle='#7f9fd2';c.fillRect(0,0,w,h);c.globalCompositeOperation='destination-in';c.drawImage(I,0,0,w,h)},{jet:true,k});
piece('t4c',()=>froid4(Q.t4z,200,420,kM(2.2,2.3)),['i1','o3']);piece('pontC',()=>froid4(Q.pont,PL4+10,300,kM(1.4)),['i1','o3']);
piece('t4',()=>tourIV(0),['i1','i2','i3','i4']);piece('t4z',()=>tourIV(0,2.3),['i1','o3']);piece('t4g',()=>tourIV(1,2.3),['o3']);piece('pit',piton4,['i1','i4','o3']);piece('pont',pont4,['i1','i4','o3']);piece('fal',falaise5,['i1','o3']);piece('m1',()=>mer4(12,26,.26),['i1','i4','o3']);piece('m2',()=>mer4(31,40,.34),['i1','o3']);
/* ---------- papier et écriture ---------- */
const PT=v=>T('papier',v),EN=v=>T('encre',v);
/* écriture : mots en vagues, jambages ; aucun signe lisible, la même graine donne la même page */
function ecrit(c,x,y,w,n,ih,col,seed,until,lw){const r=rn(seed);c.strokeStyle=col;c.lineWidth=lw||1.5;c.lineCap='round';c.lineJoin='round';c.beginPath();let bout=[x,y];
  for(let i=0;i<n;i++){const lim=until==null?1:cl(until*n-i),yy=y+i*ih,W1=w*(i===n-1&&until==null?.62:.9+.1*r());let xx=x+(i===0?ih*1.4:0);const X=x+W1*lim;
    while(xx<x+W1-6){const m=10+r()*30,e=Math.min(xx+m,x+W1),h=ih*.24;let q=xx;const on=lim>0&&q<X;if(on)c.moveTo(q,yy);while(q<e){const st=3+r()*3.4,z=r(),up=z<.16?h*2.3:h*(.7+.5*r()),dn=z>.86?h*1.5:0;if(lim>0&&q+st<=X){c.quadraticCurveTo(q+st*.3,yy-up,q+st*.62,yy-up*.3);c.quadraticCurveTo(q+st*.7,yy+dn,q+st,yy);bout=[q+st,yy]}q+=st}xx=e+5+r()*5}}
  c.stroke();return bout}
/* lanterne éteinte, prise dans la glace : fer, quatre vitres dont deux vues, mèche morte ; ch : reflet chaud d'une lanterne voisine */
const fanal=(flamme)=>LB.cacheLayer(96,150,c=>{c.translate(48,34);const f=v=>T('fer',v);
  c.strokeStyle=f(.12);c.lineWidth=5;c.beginPath();c.arc(0,-18,9,0,TAU);c.stroke();c.strokeStyle=f(.7);c.lineWidth=1.6;c.beginPath();c.arc(0,-18,10,-2.4,.6);c.stroke();
  poly(c,[[-30,14],[-6,-8],[6,-8],[30,14]],f(.18));poly(c,[[2,-8],[6,-8],[30,14],[9,14]],f(.6));poly(c,[[-30,14],[-6,-8],[-2,-8],[-13,14]],f(.36));poly(c,[[-33,14],[33,14],[31,20],[-31,20]],f(.24));c.fillStyle=f(.92);c.fillRect(-33,13,66,1.8);
  poly(c,[[-27,20],[27,20],[23,88],[-23,88]],T('glace',.12));poly(c,[[-27,20],[-2,20],[-2,88],[-23,88]],T('glace',.3));poly(c,[[2,20],[27,20],[23,88],[2,88]],T('glace',.52));
  if(flamme){/* la flamme prise dans la glace : pâle, figée */c.fillStyle=T('glace',.62);c.fill(new Path2D('M0 80Q-17 60 -6 44Q-3 38 1 28Q3 42 10 50Q17 64 0 80Z'));c.fillStyle=T('glace',.86);c.fill(new Path2D('M1 78Q-9 64 -2 52Q1 46 3 38Q4 48 8 54Q12 66 1 78Z'));c.fillStyle=T('glace',1);c.fill(new Path2D('M2 74Q-3 66 2 56Q7 64 2 74Z'));brise(c,[[0,88],[0,78]],f(.05),3)}
  else{brise(c,[[0,88],[0,74],[3,68]],f(.03),3);poly(c,[[-7,88],[7,88],[5,79],[-5,79]],PT(.45))}
  for(const [P,v] of [[[[-24,24],[-14,24],[-20,60],[-23,58]],.72],[[[8,24],[24,24],[21,52],[12,40]],.92],[[[12,60],[21,58],[20,84],[8,84]],.78],[[[-20,66],[-10,58],[-8,84],[-21,84]],.5]])poly(c,P,T('glace',v,.62));brise(c,[[-24,40],[-12,52],[-18,70],[-6,84]],T('glace',1,.75),1.1);brise(c,[[24,30],[12,46],[18,62],[8,82]],T('glace',1,.85),1.1);
  for(const [a,b] of [[-27,-23],[0,0],[27,23]]){brise(c,[[a,20],[b,88]],f(.12),4.4);brise(c,[[a+1.4,20],[b+1.4,88]],f(a<0?.5:.86),1.1)}poly(c,[[-30,88],[30,88],[25,99],[-25,99]],f(.2));poly(c,[[4,88],[30,88],[25,99],[4,99]],f(.5));c.fillStyle=f(.9);c.fillRect(-30,87,60,1.8);neige(c,-28,28,13,8,5,1);glacons(c,-26,26,99,15,7,6);glacons(c,-31,31,20,17,9,7)},{jet:true,k:kM(1.6)});
piece('fmort',()=>fanal(0),['o1']);
return{lampe4,cadre,rafale,coupe,bosse4,fanal,E,Q,piece,prepare,plan,tout,kM,sg,PT,EN,ecrit,dehors,vig4,VG,planTour,pontVers,B4,FX,D}})();
