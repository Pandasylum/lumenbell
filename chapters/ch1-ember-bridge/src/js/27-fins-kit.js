/* pistes : chaque partie du corps a ses propres images clés, à ses propres instants (le bassin part, la tête suit). [t, {champs}, accent] ;
   accent 'i' : le geste accélère et arrive à pleine vitesse (un choc) ; 'o' : il part vite et s'amortit ; sinon la vitesse coule d'une clé à l'autre sans arrêt ni dépassement. */
function piste(K){const C={};K.forEach(([t,o,e])=>{for(const k in o){const v=o[k];(Array.isArray(v)?v:[v]).forEach((x,i)=>{const n=Array.isArray(v)?k+'|'+i:k;(C[n]||(C[n]=[])).push([t,x,e])})}});for(const k in C)C[k].sort((a,b)=>a[0]-b[0]);
  const pte=(a,b)=>a*b<=0?0:2*a*b/(a+b);
  const val=(L,t)=>{const n=L.length;if(t<=L[0][0])return L[0][1];if(t>=L[n-1][0])return L[n-1][1];let i=1;while(t>L[i][0])i++;const A=L[i-1],B=L[i],h=B[0]-A[0],u=(t-A[0])/h,d=B[1]-A[1];if(B[2]==='i')return A[1]+d*Math.pow(u,2.1);if(B[2]==='o')return A[1]+d*(1-Math.pow(1-u,2.4));
    const s=d/h,Z=L[i-2],D=L[i+1],m0=Z&&A[0]>Z[0]&&A[2]!=='i'?pte((A[1]-Z[1])/(A[0]-Z[0]),s):0,m1=D&&D[0]>B[0]&&D[2]!=='i'?pte(s,(D[1]-B[1])/(D[0]-B[0])):0,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*A[1]+(u3-2*u2+u)*h*m0+(3*u2-2*u3)*B[1]+(u3-u2)*h*m1};
  return t=>{const o={};for(const k in C){const i=k.indexOf('|');if(i<0)o[k]=val(C[k],t);else{const q=k.slice(0,i);(o[q]||(o[q]=[]))[+k.slice(i+1)]=val(C[k],t)}}return o}}
/* sons et effets d'une scène : [instant, geste], joués quand l'horloge passe l'instant */
const finPas=(L,a,b)=>L.forEach(([t,f])=>{if(t>a&&t<=b)f()});
/* raccord : la dernière image du combat se fond dans la scène (jet, flammes de rage, pose en cours : rien ne disparaît d'un coup) ; le calque est rendu dès que c'est fini. Copie et pose en pixels bruts : tout l'écran, ailes comprises (LB.ailes). prend(d) : d = durée du fondu, courte quand le combat finit déjà sur la première image de la scène (DEPART) */
const RACCORD=(()=>{const T=.32,PAS=1/30;let L=null,u=0,der=0,D=T;return{prend(d){u=0;der=0;D=d||T;L=document.createElement('canvas');L.width=LB.ailes.rw(cv);L.height=cv.height;L.getContext('2d').drawImage(cv,0,0)},
  /* pret : la scène a son image dessous. Le fondu avance alors à son propre pas, plafonné : une image lente du téléphone le ralentit, elle ne le saute pas */
  pose(c,pret){if(!L)return;const n=performance.now()/1000;if(pret){if(der)u+=Math.min(PAS,n-der);der=n}if(u>=D||L.width!==LB.ailes.rw(cv)||L.height!==cv.height){L.width=L.height=0;L=null;return}c.save();LB.ailes.raw(c);c.globalAlpha=1-es(u/D);c.drawImage(L,0,0);c.restore()}}})();
/* départ d'une fin filmée : juste avant la vidéo, le Colosse et le Veilleur du combat vont, d'un vrai mouvement, jusqu'à la première image du film ; RACCORD n'a plus qu'à fondre deux images semblables.
   k(ph) : avancement, de 0 à 1. Phase I : l'état fy_sol, après le dernier rocher paré ; phase II : la fin du dernier sort, une fois son dernier coup esquivé.
   corps, main : les clés à l'instant 0 des dessins d'origine (cinematiques/c1/p1out.js, p2out.js), à changer avec eux ; au : le Colosse à l'écran ; ailes : le battement qui donne les mêmes ailes. */
