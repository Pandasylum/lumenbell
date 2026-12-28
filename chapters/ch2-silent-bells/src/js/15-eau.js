/* reprises du chapitre II (planche docs/planches/c2-defauts.html) : une seule trousse, RPR ; eau ici, puis 40-phare-*, 40-voix-miroirs, 40-fond-*, 40-ancien-ombre */
const RPR={};
/* ===== L'eau qui saute (écume du quai, gerbes de la mort de la Sans-Fond) =====
   La gerbe est celle du jeu entier (LB.matiere.jaillit) ; ici la brume, le remous et les gouttes qui tombent sur les planches.
   u : secondes depuis le choc ; d : durée ; h, w : hauteur et demi-largeur. */
{const TAU=Math.PI*2,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,lp=(a,b,k)=>a+(b-a)*k,sm=v=>{v=cl(v);return v*v*(3-2*v)},H=(i,s)=>{const v=Math.sin(i*127.1+s*311.7)*43758.5453;return v-Math.floor(v)};
RPR.H=H;
/* la brume d'embruns : une seule petite image, recopiée */
let BR;const brume=()=>{if(!BR){BR=document.createElement('canvas');BR.width=BR.height=64;const c=BR.getContext('2d'),G=c.createRadialGradient(32,32,2,32,32,32);G.addColorStop(0,'rgba(196,234,226,.55)');G.addColorStop(.5,'rgba(160,212,206,.2)');G.addColorStop(1,'rgba(140,200,198,0)');c.fillStyle=G;c.fillRect(0,0,64,64)}return BR};
RPR.brume=(c,x,y,l,h,a)=>{if(a<=.01)return;const o=c.globalAlpha;c.globalAlpha=o*Math.min(1,a);c.drawImage(brume(),x-l,y-h,l*2,h*2);c.globalAlpha=o};
RPR.gerbe=(c,x,y,h,w,u,d,sd)=>{if(u<=0||u>=d)return;RPR.brume(c,x,y-h*.32*Math.sin(Math.PI*cl(u/d)),w*(1+.7*u/d),h*.62+8,.7*Math.sin(Math.PI*cl(u/d*.95+.05)));LB.matiere.jaillit(c,'mer',x,y,u,w,h*1.15,sd,d)};
/* une ride à plat : l'eau se plisse en lames courtes, épaisses devant et fines derrière, trouées par endroits ; jamais un ovale tracé. R portée, u 0..1, pl aplatissement, e épaisseur */
RPR.ride=(c,x,y,R,u,rgb,a,pl,e)=>{if(u<=0||u>=1||R<2||a<=0)return;pl=pl||.15;const sd=Math.round(Math.abs(x))%97,n=Math.max(9,Math.min(22,Math.round(7+R/14))),A0=c.globalAlpha;c.fillStyle='rgb('+rgb+')';c.globalAlpha=A0*Math.min(1,a);c.beginPath();
  for(let i=0;i<n;i++){const h=H(i,sd);if(H(i,sd+4)<.12+.55*u)continue;const b=(i+h*.7)/n*TAU,s=Math.sin(b),k=TAU/n*(.42+.5*H(i,sd+2)),r=R*(.93+.13*H(i,sd+3)),w=(e||2.4)*(1-.75*u)*(.6+.5*s)*(.6+.8*h);for(let q=0;q<2;q++)for(let j=0;j<=6;j++){const v=q?6-j:j,g=b+k*(v/6-.5),d=(q?-1:1)*w*.5*Math.sin(Math.PI*v/6),X=x+Math.cos(g)*(r+d),Y=y+Math.sin(g)*r*pl+d;q||j?c.lineTo(X,Y):c.moveTo(X,Y)}}
  c.fill();c.globalAlpha=A0};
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
 c.save();c.beginPath();c.rect(x-220,PG-140,440,141);c.clip();RPR.remous(c,x,PG-3,54,u,K.dur*1.2,sd,.13);RPR.gerbe(c,x,PG+5,44,46,u,K.dur*.86,sd);c.restore();
 /* devant : les gouttes tombent sur les planches et y laissent des taches mouillées */
 const sol=i=>PG+4+18*RPR.H(i,sd+31);RPR.embruns(c,x,PG+2,44,46,u,K.dur*.86,sd,26,sol)};
