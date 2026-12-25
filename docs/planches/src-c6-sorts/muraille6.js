/* ================= La vraie matière du rempart =================
   (Kevin, 25 déc., 10 h 53 : « ça ne ressemble pas à la texture de la muraille ; tous les sorts qui utilisent des éléments ont ce souci »)
   Tout ce qu'un sort ou un contre arrache au mur sort d'ici : mêmes rangs (15 de haut, pierres de 28), mêmes arêtes claires, même couronnement clair que les créneaux de decors6.js, et de vrais bords arrachés pierre par pierre, avec leur épaisseur. Rien n'est redessiné ailleurs. */
const MU={rang:15,bloc:28,ep:[9,10],lavis:'rgba(74,34,104,.09)',nuit:0/* la nuit du plan, posée par rendre() */};
const trace6b=(c,P)=>{c.beginPath();P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath()};
/* les éclats du mur : sa rampe, voilée comme lui par l'air du soir ; ce sont des moellons cassés, pas des gemmes */
K6.R.muret=K6.R.pierre.map((h,i)=>{const p=n=>[1,3,5].map(k=>parseInt(n.slice(k,k+2),16)),a=p(h),b=[74,34,104],k=.14;return'#'+a.map((v,j)=>Math.round(lp(v,b[j],k)*.88).toString(16).padStart(2,'0')).join('')});
/* une pierre du mur : même recette que les rangs du décor */
const pierreM=(c,P,v,r)=>{const [A,B_,C,D]=P,h=C[1]-B_[1],w=B_[0]-A[0];poly(c,P,T('pierre',v));poly(c,[A,B_,[B_[0]-1,B_[1]+1.5],[A[0]+1,A[1]+1.5]],T('pierre',v+.22,.85));poly(c,[A,[A[0]+1.4,A[1]+1],[D[0]+1.4,D[1]-1],D],T('pierre',v+.14,.6));if(r()<.7)poly(c,[[D[0]+1,D[1]-1.5],[C[0]-1,C[1]-1.5],C,D],T('pierre',v-.13,.7));
 if(r()<.5){const u=A[0]+w*(.15+r()*.45),k=v+(r()<.5?.11:-.11);poly(c,[[u,A[1]+h*.3],[u+w*.26,A[1]+h*.26],[u+w*.2,A[1]+h*.62],[u-2,A[1]+h*.64]],T('pierre',k,.65))}if(r()<.3){const u=A[0]+w*(.3+r()*.4);brise(c,[[u,A[1]+1],[u-2+4*r(),A[1]+h*.5],[u+3-5*r(),D[1]-2]],T('pierre',.05),1)}};
/* rangs d'un morceau : [[x0, x1], …] de haut en bas ; les bouts sont des pierres entières ou cassées en biais */
const rangsM=(L,y0,seed,o)=>{o=o||{};const r=rn(seed),R=[],hh=o.h||MU.rang,sw=o.w||MU.bloc;let y=y0;L.forEach(([a,b])=>{const h=hh*(.9+r()*.2);let x=a;while(x<b-5){let w=sw*(.65+r()*.75);if(b-x-w<sw*.45)w=b-x;const j=.7,q=[[x+j,y+j],[x+w-j,y+j],[x+w-j,y+h-j],[x+j,y+h-j]];if(x===a&&r()<.65){q[r()<.5?0:3][0]+=w*(.2+.25*r())}if(x+w>=b-1&&r()<.65){q[r()<.5?1:2][0]-=w*(.2+.25*r())}R.push(q);x+=w}y+=h});return R};
/* le morceau : mortier, tranche dans l'ombre, puis ses pierres. o.cap : il garde le couronnement clair du créneau ; o.v ton ; o.lum(x, y) */
const panM=(c,L,y0,seed,o)=>{o=o||{};const R=rangsM(L,y0,seed,o),D=o.ep||MU.ep,r=rn(seed+9),v0=o.v==null?.44:o.v,pl=(P,d)=>P.map(p=>[p[0]+d[0],p[1]+d[1]]),cap=o.cap,K=cap?[[cap[0]-4,y0],[cap[0],y0-9],[cap[1],y0-9],[cap[1]+4,y0]]:null;
 for(const P of K?[...R,K]:R){const E=pl(P,D),n=P.length;for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],e=E[i],f=E[(i+1)%n],nx=b[1]-a[1],ny=a[0]-b[0];if(nx*D[0]+ny*D[1]<=0)continue;poly(c,[a,b,f,e],T('pierre',Math.abs(nx)>Math.abs(ny)?.17:.1))}poly(c,E.map((p,i)=>[lp(p[0],P[i][0],.12),lp(p[1],P[i][1],.12)]),T('pierre',.08));for(let i=0;i<2;i++){const m=P[1],q=P[2],u=.25+.5*r();ligne(c,[[lp(m[0],q[0],u)+1,lp(m[1],q[1],u)+1],[lp(m[0],q[0],u)+D[0]*.8,lp(m[1],q[1],u)+D[1]*.8]],T('pierre',.3,.6),1)}}
 for(const P of R){c.strokeStyle=T('pierre',.06);c.fillStyle=T('pierre',.06);c.lineWidth=2.6;c.lineJoin='round';trace6b(c,P);c.fill();c.stroke()}
 for(const P of R)pierreM(c,P,v0+(o.lum?o.lum((P[0][0]+P[1][0])/2,(P[0][1]+P[2][1])/2):0)+(r()-.5)*.1,r);
 if(K){poly(c,K,T('pierre',.72));poly(c,[K[1],K[2],[K[2][0],K[2][1]+2],[K[1][0],K[1][1]+2]],T('pierre',.95));poly(c,[[K[0][0],y0-2.4],[K[3][0],y0-2.4],K[3],K[0]],T('pierre',.42));for(let i=0;i<3;i++){const x=lp(cap[0],cap[1],.15+.3*i+.1*r());brise(c,[[x,y0-9],[x+2,y0-1]],T('pierre',.3),1)}}
 return R};
