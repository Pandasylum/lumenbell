/* ---------- G4 : le givre du chapitre : amas, pointes, lance, éclat, sillon, poudre, souffle, neige qui tombe ----------
   Pièces cuites une fois ; en direct, une image par pièce. Formes de lumière : LB.fx. Vortex du tenir : LB.vortex (commun), matière givre. */
const G4=(()=>{const {E,R,T,TAU,cl,ez,lp,rn,lg,poly,lisse,ligne,neige,cristal}=K4,FX=LB.fx;
const VX4=LB.vortex.make({rim:a=>'rgba(214,240,246,'+a+')'}),NOY=VX4.NOY;NOY.t.givre=['#0f3a68','#2b77a8','#7fc8dc','#f4fff8'];NOY.sh.givre='leaf';NOY.t.ombre=['#030a1e','#0c1f42','#1f4a78','#bfe8ea'];   /* givre : phases I à III ; ombre : la lame de la Sentinelle */
const TG=['#1c5f94','#86cfe0','#f7fffa'],RUB=[[11,'rgba(28,95,148,.75)',1],[7,'#86cfe0',.78],[3,'#f7fffa',.5]],ICE4=['#f7fffa','#86cfe0','#3f96bf','#c9f0f2'];
let P=null;LB.mem.onLost(()=>{P=null});const k=()=>Math.min(LB.dpr,2);
/* amas : cristaux en éventail qui percent la dalle, couche du fond sombre, couche de devant claire, neige soulevée au pied */
const amas=(s,h)=>LB.cacheLayer(150,210,c=>{c.translate(75,200);const r=rn(s);for(let i=0;i<5;i++){const u=i/4*2-1;cristal(c,u*38+r()*6,-2,u*.5+(r()-.5)*.16,h*(.86-.34*Math.abs(u))*(.8+.2*r()),9+r()*4,-.17)}
  for(let i=0;i<5;i++){const u=i/4*2-1;cristal(c,u*33+(r()-.5)*8,0,u*.36+(r()-.5)*.14,h*(1-.5*Math.abs(u))*(.82+.18*r()),10+r()*5,.0)}
  for(let i=0;i<4;i++){const u=i/3*2-1;cristal(c,u*42+(r()-.5)*8,2,u*.62+(r()-.5)*.2,h*(.36+.14*r()),6+r()*3,.08)}
  neige(c,-52,52,5,13,s+3,1)},{k:k()});
const pointe=(s,h)=>LB.cacheLayer(60,80,c=>{c.translate(30,74);const r=rn(s);cristal(c,-7,0,-.34,h*.62,5,-.12);cristal(c,8,0,.3,h*.7,5.4,-.06);cristal(c,0,1,(r()-.5)*.2,h,6.4,.04);cristal(c,-12,2,-.7,h*.34,3.4,.1);cristal(c,13,2,.62,h*.38,3.6,.1);neige(c,-17,17,4,5,s+5,1)},{k:k()});
/* lance : fût de glace torsadé, tête en feuille, garde de cristaux ; pointe à droite (x = 0), 150 de long */
const lance=()=>LB.cacheLayer(170,50,c=>{c.translate(162,25);poly(c,[[-150,-1],[-46,-4.4],[-46,4.4],[-150,1]],T('glace',.24));poly(c,[[-150,-1],[-46,-4.4],[-46,-.6],[-150,0]],T('glace',.82));for(let i=0;i<8;i++){const x=-142+i*12;ligne(c,[[x,1.6],[x+7,-2.6-i*.2]],T('glace',.96,.8),1.1)}
  cristal(c,-40,-2,-2.2,19,4,.1);cristal(c,-40,2,-.94,19,4,-.1);cristal(c,-52,-2,-2.4,13,3,.1);cristal(c,-52,2,-.74,13,3,-.1);
  poly(c,[[3,0],[-26,-10.5],[-48,-5],[-42,0]],T('glace',.9));poly(c,[[3,0],[-26,10.5],[-48,5],[-42,0]],T('glace',.3));poly(c,[[3,0],[-26,-3.2],[-42,0],[-26,3.4]],T('glace',.62));c.strokeStyle='#fbfff6';c.lineWidth=1.4;c.lineCap='round';c.beginPath();c.moveTo(-46,-5);c.lineTo(-26,-10.5);c.lineTo(3,0);c.stroke()},{k:k()});
const eclat=()=>LB.cacheLayer(64,34,c=>{c.translate(32,17);poly(c,[[-28,0],[-6,-10],[25,0],[-4,3]],T('glace',.86));poly(c,[[-28,0],[-6,9],[25,0],[-4,3]],T('glace',.24));poly(c,[[-14,-1],[-5,-6],[14,0],[-4,2]],T('glace',.6));c.strokeStyle='#fbfff6';c.lineWidth=1.3;c.lineCap='round';c.beginPath();c.moveTo(-27,-.5);c.lineTo(-6,-10);c.lineTo(24,-.4);c.stroke()},{k:k()});
const init=()=>P||(P={am:[amas(3,150),amas(11,172),amas(23,140)],bas:[amas(31,62),amas(37,74),amas(43,58)],pt:[pointe(5,50),pointe(8,60),pointe(13,46)],lance:lance(),eclat:eclat(),so:LB.cacheLayer(120,30,c=>{c.translate(60,18);neige(c,-50,50,2,15,9,1);neige(c,-30,42,5,8,19,1)},{k:k()})});
/* pièce posée au sol : (x, y) pied, s échelle, g levée 0 à 1 (elle perce la dalle : la base reste cachée) */
function pose(c,I,w,h,b,x,y,s,g){if(g<=.02)return;const gg=Math.min(1.06,g),W=w*s*(.7+.3*gg),Hh=h*s,vis=(b/h)*gg+(1-b/h);c.drawImage(I,0,0,I.width,I.height*vis,x-W/2,y-b*s*gg,W,Hh*vis);const m=W*1.06*Math.min(1,g*2);c.drawImage(init().so,x-m/2,y-m*.13,m,m*.25)}
const gAmas=(c,i,x,y,s,g)=>pose(c,init().am[i%3],150,210,200,x,y,s,g),gBas=(c,i,x,y,s,g)=>pose(c,init().bas[i%3],150,210,200,x,y,s,g),gPt=(c,i,x,y,s,g)=>pose(c,init().pt[i%3],60,80,74,x,y,s,g);
function dLance(c,x,y,a,g,s){if(g<=.02)return;s=s||1;c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);const w=init().lance.width,q=Math.max(.02,g);c.drawImage(init().lance,w*(1-q),0,w*q,init().lance.height,-162+170*(1-q),-25,170*q,50);c.restore()}
function dEclat(c,x,y,a,s){if(s<=.03)return;c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);c.drawImage(init().eclat,-32,-17,64,34);c.restore()}
/* sillon de gel : la dalle s'ouvre en creux, la glace monte dedans */
function sillon(c,pts,u,w,a){if(u<=0)return;const g=c.globalAlpha;c.globalAlpha=g*(a==null?1:a);FX.brisure(c,pts.map(p=>[p[0]+1,p[1]+2]),u,w*1.9,'#0a2148',.4);FX.brisure(c,pts,u,w*1.2,'#3f96bf',.4);FX.brisure(c,pts,u,w*.5,'#f4fff8',.4);c.globalAlpha=g}
const poudre=FX.poudre;   /* poudre de neige soulevée (commune) */
/* bris de glace : éclats nets, puis poudre fine */
function bris(c,x,y,d,n,r,seed,dur){dur=dur||.8;if(d<0||d>dur)return;FX.gerbe(c,x,y,Math.max(.001,d/dur),n,r,'#86cfe0',seed);FX.gerbe(c,x,y,Math.max(.001,d/dur*.92),n>>1,r*.8,'#f7fffa',seed+3);const q=rn(seed+11);for(let i=0;i<Math.min(7,n>>1);i++){const a=-Math.PI/2+(q()-.5)*4,v=r*(1.3+q()*1.4),z=.34*(.5+q())*(1-d/dur);dEclat(c,x+Math.cos(a)*v*d,y+Math.sin(a)*v*d+430*d*d,q()*6+d*(6+q()*8),z)}}
/* souffle : flot plein, effilé au départ, qui ondule ; pts = 4 points de Bézier, front et queue de 0 à 1 */
const bz=(p,i,u)=>{const v=1-u;return v*v*v*p[0][i]+3*v*v*u*p[1][i]+3*v*u*u*p[2][i]+u*u*u*p[3][i]};
function souffle(c,p,k0,k1,w0,w1,t,al,ph){if(k1-k0<.03||al<=0)return;const N=12,g=c.globalAlpha;[[1,'#2b77a8',.72],[.7,'#86cfe0',.85],[.34,'#f4fffa',.95]].forEach(([m,col,a],j)=>{const H1=[],B1=[],e1=k1-j*.03*(k1-k0);for(let i=0;i<=N;i++){const x=i/N,u=k0+(e1-k0)*x,x0=bz(p,0,u),y0=bz(p,1,u),x2=bz(p,0,Math.min(1,u+.01)),y2=bz(p,1,Math.min(1,u+.01)),x1=bz(p,0,Math.max(0,u-.01)),y1=bz(p,1,Math.max(0,u-.01)),l=Math.hypot(x2-x1,y2-y1)||1,nx=-(y2-y1)/l,ny=(x2-x1)/l,W=(w0+(w1-w0)*u)*m*Math.pow(Math.sin(Math.min(1,.12+x*.95)*Math.PI),.5),a1=W*(1+.2*Math.sin(t*15-u*13+j+ph)),a2=W*(1+.2*Math.sin(t*15-u*13+j+ph+2.3));H1.push([x0+nx*a1,y0+ny*a1]);B1.push([x0-nx*a2,y0-ny*a2])}
    c.globalAlpha=g*al*a;c.fillStyle=col;lisse(c,H1.concat(B1.reverse()),1);c.fill()});c.globalAlpha=g}
