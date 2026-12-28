/* ================= Le fond vit =================
   Même décor, même lumière que src-c7-premier : seulement ce qui est figé dans l'image cuite et qui peut bouger.
   Une seule brise pour tout (de gauche à droite) : mer de nuages en trois rangs, bancs du ciel devant la lune, leur ombre sur les dalles, drapeaux. Tout dépend de t, sans fin ni saut.
   SL.C0 garde le ciel fixe (nuit, étoiles, lune) ; VIF.ciel pose le reste par-dessus, avant la salle. */
const VIF=(()=>{const {cl,lp,rn,lg,TAU}=K6,AI=170,PER=1400,LX=S7.LU[0],LY=S7.LU[1],RL=132,ss=x=>x*x*(3-2*x),mod=(a,n)=>((a%n)+n)%n;
/* rangs de la mer : z, graine, ton, hauteur, y, vitesse, bas utile, portée de la lune, départ, houle */
const RG=[[26,5,.34,250,284,3.2,392,620,-340,1.2],[38,8,.28,220,322,6,436,620,-250,1.8],[54,13,.2,190,362,10,446,560,-300,2.4]];
/* bancs du ciel : x, y, l, h, graine, vitesse */
const BA=[[-60,150,330,40,11,7],[150,84,260,30,13,5],[720,120,330,42,17,7],[640,226,260,30,19,9],[230,250,300,30,23,9]];
let K=1.3,L=null;
/* la houle est lente et passe d'un rang à l'autre ; rafale : 0 à 1, une bouffée toutes les quinze secondes environ */
const rafale=t=>Math.pow(.5+.5*Math.sin(t*.41+1.3*Math.sin(t*.13)),4);
const toile=(w,h,k,f)=>{const e=document.createElement('canvas');e.width=Math.round(w*k);e.height=Math.round(h*k);const g=e.getContext('2d');g.scale(k,k);f(g);return e};
/* un rang sans couture : la fin se fond dans le début */
function rang(R,k){const [z,sd,b,h,y,,bas]=R,H=bas-y+S7.HN+6,s=S7.nue(z,sd,b,h,k?1e9:1,1e6),q=s.width/1500;
  const queue=toile(100,H,K,g=>{g.drawImage(s,PER*q,0,100*q,H*q,0,0,100,H);g.globalCompositeOperation='destination-in';g.fillStyle=lg(g,0,0,100,0,[[0,'#000'],[1,'rgba(0,0,0,0)']]);g.fillRect(0,0,100,H)});
  return toile(PER,H,K,g=>{g.drawImage(s,0,0,PER*q,H*q,0,0,PER,H);g.drawImage(queue,0,0,100,H)})}
function init(){if(L)return;L={R:RG.map(R=>({S:rang(R,0),C:rang(R,1),T:toile(1308,R[6]-R[4]+S7.HN+6,K,()=>{}),h:R[6]-R[4]+S7.HN+6})),
  /* chaque banc est cuit deux fois : la lune à sa droite, la lune à sa gauche */B:BA.map(([x,y,w,h,s])=>[1,-1].map(g=>toile(w*1.5,h*2.4,1.5,c=>{LB.vol.nues(c,w*.25,h*.8,w,h*1.3,s,'150,160,204','44,57,112',.9,1);/* le côté de la lune s'éclaire */c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,g>0?w*.25:w*1.25,0,g>0?w*1.25:w*.25,0,[[0,'rgba(251,233,214,0)'],[1,'rgba(251,233,214,.42)']]);c.fillRect(0,0,w*1.5,h*2.4)}))),
  /* la lune même du ciel cuit, découpée à son bord */lune:toile(2*RL+4,2*RL+4,1.6,c=>{c.beginPath();c.arc(RL+2,RL+2,RL,0,TAU);c.clip();c.translate(RL+2-LX,RL+2-LY);S7.met(c,S7.F.ciel)}),
  ombre:toile(200,60,1,c=>{for(const [x,y,r,a] of [[70,32,58,.5],[118,28,66,.55],[96,36,48,.4]]){c.save();c.translate(x,y);c.scale(1,.42);const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,`rgba(9,10,38,${a})`);g.addColorStop(.5,`rgba(9,10,38,${a*.6})`);g.addColorStop(1,'rgba(9,10,38,0)');c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()}})};}