const DEPART=(()=>{const V={
  1:{au:()=>[BX+COL_V.ox,DECK],ailes:0,main:{hand:[28,-94],sa:-1.5,L:76,glow:.6},
    corps:{hx:0,hy:2,b:-.015,v:-.027,a:-.028,te:-.2,ja:0,el:1,dF:0,dN:0,F:[-56,-35.5,0],P:[66,-25,0],H:[-138,-118],ho:.4,N:[112,-104],ng:0,no:.4,bt:[-112,-20],bs:30,pl:0,pr:0,q:[150,-56,104,18,196,-26],wL:0,wR:0,pL:0,pR:0,feu:1,foy:.8,ca:0,ra:0,rl:0,yeux:.15}},
  2:{au:()=>[QB[0]+17,QB[1]+185*FD_S],ailes:.17,main:{hand:[23,-31],sa:-1.5,L:78,glow:.6},
    corps:{hx:0,hy:3,b:0,v:-.01,a:-.01,te:0,ja:0,el:1,dF:0,dN:0,gr:0,F:[-69,-51,-.42],P:[77,-40,-.55],H:[-133,-114],ho:.6,N:[118,-99],ng:0,no:.6,pl:0,pr:0,q:[90,-60,150,11,202,-20],wL:0,wR:0,pL:0,pR:0,feu:1.1,foy:1,ca:.6,ra:.3,rl:0,yeux:.5}}};
  const FONDU=.14,mix=(a,b,u)=>a+((b||0)-a)*u;   /* FONDU : durée du fondu vers la vidéo (s) */
  function k(ph){
    if(ph===1)return G.mode==='play'&&G.boss.s==='fy_sol'?es(clamp01(G.boss.t/T.fysol)):0;
    const a=Q&&Q.atk;return ph===2&&a&&Q.mode==='play'&&Q.chain&&!Q.chain.length&&!Q.chainMiss&&!a.miss&&a.hits.every(h=>h.done)?es(clamp01(1-(a.end-a.t)/Q_T.sol)):0}
  /* p : la pose du corps libre (27-gestes.js), changée sur place */
  function corps(p,ph,u){const C=V[ph].corps;for(const n in C){const v=C[n];if(Array.isArray(v)){if(p[n])for(let i=0;i<v.length;i++)p[n][i]=mix(p[n][i],v[i],u)}else p[n]=mix(p[n]||0,v,u)}}
  /* o : les options de LB.drawWatcher, bâton planté ; k0 : la taille du corps dans la scène (rayon et hauteur de la garde) */
  function main(o,ph,u,hand,staff){const M=V[ph].main,a=Math.atan2(staff[1]-hand[1],staff[0]-hand[0]),l=Math.hypot(staff[0]-hand[0],staff[1]-hand[1]);
    o.hand=hand.map((v,i)=>mix(v,M.hand[i],u));o.staff=undefined;o.sa=mix(a,M.sa,u);o.L=mix(l,M.L,u);o.glow=mix(o.glow||0,M.glow,u)}
  return{FONDU,k,corps,main,au:ph=>V[ph].au(),ailes:ph=>V[ph].ailes}})();
