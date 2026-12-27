/* ================= L'esprit du Veilleur, dans chaque contre =================
   Kevin, 27 déc. 2026 : « de beau contre animé avec l'esprit, c'est le pivot de la puissance ». Un contre par sort, il répond à ce sort-là ; les rages et l'ultime ont les leurs (NE, rages.js).
   Une fiche LB.esprit chacun : cles (le geste), pas (les appuis, jamais deux fois les mêmes). ESP.corps se peint devant le Premier et derrière le Veilleur (dos d'un contre) ; le Veilleur le guide (GU).
   frappe : quand son bâton touche ; h, dans le contre : quand le Premier est touché. */
const NS={
 /* la chaîne : il renvoie la pierre d'où elle vient. Bâton armé derrière lui, il passe sous la hanche et cueille le bloc au ras des dalles */
 chaine:{K:1.9,sol:GY-6,L:78,cour:.5,ne:[0,.26],part:[1.5,2.05],frappe:[.66],
  cles:[[0,22,-104,-1.4,0,.3,1,60],[.2,2,-112,-2.15,-.13,.8,2,50],[.42,-8,-116,-2.75,-.22,1.2,3,47],[.66,22,-88,-5.38,.22,2,-2,84,1],[.86,44,-110,-6.95,.02,1.6,2,98],[1.12,42,-112,-7.15,-.05,1.1,2,100],[1.5,22,-104,-7.68,0,.4,1,96],[9,22,-104,-7.68,0,.3,1,96]],
  pas:{ar:[36,[.16,.36,4,8],[.44,.62,58,9]],av:[96,[.05,.24,80,6],[.42,.63,150,13]],plie:[[0,1],[.42,9],[.66,13],[.88,5],[1.5,2]],deux:[[.08,0],[.3,1],[1.05,1],[1.3,0]]}},
 /* les éclats : la boule crève devant lui, il les frappe au vol, l'un d'en haut, l'autre d'un revers qui remonte */
 eclats:{K:1.9,sol:GY-6,L:78,cour:.5,ne:[0,.24],part:[1.5,2.05],frappe:[.56,.86],
  cles:[[0,22,-104,-1.4,0,.3,1,50],[.32,-6,-122,-2.5,-.18,1.1,3,42],[.56,44,-108,-.15,.2,1.8,-2,58,1],[.71,12,-80,1.9,.14,1.2,2,62],[.86,48,-92,0,.26,1.8,-2,68,1],[1.1,32,-120,-1.6,-.04,1.3,2,76],[1.5,22,-104,-1.4,0,.4,1,74],[9,22,-104,-1.4,0,.3,1,74]],
  pas:{ar:[26,[.08,.28,6,8],[.62,.79,44,9]],av:[86,[.36,.54,126,12],[.67,.84,150,7]],plie:[[0,1],[.32,4],[.56,11],[.71,14],[.86,8],[1.12,2]]}},
 /* le rayon : il a fendu la dalle jusqu'à nous ; l'esprit plante son bâton dans la faille, à deux mains, et la lumière la remonte jusque sous ses pieds */
 rayon:{K:1.9,sol:GY-6,L:78,cour:.5,ne:[0,.24],part:[1.45,2],frappe:[.56],
  cles:[[0,22,-104,-1.4,0,.3,1,96],[.2,20,-120,-1.48,-.06,.8,2,92],[.42,26,-152,-1.5,-.16,1.4,3,96],[.56,44,-64,-1.36,.28,2.2,-3,130,1],[.98,42,-62,-1.34,.25,.9,1,132],[1.24,28,-98,-1.4,.03,.6,1,128],[1.5,22,-104,-1.4,0,.3,1,124],[9,22,-104,-1.4,0,.3,1,124]],
  pas:{ar:[72,[.08,.28,60,7],[.42,.56,102,7]],av:[132,[.34,.53,200,16]],plie:[[0,1],[.24,7],[.42,0],[.56,15],[.98,13],[1.26,3]],deux:[[.1,0],[.3,1],[1,1],[1.2,0]]}},
 /* la cloche : la boule monte au-dessus de lui, il la frappe comme une cloche, par-dessus la tête, et l'accompagne de tout son poids */
 cloche:{K:1.9,sol:GY-6,L:78,cour:.5,ne:[0,.22],part:[1.35,1.9],frappe:[.5],
  cles:[[0,22,-104,-1.4,0,.3,1,50],[.22,-6,-108,-2.5,-.24,1,3,34],[.35,2,-126,-2.62,-.2,1.3,3,38],[.5,40,-122,-.65,.18,2,-3,52,1],[.68,34,-80,.6,.36,1.5,2,68],[.98,32,-86,.35,.24,.8,1,72],[1.35,22,-104,-1.4,0,.4,1,66],[9,22,-104,-1.4,0,.3,1,66]],
  pas:{ar:[26,[.05,.22,-6,7],[.52,.7,36,11]],av:[86,[.12,.26,70,5],[.36,.6,132,15]],plie:[[0,1],[.22,12],[.5,0],[.68,14],[.98,9],[1.35,2]]}}};
