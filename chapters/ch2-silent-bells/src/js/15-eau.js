/* reprises du chapitre II (planche docs/planches/c2-defauts.html) : une seule trousse, RPR ; eau ici, puis 40-phare-*, 40-voix-miroirs, 40-fond-*, 40-ancien-ombre */
const RPR={};
/* ===== L'eau qui saute (écume du quai, gerbes de la mort de la Sans-Fond) =====
   Une gerbe = des filets lancés un par un. Chaque filet suit sa propre trajectoire : l'eau part, monte, se détache du pied et retombe. Trois couches translucides, du fond vers la crête, puis des gouttes et une brume.
   u : secondes depuis le choc ; d : durée ; h, w : hauteur et demi-largeur. */
{const TAU=Math.PI*2,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,lp=(a,b,k)=>a+(b-a)*k,sm=v=>{v=cl(v);return v*v*(3-2*v)},H=(i,s)=>{const v=Math.sin(i*127.1+s*311.7)*43758.5453;return v-Math.floor(v)};
RPR.H=H;
/* un filet : des points lancés entre 0 et E, encore en l'air à l'instant u */
const filet=(o,u,z,P)=>{const E=o.e,n=9,a=Math.max(0,u-E),b=Math.min(u,o.T);if(b-a<.015)return;const L=[],R=[];
 for(let i=0;i<=n;i++){const q=i/n,v=lp(a,b,q),x=o.x+o.vx*v+o.on*Math.sin(v*9+o.ph)*v,y=o.y-o.vy*v+.5*o.g*v*v,det=a>0?Math.min(1,q*4+.12):1,g=o.l*z*det*(1-.72*q*q)*(.8+.32*Math.sin(q*8+o.ph*3+u*3))*(1+.35*v/o.T)*(1-.55*sm((v/o.T-.5)/.45))*(v>o.T*.5?.55+.75*Math.abs(Math.sin(i*2.3+o.ph*5)):1);const tx=o.vx,ty=-o.vy+o.g*v,m=Math.hypot(tx,ty)||1;L.push([x+ty/m*g,y-tx/m*g]);R.push([x-ty/m*g,y+tx/m*g])}
 const A=L.concat(R.reverse()),N=A.length;P.moveTo((A[N-1][0]+A[0][0])/2,(A[N-1][1]+A[0][1])/2);for(let i=0;i<N;i++){const p=A[i],q=A[(i+1)%N];P.quadraticCurveTo(p[0],p[1],(p[0]+q[0])/2,(p[1]+q[1])/2)}P.closePath()};
/* la brume d'embruns : une seule petite image, recopiée */
let BR;const brume=()=>{if(!BR){BR=document.createElement('canvas');BR.width=BR.height=64;const c=BR.getContext('2d'),G=c.createRadialGradient(32,32,2,32,32,32);G.addColorStop(0,'rgba(196,234,226,.55)');G.addColorStop(.5,'rgba(160,212,206,.2)');G.addColorStop(1,'rgba(140,200,198,0)');c.fillStyle=G;c.fillRect(0,0,64,64)}return BR};
RPR.brume=(c,x,y,l,h,a)=>{if(a<=.01)return;const o=c.globalAlpha;c.globalAlpha=o*Math.min(1,a);c.drawImage(brume(),x-l,y-h,l*2,h*2);c.globalAlpha=o};
RPR.gerbe=(c,x,y,h,w,u,d,sd,o)=>{o=o||{};if(u<=0||u>=d)return;const T=d*.8,g=8*h/(T*T),n=o.n||11,F=[],pc=(H(sd,51)-.5)*.9,pen=(H(sd,52)-.5)*1.1;
 for(let i=0;i<n;i++){const q=(i+.5)/n*2-1+(H(i,sd)-.5)*.16,e_=q-pc,k=Math.max(.1,(1-.55*Math.min(1.5,e_*e_*(e_*pen>0?1.7:.8)))*(.34+.66*H(i,sd+1))),v=4*h/T*Math.sqrt(k),t0=.17*d*H(i,sd+2)+.05*Math.abs(e_);F.push({t0,x:x+q*w*.42,y,vx:(q*w*.55+pen*w*.7+(H(i,sd+3)-.5)*w*.5+(o.vent||0))/T,vy:v,g,T:2*v/g,e:T*(.2+.2*H(i,sd+4)),l:Math.min(6.4,w*(.07+.16*H(i,sd+5)*H(i,sd+15))),on:4*(H(i,sd+6)-.5),ph:i*1.9+sd})}
 const A0=c.globalAlpha,f=1-sm((u-d*.82)/(d*.18));
 RPR.brume(c,x,y-h*.32*Math.sin(Math.PI*cl(u/d)),w*(1+.7*u/d),h*.62+8,.85*Math.sin(Math.PI*cl(u/d*.95+.05)));
 for(const[z,ek,co,a]of[[1.5,1,'42,112,122',.62],[.95,.86,'112,190,186',.66],[.36,.62,'226,249,238',.8]]){const G=c.createLinearGradient(0,y+2,0,y-h);G.addColorStop(0,'rgba('+co+','+a*.15+')');G.addColorStop(.22,'rgba('+co+','+a*.8+')');G.addColorStop(1,'rgba('+co+','+a+')');c.globalAlpha=A0*f;c.fillStyle=G;c.beginPath();for(const p of F)filet({...p,e:p.e*ek},u-p.t0,z,c);c.fill()}
 /* les gouttes quittent la pointe des filets ; o.sol(i) : où chacune touche */
 for(let k=0;k<2;k++){c.globalAlpha=A0;c.fillStyle=k?'rgba(236,252,244,.9)':'rgba(122,196,192,.85)';c.beginPath();const m=o.g||22;for(let i=k;i<m;i+=2){const p=F[i%n],v=u-p.t0-.04*H(i,sd+7),a=.86+.34*H(i,sd+8),vx=p.vx*(1.1+.9*H(i,sd+9))+(H(i,sd+10)-.5)*w*.7,X=p.x+vx*v,vy=-p.vy*a+g*v,Y=y-p.vy*a*v+.5*g*v*v,s=o.sol?o.sol(i):y;if(v<=.05||Y>s&&vy>0)continue;const r=.7+1.5*H(i,sd+11)*H(i,sd+12)*(1+w/40),V=Math.hypot(vx,vy)||1,C=vx/V,S=vy/V,l=r*(1.3+V*.006);c.moveTo(X+C*r,Y+S*r);c.quadraticCurveTo(X-S*r*1.2,Y+C*r*1.2,X-C*l*1.6,Y-S*l*1.6);c.quadraticCurveTo(X+S*r*1.2,Y-C*r*1.2,X+C*r,Y+S*r)}c.fill()}
 c.globalAlpha=A0};
/* le pied : l'eau blanchit autour du choc, l'anneau s'élargit à plat, se troue et s'éteint */
RPR.remous=(c,x,y,w,u,d,sd,pl)=>{const q=u/(d*1.35);if(q<=0||q>=1)return;const A0=c.globalAlpha,a=Math.min(1,q*9)*(1-sm((q-.35)/.65));for(let r=0;r<3;r++){const R=w*(.45+1.5*Math.pow(q,.6))*(1-r*.27),n=26;c.fillStyle=['rgba(120,196,192,.5)','rgba(196,236,226,.6)','rgba(232,250,242,.62)'][r];c.globalAlpha=A0*a;c.beginPath();for(let i=0;i<n;i++){const b=i/n*TAU+H(i,sd+r)*.2,l=R*(.07+.09*H(i,sd+r+3))*(1-.6*q),k=.9+.2*H(i,sd+r+5);if(H(i,sd+r+8)<q*.9)continue;const X=x+Math.cos(b)*R*k,Y=y+Math.sin(b)*R*k*pl;c.moveTo(X+l,Y);c.ellipse(X,Y,l,Math.max(.5,l*pl),0,0,TAU)}c.fill()}c.globalAlpha=A0};
/* ---- écume du quai : une houle vient, tape le bord, saute et retombe en partie sur les planches ---- */
/* une houle : dos sombre au bord perdu, crête irrégulière, écume en paquets sur la crête ; jamais une lame lisse */
RPR.houle=(c,x,y,l,h,al,sd)=>{const A0=c.globalAlpha,n=22,Y=i=>{const u=i/n*2-1,e=Math.max(0,1-u*u);return h*Math.pow(e,1.6)*(.62+.38*H(i,sd))},X=i=>x+l*(i/n*2-1);c.globalAlpha=A0*al*.55;for(const[co,z,d]of[['#1b5663',1,0],['#4d9c9d',.62,-.8]]){c.fillStyle=co;c.beginPath();c.moveTo(X(0),y);for(let i=0;i<=n;i++)c.lineTo(X(i),y+d-Y(i)*z);for(let i=n;i>=0;i--)c.lineTo(X(i),y+d*2-Y(i)*z*(z<1?.35:0));c.fill()}
 c.fillStyle='rgba(224,247,238,.9)';c.globalAlpha=A0*al;c.beginPath();for(let i=2;i<n-1;i++){const k=H(i,sd+4);if(k<.3)continue;const r=(1.2+3.4*k)*Math.min(1,h/7),a=X(i)+l/n*(H(i,sd+6)-.5),b=y-Y(i)*.95;c.moveTo(a+r,b);c.ellipse(a,b,r,r*.42,0,0,TAU)}c.fill();c.globalAlpha=A0};
RPR.quai=(c,tm,K,PG,H_)=>{const n=Math.floor(tm/K.every),v=tm%K.every;
 /* la houle qui arrive, pendant la pause */const p=(v-(K.every-1.1))/1.1;if(p>0){const x=K.xs[(n+1)%K.xs.length];RPR.houle(c,x,lp(PG-22,PG-2,p*p),lp(30,74,p),lp(2,9,p),sm(p*2.5),n+5)}
 const u=v,x=K.xs[n%K.xs.length],sd=n%K.xs.length*13+3;if(u>=K.dur*2.2)return;
 /* derrière le bord des planches : le bord cache le pied de l'eau */
 c.save();c.beginPath();c.rect(x-220,PG-140,440,141);c.clip();RPR.remous(c,x,PG-3,54,u,K.dur*1.2,sd,.13);RPR.gerbe(c,x,PG+5,44,46,u,K.dur*.86,sd,{n:13,g:0});c.restore();
 /* devant : les gouttes tombent sur les planches et y laissent des taches mouillées */
 const sol=i=>PG+4+18*RPR.H(i,sd+31);RPR.gerbe(c,x,PG+3,44,46,u,K.dur*.86,sd,{n:0,g:0});RPR.embruns(c,x,PG+2,44,46,u,K.dur*.86,sd,26,sol)};
/* les gouttes seules, avec leur éclat au sol */
RPR.embruns=(c,x,y,h,w,u,d,sd,m,sol)=>{if(u<=0)return;const T=d*.8,g=8*h/(T*T),A0=c.globalAlpha,G=[[],[],[]];for(let i=0;i<m;i++){const v=u-.1*H(i,sd+41),k=.35+.85*H(i,sd+42),vy=4*h/T*Math.sqrt(k),q=H(i,sd+43)*2-1,vx=q*w*1.5/T,s=sol(i),tt=(vy+Math.sqrt(vy*vy+2*g*(s-y)))/g,x0=x+q*w*.4,r=.8+1.5*H(i,sd+44)*H(i,sd+45);if(v<=.03)continue;if(v<tt){const V=-vy+g*v,l=Math.hypot(vx,V)||1;G[i%2].push([x0+vx*v,y-vy*v+.5*g*v*v,r,vx/l,V/l,l])}else{const z=v-tt;if(z<1.5)G[2].push([x0+vx*tt,s,r*(1.6+1.6*Math.min(1,z*7)),z])}}
 for(let k=0;k<2;k++){c.fillStyle=k?'rgba(236,252,244,.92)':'rgba(122,196,192,.88)';c.beginPath();for(const[X,Y,r,C,S,V]of G[k]){const l=r*(1.3+V*.006);c.moveTo(X+C*r,Y+S*r);c.quadraticCurveTo(X-S*r*1.2,Y+C*r*1.2,X-C*l*1.6,Y-S*l*1.6);c.quadraticCurveTo(X+S*r*1.2,Y-C*r*1.2,X+C*r,Y+S*r)}c.fill()}
 for(const[X,Y,r,z]of G[2]){c.globalAlpha=A0*(1-sm(z/1.5));c.fillStyle='rgba(6,24,32,.5)';c.beginPath();c.ellipse(X,Y,r*1.5,r*.45,0,0,TAU);c.fill();c.fillStyle='rgba(190,232,224,.55)';c.beginPath();c.ellipse(X-r*.3,Y-.3,r*.8,r*.16,0,0,TAU);c.fill()}c.globalAlpha=A0};
/* ---- mort de la Sans-Fond : la même eau, posée dans la mer visible derrière le pont ---- */
RPR.merMort=(c,G,L,t)=>{const bord=G-24;
 /* ce qui frappe l'eau : trois morceaux arrachés par le dernier coup, puis, quand elle s'écrase, la houle qui part de dessous elle */
 L.slice(0,3).forEach(([t0,x,h,w,sd])=>{const u=t-t0+.42;if(u<=0||u>=.5)return;const p=u/.42,X=lp(470,x,p),Y=lp(236,bord-5,p)-70*4*p*(1-p)*.6,s=5+h*.07;c.save();c.beginPath();c.rect(-300,-300,1600,bord-5+300);c.clip();c.translate(X,Y);c.rotate(sd+p*7);for(const[co,z,o]of[['#2a1210',1.18,0],['#8a4430',1,0],['#d08a5c',.6,-.25]]){c.fillStyle=co;c.beginPath();c.moveTo(-s*z,-s*.5*z+o*s);c.lineTo(s*.3*z,-s*.9*z+o*s);c.lineTo(s*z,s*.1*z+o*s);c.lineTo(s*.2*z,s*.8*z+o*s);c.lineTo(-s*.7*z,s*.5*z+o*s);c.closePath();c.fill()}c.restore()});
 {const v=t-L[3][0]+.16;if(v>0&&v<.7){const q=v/.7;c.save();c.beginPath();c.rect(-300,-60,1700,bord+59);c.clip();for(const sg of[-1,1])RPR.houle(c,374+sg*(20+300*Math.pow(q,.8)),bord+1,40+34*q,10*Math.sin(Math.PI*Math.min(1,q*1.1+.15)),1-q*q,sg+7);c.restore()}}for(const[t0,x,h,w,sd]of L){const u=t-t0;if(u<=0||u>2.4)continue;const y=bord-7+4*H(sd,2);c.save();c.beginPath();c.rect(x-w*6,-60,w*12,bord+60);c.clip();RPR.remous(c,x,y,w*1.25,u,1.25,sd,.12);RPR.gerbe(c,x,y,h,w*1.25,u,1.25,sd,{n:19,g:30});c.restore();RPR.embruns(c,x,y,h,w*1.15,u,1.25,sd,18+h/5|0,i=>H(i,sd+31)<.45?y:bord+3+20*H(i,sd+32))}};
}
