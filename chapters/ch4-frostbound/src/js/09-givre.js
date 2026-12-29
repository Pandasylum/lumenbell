/* ---------- G4 : le givre du chapitre : amas, pointes, lance, éclat, sillon, poudre, souffle, neige qui tombe ----------
   Pièces cuites une fois ; en direct, une image par pièce. Formes de lumière : LB.fx. Vortex du tenir : LB.vortex (commun), matière givre. */
const G4=(()=>{const {E,T,TAU,cl,rn,poly,lisse,ligne,neige}=K4,{cristal}=LB.matiere,FX=LB.fx;
const VX4=LB.vortex.make(),NOY=VX4.NOY;NOY.t.givre=['#0f3a68','#2b77a8','#7fc8dc','#f4fff8'];NOY.t.ombre=['#030a1e','#0c1f42','#1f4a78','#bfe8ea'];   /* givre : phases I à III ; ombre : la lame de la Sentinelle */
const TG=['#1c5f94','#86cfe0','#f7fffa'],RUB=[[11,'rgba(28,95,148,.75)',1],[7,'#86cfe0',.78],[3,'#f7fffa',.5]];
let P=null;LB.mem.onLost(()=>{P=null});const k=()=>Math.min(LB.dpr,2);
/* amas : un ou deux grands cristaux déportés, leurs rejets inégaux, des éclats couchés au pied ; couche du fond sombre, couche de devant claire, neige soulevée. Trois amas, trois silhouettes */
const amas=(s,h)=>LB.cacheLayer(200,218,c=>{c.translate(100,200);const r=rn(s),C=LB.matiere.cristal,m=(r()-.5)*34,pic=x=>Math.pow(Math.max(.12,1-Math.abs(x-m)/70),1.15);
  for(const[n,e,k,v]of[[6,46,.86,-.12],[5,38,1,.02],[7,50,.42,.1]])for(let i=0;i<n;i++){const x=((i*.618+r()*.3+s*.13)%1*2-1)*e,l=h*k*pic(x)*(.55+.45*r());C(c,x,k<.5?3:0,(x-m)*.0125+(r()-.5)*.3,Math.max(12,l),4+l*.075+r()*3,v+.06*(r()-.5))}
  C(c,m,1,(r()-.5)*.24,h*.97,13+r()*3,.04);neige(c,-52,52,5,13,s+3,1)},{k:k()});
const pointe=(s,h)=>LB.cacheLayer(60,80,c=>{c.translate(30,74);const r=rn(s),C=LB.matiere.cristal,d=r()<.5?-1:1;C(c,-9*d,0,-.42*d,h*(.36+.2*r()),4.6,-.06);C(c,8*d,0,.26*d,h*(.6+.16*r()),5.6,-.02);C(c,-1*d,1,(r()-.5)*.24,h,7,.04);C(c,-13*d,2,-.85*d,h*.26,3.2,.12);C(c,14*d,2,.7*d,h*(.24+.14*r()),3.8,.12);neige(c,-17,17,4,5,s+5,1)},{k:k()});
/* lance : fût de glace torsadé, tête en feuille, garde de cristaux ; pointe à droite (x = 0), 150 de long */
const lance=()=>LB.cacheLayer(170,50,c=>{c.translate(162,25);poly(c,[[-150,-1],[-46,-4.4],[-46,4.4],[-150,1]],T('glace',.24));poly(c,[[-150,-1],[-46,-4.4],[-46,-.6],[-150,0]],T('glace',.82));for(let i=0;i<8;i++){const x=-142+i*12;ligne(c,[[x,1.6],[x+7,-2.6-i*.2]],T('glace',.96,.8),1.1)}
  cristal(c,-40,-2,-2.2,19,4,.1);cristal(c,-40,2,-.94,19,4,-.1);cristal(c,-52,-2,-2.4,13,3,.1);cristal(c,-52,2,-.74,13,3,-.1);
  poly(c,[[3,0],[-26,-10.5],[-48,-5],[-42,0]],T('glace',.9));poly(c,[[3,0],[-26,10.5],[-48,5],[-42,0]],T('glace',.3));poly(c,[[3,0],[-26,-3.2],[-42,0],[-26,3.4]],T('glace',.62));c.strokeStyle='#fbfff6';c.lineWidth=1.4;c.lineCap='round';c.beginPath();c.moveTo(-46,-5);c.lineTo(-26,-10.5);c.lineTo(3,0);c.stroke()},{k:k()});
const eclat=()=>LB.cacheLayer(64,34,c=>{c.translate(32,17);poly(c,[[-28,0],[-6,-10],[25,0],[-4,3]],T('glace',.86));poly(c,[[-28,0],[-6,9],[25,0],[-4,3]],T('glace',.24));poly(c,[[-14,-1],[-5,-6],[14,0],[-4,2]],T('glace',.6));c.strokeStyle='#fbfff6';c.lineWidth=1.3;c.lineCap='round';c.beginPath();c.moveTo(-27,-.5);c.lineTo(-6,-10);c.lineTo(24,-.4);c.stroke()},{k:k()});
/* les six amas ne servent qu'à la phase I : rendus en la quittant. amasP(i) : le i-ème, cuit s'il manque (0 à 2 hauts, 3 à 5 bas) ; prets() en cuit un par appel, faux quand tout est prêt */
const AM=[[3,150],[11,172],[23,140],[31,62],[37,74],[43,58]];let AP=[];LB.mem.set('amas4',{uses:['p1'],free(){AP.forEach(LB.mem.zero);AP=[]}});LB.mem.onLost(()=>{AP=[]});
const amasP=i=>{LB.mem.use('amas4');return AP[i]||(AP[i]=amas(...AM[i]))},prets=()=>{const i=AM.findIndex((a,i)=>!AP[i]);return i>=0&&!!amasP(i)};
const init=()=>P||(P={pt:[pointe(5,50),pointe(8,60),pointe(13,46)],lance:lance(),eclat:eclat(),so:LB.cacheLayer(120,30,c=>{c.translate(60,18);neige(c,-50,50,2,15,9,1);neige(c,-30,42,5,8,19,1)},{k:k()})});
/* pièce posée au sol : (x, y) pied, s échelle, g levée 0 à 1 (elle perce la dalle : la base reste cachée) */
function pose(c,I,w,h,b,x,y,s,g){if(g<=.02)return;const gg=Math.min(1.06,g),W=w*s*(.7+.3*gg),Hh=h*s,vis=(b/h)*gg+(1-b/h);c.drawImage(I,0,0,I.width,I.height*vis,x-W/2,y-b*s*gg,W,Hh*vis);const m=W*1.06*Math.min(1,g*2)*(.3+.7*Math.min(1,g*1.5));c.drawImage(init().so,x-m/2,y-m*.13,m,m*.25);LB.matiere.haleine(c,x,y,w*s*.3,h*s*.8,g,LB.matiere.now,Math.abs(Math.round(x))%80)}
const gAmas=(c,i,x,y,s,g)=>pose(c,amasP(i%3),200,218,200,x,y,s,g),gBas=(c,i,x,y,s,g)=>pose(c,amasP(3+i%3),200,218,200,x,y,s,g),gPt=(c,i,x,y,s,g)=>pose(c,init().pt[i%3],60,80,74,x,y,s,g);
function dLance(c,x,y,a,g,s){if(g<=.02)return;s=s||1;c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);const w=init().lance.width,q=Math.max(.02,g);c.drawImage(init().lance,w*(1-q),0,w*q,init().lance.height,-162+170*(1-q),-25,170*q,50);c.restore()}
function dEclat(c,x,y,a,s){if(s<=.03)return;c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);c.drawImage(init().eclat,-32,-17,64,34);c.restore()}
/* sillon de gel : la dalle s'ouvre en creux, la glace monte dedans */
function sillon(c,pts,u,w,a){if(u<=0)return;const g=c.globalAlpha;c.globalAlpha=g*(a==null?1:a);FX.brisure(c,pts.map(p=>[p[0]+1,p[1]+2]),u,w*1.9,'#0a2148',.4);FX.brisure(c,pts,u,w*1.2,'#3f96bf',.4);FX.brisure(c,pts,u,w*.5,'#f4fff8',.4);c.globalAlpha=g}
const poudre=FX.poudre;   /* poudre de neige soulevée (commune) */
/* bris de glace (commun) */
function bris(c,x,y,d,n,r,seed,dur){dur=dur||.8;if(d>=0&&d<=dur)LB.matiere.bris(c,x,y,d,n,r,seed||1,dur)}
/* souffle : le souffle de givre commun ; pts = 4 points de Bézier, front et queue de 0 à 1 */
const bz=(p,i,u)=>{const v=1-u;return v*v*v*p[0][i]+3*v*v*u*p[1][i]+3*v*u*u*p[2][i]+u*u*u*p[3][i]};
function souffle(c,p,k0,k1,w0,w1,t,al){LB.matiere.bise(c,u=>[bz(p,0,u),bz(p,1,u)],u=>(w0+(w1-w0)*u)*1.05,k0,k1,t,al)}
/* flocons : trois grosseurs, un remplissage chacune ; tempête : traits effilés, groupés */
const FL=(()=>{const r=rn(77);return Array.from({length:LB.lowMem?90:150},()=>[r()*1300,r()*560,r(),r()*6.28,14+r()*22])})();
function neigeAir(c,t,cam,a,x0,w){x0=x0==null?-E:x0;w=w||960+2*E;for(let j=0;j<3;j++){c.fillStyle=['rgba(180,216,230,.55)','rgba(226,244,244,.8)','rgba(250,255,248,.95)'][j];c.beginPath();for(let i=j;i<FL.length;i+=3){const f=FL[i],z=.35+j*.38+f[2]*.2,y=((f[1]+t*f[4]*z*1.4)%560)-10,x=x0+((((f[0]+Math.sin(t*.7+f[3])*14*z-cam*z-t*12*z)%w)+w)%w),r=.7+z*1.25;c.moveTo(x+r,y);c.ellipse(x,y,r,r*.86,0,0,TAU)}c.fill()}}
function tempete(c,t,a){if(a<=.02)return;for(let j=0;j<2;j++){const r=rn(321+j);c.fillStyle=j?'rgba(248,255,250,'+.5*a+')':'rgba(134,190,216,'+.42*a+')';c.beginPath();for(let i=0;i<(LB.lowMem?12:24);i++){const sp=640+r()*520,y0=r()*560,x=((r()*1700-t*sp)%1700+1700)%1700-300,l=40+r()*90,y=(y0+t*sp*.16)%560,w=(.7+r()*1.5)*(j?.7:1.2);c.moveTo(x,y);c.lineTo(x-l*.35,y+l*.056+w);c.lineTo(x-l,y+l*.16);c.lineTo(x-l*.35,y+l*.056-w)}c.fill()}}
/* givre qui fleurit autour d'une lanterne : l'annonce d'un éclat */
function fleur(c,x,y,u,t){if(u<=0)return;const r=8+26*u;c.save();c.translate(x,y);c.rotate(t*.35);for(let i=0;i<6;i++){c.rotate(TAU/6);cristal(c,0,-3,0,r,2.6+1.4*u,.1);if(u>.35){cristal(c,0,-r*.5,.9,r*.42,1.8,.14);cristal(c,0,-r*.5,-.9,r*.42,1.8,.14)}}c.restore();FX.etoile(c,x,y,9+7*u,4,t*.35+.5,'#fbfff6',.3)}
/* buée : deux coups de pinceau qui montent et s'effilent */
function buee(c,m,d,dir){if(!m||d<0||d>1.3)return;for(let j=0;j<2;j++){const u=cl((d-j*.16)/1.1);if(u<=0||u>=1)continue;const g=c.globalAlpha;c.globalAlpha=g*.6*Math.sin(Math.PI*u);FX.virgule(c,m[0]-dir*(10+u*20+j*5),m[1]-u*15-j*3,8+u*10,4+u*5,dir>0?.4:-.2,dir>0?3.6:3.4,3.6*(1-u*.4),j?'#e9f7f2':'#9fcadb');c.globalAlpha=g}}
/* la neige d'une épaule ou d'un capuchon : des paquets qui glissent et tombent, sans éclat */
const paquets=LB.matiere.neigeTombe;
return{paquets,VX4,init,prets,gAmas,gBas,gPt,dLance,dEclat,sillon,poudre,bris,souffle,neigeAir,tempete,fleur,buee,RUB,TG,bz}})();