/* ===== défaites du Colosse : ce que les fins de phase partagent. Tout est une fonction du temps t (s). ===== */
const DEF=(()=>{const X=LB.fx,ez=u=>es(clamp01(u)),cl=clamp01,lerp=(a,b,u)=>a+(b-a)*u,choc=COLFX.choc,TAU=Math.PI*2,PI_=Math.PI,sin=Math.sin,cos=Math.cos,EB=['#ffe58a','#ff9a35','#d4501f','#6a3050'];
 const mix=(a,b,u)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)];
 /* cadrage lent, toujours dans l'image ; S : secousses [instant, force, durée] */
 function cadre(c,t,CAM,S){const k=reduce?{z:1,x:480,y:270}:CAM(t),z=k.z,x=Math.max(480/z,Math.min(960-480/z,k.x)),y=Math.max(270/z,Math.min(540-270/z,k.y)),s=reduce||!LB.access.get('shake')?0:Math.max(0,...S.map(([a,f,d])=>f*choc(t,a,d,0)));c.translate(480+sin(t*83)*s*.55,270+cos(t*71)*s);c.scale(z,z);c.translate(-x,-y)}
 /* ailes : attachées à la poitrine. Par aile : r angle (négatif : levée), p repli, k envergure ; elles traînent derrière le geste (vitesse lue sur la piste) */
 function ailes(CORPS,t,o){const a=CORPS(t),b=CORPS(t-.07),v=n=>Math.max(-1.1,Math.min(1.1,(a[n]-b[n])*1.7)),corps=((a.b+a.v+a.a)-(b.b+b.v+b.a))*1.4;
  return(c,M)=>{[1,-1].forEach(sd=>{const n=sd<0?'L':'R',A=M.A,r=a['w'+n],p=a['p'+n],e=v('w'+n)-corps*sd;c.save();c.transform(A[0],A[1],A[2],A[3],A[4],A[5]);c.translate(sd*o.x,o.y);c.scale(sd,1);c.rotate(r+.02*sin(t*1.7+sd));const k=o.k*lerp(1,.6,Math.max(0,p));c.scale(k,k);
   COLOSSE.aileV(c,sd<0,!!o.ronge,{l1:-e*.45+.02*sin(t*1.7-.7),l2:-e*.8+.03*sin(t*1.7-1.5),pli:p,creux:.24+Math.max(-.12,Math.min(.16,e*.25)),t:t+sd});c.restore()})}}
 /* la lanterne prend la lumière : filets courbes, un foyer qui gonfle, aucune étoile */
 function charge(c,L,k,t){if(k<=0)return;X.foyer(c,L[0],L[1],5+13*k,t*3,['#ffb84a','#ffe58a','#fffbea']);for(let i=0;i<7;i++){const a=i*TAU/7+t*2.2,v=(t*1.9+i/7)%1;X.ruban(c,q=>L[0]+cos(a+q*1.3)*(1-q)*74,q=>L[1]+sin(a+q*1.3)*(1-q)*74,Math.max(0,v-.3),v,.5*k*sin(Math.PI*v),t*6)}}
 /* rayon tenu : quatre tons, bords qui ondulent, il s'épanouit sur la cible ; a de 0 à 1 longueur, f force */
 function rayon(c,A,B,a,f,w,t){if(a<=0||f<=0)return;const dx=(B[0]-A[0])*a,dy=(B[1]-A[1])*a,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,N=14;colGlow(c,A[0]+dx,A[1]+dy,w*4.4*f,'255,196,100',.4*f);
  [[1,'#d9973a'],[.76,'#ffcf62'],[.5,'#ffeaa6'],[.24,'#fffbea']].forEach(([k,col],j)=>{const h=v=>w*k*f*(.2+.8*Math.pow(v,.7))*(1+.1*sin(v*13-t*46+j)+.05*sin(v*29-t*61)),P=[];for(let i=0;i<=N;i++){const v=i/N;P.push([A[0]+dx*v+nx*h(v),A[1]+dy*v+ny*h(v)])}P.push([A[0]+dx+dx/l*w*k*f*.9,A[1]+dy+dy/l*w*k*f*.9]);for(let i=N;i>=0;i--){const v=i/N;P.push([A[0]+dx*v-nx*h(v),A[1]+dy*v-ny*h(v)])}
   c.fillStyle=col;c.beginPath();P.forEach((q,i)=>{const n=P[(i+1)%P.length],m=[(q[0]+n[0])/2,(q[1]+n[1])/2];i?c.quadraticCurveTo(q[0],q[1],m[0],m[1]):c.moveTo(m[0],m[1])});c.closePath();c.fill()})}
 /* là où le rayon frappe : la lumière s'écrase et repart en langues courbes, vers la lanterne et tout autour */
 function gicle(c,p,f,t,r,sens){if(f<=0)return;const A=sens==null?PI_:sens;for(let i=0;i<18;i++){const v=(t*(3.2+(i*7%5)*.35)+i*.377)%1,a=A+((i*11%18)/17-.5)*3.5+v*.25*(i%2?1:-1),R=r*(.55+.65*((i*7)%5)/4),d0=R*v*.92,d1=R*Math.min(1,v+.34*(1-v)+.06),z=v*v*16;FXN.fuseau(c,p[0]+cos(a)*d0,p[1]+sin(a)*d0*1.1+z,p[0]+cos(a)*d1,p[1]+sin(a)*d1*1.1+z*1.4,(3.4-2.6*v)*f,i%3?'#ffd66a':'#fff0b8')}X.foyer(c,p[0],p[1],10+4*sin(t*40),t*4,['#ffb84a','#ffe58a','#fffbea'])}
 const fumee=(c,x,y,u,n,seed)=>FXN.fumee(c,x,y,u,n,seed,{l:28,vent:16,h:92,r0:4,r1:14,c:'#4a2f4c',k:'#77506a',pas:.1});
 /* une gerbe de feu qui crève une fissure, dans l'axe de la plaie, puis se couche vers le haut et se détache */
 function jaillit(c,p,a,u,h,w,seed,t,sol,fu){if(u<0||u>.8)return;const m=1-Math.pow(1-cl(u/.08),3),f=1-ez((u-.16)/.4),q=k3rnd(seed+3);if(f>.02){colGlow(c,p[0],p[1],h*.75,'255,140,50',.45*m*f);c.save();c.translate(p[0],p[1]);
   for(let i=0;i<7;i++){const d=(i-3)/3,b=a*(1-.4*ez(u/.45))+d*(.62+.12*sin(t*23+i*2)),k=(1-.5*Math.abs(d))*(.72+.4*q())*(.82+.18*sin(t*31+i*1.7));c.save();c.translate(d*w*.7*cos(a),d*w*.4*sin(a)-2);c.rotate(b);FXN.flamme(c,0,5,w*(.62-.22*Math.abs(d))*(.45+.55*f),h*k*m*f,-sin(b)*h*.16+sin(t*17+i)*5,t*21+i*2+seed);c.restore()}c.restore()}
  for(let i=0;i<6;i++){const v=(u-.05-i*.035)/.5;if(v<=0||v>=1)continue;const b=a+(q()-.5)*1.1,d=h*(.55+.75*v)*(.8+.4*q());FXN.lambeau(c,p[0]+sin(b)*d*(1-.3*v),p[1]-cos(b)*d*.8-v*v*50,w*.34*(1-v),h*.36*(1-v*.8),sin(b)*8,t*13+i*2)}
  FXN.eclats(c,p[0],p[1],u,14,EB,330,seed,sol);if(fu)fu(p[0]+sin(a)*h*.5,p[1]-cos(a)*h*.5,u-.16,4,seed+3);else fumee(c,p[0]+sin(a)*h*.4,p[1]-cos(a)*h*.4,u-.2,4,seed+3)}
 /* un choc au sol : poussière qui roule au ras des dalles, éclats */
 function rouleau(c,D,x,u,k,seed,sens,du,tons){du=du||.75+.4*k;if(u<=0||u>=du)return;const q=k3rnd(seed+400),n=Math.round(5+4*k);for(const s of sens?[sens]:[-1,1]){for(let i=0;i<n;i++){const v0=q(),w=q(),v=cl((u-w*.07)/(du*(.72+.28*v0)));if(v<=0||v>=1)continue;const e=1-Math.pow(1-v,2.8),d=(14+e*(40+150*(i+.6)/n))*Math.pow(k,.85),r=(5+13*Math.pow(v,.5))*(.7+.6*v0)*Math.pow(k,.6)*(1-ez((v-.45)/.55));FXN.vol(x+s*d,D+5-r*.5-(6+20*w)*e*k*.6,r)}}FXN.volutes(c,tons?tons[0]:'#5b3f5c',tons?tons[1]:'#8c6679',.93)}
 const PIER=['#8a6074','#5a3950','#3a2440','#e9b59a'];
 function heurt(c,D,x,u,k,seed,sens){if(u<0||u>2)return;rouleau(c,D,x,u,k,seed,sens);if(k>1.5)rouleau(c,D,x,u-.09,k*1.25,seed+5,sens,1.5);FXN.eclats(c,x,D-3,u,Math.round(9*k),PIER,190+70*k,seed,D+6)}
 const noir=(c,v)=>{if(v>0){c.fillStyle='rgba(4,3,12,'+Math.min(1,v)+')';c.fillRect(-130,0,1220,540)}};
 return{X,ez,cl,lerp,choc,TAU,sin,cos,EB,PIER,mix,cadre,ailes,charge,rayon,gicle,jaillit,fumee,rouleau,heurt,noir}})();