/* il pare : les deux mêmes coups, son dôme les arrête ; notre garde renvoie son trait, l'esprit se fend : la lanterne brise le dôme en le touchant (PA.bris), et continue jusqu'à lui */
NS.pare={...NS.eclats,part:[2.9,3.45],frappe:[.56,.86,2.155,2.34],
 cles:[...NS.eclats.cles.slice(0,6),[1.5,24,-104,-1.4,-.02,.5,1,72],[1.86,8,-100,-.9,-.1,.8,2,64],[2.06,-6,-98,-.35,-.22,1.4,3,60],[2.23,50,-103,-.2,.27,2.2,-3,94],[2.34,62,-101,-.03,.35,2,-2,122,1],[2.6,58,-101,-.05,.3,1,1,123],[2.9,24,-104,-1.4,0,.4,1,102],[9,22,-104,-1.4,0,.3,1,102]],
 pas:{ar:[...NS.eclats.pas.ar,[1.72,1.92,26,8],[2.14,2.27,78,6]],av:[...NS.eclats.pas.av,[1.56,1.76,104,8],[2.08,2.24,178,14],[2.66,2.86,160,6]],plie:[...NS.eclats.pas.plie,[1.7,3],[2.06,10],[2.26,13],[2.6,11],[2.9,2]],deux:[[1.8,0],[2,1],[2.6,1],[2.85,0]]}};
/* on n'a pas renvoyé son trait : l'esprit se défait avant de frapper */
let NP=null;const espritDe=(n,X)=>{const E=NS[n];if(X.rp==null)return E;if(!NP||NP.rp!==X.rp)NP={...E,rp:X.rp,part:[X.rp,X.rp+.4]};return NP};
/* derrière le Veilleur : son corps, puis la traînée de ses coups [départ, fin] */
function espritC(c,E,g,T_){if(g>=E.part[1]){GU=null;return}GU={E,C:E.frappe,u:g};const pt=ESP.pts(E,[16,0],[-46,0]);for(const [a,b] of T_||[])if(a<E.part[0])ESP.sillage(c,g,E,a,b,pt,.2);ESP.corps(c,g,E)}
/* devant : le fil de lumière de notre lanterne à lui, à sa naissance et à son retour */
const lienC=(c,E,g,X)=>{GU=null;if(X.l&&g<E.part[1]+.2)ESP.lien(c,X.l,g,E)};
/* ce que touche son bâton : bref, on voit le geste au travers */
const touche=(c,p,d,sd,k,an)=>{if(d<0||d>.6)return;ESP.eclat(c,p,d,.8*(k||1),an||0,sd);traits(c,p,d,Math.round(12*(k||1)),380,sd,an||0,2)};
/* ---- la pierre renvoyée ---- du bâton à son ventre, puis elle retombe où elle était */
const PI_={a:.66,h:.9,sol:1.46,fin:1.7},pierreV=(X,g)=>{const T_=corps(X.F,X.tc+PI_.h).torse,B=[T_[0]-34,T_[1]+16];if(g<PI_.h){const v=w(g,PI_.a,PI_.h);return[lp(BR.x,B[0],v),lp(BR.y,B[1],v)-26*Sn(PI*v),BR.a+3.4*v,BR.s]}if(g<PI_.sol){const v=w(g,PI_.h,PI_.sol);return[lp(B[0],BR.x+16,v),lp(B[1],BR.y,v*v)-46*Sn(PI*v)*(1-.4*v),BR.a+lp(3.4,.3,v),BR.s]}const q=w(g,PI_.sol,PI_.fin);return[lp(BR.x+16,BR.x,q),BR.y-8*Sn(PI*q),BR.a+.3*(1-sm(q)),BR.s]};
/* les éclats, entre la boule qui crève et le bâton qui les frappe */
const EV=[[290,222],[300,298]],ecVol=(X,i,g)=>{const a=.26,f=NS.eclats.frappe[i],h=EC.h[i];if(g<a||g>=h)return null;const S0=EV[i];if(g<f){const v=w(g,a,a+.2),k=1-(1-v)*(1-v);return{x:lp(CLB[0],S0[0],k),y:lp(CLB[1],S0[1],k)-34*Sn(PI*k)*(i?-.6:1)-2*Sn(g*24+i),a:lp(-7,0,k)+.1*Sn(g*20+i*2),l:lp(20,74,k)}}const B=ecBut(X,i,h),v=w(g,f,h),z=v*v*.4+v*.6,an=Math.atan2(B[1]-S0[1],B[0]-S0[0]);return{x:lp(S0[0],B[0],z),y:lp(S0[1],B[1],z),a:an,l:80,A:S0,B,z}};
/* la boule de la cloche : elle monte, il la frappe, elle part dans sa tête */
const clVol=(X,g)=>{const f=NS.cloche.frappe[0],h=clocheS.contre.h,S0=[246,146],P=corps(X.F,X.tc+h).tete;if(g<f){const v=sm(w(g,0,f)),n=1-v,M=[CLB[0]-46,S0[1]-30];return[n*n*CLB[0]+2*n*v*M[0]+v*v*S0[0],n*n*CLB[1]+2*n*v*M[1]+v*v*S0[1],1]}const v=w(g,f,h),z=v*v*.4+v*.6;return[lp(S0[0],P[0],z),lp(S0[1],P[1],z)-12*Sn(PI*z),1]};
/* la lumière qui remonte la faille, puis jaillit sous lui */
const RP=[222,GY+2];
function remonte(c,g,x1,dev){const f=NS.rayon.frappe[0],h=rayonS.contre.h,a=w(g,f,h),al=1-sm(w(g,h+.05,h+.45));if(a<=0||al<=0)return;if(dev){c.save();c.globalAlpha*=al;EF.flot(c,v=>[lp(RP[0],x1,v),RP[1]+2.5*Sn(v*11)],v=>13*Math.pow(Sn(PI*cl(v/Math.max(.05,a)*.94+.05)),.5),Math.max(0,a-.75),a,g,'or',{nl:12,nf:16,vit:900,clair:.7});c.restore();if(a<1)lueur(c,lp(RP[0],x1,a),RP[1]-10,90,'255,206,120',.9);return}
 const d=g-h;if(d<=0||d>.62)return;const q=eo_(w(d,0,.12)),z=1-sm(w(d,.12,.5));c.save();/* on le voit au travers */c.globalAlpha*=.62*z;for(const [dx,l,H] of [[-34,15,210],[30,17,250],[-2,30,350]])EF.flot(c,v=>[x1+dx*(1+.9*v)+5*Sn(v*9-d*16),GY+6-H*q*v],v=>l*(1-.72*v)*(1-.4*w(d,.1,.6)),0,1,g,'or',{nl:7,nf:12,vit:900,clair:.68});c.restore();lueur(c,x1,GY-70,260,'255,206,120',.8*z)}
