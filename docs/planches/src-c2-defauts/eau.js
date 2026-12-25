/* ===== L'eau qui saute (écume du quai, gerbes de la mort de la Sans-Fond) =====
   Une gerbe = des filets lancés un par un. Chaque filet suit sa propre trajectoire : l'eau part, monte, se détache du pied et retombe. Trois couches translucides, du fond vers la crête, puis des gouttes et une brume.
   u : secondes depuis le choc ; d : durée ; h, w : hauteur et demi-largeur. */
{const TAU=Math.PI*2,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,lp=(a,b,k)=>a+(b-a)*k,sm=v=>{v=cl(v);return v*v*(3-2*v)},H=(i,s)=>{const v=Math.sin(i*127.1+s*311.7)*43758.5453;return v-Math.floor(v)};
D2.H=H;
/* un filet : des points lancés entre 0 et E, encore en l'air à l'instant u */
const filet=(o,u,z,P)=>{const E=o.e,n=9,a=Math.max(0,u-E),b=Math.min(u,o.T);if(b-a<.015)return;const L=[],R=[];
 for(let i=0;i<=n;i++){const q=i/n,v=lp(a,b,q),x=o.x+o.vx*v+o.on*Math.sin(v*9+o.ph)*v,y=o.y-o.vy*v+.5*o.g*v*v,det=a>0?Math.min(1,q*4+.12):1,g=o.l*z*det*(1-.72*q*q)*(.8+.32*Math.sin(q*8+o.ph*3+u*3))*(1+.35*v/o.T)*(1-.55*sm((v/o.T-.5)/.45))*(v>o.T*.5?.55+.75*Math.abs(Math.sin(i*2.3+o.ph*5)):1);const tx=o.vx,ty=-o.vy+o.g*v,m=Math.hypot(tx,ty)||1;L.push([x+ty/m*g,y-tx/m*g]);R.push([x-ty/m*g,y+tx/m*g])}
 const A=L.concat(R.reverse()),N=A.length;P.moveTo((A[N-1][0]+A[0][0])/2,(A[N-1][1]+A[0][1])/2);for(let i=0;i<N;i++){const p=A[i],q=A[(i+1)%N];P.quadraticCurveTo(p[0],p[1],(p[0]+q[0])/2,(p[1]+q[1])/2)}P.closePath()};
/* la brume d'embruns : une seule petite image, recopiée */
let BR;const brume=()=>{if(!BR){BR=document.createElement('canvas');BR.width=BR.height=64;const c=BR.getContext('2d'),G=c.createRadialGradient(32,32,2,32,32,32);G.addColorStop(0,'rgba(196,234,226,.55)');G.addColorStop(.5,'rgba(160,212,206,.2)');G.addColorStop(1,'rgba(140,200,198,0)');c.fillStyle=G;c.fillRect(0,0,64,64)}return BR};
D2.brume=(c,x,y,l,h,a)=>{if(a<=.01)return;const o=c.globalAlpha;c.globalAlpha=o*Math.min(1,a);c.drawImage(brume(),x-l,y-h,l*2,h*2);c.globalAlpha=o};
D2.gerbe=(c,x,y,h,w,u,d,sd,o)=>{o=o||{};if(u<=0||u>=d)return;const T=d*.8,g=8*h/(T*T),n=o.n||11,F=[];
 for(let i=0;i<n;i++){const q=(i+.5)/n*2-1+(H(i,sd)-.5)*.16,k=(1-.62*q*q)*(.62+.38*H(i,sd+1)),v=4*h/T*Math.sqrt(k),t0=.1*d*H(i,sd+2)*Math.abs(q)+.03*Math.abs(q);F.push({t0,x:x+q*w*.42,y,vx:(q*w*.9+(H(i,sd+3)-.5)*w*.5+(o.vent||0))/T,vy:v,g,T:2*v/g,e:T*(.2+.2*H(i,sd+4)),l:Math.min(4.6,w*(.1+.09*H(i,sd+5))),on:4*(H(i,sd+6)-.5),ph:i*1.9+sd})}
 const A0=c.globalAlpha,f=1-sm((u-d*.82)/(d*.18));
 D2.brume(c,x,y-h*.32*Math.sin(Math.PI*cl(u/d)),w*(1+.7*u/d),h*.62+8,.85*Math.sin(Math.PI*cl(u/d*.95+.05)));
 for(const[z,ek,co,a]of[[1.5,1,'42,112,122',.62],[.95,.86,'112,190,186',.66],[.36,.62,'226,249,238',.8]]){const G=c.createLinearGradient(0,y+2,0,y-h);G.addColorStop(0,'rgba('+co+','+a*.15+')');G.addColorStop(.22,'rgba('+co+','+a*.8+')');G.addColorStop(1,'rgba('+co+','+a+')');c.globalAlpha=A0*f;c.fillStyle=G;c.beginPath();for(const p of F)filet({...p,e:p.e*ek},u-p.t0,z,c);c.fill()}
 /* les gouttes quittent la pointe des filets ; o.sol(i) : où chacune touche */
 for(let k=0;k<2;k++){c.globalAlpha=A0;c.fillStyle=k?'rgba(236,252,244,.9)':'rgba(122,196,192,.85)';c.beginPath();const m=o.g||22;for(let i=k;i<m;i+=2){const p=F[i%n],v=u-p.t0-.04*H(i,sd+7),a=.86+.34*H(i,sd+8),vx=p.vx*(1.1+.9*H(i,sd+9))+(H(i,sd+10)-.5)*w*.7,X=p.x+vx*v,vy=-p.vy*a+g*v,Y=y-p.vy*a*v+.5*g*v*v,s=o.sol?o.sol(i):y;if(v<=.05||Y>s&&vy>0)continue;const r=.7+1.5*H(i,sd+11)*H(i,sd+12)*(1+w/40),V=Math.hypot(vx,vy)||1,C=vx/V,S=vy/V,l=r*(1.3+V*.006);c.moveTo(X+C*r,Y+S*r);c.quadraticCurveTo(X-S*r*1.2,Y+C*r*1.2,X-C*l*1.6,Y-S*l*1.6);c.quadraticCurveTo(X+S*r*1.2,Y-C*r*1.2,X+C*r,Y+S*r)}c.fill()}
 c.globalAlpha=A0};
/* le pied : l'eau blanchit autour du choc, l'anneau s'élargit à plat, se troue et s'éteint */
D2.remous=(c,x,y,w,u,d,sd,pl)=>{const q=u/(d*1.35);if(q<=0||q>=1)return;const A0=c.globalAlpha,a=Math.min(1,q*9)*(1-sm((q-.35)/.65));for(let r=0;r<3;r++){const R=w*(.45+1.5*Math.pow(q,.6))*(1-r*.27),n=26;c.fillStyle=['rgba(120,196,192,.5)','rgba(196,236,226,.6)','rgba(232,250,242,.62)'][r];c.globalAlpha=A0*a;c.beginPath();for(let i=0;i<n;i++){const b=i/n*TAU+H(i,sd+r)*.2,l=R*(.07+.09*H(i,sd+r+3))*(1-.6*q),k=.9+.2*H(i,sd+r+5);if(H(i,sd+r+8)<q*.9)continue;const X=x+Math.cos(b)*R*k,Y=y+Math.sin(b)*R*k*pl;c.moveTo(X+l,Y);c.ellipse(X,Y,l,Math.max(.5,l*pl),0,0,TAU)}c.fill()}c.globalAlpha=A0};
/* ---- écume du quai : une houle vient, tape le bord, saute et retombe en partie sur les planches ---- */
D2.quai=(c,tm,K,PG,H_)=>{const n=Math.floor(tm/K.every),v=tm%K.every;
 /* la houle qui arrive, pendant la pause */const p=(v-(K.every-1.1))/1.1;if(p>0){const x=K.xs[(n+1)%K.xs.length],y=lp(PG-24,PG-3,p*p),l=lp(26,64,p),h=lp(1.5,6,p);c.save();c.globalAlpha*=sm(p*2.5)*.9;for(const[co,z,dy]of[['rgba(14,48,60,.75)',1,2],['rgba(96,176,174,.7)',.86,0],['rgba(220,246,236,.75)',.5,-1]]){c.fillStyle=co;c.beginPath();c.moveTo(x-l*z,y+dy);c.quadraticCurveTo(x-l*.3*z,y+dy-h*1.5*z,x+l*.1*z,y+dy-h*z);c.quadraticCurveTo(x+l*.6*z,y+dy-h*.4*z,x+l*z,y+dy);c.quadraticCurveTo(x,y+dy-h*.35*z,x-l*z,y+dy);c.fill()}c.restore()}
 const u=v,x=K.xs[n%K.xs.length],sd=n%K.xs.length*13+3;if(u>=K.dur*2.2)return;
 /* derrière le bord des planches : le bord cache le pied de l'eau */
 c.save();c.beginPath();c.rect(x-220,PG-140,440,141);c.clip();D2.remous(c,x,PG-3,54,u,K.dur*1.2,sd,.13);D2.gerbe(c,x,PG+5,44,46,u,K.dur*.86,sd,{n:13,g:0});c.restore();
 /* devant : les gouttes tombent sur les planches et y laissent des taches mouillées */
 const sol=i=>PG+4+18*D2.H(i,sd+31);D2.gerbe(c,x,PG+3,44,46,u,K.dur*.86,sd,{n:0,g:0});D2.embruns(c,x,PG+2,44,46,u,K.dur*.86,sd,26,sol)};
/* les gouttes seules, avec leur éclat au sol */
D2.embruns=(c,x,y,h,w,u,d,sd,m,sol)=>{if(u<=0)return;const T=d*.8,g=8*h/(T*T),A0=c.globalAlpha,G=[[],[],[]];for(let i=0;i<m;i++){const v=u-.1*H(i,sd+41),k=.35+.85*H(i,sd+42),vy=4*h/T*Math.sqrt(k),q=H(i,sd+43)*2-1,vx=q*w*1.5/T,s=sol(i),tt=(vy+Math.sqrt(vy*vy+2*g*(s-y)))/g,x0=x+q*w*.4,r=.8+1.5*H(i,sd+44)*H(i,sd+45);if(v<=.03)continue;if(v<tt){const V=-vy+g*v,l=Math.hypot(vx,V)||1;G[i%2].push([x0+vx*v,y-vy*v+.5*g*v*v,r,vx/l,V/l,l])}else{const z=v-tt;if(z<1.5)G[2].push([x0+vx*tt,s,r*(1.6+1.6*Math.min(1,z*7)),z])}}
 for(let k=0;k<2;k++){c.fillStyle=k?'rgba(236,252,244,.92)':'rgba(122,196,192,.88)';c.beginPath();for(const[X,Y,r,C,S,V]of G[k]){const l=r*(1.3+V*.006);c.moveTo(X+C*r,Y+S*r);c.quadraticCurveTo(X-S*r*1.2,Y+C*r*1.2,X-C*l*1.6,Y-S*l*1.6);c.quadraticCurveTo(X+S*r*1.2,Y-C*r*1.2,X+C*r,Y+S*r)}c.fill()}
 for(const[X,Y,r,z]of G[2]){c.globalAlpha=A0*(1-sm(z/1.5));c.fillStyle='rgba(6,24,32,.5)';c.beginPath();c.ellipse(X,Y,r*1.5,r*.45,0,0,TAU);c.fill();c.fillStyle='rgba(190,232,224,.55)';c.beginPath();c.ellipse(X-r*.3,Y-.3,r*.8,r*.16,0,0,TAU);c.fill()}c.globalAlpha=A0};
/* ---- mort de la Sans-Fond : la même eau, posée dans la mer visible derrière le pont ---- */
D2.merMort=(c,G,L,t)=>{const bord=G-24;for(const[t0,x,h,w,sd]of L){const u=t-t0;if(u<=0||u>2.4)continue;const y=bord-7+4*H(sd,2);c.save();c.beginPath();c.rect(x-w*6,-60,w*12,bord+60);c.clip();D2.remous(c,x,y,w*1.25,u,1.25,sd,.12);D2.gerbe(c,x,y,h,w*1.25,u,1.25,sd,{n:19,g:30});c.restore();D2.embruns(c,x,y,h,w*1.15,u,1.25,sd,18+h/5|0,i=>H(i,sd+31)<.45?y:bord+3+20*H(i,sd+32))}};
}