/* la même teinte que le mur, prise dans l'air du soir ; puis une copie de nuit */
const teinteM=(c,col,b)=>{c.save();c.globalCompositeOperation='source-atop';c.fillStyle=col;c.fillRect(...b);c.restore()};
const cuitM=(w,h,ox,oy,f)=>{const b=[-ox,-oy,w,h],g=n=>cale(w,h,ox,oy,c=>{f(c);teinteM(c,MU.lavis,b);if(n)teinteM(c,'rgb(6,4,20)',b)},2.2);return{j:g(0),n:g(1)}};
const poseM=(c,P)=>{pose(c,P.j);if(MU.nuit>.01){const g=c.globalAlpha;c.globalAlpha=g*MU.nuit;pose(c,P.n);c.globalAlpha=g}};
/* 0 et 1 : pans arrachés de plusieurs rangs ; 2 : un créneau entier avec son couronnement ; 3 à 5 : une ou deux pierres descellées ; 6 à 8 : trois à cinq pierres encore prises dans leur mortier */
const PV={};const blocs=()=>{const F=[[c=>panM(c,[[-30,14],[-38,30],[-26,36],[-14,24]],-32,411)],[c=>panM(c,[[-16,30],[-36,34],[-40,20],[-22,8]],-31,423)],[c=>panM(c,[[-32,32],[-33,33],[-34,30],[-26,34],[-8,20]],-33,437,{cap:[-33,33]})],[c=>panM(c,[[-17,15]],-9,451,{h:18,w:36,ep:[6,7]})],[c=>panM(c,[[-13,17]],-10,457,{h:19,w:36,ep:[6,7]})],[c=>panM(c,[[-19,10],[-9,20]],-16,463,{w:30,ep:[6,7]})],
 [c=>panM(c,[[-14,24],[-25,12]],-15,471)],[c=>panM(c,[[-24,8],[-16,25],[-6,14]],-22,473)],[c=>panM(c,[[-10,14],[-24,20]],-15,479)]];F.forEach(([f],n)=>{PV['b'+n]=cuitM(136,136,64,64,f)})};
/* i forme, s taille. Une pierre du mur garde toujours sa taille : un morceau plus petit a moins de pierres, jamais des pierres plus petites. n : taille de repos, quand s varie dans le temps (la forme ne change pas en route) */
const bloc=(c,i,x,y,a,s,lu,n)=>{const z=n||s,p=z<.4?1:z<.8?2:0,k=p===1?2.2:p?1/.62:1;c.save();c.translate(x,y);if(lu)lueur(c,0,0,64*s,.5*lu);c.rotate(a);c.scale(s*k,s*k);poseM(c,PV['b'+(p?(p===1?3:6)+i%3:i)]);c.restore()};
/* ---- le bras de muraille ---- un fût de tour (les vrais rangs courbes des tourelles) pour chaque os ; au poignet la couronne en encorbellement ; le poing est un haut de rempart : quatre créneaux pour les doigts, un pour le pouce.
   Tout est cuit debout, « vers le haut » = vers le poing ; la lumière vient d'un seul côté, on retourne la pièce selon l'angle du bras */
