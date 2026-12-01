/* Maquette validée le 1er décembre 2026 : fond du menu du Chapitre II (référence de dessin, pas du code à copier tel quel).
   Dans la maquette : ciel(), couche D2 sans pharePose(872,402,.7) ; MQ_OMBRE est appelée juste après nuages(c,t), avant D2.
   Le reste du menu (titre, boutons) est celui du jeu. La dernière ligne (clics bloqués) et window.MQ_T/MQ_SOL ne vont pas en jeu. */
(()=>{
const cv=document.getElementById('mScene'),c=cv.getContext('2d'),S=1.5,W_=960,H_=540;
cv.width=W_*S;cv.height=H_*S;
const D=DA3(),X=D.MQ,PC=X.PC,pose=D.POSE0(),TX=D.TX,G=D.G;
const T={x:704,base:480,s:.84,col:'rgb(5,30,40)',dy:0,pied:78};
const mk=()=>{const e=document.createElement('canvas');e.width=W_*S;e.height=H_*S;return e};
const CX=786,COL='rgb(7,34,45)';
/* la forme du phare de pierre du jeu (fût, galerie, beffroi vide, flèche), en ombre, agrandie à droite du titre */
function phare(){const e=mk(),x=e.getContext('2d');x.drawImage(D.phare(CX,441,.9,{}),0,0,e.width,e.height);
  x.globalCompositeOperation='source-in';x.fillStyle=COL;x.fillRect(0,0,e.width,e.height);return e}
const sil=phare();
function couche(flou,fondu){const e=mk(),x=e.getContext('2d');x.filter=flou?'blur('+flou*S+'px)':'none';x.drawImage(sil,0,0);x.filter='none';
  x.globalCompositeOperation='destination-in';const g=x.createLinearGradient(0,0,0,H_*S),p=y=>y/H_;
  if(fondu.length===2){g.addColorStop(0,'#000');g.addColorStop(p(fondu[0]),'#000');g.addColorStop(p(fondu[1]),'rgba(0,0,0,0)')}
  else{g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(p(fondu[0]),'rgba(0,0,0,0)');g.addColorStop(p(fondu[1]),'#000');g.addColorStop(p(fondu[2]),'#000');g.addColorStop(p(fondu[3]),'rgba(0,0,0,0)')}
  x.fillStyle=g;x.fillRect(0,0,e.width,e.height);return e}
let masse=couche(14,[150,260,360,440]),floue=couche(6,[300,410]),nette=couche(0,[240,340]);
/* yeux : mêmes cycles et fondus que le C1 */
const CYC=[[5.2,1.4],[2.6,.9],[7.8,2.2],[3.4,.6],[4.4,1.8],[2.1,1.1]],LNG=CYC.reduce((s,[a,b])=>s+a+b,0),lis=u=>u*u*(3-2*u);
function oeil(t){t%=LNG;for(const[on,off]of CYC){if(t<on)return t<1.1&&on>1.1?lis(t/1.1):1;t-=on;if(t<off)return t<.9?1-lis(t/.9):0;t-=off}return 1}
window.MQ_OMBRE=(x,t)=>{
  x.save();x.globalAlpha=.55;x.drawImage(masse,0,0,W_,H_);x.globalAlpha=.85;x.drawImage(floue,0,0,W_,H_);x.globalAlpha=.97;x.drawImage(nette,0,0,W_,H_);x.restore();
  for(let i=0;i<8;i++){const px=((i*197+t*(i%2?-5:3.2)*1.6)%1500+1500)%1500-260,py=250+(i%4)*42,w=170+(i%4)*40;
    x.save();x.translate(px,py);x.scale(1,.24);const r=x.createRadialGradient(0,0,0,0,0,w);r.addColorStop(0,'rgba(86,158,152,.34)');r.addColorStop(1,'rgba(86,158,152,0)');x.fillStyle=r;x.fillRect(-w,-w,2*w,2*w);x.restore()}
  /* la lumière volée dans le beffroi vide, filaments et faisceau ; le réveil suit le rythme des yeux du C1 */
  const e=oeil(t+1.5),k=.18+.82*e,LY=192;x.save();
  x.strokeStyle='rgba(150,240,255,'+(.18+.4*e)+')';x.lineWidth=1.6;x.lineCap='round';
  [[-1,'M-22 0Q-66 6 -52 70Q-46 130 -66 185'],[1,'M22 0Q66 6 52 70Q46 130 66 185'],[-1,'M-26 -4Q-62 -22 -84 14'],[1,'M26 -4Q62 -22 84 14']].forEach(([g,d],i)=>{x.save();x.translate(CX+Math.sin(t*.8+i*1.7)*2,214);x.stroke(new Path2D(d));x.restore()});
  x.globalCompositeOperation='screen';
  if(e>.003){const bx=560+Math.sin(t*.45)*120,f=x.createLinearGradient(CX,LY,bx,470);f.addColorStop(0,'rgba(216,251,255,'+.45*e+')');f.addColorStop(1,'rgba(111,232,255,0)');
    x.fillStyle=f;x.beginPath();x.moveTo(CX,LY-4);x.lineTo(bx-80,470);x.lineTo(bx+80,470);x.closePath();x.fill()}
  const h=x.createRadialGradient(CX,LY,0,CX,LY,80);h.addColorStop(0,'rgba(220,255,255,'+.9*k+')');h.addColorStop(.28,'rgba(95,230,255,'+.45*k+')');h.addColorStop(1,'rgba(42,168,255,0)');
  x.fillStyle=h;x.fillRect(CX-80,LY-80,160,160);
  if(e>.003){const l=150*e,g=x.createLinearGradient(CX-l,0,CX+l,0);g.addColorStop(0,'rgba(150,240,255,0)');g.addColorStop(.5,'rgba(240,255,255,'+.85*e+')');g.addColorStop(1,'rgba(150,240,255,0)');
    x.fillStyle=g;x.beginPath();x.moveTo(CX-l,LY);x.lineTo(CX,LY-5);x.lineTo(CX+l,LY);x.lineTo(CX,LY+5);x.fill()}
  x.restore();
};
const fixe=LB.motion&&LB.motion.reduced&&LB.motion.reduced();
const t0=performance.now();let last=0;
window.MQ_T=null;
function frame(now){requestAnimationFrame(frame);if(now-last<33)return;last=now;
  const t=window.MQ_T!=null?window.MQ_T:(fixe?7:(now-t0)/1000);
  c.setTransform(S,0,0,S,0,0);D.decor(c,t,T.dy,true);
  const sol=window.MQ_SOL||GY;
  c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(124,sol+1,30,5,0,0,6.283);c.fill();
  LB.drawWatcher(c,124,sol,'idle',0,{glow:.25});
}
requestAnimationFrame(frame);
document.getElementById('menu').addEventListener('click',e=>{if(e.target.closest('[data-diff]')){e.stopPropagation();e.preventDefault()}},true);
})();
