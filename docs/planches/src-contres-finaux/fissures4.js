/* ===== C4 phase II : les fissures suivent leur matière (Kevin, 24 déc. : « mal positionnées et qui chevauchent sur le mur ») =====
   Mur : elles courent dans les joints des pierres, partent de la rosace ou d'un angle, et ne passent jamais sur un pilier, une niche, la porte, la rosace ou la garde de pierre.
   Dalles : couchées en perspective. Verre : droites, toutes depuis le point frappé. */
const FS4=(()=>{const {HZ:hz,lp}=LB.grands;const {WB,DOOR,RO}=P2G,X0=P2D.X0,WW=P2D.WW,TAU=Math.PI*2,FX=LB.fx,rn=K4.rn;
/* les joints du mur : mêmes tirages que K4.rangs pour ce mur (rang 27, pierre 62, graine 41) */
const PI=[],RG=(()=>{const r=rn(41),L=[],b=[X0,-8,WW,WB+10];for(let y=b[1]-r()*27*.4;y<b[1]+b[3];){const h=27*(.84+r()*.32),J=[];for(let x=b[0]-r()*62;x<b[0]+b[2];){const w=62*(.6+r()*.8);r();r();r();r();r();r();if(r()<.35){r();r()}J.push(x);PI.push([x,y,w,h]);x+=w}L.push({y,h,J});y+=h}return L})();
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
/* ---------- ce que l'ultime laisse derrière lui (Kevin, 24 déc.) : une brèche dans le mur, la rosace édentée, les dalles brisées et brûlées ---------- */
const CB=[668,172],BRE=PI.filter(([x,y,w,h],i)=>{const a=x+w/2,b=y+h/2;return a>588&&a+w/2<738&&Math.hypot((a-CB[0])/(70+18*(b<CB[1])),(b-CB[1])/84)+.5*(hz(i,1)-.5)<1}),NUI=PI.filter(([x,y,w,h],i)=>Math.hypot((x+w/2-CB[0]+6)/50,(y+h/2-CB[1]+4)/54)+.45*(hz(i,4)-.5)<1&&BRE.some(q=>q[0]===x&&q[1]===y));
const T=K4.T,poly=(c,P,f)=>{c.fillStyle=f;c.beginPath();P.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));c.closePath();c.fill()};
/* une pierre tombée : trois faces, la rosace à gauche */
function bloc(c,x,y,s,a,i){c.save();c.translate(x,y);poly(c,[[-13*s,1],[0,-2],[15*s,1],[4*s,4*s],[-10*s,3.4*s]],'rgba(2,8,24,.5)');c.rotate(a);const w=11*s,h=9*s;poly(c,[[-w,0],[-w+1,-h],[w,-h-1],[w-1,0]],T('pierre',.16));poly(c,[[-w,0],[-w+1,-h],[-w+5*s,-h],[-w+4*s,0]],T('pierre',.4));poly(c,[[-w+1,-h],[-w+6*s,-h-4*s],[w+3*s,-h-4.4*s],[w,-h-1]],T('pierre',.52+.1*hz(i,4)));c.restore()}
function breche(c){c.save();nu(c);const U=(L,dx,dy)=>{const p=new Path2D();L.forEach(([x,y,w,h],i)=>{x+=dx;y+=dy;p.rect(x-.8,y-.8,w+1.6,h+1.6);/* cassure : le bord mord de travers dans les pierres voisines */const o=k=>7*Math.pow(hz(L[i][0]|0,k+(L[i][1]|0)),1.6),Q=[[x-o(1),y-1],[x+w*.35,y-1-o(2)],[x+w*.7,y-1-o(3)*.4],[x+w+o(4),y+h*.3],[x+w+o(5)*.4,y+h*.7],[x+w*.8,y+h+1+o(6)*.5],[x+w*.3,y+h+1+o(7)],[x-o(8)*.5,y+h*.6]];Q.forEach((q,j)=>p[j?'lineTo':'moveTo'](q[0],q[1]));p.closePath()});return p},A=U(BRE,0,0);c.fillStyle=T('pierre',.5);c.fill(A);c.clip(A);c.fillStyle=T('pierre',.3);c.fill(U(BRE,-2.5,-2.5));c.fillStyle=T('pierre',.05);c.fill(U(BRE,-7,-6));
  /* le second rang de pierres, au fond ; au milieu, la nuit */for(const [x,y,w,h] of PI){if(Math.hypot(x-CB[0],y-CB[1])>150)continue;c.fillStyle=T('pierre',.1);c.fillRect(x+13,y+9,w-2,h-2)}c.fillStyle=T('pierre',.3);const N=U(NUI,-6,-5);c.fill(N);c.clip(N);const g=c.createLinearGradient(0,CB[1]-70,0,CB[1]+70);g.addColorStop(0,'#0f2a5c');g.addColorStop(1,'#3c78a8');c.fillStyle=g;c.fill(U(NUI,-11,-9));for(let i=0;i<16;i++){c.fillStyle='rgba(236,246,250,'+(.4+.5*hz(i,5))+')';c.fillRect(CB[0]-58+7.5*i,CB[1]-60+100*((i*.618)%1),1.5,1.5)}c.restore();
  [[600,369,1,.1],[622,372,.8,-.3],[652,369,1.3,.05],[676,373,1,.4],[700,369,1.2,-.1],[724,373,.9,.2],[742,370,.7,.7],[664,361,.8,.5]].forEach((q,i)=>bloc(c,...q,i))}
