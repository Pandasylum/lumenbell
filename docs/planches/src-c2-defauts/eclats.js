/* ===== Danse des miroirs : de vrais éclats de verre =====
   Chaque éclat a sa cassure, son épaisseur et sa taille ; il se balance, la salle glisse dans son reflet. Quand la Voix y passe, sa lumière traverse le verre de part en part.
   Allumé ou non, c'est le même objet, à la même profondeur : derrière la Voix et le Veilleur. */
{const TAU=Math.PI*2,V=['#0e2f38','#25666c','#5fa6a4','#a6e3cc','#e4fff4'];
const F=[[[-.1,-1.05],[.34,-.62],[.2,-.3],[.5,.18],[.12,.94],[-.2,.42],[-.46,.3],[-.3,-.42]],
 [[-.62,-.72],[-.04,-.94],[.58,-.6],[.66,-.08],[.34,.12],[.42,.66],[-.12,.5],[-.36,.82],[-.52,.1]],
 [[.02,-1.2],[.26,-.3],[.4,.56],[.1,.4],[-.06,1.06],[-.24,.2],[-.34,-.24]],
 [[-.86,-.2],[-.3,-.62],[.36,-.5],[.92,-.12],[.3,.06],[.16,.52],[-.24,.3],[-.62,.36]],
 [[-.4,-.86],[.2,-.74],[.52,-.2],[.3,.3],[.5,.84],[-.1,.6],[-.24,.16],[-.56,-.06]]],
/* biseau d'origine du miroir : le long d'un seul bord */BI=[[7,0],[0,2],[6,0],[1,3],[0,1]];
let L={t:-1,m:{}};
/* quels miroirs sont allumés, et de combien : mêmes instants que le jeu (38-spells.js, mirrorTells) */
D2.lit=()=>{if(L.t===gt)return L.m;const e={},m={};for(const th of S.threats)if(th.k==='orb'&&th.vsi!=null){const q=e[th.vsi]||(e[th.vsi]={on:99,off:0});q.on=Math.min(q.on,th.t0-.6);q.off=Math.max(q.off,th.ti+.3)}
 /* l'orbe traverse le verre */const eclair=(i,a)=>{if(a>0&&!(m[i]&&m[i][0]>a))m[i]=[a,.4]};
 for(const th of S.threats)if(th.k==='shard'&&th.fly&&th.fi===0&&e[th.si])e[th.si].off=th.t0;
 for(const i in e){const q=e[i];if(gt>=q.on&&gt<q.off)m[i]=[Math.min(1,(gt-q.on)/.4),gt-q.on]}for(const th of S.threats)if(th.k==='orb'&&th.vsi!=null&&!th.done){const p=(gt-th.tl)/(th.ti-th.tl);eclair(th.vsi,1-Math.abs(p-SP.dance.split)/.15)}L={t:gt,m};return m};
/* allumé par le cri de la rage (52-rages.js, salle), juste avant que la salle se dessine */
const FO={};D2.force=(si,a)=>{const f=FO[si],n=!f||gt-f.t>.1||gt<f.t;FO[si]={a,t:gt,t0:n?gt:f.t0}};
const feu=si=>{const l=D2.lit()[si],f=FO[si],k=f&&gt>=f.t&&gt===f.t?[f.a,gt-f.t0]:null;return k&&(!l||k[0]>l[0])?k:l};
/* aucun éclat posé sur la tête du Veilleur : celui-là flotte plus haut, à gauche (le même décalage sert à l'orbe qui le traverse) */
/* ni deux éclats figés dans le puits : ils flottent de part et d'autre de sa voûte */
D2.dec=si=>{const s=SHARDS[si];if(!D2.on)return[0,0];if(s.y>200&&s.y<270&&s.x>400&&s.x<530)return s.x<460?[-122,-152]:[92,-168];return Math.abs(s.x-HX+6)<62&&s.y>GY-250?[-104,-74]:[0,0]};
D2.eclat=(si,s)=>{s=Math.min(s,18+(s-14)*.25);const c=ctx,P=F[si%5],o=si*1.7,ti=.95*Math.sin(rt*1.15+o),cx=Math.cos(ti)*(si%2?1:-1),l=feu(si),a=l?l[0]*l[0]*(3-2*l[0]):0,n=P.length,A0=c.globalAlpha,e=.13*Math.sin(ti)*(si%2?1:-1),X=p=>p[0]*cx*s,Y=p=>p[1]*s,tr=d=>{c.beginPath();P.forEach((p,i)=>c[i?'lineTo':'moveTo'](X(p)+d*s,Y(p)+Math.abs(d)*.5*s));c.closePath()};
 D2.P=P.map(p=>[p[0]*cx,p[1]]);
 /* la tranche cassée, du côté qui se tourne vers nous */const E=e+(e<0?-.045:.045);
 for(let i=0;i<n;i++){const p=P[i],q=P[(i+1)%n],y=((q[0]-p[0])*cx+.4*(q[1]-p[1]))*(cx<0?-1:1);c.globalAlpha=A0*(.62+.3*a);c.fillStyle=a>.02&&i%2?(y>0?'#8f6fd0':'#4a3580'):(y>0?V[2]:V[0]);c.beginPath();c.moveTo(X(p),Y(p));c.lineTo(X(q),Y(q));c.lineTo(X(q)+E*s,Y(q)+Math.abs(E)*.5*s);c.lineTo(X(p)+E*s,Y(p)+Math.abs(E)*.5*s);c.closePath();c.fill()}
 /* le verre : sombre d'un bord, clair de l'autre, selon l'inclinaison */
 c.save();tr(0);c.clip();const g=c.createLinearGradient(-s*.8,-s,s*.8,s),m=.5+.36*Math.sin(ti*1.4);g.addColorStop(0,'rgba(14,47,56,.5)');g.addColorStop(Math.max(.05,m-.22),'rgba(37,102,108,.42)');g.addColorStop(m,'rgba(140,206,192,.5)');g.addColorStop(Math.min(.95,m+.12),'rgba(37,102,108,.4)');g.addColorStop(1,'rgba(10,34,44,.5)');c.globalAlpha=A0;c.fillStyle=g;c.fillRect(-s*1.3,-s*1.3,s*2.6,s*2.6);
 /* la salle glisse dedans : deux reflets obliques */const d=ti*1.1;c.fillStyle='rgba(228,255,244,.3)';for(const[u,w]of[[-.35,.2],[.12,.07]]){c.beginPath();c.moveTo((u+d-.5)*s,s*1.2);c.lineTo((u+d-.5+w)*s,s*1.2);c.lineTo((u+d+.5+w)*s,-s*1.2);c.lineTo((u+d+.5)*s,-s*1.2);c.fill()}
 if(a>0){/* sa lumière entre par un bord, traverse, reste au fond du verre */const k=Math.min(1,l[1]/.55),b=.5+.5*Math.sin(l[1]*2.4+o),x=(-1+1.05*k+.5*(b-.5)*k)*s*.6*cx,y=(.9-1.0*k+.3*b*k)*s*.5,G=c.createRadialGradient(x,y,0,x,y,s*1.5);G.addColorStop(0,'rgba(246,236,255,.95)');G.addColorStop(.2,'rgba(214,180,255,.85)');G.addColorStop(.5,'rgba(122,84,196,.6)');G.addColorStop(1,'rgba(44,26,92,.5)');c.globalAlpha=A0*a;c.fillStyle=G;c.fillRect(-s*1.3,-s*1.3,s*2.6,s*2.6)}
 /* le biseau d'origine */{const[i,j]=BI[si%5],p=P[i],q=P[j];c.globalAlpha=A0;c.fillStyle=a>.3?'rgba(226,206,255,.34)':'rgba(166,227,204,.26)';c.beginPath();c.moveTo(X(p),Y(p));c.lineTo(X(q),Y(q));c.lineTo(X(q)*.72,Y(q)*.72);c.lineTo(X(p)*.72,Y(p)*.72);c.fill()}
 c.restore();
 /* seuls les bords tournés vers la lumière accrochent, sans cerner l'éclat */
 c.lineCap='round';for(let i=0;i<n;i++){const p=P[i],q=P[(i+1)%n],x0=X(p),y0=Y(p),x1=X(q),y1=Y(q),D=Math.hypot(x1-x0,y1-y0)||1,h=((y1-y0)*-.75+(x1-x0)*-.0)/D*(cx<0?-1:1)+.25*Math.sin(ti*2+i);if(h<.2)continue;c.globalAlpha=A0*Math.min(1,h*1.3)*(.55+.45*a);c.strokeStyle=a>.4?'#eee2ff':'#d8f6ec';c.lineWidth=.6+.9*h;c.beginPath();c.moveTo(x0+(x1-x0)*.12,y0+(y1-y0)*.12);c.lineTo(x0+(x1-x0)*.8,y0+(y1-y0)*.8);c.stroke()}
 c.globalAlpha=A0;if(a>0)glowC(0,0,s*1.9,'150,110,230',.2*a)};
/* scènes de la Voix : la lueur de la lanterne prend dans le verre même, pas dans une autre forme */
D2.lanterne=(s,on,off,gl)=>{const c=ctx,P=D2.P;if(on>0){gl(c,0,0,s*1.7,'166,227,204',.2*on);c.save();c.globalAlpha*=on*(1-off);c.beginPath();P.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0]*s,p[1]*s));c.closePath();const G=c.createLinearGradient(-s*.6,-s,s*.5,s*.8);G.addColorStop(0,'rgba(236,255,247,.75)');G.addColorStop(.45,'rgba(150,222,204,.34)');G.addColorStop(1,'rgba(40,110,112,.1)');c.fillStyle=G;c.fill();c.restore()}if(off>0&&off<1)gl(c,0,0,s*4*(1-off)+4,'235,255,250',.9*(1-off))};
}