const eo_=v=>1-Math.pow(1-v,3);
/* ---- le marteler ---- l'esprit se lève au premier appui, pousse avec nous, la lanterne dans le flot ; au dernier il entre dedans de tout son poids, puis passe d'un seul mouvement à la garde d'où part le contre de l'ultime (NE.ult) : il attend là qu'on perce. ferme : le point faible s'est refermé. B : le marteler (finir.js) */
const espritM=(B,ferme)=>{const U=NE.ult.cles[0],V=NE.ult.pas;const L=B.tc;if(!L.length)return null;const a=L[0],n=B.n||L.length,z=B.vif?B.vif.z:L[L.length-1],per=B.perd,ap=t=>{let k=0;for(const h of L)if(t>=h)k+=sm(w(t,h,h+.16))/n;return k},E={K:2.2,sol:GY-6,L:78,cour:.5,frappe:[],ne:[a,a+.4],part:per!=null?[per,per+.35]:ferme!=null?[ferme,ferme+.5]:[LOIN_,LOIN_+1],
  geste(t){const k=ap(t),b=LB.marteler.bat(L,t),f=z==null?0:sm(w(t,z,z+.15)),r=z==null?0:sm(w(t,z+.28,z+.78)),v=[lp(lp(10,24,k)+6*b,56,f),-100-4*b+2*f,lp(-.62+.1*b,-.3,f),lp(.06+.12*k+.07*b,.34,f),.9+.7*b+f,1.6+1.6*b,lp(26,44,k)+22*f].map((a,i)=>lp(a,U[i+1],r));E.K=lp(2.2,NE.ult.K,r);return{hx:v[0],hy:v[1]-14*Sn(PI*r),sa:v[2],le:v[3],ca:v[4],ve:v[5],x:v[6]}},
  pas:{ar:[2,...(z==null?[]:[[z+.02,z+.16,26,7],[z+.3,z+.5,V.ar[0],9]])],av:[84,...(z==null?[]:[[z-.02,z+.13,150,13],[z+.52,z+.72,V.av[0],8]])],plie:[[a,5],[z==null?a+1:z,z==null?11:9],[z==null?a+2:z+.15,z==null?11:14],[z==null?a+3:z+.78,z==null?11:1],[LOIN_,1]],deux:z==null?[[a,1],[LOIN_,1]]:[[a,1],[z+.3,1],[z+.6,0],[LOIN_,0]]}};return E};