/* les dalles autour d'elle : soulevées, fendues, noircies ; k chaleur restante dans les joints */
const RW=[368,379,394,414,442,480],DAL=(()=>{const L=[];for(let i=0;i<RW.length-1;i++)for(let n=-4;n<16;n++){const u=n*92+(i%2)*46,X=(v,y)=>480+(v-480)*S(y),a=RW[i],b=RW[i+1],q=[[X(u,a),a],[X(u+92,a),a],[X(u+92,b),b],[X(u,b),b]],m=(q[0][0]+q[2][0])/2,y=(a+b)/2,j=L.length+i*31+n*7,d=Math.hypot((m-640)/290,(y-412)/52)+.28*(hz(j,2)-.5);if(d<1)L.push({q,m,y,j,k:1-d})}return L})();
function dalles(c,k){for(const {q,m,y,j,k:e} of DAL){const z=1-.1*e-.05*hz(j,3),ro=(hz(j,4)-.5)*(.03+.12*e),dy=(hz(j,5)-.55)*(2+8*e),P=q.map(p=>{const X=(p[0]-m)*z,Y=(p[1]-y)*z;return[m+X-Y*ro*2,y+Y+X*ro+dy]});poly(c,q.map((p,i)=>[p[0]+(i===0||i===3?-1.4:1.4),p[1]+(i<2?-1.2:1.4)]),k>.02?'rgb('+[4+216*k*e,11+70*k*e,28].map(Math.round)+')':'#040b1c');
   if(hz(j,6)<.12+.2*e){for(let g=0;g<7;g++){const x=lp(q[0][0]+6,q[1][0]-6,hz(j,20+g)),Y=lp(q[0][1]+3,q[2][1]-2,hz(j,30+g)),s=4+7*hz(j,40+g);poly(c,[[x-s,Y],[x-s*.3,Y-s*.5],[x+s*.8,Y-s*.4],[x+s,Y+s*.1],[x,Y+s*.3]],T('pierre',.16+.3*hz(j,50+g)))}continue}
   const l=Math.max(0,1-Math.abs(m-400)/330),v=.2+.32*l+.06*(hz(j,7)-.5);poly(c,[P[3],P[2],[P[2][0],P[2][1]+3+2*e],[P[3][0],P[3][1]+3+2*e]],T('pierre',.07));poly(c,P,T('pierre',v));c.strokeStyle=T('neige',.8,.2+.3*l);c.lineWidth=1;c.beginPath();c.moveTo(P[0][0]+1,P[0][1]+.6);c.lineTo(P[1][0]-1,P[1][1]+.6);c.stroke();
   if(hz(j,8)>.4){const a=[lp(P[0][0],P[1][0],.3+.4*hz(j,9)),P[0][1]],b=[m+12*(hz(j,10)-.5),y+dy+2],f=[lp(P[3][0],P[2][0],.25+.5*hz(j,11)),P[2][1]];c.strokeStyle='#040b1c';c.lineWidth=1.7;c.beginPath();c.moveTo(...a);c.lineTo(...b);c.lineTo(...f);c.stroke()}}
  c.save();c.translate(648,414);c.scale(1,.2);const G=c.createRadialGradient(0,0,30,0,0,230);G.addColorStop(0,'rgba(6,4,10,.8)');G.addColorStop(.5,'rgba(8,8,18,.55)');G.addColorStop(1,'rgba(6,10,26,0)');c.fillStyle=G;c.fillRect(-240,-240,480,480);c.restore()}
/* la rosace : trois rayons et un bout de cercle ont sauté, côté Sentinelle */
let RO2=null;function rosace(c,Q,RZ){if(!RO2){RO2=document.createElement('canvas');RO2.width=Q.trac.width;RO2.height=Q.trac.height;const x=RO2.getContext('2d'),k=RO2.width/(RZ.s+60);x.setTransform(k,0,0,k,(30-RZ.x)*k,(30-RZ.y)*k);x.drawImage(Q.trac,RZ.x-30,RZ.y-30,RZ.s+60,RZ.s+60);
   x.save();x.beginPath();x.arc(RO.x,RO.y,RO.R-1.4,0,TAU);x.clip();x.globalCompositeOperation='destination-out';const at=(r,a)=>[RO.x+Math.cos(a)*r,RO.y+Math.sin(a)*r],D=TAU/12;
   const out=(r0,r1,a0,a1)=>{const P=[];const n=8;for(let i=0;i<=n;i++)P.push(at(r1+(i%2?5:-4),lp(a0,a1,i/n)));for(let i=n;i>=0;i--)P.push(at(r0+(i%2?-5:4),lp(a0,a1,i/n)));poly(x,P,'#000')};
   out(66,164,-.3*D,.32*D);out(112,164,-1.3*D,-.7*D);out(80,121,-1.2*D,1.75*D);out(112,164,.68*D,1.32*D);x.restore()}c.drawImage(RO2,RZ.x-30,RZ.y-30,RZ.s+60,RZ.s+60)}
return{breche,dalles,rosace,couche:0,MUR,FISS,CHOC,fend,verre:verre_}})();