/* les gouttes seules, avec leur éclat au sol */
RPR.embruns=(c,x,y,h,w,u,d,sd,m,sol)=>{if(u<=0)return;const T=d*.8,g=8*h/(T*T),A0=c.globalAlpha,G=[[],[],[]];for(let i=0;i<m;i++){const v=u-.1*H(i,sd+41),k=.35+.85*H(i,sd+42),vy=4*h/T*Math.sqrt(k),q=H(i,sd+43)*2-1,vx=q*w*1.5/T,s=sol(i),tt=(vy+Math.sqrt(vy*vy+2*g*(s-y)))/g,x0=x+q*w*.4,r=.8+1.5*H(i,sd+44)*H(i,sd+45);if(v<=.03)continue;if(v<tt){const V=-vy+g*v,l=Math.hypot(vx,V)||1;G[i%2].push([x0+vx*v,y-vy*v+.5*g*v*v,r,vx/l,V/l,l])}else{const z=v-tt;if(z<1.5)G[2].push([x0+vx*tt,s,r*(1.6+1.6*Math.min(1,z*7)),z])}}
 for(let k=0;k<2;k++){c.fillStyle=k?'rgba(236,252,244,.92)':'rgba(122,196,192,.88)';c.beginPath();for(const[X,Y,r,C,S,V]of G[k]){const l=r*(1.3+V*.006);c.moveTo(X+C*r,Y+S*r);c.quadraticCurveTo(X-S*r*1.2,Y+C*r*1.2,X-C*l*1.6,Y-S*l*1.6);c.quadraticCurveTo(X+S*r*1.2,Y-C*r*1.2,X+C*r,Y+S*r)}c.fill()}
 for(const[X,Y,r,z]of G[2]){c.globalAlpha=A0*(1-sm(z/1.5));c.fillStyle='rgba(6,24,32,.5)';c.beginPath();c.ellipse(X,Y,r*1.5,r*.45,0,0,TAU);c.fill();c.fillStyle='rgba(190,232,224,.55)';c.beginPath();c.ellipse(X-r*.3,Y-.3,r*.8,r*.16,0,0,TAU);c.fill()}c.globalAlpha=A0};
/* ---- mort de la Sans-Fond : la même eau, posée dans la mer visible derrière le pont ---- */
RPR.merMort=(c,G,L,t)=>{const bord=G-24;
 /* ce qui frappe l'eau : trois morceaux arrachés par le dernier coup, puis, quand elle s'écrase, la houle qui part de dessous elle */
 L.slice(0,3).forEach(([t0,x,h,w,sd])=>{const u=t-t0+.42;if(u<=0||u>=.5)return;const p=u/.42,X=lp(470,x,p),Y=lp(236,bord-5,p)-70*4*p*(1-p)*.6,s=5+h*.07;c.save();c.beginPath();c.rect(-300,-300,1600,bord-5+300);c.clip();c.translate(X,Y);c.rotate(sd+p*7);for(const[co,z,o]of[['#2a1210',1.18,0],['#8a4430',1,0],['#d08a5c',.6,-.25]]){c.fillStyle=co;c.beginPath();c.moveTo(-s*z,-s*.5*z+o*s);c.lineTo(s*.3*z,-s*.9*z+o*s);c.lineTo(s*z,s*.1*z+o*s);c.lineTo(s*.2*z,s*.8*z+o*s);c.lineTo(-s*.7*z,s*.5*z+o*s);c.closePath();c.fill()}c.restore()});
 {const v=t-L[3][0]+.16;if(v>0&&v<.7){const q=v/.7;c.save();c.beginPath();c.rect(-300,-60,1700,bord+59);c.clip();for(const sg of[-1,1])RPR.houle(c,374+sg*(20+300*Math.pow(q,.8)),bord+1,40+34*q,10*Math.sin(Math.PI*Math.min(1,q*1.1+.15)),1-q*q,sg+7);c.restore()}}for(const[t0,x,h,w,sd]of L){const u=t-t0;if(u<=0||u>2.4)continue;const y=bord-7+4*H(sd,2);c.save();c.beginPath();c.rect(x-w*6,-60,w*12,bord+60);c.clip();RPR.remous(c,x,y,w*1.25,u,1.25,sd,.12);RPR.gerbe(c,x,y,h,w*1.25,u,1.25,sd);c.restore();RPR.embruns(c,x,y,h,w*1.15,u,1.25,sd,18+h/5|0,i=>H(i,sd+31)<.45?y:bord+3+20*H(i,sd+32))}};
}
