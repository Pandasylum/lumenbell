/* Signature animée de Pandasylum : une goutte tombe, l'encre court des deux côtés du pli, le panda apparaît, le nom se pose.
   Un seul fichier, aucune dépendance. Canvas 2D ordinaire.

   Le plus simple :   Pandasylum.joue({canvas, fin:'notes', surFin(){ ... }})     fin : 'notes' ou 'loquet' ; format : 'long' (4,8 s) ou 'court' (2,3 s) ; son:false pour couper ; volume : 0 à 1
                      un appui, un clic ou une touche passe la signature ; la fonction rendue l'arrête aussi.
   Dans une boucle :  await Pandasylum.charge();  puis à chaque image  Pandasylum.peint(ctx, largeur, hauteur, secondes, format)   (finie à Pandasylum.temps[format].fin) */
(function(R){'use strict';
const ENCRE='#1d1b26',PAPIER='#eee3cd',PLI='#dccfb3';
/* les deux durées, en secondes : même geste, même son sur le nom */
const TEMPS={long:{leve:.4,tombe:.46,touche:.8,court:1.6,nom:2.46,pose:.16,baisse:4.3,fin:4.8},court:{leve:.1,tombe:0,touche:.24,court:.85,nom:1.15,pose:.12,baisse:2.05,fin:2.3}};let T=TEMPS.long;
const CARTE='@@CARTE@@',SONS={long:{notes:'@@LN@@',loquet:'@@LL@@'},court:{notes:'@@CN@@',loquet:'@@CL@@'}},NOM=@@NOM@@;
const N=1024,cl=v=>v<0?0:v>1?1:v,ligne=(t,a,b)=>cl((t-a)/(b-a)),doux=u=>u*u*(3-2*u);
let pret=null,ordre,debut,couv,calque,cc,pix,mot,niveau=0;
/* la carte : rouge = l'instant où l'encre arrive (0 à 255), vert = le logo. On range les points une fois pour toutes par instant d'arrivée : chaque image ne peint que l'encre neuve. */
function charge(){return pret||(pret=new Promise((ok,non)=>{const i=new Image;i.onerror=non;i.onload=()=>{
  const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,N,N);const d=x.getImageData(0,0,N,N).data;
  debut=new Uint32Array(258);for(let p=0;p<N*N;p++)if(d[p*4+1])debut[d[p*4]+1]++;for(let k=1;k<258;k++)debut[k]+=debut[k-1];
  const ou=debut.slice();ordre=new Uint32Array(debut[256]);couv=new Uint8Array(N*N);for(let p=0;p<N*N;p++)if(couv[p]=d[p*4+1])ordre[ou[d[p*4]]++]=p;
  calque=document.createElement('canvas');calque.width=calque.height=N;cc=calque.getContext('2d');vide();
  mot=new Path2D;for(const q of NOM.p){for(let k=0;k<q.length;k+=2)k?mot.lineTo(q[k],q[k+1]):mot.moveTo(q[0],q[1]);mot.closePath()}
  ok()};i.src=CARTE}))}
function vide(){pix=cc.createImageData(N,N);cc.clearRect(0,0,N,N);niveau=0}
function encre(u){const n=Math.min(256,Math.floor(u*257));if(n<niveau)vide();if(n===niveau)return;const d=pix.data;let h=N,b=0;
  for(let k=debut[niveau];k<debut[n];k++){const p=ordre[k],y=(p/N)|0;if(y<h)h=y;if(y>b)b=y;d[p*4]=29;d[p*4+1]=27;d[p*4+2]=38;d[p*4+3]=couv[p]}
  niveau=n;if(b>=h)cc.putImageData(pix,0,0,0,h,N,b-h+1)}
/* où l'encre en est : vite au choc, puis le papier la freine */
const course=t=>{const u=ligne(t,T.touche,T.touche+T.court);return 1-Math.pow(1-u,2.1)};
function peint(c,L,H,t,format){if(!ordre)return;T=TEMPS[format]||TEMPS.long;
  const haut=H>L,D=haut?Math.min(L*.74,H*.5):Math.min(H*.64,L*.5),lm=haut?L*.8:Math.min(D*1.02,L*.8),s=lm/NOM.l,ec=D*.085,hm=700*s,y0=(H-D-ec-hm)/2,x0=(L-D)/2,cx=L/2;
  c.save();c.fillStyle=ENCRE;c.fillRect(0,0,L,H);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
  /* la feuille, et le pli qui la partage */
  const choc=t-T.touche,k=choc>0&&choc<.3?Math.sin(choc*42)*Math.exp(-choc*14)*D*.006:0;c.save();c.translate(0,k);
  c.fillStyle=PAPIER;c.beginPath();c.arc(cx,y0+D/2,D*.4972,0,Math.PI*2);c.fill();
  const pl=1-ligne(t,T.touche+T.court*.45,T.nom);if(pl>0){c.save();c.globalAlpha=pl;c.clip();c.fillStyle=PLI;c.fillRect(cx-D*.0016,y0,D*.0032,D);c.restore()}
  /* l'encre */
  encre(course(t));if(niveau)c.drawImage(calque,x0,y0,D,D);
  /* la goutte : même encre que le fond, on ne la voit qu'une fois sur la feuille */
  const yn=y0+D*.655;if(t>T.tombe&&t<T.touche+.1){const u=ligne(t,T.tombe,T.touche),y=y0-D*.05+(yn-y0+D*.05)*u*u,e=ligne(t,T.touche,T.touche+.1),r=D*.021,a=r*(1+e*1.1),b=r*(1-e*.55),q=u*(1-e);
    c.fillStyle=ENCRE;c.beginPath();c.moveTo(cx+a*.98,y);c.bezierCurveTo(cx+a*.98,y+b*1.3,cx-a*.98,y+b*1.3,cx-a*.98,y);c.bezierCurveTo(cx-a*.9,y-b*.9,cx-a*.12,y-b*(1.1+1.5*q),cx,y-b*(1+2.3*q));c.bezierCurveTo(cx+a*.12,y-b*(1.1+1.5*q),cx+a*.9,y-b*.9,cx+a*.98,y);c.fill()}
  c.restore();
  /* le nom, appuyé comme un tampon */
  const m=ligne(t,T.nom,T.nom+T.pose);if(m>0){const g=1+.05*(1-doux(m));c.save();c.globalAlpha=doux(m);c.translate(cx,y0+D+ec+hm*.5);c.scale(s*g,s*g);c.translate(-NOM.l/2,350);c.fillStyle=PAPIER;c.fill(mot,'evenodd');c.restore()}
  /* du noir au noir */
  const n=1-doux(ligne(t,0,T.leve))*(1-doux(ligne(t,T.baisse,T.fin-.05)));if(n>0){c.globalAlpha=n;c.fillStyle='#000';c.fillRect(0,0,L,H)}
  c.restore()}
function joue(o){let fini=false,a=null,t0=0,suite=0;const cv=o.canvas,c=cv.getContext('2d'),bas=()=>{if(!a)return;const b=a,v=b.volume;let i=0;const h=setInterval(()=>{b.volume=v*Math.max(0,1-++i/8);if(i>8){clearInterval(h);b.pause()}},16)};
  const fin=()=>{if(fini)return;fini=true;cancelAnimationFrame(suite);removeEventListener('pointerdown',passe,true);removeEventListener('keydown',passe,true);bas();if(o.surFin)o.surFin()};
  const passe=e=>{if(performance.now()-ne<250)return;e.preventDefault();e.stopPropagation();fin()},ne=performance.now();
  if(o.passer!==false){addEventListener('pointerdown',passe,true);addEventListener('keydown',passe,true)}
  charge().then(()=>{if(fini)return;if(o.son!==false){a=new Audio(SONS[o.format==='court'?'court':'long'][o.fin==='loquet'?'loquet':'notes']);a.volume=o.volume==null?1:o.volume;a.play().catch(()=>{a=null})}
    t0=performance.now();const im=()=>{if(fini)return;/* l'image suit le son quand il joue */let t=(performance.now()-t0)/1000;if(a&&a.currentTime>.05&&!a.ended&&Math.abs(a.currentTime-t)>.06){t=a.currentTime;t0=performance.now()-t*1000}
      peint(c,cv.width,cv.height,t,o.format);if(o.surImage)o.surImage(t);if(t>=T.fin)return fin();suite=requestAnimationFrame(im)};im()},fin);return fin}
R.Pandasylum={charge,peint,joue,temps:TEMPS,sons:SONS}})(typeof window==='undefined'?globalThis:window);
