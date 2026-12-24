/* ===== C4 phase II : les fissures suivent leur matière (Kevin, 24 déc. : « mal positionnées et qui chevauchent sur le mur ») =====
   Mur : elles courent dans les joints des pierres, partent de la rosace ou d'un angle, et ne passent jamais sur un pilier, une niche, la porte, la rosace ou la garde de pierre.
   Dalles : couchées en perspective. Verre : droites, toutes depuis le point frappé. */
const FS4=(()=>{const {WB,DOOR,RO}=P2G,X0=P2D.X0,WW=P2D.WW,TAU=Math.PI*2,FX=LB.fx,rn=K4.rn;
/* les joints du mur : mêmes tirages que K4.rangs pour ce mur (rang 27, pierre 62, graine 41) */
const RG=(()=>{const r=rn(41),L=[],b=[X0,-8,WW,WB+10];for(let y=b[1]-r()*27*.4;y<b[1]+b[3];){const h=27*(.84+r()*.32),J=[];for(let x=b[0]-r()*62;x<b[0]+b[2];){const w=62*(.6+r()*.8);r();r();r();r();r();r();if(r()<.35){r();r()}J.push(x);x+=w}L.push({y,h,J});y+=h}return L})();
/* un trajet : le long d'un lit, puis d'un joint montant ; de temps en temps une pierre cède en travers */
function mur(x,y,sx,sy,n,seed){const r=rn(seed);let i=RG.findIndex(q=>y<q.y+q.h/2);if(i<0)i=RG.length-1;const P=[[x,RG[i].y]];for(let k=0;k<n;k++){const g=RG[sy>0?i:i-1],h=RG[sy>0?i+1:i-1];if(!g||!h)break;let j=null;for(const v of g.J)if((v-x)*sx>3&&(j==null||Math.abs(v-x)<Math.abs(j-x)))j=v;if(j==null)break;
   const y0=sy>0?g.y:RG[i].y,y1=sy>0?h.y:g.y;if(Math.abs(j-x)>46){const m=x+(j-x)*(.4+.2*r());P.push([m,y0+(r()-.5)*1.6]);P.push([m+sx*7,(y0+y1)/2+(r()-.5)*5]);x=m+sx*(10+6*r())}else{P.push([(x+j)/2,y0+(r()-.5)*1.4]);P.push([j,y0]);P.push([j+(r()-.5)*2,(y0+y1)/2]);x=j}
   P.push([x,y1]);i+=sy>0?1:-1}return{P,m:1}}
/* les dalles : tracé dans leur plan (u, profondeur), puis mis en perspective comme elles */
const S=y=>(y-170)/370,sol=(x,y,a,l,seed,n)=>{const r=rn(seed),P=[[x,y]];let u=480+(x-480)/S(y),v=y;for(let k=0;k<n;k++){a+=(r()-.5)*.9;const d=l/n*(.7+.6*r());u+=Math.cos(a)*d/S(v)*S(400);v=Math.max(WB+5,v+Math.sin(a)*d*.36);if(v>520)break;P.push([480+(u-480)*S(v),v])}return{P,m:0}};
const MUR=[mur(548,112,1,-1,3,3),mur(570,170,1,1,3,5),mur(262,92,-1,-1,2,7),mur(240,120,-1,1,3,9)];
const FISS=[[mur(568,246,1,1,3,11),mur(172,96,-1,1,3,12)],[mur(740,128,-1,1,3,13),mur(846,94,1,-1,2,14)],[mur(812,92,1,1,2,15),mur(556,92,1,-1,2,16)],
  [sol(560,418,2.5,190,17,7),mur(565,262,1,1,3,18)],[sol(760,420,.55,190,19,7),mur(172,140,-1,-1,2,20)],[sol(650,424,1.75,170,21,6),mur(920,108,1,1,2,22)]];
/* l'écrasement du lustre : étoile couchée sous le fer */
const CHOC=[.25,1.0,1.9,2.75,3.5,4.4,5.5].map((a,i)=>sol(388,410,a,[250,190,220,260,190,130,150][i],31+i,6));
/* le mur nu : tout ce qui est devant lui est retiré */
const box=(x,y,w,h)=>{const p=new Path2D();p.rect(x,y,w,h);return p},DEV=[(()=>{const p=new Path2D();p.arc(RO.x,RO.y,RO.R+27,0,TAU);return p})(),
  (()=>{const p=new Path2D(),m=(DOOR.x0+DOOR.x1)/2,R=(DOOR.x1-DOOR.x0)/2;p.moveTo(m-R-35,WB);p.lineTo(m-R-35,DOOR.top+R);p.arc(m,DOOR.top+R,R+35,Math.PI,TAU);p.lineTo(m+R+35,WB);p.closePath();return p})(),box(DOOR.x0+45,DOOR.top-44,38,20),
  box(174,56,74,320),box(734,56,74,320),box(17,104,80,272),box(66,204,90,172),box(960,120,60,250),
  new Path2D(`M${X0} -20H${960+400}V60Q1022 40 1022 78Q970 -22 896 -14Q800 0 771 78Q716 -52 491 -34Q266 -52 211 78Q176 -18 76 -18Q-24 -8 -58 78Q-90 12 ${X0} 2Z`)];
const nu=c=>{c.beginPath();c.rect(X0,-20,WW,WB+11);c.clip();for(const d of DEV){const p=new Path2D();p.rect(X0-50,-60,WW+500,700);p.addPath(d);c.clip(p,'evenodd')}};
function trait(c,f,k,w){const e=f.m?1:.8;FX.brisure(c,f.P.map(q=>[q[0]+.9,q[1]+1]),k,w*.62,'rgba(134,190,214,.62)',.55);FX.brisure(c,f.P,k,w*e,'#020817',.6)}
/* remplace SO4.fend : L liste de trajets, k avancée 0 à 1 */
function fend(c,L,k,w){if(k<=0)return;const M=L.filter(f=>f.m);if(M.length){c.save();nu(c);for(const f of M)trait(c,f,k,w||1.7);c.restore()}for(const f of L)if(!f.m)trait(c,f,k,(w||1.7)*1.1)}
/* le verre : rayons presque droits depuis l'impact, et quelques cassures d'un rayon à l'autre */
const I=[404,206],RAY=(()=>{const r=rn(63),L=[];for(let i=0;i<17;i++){const a=(i+.7*(r()-.5))/17*TAU,P=[I.slice()];for(let j=1;j<=4;j++){const b=a+(r()-.5)*.06,q=j*42;P.push([I[0]+Math.cos(b)*q,I[1]+Math.sin(b)*q])}L.push(P)}return L})(),
  CER=(()=>{const r=rn(65),L=[];for(let i=0;i<17;i++)for(const q of [20,46,82,124]){if(r()<.28)continue;const A=RAY[i],B=RAY[(i+1)%17],at=(P,d)=>{const k=Math.min(3.99,d/42),n=Math.floor(k),v=k-n;return[P[n][0]+(P[n+1][0]-P[n][0])*v,P[n][1]+(P[n+1][1]-P[n][1])*v]};L.push([at(A,q*(.88+.2*r())),at(B,q*(.88+.2*r()))])}return L})();
function verre_(c,k){if(k<=0)return;c.save();c.clip(P2D.ROSEP);for(const [w,col,d] of [[1.5,'rgba(10,33,72,.55)',.8],[.95,'#f4fdf8',0]]){for(const P of RAY)FX.brisure(c,d?P.map(p=>[p[0]+d,p[1]+d]):P,k,w,col,.75);if(k>.4)for(const P of CER)FX.brisure(c,d?P.map(p=>[p[0]+d,p[1]+d]):P,(k-.4)/.6,w*.75,col,.2)}c.restore()}
return{couche:0,MUR,FISS,CHOC,fend,verre:verre_}})();