const bx=(q,t)=>{const m=q[2]*.8,W=1300+2*m;return mod(q[0]+AI+m+t*q[5],W)-AI-m};
/* part de la lune que les bancs couvrent */
const voile=t=>{let v=0;for(const q of BA){if(Math.abs(q[1]-LY)>RL+20)continue;v+=ss(cl(1-Math.abs(bx(q,t)-LX)/(q[2]*.5+RL)))*q[2]/330}return Math.min(1,v)};
const ETO=(()=>{const r=rn(83),E=[];for(let i=0;i<46;i++)E.push([-AI+r()*1300,-130+r()*330,.8+r()*1.1,.7+r()*1.9,r()*TAU]);return E})();
function etoiles(c,t){for(const [x,y,z,v,p] of ETO){if(Math.hypot(x-LX,y-LY)<190)continue;const a=Math.pow(.5+.5*Math.sin(t*v+p),3);c.fillStyle=`rgba(255,248,230,${.12+.8*a})`;const s=z*(.8+.5*a);c.fillRect(x-s/2,y-s/2,s,s)}
  /* une étoile file, rarement, jamais deux fois au même endroit */const n=Math.floor(t/17),u=(t-n*17-6)/.9;if(u>0&&u<1){const r=rn(n*31+7),x0=-20+r()*500,y0=-60+r()*110,a=.35+r()*.25,d=170*u,l=46*Math.sin(Math.PI*u);const x=x0+Math.cos(a)*d,y=y0+Math.sin(a)*d,X=x-Math.cos(a)*l,Y=y-Math.sin(a)*l,g=c.createLinearGradient(X,Y,x,y);g.addColorStop(0,'rgba(255,250,236,0)');g.addColorStop(1,`rgba(255,250,236,${.85*Math.sin(Math.PI*u)})`);c.fillStyle=g;c.beginPath();c.moveTo(X,Y);c.lineTo(x-Math.sin(a)*.9,y+Math.cos(a)*.9);c.arc(x,y,1,a+1.57,a-1.57,true);c.closePath();c.fill()}}
function bancs(c,t){let pres=0;BA.forEach((q,i)=>{const x=bx(q,t),w=q[2],h=q[3],y=q[1]+Math.sin(t*.11+i*2)*3,m=ss(cl((x-LX)/240+.5));if(x+w*.75<-AI||x-w*.75>1130)return;if(Math.abs(x-LX)<w*.75+RL&&Math.abs(y-LY)<RL+2*h)pres=1;for(const [e,a] of [[L.B[i][0],m<.99?1:0],[L.B[i][1],m]])if(a>.01){c.globalAlpha=a;c.drawImage(e,x-w*.75,y-h*1.8,w*1.5,h*2.4)}c.globalAlpha=1});
  /* un banc qui passe devant la lune s'éclaire par transparence */if(pres){c.globalAlpha=.62;c.drawImage(L.lune,LX-RL-2,LY-RL-2,2*RL+4,2*RL+4);c.globalAlpha=1}}