/* tenir puis relâcher : les éclats de givre du sort se rangent un à un dans la boule (LB.vortex.charge) ; relâchée, elle éclate en lames et en bris */
function tenir(c,t,o){const C=o.C;VX4.charge(c,t,Object.assign({mat:'givre',R:15,puce:dEclat,sillage:'rgba(134,207,224,.75)',eclate:(c,d)=>{const u=d/.4;if(u<1)FX.lames(c,C[0],C[1],4,16+58*ez(cl(u*2)),11,.4,7*(1-u),['#3f96bf','#c9f0f2','#fbfff6']);bris(c,C[0],C[1],d,16,120,o.seed,.45)}},o))}
/* flocons : trois grosseurs, un remplissage chacune ; tempête : traits effilés, groupés */
const FL=(()=>{const r=rn(77);return Array.from({length:LB.lowMem?90:150},()=>[r()*1300,r()*560,r(),r()*6.28,14+r()*22])})();
function neigeAir(c,t,cam,a,x0,w){x0=x0==null?-E:x0;w=w||960+2*E;for(let j=0;j<3;j++){c.fillStyle=['rgba(180,216,230,.55)','rgba(226,244,244,.8)','rgba(250,255,248,.95)'][j];c.beginPath();for(let i=j;i<FL.length;i+=3){const f=FL[i],z=.35+j*.38+f[2]*.2,y=((f[1]+t*f[4]*z*1.4)%560)-10,x=x0+((((f[0]+Math.sin(t*.7+f[3])*14*z-cam*z-t*12*z)%w)+w)%w),r=.7+z*1.25;c.moveTo(x+r,y);c.ellipse(x,y,r,r*.86,0,0,TAU)}c.fill()}}
function tempete(c,t,a){if(a<=.02)return;for(let j=0;j<2;j++){const r=rn(321+j);c.fillStyle=j?'rgba(248,255,250,'+.5*a+')':'rgba(134,190,216,'+.42*a+')';c.beginPath();for(let i=0;i<(LB.lowMem?12:24);i++){const sp=640+r()*520,y0=r()*560,x=((r()*1700-t*sp)%1700+1700)%1700-300,l=40+r()*90,y=(y0+t*sp*.16)%560,w=(.7+r()*1.5)*(j?.7:1.2);c.moveTo(x,y);c.lineTo(x-l*.35,y+l*.056+w);c.lineTo(x-l,y+l*.16);c.lineTo(x-l*.35,y+l*.056-w)}c.fill()}}
/* givre qui fleurit autour d'une lanterne : l'annonce d'un éclat */
function fleur(c,x,y,u,t){if(u<=0)return;const r=8+26*u;c.save();c.translate(x,y);c.rotate(t*.35);for(let i=0;i<6;i++){c.rotate(TAU/6);cristal(c,0,-3,0,r,2.6+1.4*u,.1);if(u>.35){cristal(c,0,-r*.5,.9,r*.42,1.8,.14);cristal(c,0,-r*.5,-.9,r*.42,1.8,.14)}}c.restore();FX.etoile(c,x,y,9+7*u,4,t*.35+.5,'#fbfff6',.3)}
/* buée : deux coups de pinceau qui montent et s'effilent */
function buee(c,m,d,dir){if(!m||d<0||d>1.3)return;for(let j=0;j<2;j++){const u=cl((d-j*.16)/1.1);if(u<=0||u>=1)continue;const g=c.globalAlpha;c.globalAlpha=g*.6*Math.sin(Math.PI*u);FX.virgule(c,m[0]-dir*(10+u*20+j*5),m[1]-u*15-j*3,8+u*10,4+u*5,dir>0?.4:-.2,dir>0?3.6:3.4,3.6*(1-u*.4),j?'#e9f7f2':'#9fcadb');c.globalAlpha=g}}
/* la neige d'une épaule ou d'un capuchon : des paquets qui glissent et tombent, sans éclat */
function paquets(c,x,y,d,w,g,sol){if(d<0||d>1.1)return;const q=rn(g);for(let i=0;i<9;i++){const x0=(q()-.5)*w,v=(q()-.5)*46,t=d-q()*.22,r=1.6+q()*3.4;if(t<0)continue;const Y=y-10*t+330*t*t+q()*10;if(Y>y+(sol||170))continue;c.fillStyle=i%3?'rgba(246,252,250,.95)':'rgba(176,212,228,.95)';c.beginPath();c.ellipse(x+x0+v*t,Y,r*1.2,r,x0,0,TAU);c.fill()}}
return{paquets,VX4,init,gAmas,gBas,gPt,dLance,dEclat,sillon,poudre,bris,souffle,tenir,neigeAir,tempete,fleur,buee,RUB,TG,ICE4,bz}})();