const lumB=(b,k)=>a=>b+.09*Math.cos(a)+k*Math.pow(Math.max(0,(-Math.sin(a)+.1)/1.1),1.4);
const futB=(c,L,w0,w1,seed,o)=>LB.vol.revol(c,{eye:-700,D:1500,side:-1,R:K6.R.pierre,prof:y=>lp(w0,w1,cl(-y/L)),y0:0,y1:-L,hh:16,sw:30,j:1.3,seed,lum:lumB(.2,.46),...o});
/* le réseau des joints, seul : pour la braise qui couve entre les pierres */
const jointsM=(c,f,col)=>{const g=c.fill;c.fill=function(p){delete c.fill;c.fillStyle=col;c.fill(p);c.globalCompositeOperation='destination-out'};f(c);c.fill=g;delete c.fill;c.globalCompositeOperation='source-over'};
const BM={};const couche=(n,w,h,ox,oy,f)=>{BM[n]=cuitM(w,h,ox,oy,f)};
const creneauM=(c,x,y,w,h,seed,a)=>{c.save();c.translate(x,y);if(a)c.rotate(a);const n=Math.max(2,Math.round(h/15));panM(c,[...Array(n)].map((_,i)=>[-w/2+.6*(i%2),w/2-.6*(i%2)]),-h,seed,{h:h/n,w:w*.95,cap:[-w/2-1,w/2+1],ep:[5,3],v:.42});c.restore()};
const brasInit=()=>{const A=c=>futB(c,250,56,48,1401),B=c=>futB(c,190,47,40,1411);
 couche('a',150,310,75,270,A);couche('b',130,250,65,215,B);
 BM.ja=cale(150,310,75,270,c=>jointsM(c,A,'#ffb04a'),1.6);BM.jb=cale(130,250,65,215,c=>jointsM(c,B,'#ffb04a'),1.6);
 /* coude : un pan entier arraché du rempart, en coin */couche('c',170,170,85,85,c=>panM(c,[[-26,34],[-46,46],[-56,52],[-54,58],[-58,50],[-44,46],[-28,20]],-56,1407,{h:16,w:30,v:.42,lum:(x,y)=>-.0016*x-.0012*y,ep:[8,9]}));
 /* poignet et poing */couche('p',210,250,105,190,c=>{const z=LB.vol.revol(c,{eye:-700,D:1500,side:-1,R:K6.R.pierre,prof:y=>lp(42,58,S01(-y,0,16)),y0:12,y1:-26,hh:13,sw:26,j:1.3,seed:1413,lum:lumB(.26,.5)});LB.vol.arete(c,z,-26,K6.R.pierre,-1,1.1,2);
   /* les doigts, repliés : quatre créneaux serrés, le plus proche de la lumière d'abord */for(let i=3;i>=0;i--)creneauM(c,-46+i*30,-82+[4,0,2,8][i],27,44-[3,0,2,7][i],1421+i,(i-1.5)*.035);
   /* le dos de la main : un pan du mur */panM(c,[[-58,60],[-60,60],[-60,58],[-56,58],[-50,52]],-92,1417,{h:15,w:28,v:.4,lum:(x,y)=>-.0018*x,ep:[7,6]});
   /* jointures : la pierre claire du parapet court au pied des doigts */poly(c,[[-60,-92],[-57,-97],[59,-97],[62,-92]],T('pierre',.66));poly(c,[[-57,-97],[59,-97],[59,-95.400],[-57,-95.400]],T('pierre',.92));
   /* le pouce, par-dessus */creneauM(c,50,-34,28,34,1431,-.5);c.save();c.translate(34,-64);c.rotate(-1.15);creneauM(c,0,0,26,46,1433);c.restore()})};
/* une pièce du bras : posée en A, tournée vers l'angle a ; k étire dans la longueur, retournée pour garder le clair en haut */
const pieceB=(c,n,A,a,k,b)=>{c.save();c.translate(...A);c.rotate(a+PI/2);c.scale(Math.cos(a)<0?-1:1,1);c.scale(1,k||1);poseM(c,BM[n]);if(b>0&&BM['j'+n]){const g=c.globalAlpha;c.globalAlpha=g*b;pose(c,BM['j'+n]);c.globalAlpha=g}c.restore()};
