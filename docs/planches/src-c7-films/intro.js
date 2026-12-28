/* ================= I7 : l'intro du C7 et l'entrée de la phase I, animées =================
   Un vrai lieu, vu par une caméra qui bouge : chaque pièce a sa place (X, h, Z) et sa taille, tout passe par CA.p. Rien n'est posé « à l'écran ».
   Dehors, l'unité est celle de la tour du Hub (u) : le Veilleur fait VU u. Dedans, celle du temple (TP).
   I7.plans : [{d, f(c,t)}], t en secondes dans le plan ; une image ne dépend que de t. */
const I7=(()=>{const {cl,lp,rn,lg,poly,css,ramp,teinte,mx}=LB.vol,{HB}=HUB7,TAU=Math.PI*2,F=900,sm=v=>{v=cl(v);return v*v*(3-2*v)},w=(t,a,b)=>cl((t-a)/(b-a)),es=(t,a,b)=>sm(w(t,a,b)),
 /* départ et arrêt longs, milieu lié : pour les caméras */so=v=>{v=cl(v);return v*v*v*(v*(v*6-15)+10)},
 X0=-170,X1=1130,LA=1300,/* sur téléphone le film se peint à un pixel par unité : ses pièces aussi sont moins fines */FIN=LB.coarse?.62:1,toile=(l,h,q,f)=>{q*=FIN;const e=document.createElement('canvas');e.width=Math.ceil(l*q);e.height=Math.ceil(h*q);const c=e.getContext('2d');c.imageSmoothingQuality='high';c.scale(q,q);f(c);e.l=l;e.h=h;return e};
const VU=13.6;
/* ---------- la caméra ---------- */
const CA={x:0,h:0,z:0,vx:480,vy:270,p(X,h,Z){const s=F/Math.max(1,Z-this.z);return[this.vx+(X-this.x)*s,this.vy+(this.h-h)*s,s]}};
const cam=o=>Object.assign(CA,{vx:480,vy:270},o);
/* une image posée debout en (X, h, Z) : pied au milieu du bas */
/* la fenêtre où l'on peint : tout le cadre, ou le seul trou de la brèche tant qu'il cache le reste */let FEN=[X0,X1,-20,560];
const met=(c,e,x,y,l,h,g)=>{if(g){c.save();c.translate(2*x+l,0);c.scale(-1,1);c.drawImage(e,x,y,l,h);c.restore()}else c.drawImage(e,x,y,l,h)};
const pose=(c,e,X,h,Z,l,ht,o={})=>{const [x,y,s]=CA.p(X,h,Z);if(Z-CA.z<8)return;const L=l*s,T=ht*s,x0=x-L*(o.ax==null?.5:o.ax),y0=y-T*(o.ay==null?1:o.ay);if(x0>FEN[1]||x0+L<FEN[0]||y0>FEN[3]||y0+T<FEN[2])return;if(o.a!=null){if(o.a<=.004)return;c.globalAlpha=o.a}const u=e.gros?sm(cl((L-330)/220)):0;if(u<1)met(c,e,x0,y0,L,T,o.g);/* il grandit : ses bourgeons viennent en douceur, puis il ne reste qu'eux */if(u>0){c.globalAlpha*=u;met(c,e.gros,x0,y0,L,T,o.g)}c.globalAlpha=1};
/* ---------- les matières du Hub, peintes une fois ---------- */
let B=null;const NUIT=['#10172f','#1f2a50','#3b4a78','#6b7bab','#aebce2','#f1f5ff'],AIR='#7d8cb9';
/* un nuage : le même dôme que sur le Hub (HB.amas), pied fondu. ton 0 au loin … 2 près de nous ; jour 0 à 2 : la lune le prend plus ou moins ; f : forme */
const NF=3,NL=300,NH=110,nuage=(ton,jour,f)=>toile(NL*1.36,NH*1.62,1.9,c=>HB.amas(c,NL*.68,NH*1.42,NL,NH*(.86+.14*(f%3)),f*97+ton*31+jour*7+11,teinte(NUIT,[AIR,'#3f4e80','#0c1126'][ton],[.42,.1,.16][ton]),[.44,.3,.2][ton],[.34,.5,.66][jour]+.06*ton,[NL*(1.5-.8*jour/2),-NH*3]));
/* un nuage seul dans l'air : une masse pleine, on ne voit rien à travers ; son ventre s'effiloche en bas */
const plein=(ton,jour,f)=>toile(NL*1.36,NH*1.62,1.9,c=>{const R=teinte(NUIT,[AIR,'#3f4e80','#0c1126'][ton],[.42,.1,.16][ton]),v=[.44,.3,.2][ton],L=[NL*(1.5-.8*jour/2),-NH*3],ht=NH*(.8+.14*(f%3)),sd=f*97+ton*31+jour*7+511,k=[.34,.5,.66][jour]+.06*ton,ve=css(ramp(R,v));
 const vh='#'+ve.match(/\d+/g).slice(0,3).map(n=>(+n).toString(16).padStart(2,'0')).join('');/* un second amas derrière, plus bas et large : le dôme n'a jamais un flanc coupé dans le vide */HB.amas(c,NL*.69,NH*1.34,NL*.98,ht*.72,sd+37,R,v,k*.9,L,vh);HB.amas(c,NL*.68,NH*1.34,NL,ht,sd,R,v,k,L,vh);
 /* le ventre : fermé, plein, fait de lobes qui pendent ; jamais un fondu, on verrait la lune à travers */
 const r=rn(sd),p=new Path2D();p.moveTo(-9,-9);p.lineTo(NL*1.4,-9);let x=NL*1.36,y=NH*1.24;p.lineTo(NL*1.4,y);p.lineTo(x,y);while(x>0){const l=NL*(.1+.12*r()),u=cl(1-Math.abs(x-l/2-NL*.68)/(NL*.52)),y1=NH*(1.22+.09*Math.sqrt(u)+.05*r()*u);p.bezierCurveTo(x-l*.1,Math.max(y,y1)+NH*.09*(.4+u),x-l*.9,Math.max(y,y1)+NH*.09*(.4+u),x-l,y1);x-=l;y=y1}p.lineTo(-9,y);p.closePath();
 c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,NH*.95,0,NH*1.4,[[0,'rgba(20,27,66,0)'],[1,'rgba(20,27,66,.5)']]);c.fillRect(0,NH*.9,NL*1.4,NH);
 c.globalCompositeOperation='destination-in';c.fillStyle='#000';c.fill(p);c.globalCompositeOperation='source-over'});
/* le même nuage vu de tout près : son dôme se couvre de petits bourgeons, chacun avec son ombre et son bord de lune ; sans eux, agrandi, il n'est plus qu'un aplat. fin : le pied se fond (nuages de la mer), sinon il est fermé */
const gros=(e,ton,jour,f,fin)=>toile(NL*1.36,NH*1.62,2.2,c=>{c.imageSmoothingQuality='high';c.drawImage(e,0,0,NL*1.36,NH*1.62);const R=teinte(NUIT,[AIR,'#3f4e80','#0c1126'][ton],[.42,.1,.16][ton]),v=[.44,.3,.2][ton],k=[.34,.5,.66][jour]+.06*ton,L=[NL*(1.5-.8*jour/2),-NH*3],r=rn(f*131+ton*17+jour*5+3),ht=NH*(.8+.14*(f%3)),pied=NH*(fin?1.42:1.34),Q=[],vh='#'+css(ramp(R,v)).match(/\d+/g).slice(0,3).map(n=>(+n).toString(16).padStart(2,'0')).join('');
 /* agrandi, son bord de lune ferait un cerceau : il s'efface, celui des bourgeons le remplace */c.globalCompositeOperation='source-atop';c.fillStyle=css(ramp(R,v+k*.2),.62);c.fillRect(0,0,NL*1.4,NH*1.7);
 for(let j=0;j<3;j++){const n=[4,4,5][j],q=[fin?.66:.55,.3,.04][j];for(let i=0;i<n;i++){const u=((i+.5+(r()-.5)*.5)/n*2-1)*[.8,.92,.97][j];Q.push([u,q+(r()-.5)*.1,.25+.13*r()])}}
 for(const [u,q,l] of Q){const top=ht*Math.pow(Math.max(0,1-u*u),.62),X=NL*.68+u*NL*.5,Y=pied-top*q,w=NL*l,h=ht*(.26+.45*l)*(.75+.25*(1-Math.abs(u)));
  /* sur les flancs ils dépassent et cassent le contour ; dessus, le grand bord de lune reste entier */c.globalCompositeOperation=q>.15&&Math.abs(u)>.4?'source-over':'source-atop';HB.amas(c,X,Y,w,h,(r()*9e4)|0,R,v+.02*q,k*(.8+.3*q),L,fin?undefined:vh)}
 c.globalCompositeOperation='source-over'});
/* sans : la septième tour n'est dans aucune fin, elle ne se bâtit pas pour elles */function bati(sans){if(B)return;B={N:[],P:[],T:{}};
 HUB7.regle({W:LA,H:731,D:LB.coarse?1:1.5,geo:{aff:true,hz:560,cen:{u:1,x:650,y:600},vp:{},towers:[],mx:650,my:392,mr:182}});HB.ciel();B.ciel=HB.sky();
 for(let t=0;t<3;t++){B.N[t]=[];for(let j=0;j<3;j++){B.N[t][j]=[];for(let f=0;f<NF;f++)B.N[t][j][f]=nuage(t,j,f)}
  B.P[t]=[0,1,2].map(j=>B.N[t][j].map((_,f)=>plein(t,j,f)))}
 /* ceux que l'on frôle */for(const [K,t,J,fin] of [[B.P,1,[1,2]],[B.P,2,[1,2]],...[0,1,2].map(t=>[B.N,t,[0,1,2],1])])for(const j of J)for(let f=0;f<NF;f++)K[t][j][f].gros=gros(K[t][j][f],t,j,f,fin);
 HUB7.regle({D:LB.coarse?.7:1,geo:{aff:true,hz:-150*7,cen:{u:1,x:0,y:0},vp:{},towers:[],mx:0,my:0,mr:1}});if(!sans)B.t7=HB.tour7({x:0,y:0,s:7,n:7});}
/* la septième tour, à sa place : l'image du Hub, sa cloche, ses bannières vivantes */
function tour7(c,X,h,Z,t,blanc=0){const [x,y,s]=CA.p(X,h,Z);HUB7.regle({T:t});HB.setT7(B.t7);c.save();c.translate(x,y);c.scale(s/7,s/7);HB.dessine7(c,0,0,7,blanc);c.restore()}
const COL=n=>LB.vol.rgb(LB.CH_COL[n]).join();
let tourN;/* les six tours : beffroi.js */
const vign=(c,a)=>{const g=c.createRadialGradient(480,260,300,480,270,760);g.addColorStop(0,'rgba(5,7,24,0)');g.addColorStop(1,`rgba(5,7,24,${a})`);c.fillStyle=g;c.fillRect(X0,0,LA,540)};
/* des oiseaux qui tournent autour d'un point du lieu, chacun à sa distance */
function oiseaux(c,t,X,h,Z,R,n,L){for(let i=0;i<n;i++){const a=t*.42+i*.37+(i%3)*.9,x=X+Math.cos(a)*R*(1+.13*(i%4)),z=Z+Math.sin(a)*R,y=h+Math.sin(t*.9+i*1.9)*6+i%5*5;L.push([z,()=>{const [q,p,s]=CA.p(x,y,z),k=3.6*s,b=.6*Math.sin(t*7+i*1.7)*(Math.sin(t*.8+i)>-.4?1:.12),v=-Math.sin(a);c.fillStyle='#0b1022';c.beginPath();c.moveTo(q-k,p-k*b);c.quadraticCurveTo(q-k*.4,p-k*.35,q,p+k*.12);c.quadraticCurveTo(q+k*.4,p-k*.35,q+k,p-k*b);c.quadraticCurveTo(q+k*.35,p+k*.05,q+v*k*.2,p+k*.34);c.quadraticCurveTo(q-k*.35,p+k*.05,q-k,p-k*b);c.fill()}])}}
/* ---------- la mer de nuages : des rangs fixes dans le lieu, de l'horizon jusqu'à nous ; chacun dérive à son allure ---------- */
const RANGS=(()=>{const L=[],r=rn(61);let Z=-1700,p=34;while(Z<8000){L.push({Z,p,i:L.length,sd:(r()*1e5)|0,v:(r()<.5?-1:1)*(2+r()*4)});Z+=p;p*=1.042+.03*(Z>0)}return L})();
/* un rang : la nappe pleine dessous, puis ses nuages. lune : X du lieu sous la lune */
function rang(c,R,t,o){const d=R.Z-CA.z,D0=o.pres||26;if(d<D0||R.Z<(o.Zm||-1e9))return;const s=F/d,l=R.p*2.7,ht=l*NH/NL*(o.haut||.74),loin=cl(d/5200),d_=o.ref?Math.max(30,R.Z-o.ref.z):d,ton=d_<620?2:d_<2300?1:0,y=CA.vy+(CA.h-o.h)*s;if(y-ht*s*1.6>560)return;const flux=(R.i%7)===3;
 const v=lp(.24,.5,Math.pow(loin,.55)),bas=(1-sm(cl((d-D0)/110)))*ht*1.6;{const K=ramp(teinte(NUIT,AIR,.4*loin),v),a=1,b=ht*s;const Y=y+bas*s;c.fillStyle=lg(c,0,Y-b*.3,0,Y+b*.75,[[0,css(K,0)],[1,css(K,a)]]);c.fillRect(X0,Y-b*.3,LA,560-Y+b)}
 const pas=l*.62,dr=R.v*t,x0=CA.x+(X0-CA.vx)/s-l,x1=CA.x+(X1-CA.vx)/s+l,i0=Math.floor((x0-dr)/pas),i1=Math.ceil((x1-dr)/pas);const L=[];for(let i=i0;i<=i1;i++){const g=rn(1+Math.abs(R.sd+i*7919)%99991);g();const x_=i*pas+(g()-.5)*pas*.7;L.push([x_+dr,.62+g()*.75,(g()*NF)|0,g(),g(),x_])}
 L.sort((a,b)=>b[1]-a[1]);for(const [x,z,f,a,b,x_] of L){const e=x-(o.lune||0)*(1),xe=o.ref?CA.vx+(x_-o.ref.x)*F/d_:CA.vx+(x-CA.x)*s,/* le côté éclairé d'un nuage est choisi une fois par plan : il ne saute pas quand l'œil avance */dl=Math.abs(xe-(o.lx==null?480:o.lx))/620,jour=dl<.36?2:dl<.8?1:0,E=B.N[ton][jour][f],h=o.h-bas+Math.sin(t*.5+a*9)*ht*.03-(1-z)*ht*.1+o.h*0+(o.ronde>0?onde(x,R.Z,o.ronde):0)+R.p*.34*Math.sin(x*.0042+R.Z*.0037+t*.05)*Math.sin(x*.0017-R.Z*.0021);pose(c,E,x,h-ht*.12,R.Z+b,l*z*1.36,ht*z*1.62*.95,{g:xe>(o.lx==null?480:o.lx),a:1})}
 /* la brume dort dans les creux, un rang sur sept : c'est elle qui sépare les plans */if(flux&&d>160){const g=lg(c,0,y-ht*s*.9,0,y+ht*s*.9,[[0,'rgba(150,166,214,0)'],[.6,`rgba(150,166,214,${.26*(1-.4*loin)})`],[1,'rgba(150,166,214,0)']]);c.fillStyle=g;c.fillRect(X0,y-ht*s*.9,LA,ht*s*1.8)}}
const onde=(x,z,r)=>{const d=Math.hypot(x,z)-r;return d>90||d<-260?0:(d>0?1-d/90:Math.exp(d/90))*30*Math.min(1,200/Math.max(60,r)+.5)};
/* ciel : à l'infini, il ne bouge qu'avec le regard */
function ciel(c,o={}){const e=B.ciel,z=o.z||1,hy=CA.vy;c.save();c.translate(o.lx==null?480:o.lx,hy);c.scale(z,z);c.drawImage(e,-e.w/2,-560,e.w,e.h);c.restore();/* là où l'image du ciel s'arrête, son bord se prolonge */{const x0=(o.lx==null?480:o.lx)-e.w/2*z,x1=x0+e.w*z,k=e.width/e.w;if(x0>X0)c.drawImage(e,2,0,2*k,e.height,X0-1,hy-560*z,x0-X0+3,e.h*z);if(x1<X1)c.drawImage(e,e.width-4*k,0,2*k,e.height,x1-2,hy-560*z,X1-x1+3,e.h*z)}c.fillStyle='#6a7bab';c.fillRect(X0,hy+(e.h-560)*z-1,LA,600)}
/* peindre dans l'ordre de la profondeur : L = [[Z, f], …] et les rangs de la mer */
function scene(c,t,L,o){const A=RANGS.map(R=>[R.Z,()=>rang(c,R,t,o)]).concat(L);A.sort((a,b)=>b[0]-a[0]);for(const q of A)if(q[0]>CA.z+8&&(o.max==null||q[0]<o.max))q[1]()}
/* les pièces d'un plan, cuites une par une : RECETTES[nom] = { pièce : fonction, ou liste de fonctions }. cuit(nom) finit et rend tout ; prepare(nom) en cuit une seule et rend vrai tant qu'il en reste ; oublie(nom) les rend */
const RECETTES={},manque=nom=>{const b=B[nom]||(B[nom]={}),R=RECETTES[nom];for(const k in R){if(typeof R[k]==='function'){if(!b[k])return()=>{b[k]=R[k]()}}else{const L=b[k]||(b[k]=[]);if(L.length<R[k].length)return()=>{L.push(R[k][L.length]())}}}return null};
const cuit=nom=>{for(let f=manque(nom);f;f=manque(nom))f();return B[nom]},prepare=nom=>{const f=manque(nom);if(f)f();return!!f},oublie=nom=>{const v=x=>{if(x)x.getContext?LB.mem.zero(x):typeof x==='object'&&Object.values(x).forEach(v)};v(B[nom]);delete B[nom]};
/*PLANS*/
return{loc:s=>eval(s),plans:PL,prepare,oublie,bati,CA,CLE,pret,get B(){return B}}})();