/* un rang : sa version sombre partout, sa version claire autour de la lune, qui ne bouge pas. Le mélange n'est refait que tous les deux points de dérive : entre-temps l'image glisse d'un bloc (dx) */
function mer(i,t,v){const R=RG[i],o=L.R[i],g=o.T.getContext('2d'),x=-mod(R[8]*-1-AI-t*R[5]-26*v*(i+1),PER);if(o.x!=null&&Math.abs(x-o.x)<2){o.dx=x-o.x;return}o.x=x;o.dx=0;const deux=e=>{for(const X of [x,x+PER])if(X<1304&&X>-PER-4)g.drawImage(e,X+4,0,PER,o.h)};
  g.setTransform(K,0,0,K,0,0);g.globalCompositeOperation='copy';g.fillStyle='rgba(0,0,0,0)';g.fillRect(0,0,1308,o.h);g.globalCompositeOperation='source-over';deux(o.C);
  const P=R[7],m=g.createLinearGradient(LX+AI+4-P,0,LX+AI+4+P,0);for(let j=0;j<=8;j++)m.addColorStop(j/8,`rgba(0,0,0,${ss(1-Math.abs(j/4-1))})`);g.globalCompositeOperation='destination-in';g.fillStyle=m;g.fillRect(0,0,1308,o.h);
  g.globalCompositeOperation='destination-over';deux(o.S);g.globalCompositeOperation='source-over';
  /* chaque tour teinte la brume à son pied */g.globalCompositeOperation='source-atop';for(const [X,rgb,a] of [[-150,'255,170,110',.4],[60,'90,215,205',.3],[270,'190,225,120',.26],[580,'150,205,245',.3],[820,'255,205,190',.3],[1020,'180,130,255',.4]]){const y=R[3]*.25+S7.HN,b=a*(.85+.15*Math.sin(t*1.3+X)),q=g.createRadialGradient(X+AI+4,y,4,X+AI+4,y,170);q.addColorStop(0,`rgba(${rgb},${b})`);q.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=q;g.fillRect(X+AI-170,0,340,o.h)}g.globalCompositeOperation='source-over'}
const pose=(c,i,t)=>{const o=L.R[i];c.drawImage(o.T,-AI-4+o.dx,RG[i][4]-S7.HN+RG[i][9]*Math.sin(t*.5-i*1.1),1308,o.h)};
/* o.v souffle d'un coup ; o.rep réponse des tours à la grande cloche, 0 à 1 */
function ciel(c,t,o){VIF.t=t;for(let i=0;i<3;i++)mer(i,t,o.v);etoiles(c,t);bancs(c,t);pose(c,0,t);{const e=S7.F.tours,q=e.width/1300;c.drawImage(e,0,236*q,e.width,160*q,-AI,236,1300,160)}
  for(const [x,y,s,n,k] of S7.CO)if(k){const Y=y+12*s-109*s,p=Math.min(1,.55+.45*Math.pow(.5+.5*Math.sin(t*1.1+x),2)+.5*o.rep);LB.da.glow(c,x,Y,(44*s+14)*(.85+.3*p+.7*o.rep),K7.HA[n],p);c.globalAlpha=.85*p;c.fillStyle='#fff';c.fillRect(x-1.2,Y-3*s,2.4,7*s);c.globalAlpha=1}
  pose(c,1,t);D6.vols(c,t,250,214,6,.8);D6.vols(c,t*.8+9,600,176,4,.55);pose(c,2,t)}
/* par le trou de la balustrade on voit la même mer */
const bas=c=>{for(const i of [1,2])pose(c,i,VIF.t)};
/* dans la salle, avant les personnages : l'ombre des nuages glisse sur les dalles, les foyers du sceau battent l'un après l'autre, un peu de gravier tombe de la voûte ouverte */
function salle(c,t,gl){c.save();c.beginPath();c.rect(-AI,404,1300,136);c.clip();for(const [y,k,v,d,a] of [[432,1.7,15,0,.5],[486,2.9,25,900,.6]]){const w=200*k,W=1300+w+260;c.globalAlpha=a;c.drawImage(L.ombre,mod(t*v+d,W)-AI-w+gl((y-330)/132),y-30*k*.6,w,60*k*.6)}c.restore();
  const n=Math.floor(t/7),u=t-n*7,r=rn(n*13+5),X=352+r()*180+gl(.6);if(u<2.6)for(let i=0;i<9;i++){const d=r()*.5,x=X+(r()-.5)*16,z=.8+r()*1.9,v=u-d,S=426+r()*16,y=92+330*v*v;if(v<0)continue;const sol=y>S,a=sol?cl(1-(v-Math.sqrt((S-92)/330))/.7):.85;if(a<=0)continue;const q=sol?v-Math.sqrt((S-92)/330):0;c.fillStyle=`rgba(188,194,220,${a})`;c.fillRect(x+q*(r()-.5)*26,sol?S-Math.max(0,20*q-70*q*q):y,z,z*(sol?.8:1.6))}}
return{init,ciel,bas,salle,voile,rafale,t:0}})();
