/* ---------- les sorts de l'Ancien et leurs contres (refonte de la DA, 21 déc. 2026) ----------
   Aplats mats en trois ou quatre tons, formes effilées, aucun halo ajouté. Mêmes trajets, mêmes tailles, mêmes instants que le jeu : seul le dessin change. */
const ANFX=(()=>{
const PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,min=Math.min,max=Math.max,hyp=Math.hypot,at2=Math.atan2;
const OR=['#a85a1c','#f0a63a','#ffe08a','#fffbe0'],EAU=['#0d3f4c','#2b8f8c','#86d4c2','#e6fdf4'],ROU=['#341521','#703431','#ae5e44','#e8a882'],BRZ=['#57272a','#ae6144','#eeae7c','#ffeccc'];
const MER={t:['#06232f','#0b3d4b','#14626c','#2f938d','#82cfbb'],e:['#8ccfc0','#e8fdf4'],n:'#04141c'},AMB={t:['#9a4e16','#cf7a24','#f2a63e','#ffcf6a','#fff0b8'],e:['#ffe19a','#fffbe8'],n:'#6e320e'};
const R=(i,k)=>{const x=sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)},c1=v=>v<0?0:v>1?1:v,eo=k=>1-(1-k)*(1-k),eo3=k=>1-Math.pow(1-k,3),sm=k=>{k=c1(k);return k*k*(3-2*k)};
const plat=(c,f)=>{c.save();c.globalCompositeOperation='source-over';f();c.restore()};
/* trait plein effilé le long d'une suite de points ; f(u) = part de l'épaisseur */
const fus=u=>Math.pow(sin(PI*u),.75),com=u=>u<.86?Math.pow(u/.86,1.15):Math.sqrt(max(0,1-Math.pow((u-.86)/.14,2)));
const BB=new Float32Array(160);
function trait(c,P,w,col,f){const n=P.length;if(n<2||w<.2)return;f=f||fus;c.fillStyle=col;c.beginPath();
  for(let i=0;i<n;i++){const a=P[i?i-1:0],b=P[i<n-1?i+1:n-1],dx=b[0]-a[0],dy=b[1]-a[1],d=hyp(dx,dy)||1,z=w*f(i/(n-1)),x=-dy/d*z,y=dx/d*z;if(i)c.lineTo(P[i][0]+x,P[i][1]+y);else c.moveTo(P[i][0]+x,P[i][1]+y);BB[2*i]=P[i][0]-x;BB[2*i+1]=P[i][1]-y}
  for(let i=n-1;i>=0;i--)c.lineTo(BB[2*i],BB[2*i+1]);c.closePath();c.fill()}
/* ruban : la lumière court le long de pt(u), tête à q, quatre tons emboîtés, queue fine */
function ruban(c,pt,q,w,T,tail){if(q<=0)return;tail=tail||.42;const k1=min(1,q),k0=max(0,q-tail);if(k1-k0<.01)return;const z=1-c1((q-1)/tail);
  for(const[m,l,i]of[[1,1,0],[.68,.86,1],[.4,.66,2],[.17,.42,3]]){const a=k1-(k1-k0)*l,P=[];for(let j=0;j<=16;j++)P.push(pt(a+(k1-a)*j/16));trait(c,P,w*m*(.3+.7*z),T[i],com)}}
/* croissant : arc d'ellipse effilé aux deux bouts */
function croissant(c,x,y,rx,ry,a0,a1,e,col,rot){if(e<.3||rx<=0||ry<=0)return;const N=16,co=cos(rot||0),si=sin(rot||0),p=(r,s,a)=>{const u=cos(a)*r,v=sin(a)*s;return[x+u*co-v*si,y+u*si+v*co]};c.fillStyle=col;c.beginPath();
  for(let i=0;i<=N;i++){const q=p(rx,ry,a0+(a1-a0)*i/N);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}
  for(let i=N;i>=0;i--){const k=e*Math.pow(sin(PI*i/N),.8),q=p(max(0,rx-k),max(0,ry-k*ry/rx),a0+(a1-a0)*i/N);c.lineTo(q[0],q[1])}c.closePath();c.fill()}
/* onde de choc : anneau brisé en croissants inégaux, trois tons ; elle s'amincit au lieu de pâlir */
function onde(c,x,y,rx,ry,e,T,seed,n){if(e<1.1)return;n=n||5;for(let i=0;i<n;i++){const a=(i+R(i,seed)*.5)/n*TAU+seed,l=TAU/n*(.55+.4*R(i,seed+3)),k=.65+.5*R(i,seed+5),s=1-.05*R(i,seed+9);
    croissant(c,x,y,rx*s,ry*s,a,a+l,e*k,T[0]);croissant(c,x,y,rx*s,ry*s,a+l*.06,a+l*.94,e*k*.62,T[1]);croissant(c,x,y,rx*s,ry*s,a+l*.18,a+l*.8,e*k*.28,T[3])}}
/* étoile de choc irrégulière, trois tons */
function etoile(c,x,y,r,n,T,seed,rot){if(r<1)return;for(const[m,i]of[[1,0],[.78,1],[.52,2],[.28,3]]){c.fillStyle=T[i];c.beginPath();for(let j=0;j<n*2;j++){const a=(rot||0)+j/(n*2)*TAU,q=j%2?r*.3*m:r*m*(.55+.45*R(j,seed));const X=x+cos(a)*q,Y=y+sin(a)*q;j?c.lineTo(X,Y):c.moveTo(X,Y)}c.closePath();c.fill()}}
/* éclat : lames effilées qui fusent du point d'impact ; q de 0 à 1 */
function eclat(c,x,y,q,rr,n,T,seed,g){if(q<=0||q>=1)return;const a1=eo3(q),a0=eo3(max(0,q-.16-.1*q));
  for(let i=0;i<n;i++){const a=(i+.7*R(i,seed))/n*TAU+seed,v=.42+.58*R(i,seed+1),w=(3.2+5*R(i,seed+2))*(1-q)*min(1.6,rr/110),r0=rr*v*a0*.96,r1=rr*v*a1+3,co=cos(a),si=sin(a)*.86,f=(g||0)*q*q,A=[[x+co*r0,y+si*r0+f*.7],[x+co*(r0+r1)/2,y+si*(r0+r1)/2+f*.86],[x+co*r1,y+si*r1+f]];
    trait(c,A,w,T[0],com);trait(c,A,w*.68,T[1],com);if(i%2)trait(c,A,w*.32,T[3],com)}
  if(q<.4)etoile(c,x,y,rr*.52*(1-q/.4)*min(1,.4+q*8),7,T,seed+2,seed+q)}
/* goutte : larme orientée selon sa course */
function goutte(c,x,y,vx,vy,r,col){if(r<.4)return;const a=at2(vy,vx),l=min(4.2,1.4+hyp(vx,vy)*.008);c.save();c.translate(x,y);c.rotate(a);c.fillStyle=col;c.beginPath();c.moveTo(-r*l,0);c.quadraticCurveTo(-r*.4,-r,r*.3,-r*.9);c.quadraticCurveTo(r*1.25,-r*.4,r*1.25,0);c.quadraticCurveTo(r*1.25,r*.4,r*.3,r*.9);c.quadraticCurveTo(-r*.4,r,-r*l,0);c.fill();c.restore()}
/* gerbe : gouttes balistiques ; e en secondes, dir = sens dominant */
function gerbe(c,x,y,e,n,v,dir,T,seed){if(e<=0)return;for(let i=0;i<n;i++){const d=.45+.5*R(i,seed);if(e>d)continue;const vx=(dir+(R(i,seed+1)-.5)*1.6)*v*(.4+.6*R(i,seed+2)),vy=-v*(.5+.9*R(i,seed+3)),g=v*3.4,k=1-e/d,X=x+vx*e,Y=y+vy*e+g*e*e/2,VY=vy+g*e,r=(2+4.4*R(i,seed+4))*(.35+.65*k);if(Y>GY+8)continue;goutte(c,X,Y,vx,VY,r,T[i%3?1:0]);if(i%2)goutte(c,X-r*.1,Y-r*.25,vx,VY,r*.55,T[i%4?2:3])}}
/* écailles de rouille : plaquettes qui sautent, tournent et retombent */
function ecailles(c,x,y,e,n,v,seed,sx,sy){for(let i=0;i<n;i++){const d=.6+.6*R(i,seed);if(e<=0||e>d)continue;const a=R(i,seed+1)*TAU,s=v*(.35+.65*R(i,seed+2)),X=x+(R(i,seed+6)-.5)*(sx||0)+cos(a)*s*e,Y=y+(R(i,seed+7)-.5)*(sy||0)+(sin(a)*s*.8-v*.5)*e+v*2.2*e*e,k=1-e/d,l=(3+5*R(i,seed+3))*(.4+.6*k),r=a+e*(R(i,seed+4)-.5)*22,h=l*(.25+.6*Math.abs(sin(e*9+i)));if(Y>GY+6)continue;
    c.save();c.translate(X,Y);c.rotate(r);c.fillStyle=ROU[i%3];c.beginPath();c.moveTo(-l,-h*.4);c.lineTo(-l*.2,-h);c.lineTo(l,-h*.3);c.lineTo(l*.6,h*.8);c.lineTo(-l*.7,h*.6);c.closePath();c.fill();c.fillStyle=ROU[3];c.beginPath();c.moveTo(-l,-h*.4);c.lineTo(-l*.2,-h);c.lineTo(l,-h*.3);c.lineTo(-l*.1,-h*.45);c.closePath();c.fill();c.restore()}}
/* poussière au ras du pont : volutes plates poussées par le choc */
function pous(c,x,y,dir,q,s,T){if(q<=0||q>=1)return;const e=eo3(q);c.save();c.globalAlpha*=.8*min(1,(1-q)*1.7);for(const[k,m,dx,dy]of[[0,1,0,0],[1,.7,-1.5,-2],[2,.34,-2.5,-4]]){c.fillStyle=T[k];c.beginPath();for(let i=0;i<10;i++){const u=i/9,r=s*(.05+.085*R(i,3)+.05*sin(PI*u))*(.45+.75*e)*m*(1-.6*q*(.4+u)),X=x+dir*s*(.05+e*(.25+1.15*u)),Y=y-r*.5-s*(.03+.2*e*R(i,5)*sin(PI*min(1,u+.2)));if(r<.6)continue;c.moveTo(X+dx+r,Y+dy);c.ellipse(X+dx,Y+dy,r*1.25,r*.8,0,0,TAU)}c.fill()}
  for(let i=0;i<3;i++){const u=.35+i*.28,r=s*(.1+.03*i)*(.5+.6*e)*(1-q*.6);croissant(c,x+dir*s*e*(.3+1.1*u),y-r*.7-s*.09*e,r*1.3,r,dir>0?-1.9:PI-.9,dir>0?.9:PI+1.9,r*.3,T[2],0)}c.restore()}
const POUS=['#23303a','#3d4c50','#74827c'];
/* marques de son : croissants qui partent d'une cloche dans une direction */
const son=(c,x,y,rx,ry,ap,e,T,rot)=>{croissant(c,x,y,rx,ry,-ap,ap,e,T[0],rot);croissant(c,x,y,rx*.985,ry*.985,-ap*.9,ap*.9,e*.62,T[1],rot);croissant(c,x,y,rx*.965,ry*.965,-ap*.7,ap*.7,e*.26,T[3],rot)};
/* braise : lueur mate posée derrière une forme (une seule, petite) */
const lum=(c,x,y,r,rgb,a)=>glowC(x,y,r,rgb,a);

/* ---- la vague : même gabarit et même course que celle du jeu ; corps en plans, filets qui montent, crête en griffes d'écume ---- */
const LEV=[[.74,-.76],[.6,-.9],[.45,-1.0],[.28,-1.065],[.1,-1.075],[-.08,-1.045],[-.24,-.97],[-.38,-.86],[-.47,-.72],[-.46,-.59],[-.36,-.49]];
const corps=(c,dx,dy,h,s,t)=>{const G=424+dy,H_=h*s,w=(i,a)=>sin(t*7+i*1.7)*h*a;c.beginPath();c.moveTo(dx+h*2.7,G+10);c.bezierCurveTo(dx+h*1.8,G-H_*.08+w(1,.02),dx+h*1.05,G-H_*.34,dx+h*.7,G-H_*.8+w(2,.025));c.bezierCurveTo(dx+h*.45,G-H_*1.12+w(3,.02),dx+h*.05,G-H_*1.16,dx-h*.3,G-H_*.92+w(4,.02));c.bezierCurveTo(dx-h*.54,G-H_*.74,dx-h*.5,G-H_*.46+w(5,.02),dx-h*.28,G-H_*.48);c.bezierCurveTo(dx-h*.3,G-H_*.66,dx-h*.1,G-H_*.79,dx+h*.09,G-H_*.7);c.bezierCurveTo(dx-h*.12,G-H_*.45,dx-h*.18,G-H_*.14,dx-h*.58,G+10);c.closePath()};
const creux=(c,h)=>{const G=424;c.beginPath();c.moveTo(-h*.28,G-h*.48);c.bezierCurveTo(-h*.3,G-h*.66,-h*.1,G-h*.79,h*.09,G-h*.7);c.bezierCurveTo(h*.42,G-h*.6,h*.34,G-h*.2,-h*.05,G+4);c.bezierCurveTo(h*.1,G-h*.35,h*.02,G-h*.58,-h*.28,G-h*.48)};
function vague(c,x,h,al,t,amb){if(al<=0||h<4)return;const M=amb?AMB:MER,T=M.t,G=424,ds=clamp(h/110,.35,1.5);
  c.save();c.globalCompositeOperation='source-over';c.globalAlpha=c1(al*1.25);c.translate(x,0);c.lineJoin='round';c.lineCap='round';
  /* houle de fond */
  corps(c,h*.36,0,h,1.08,t+.4);c.fillStyle=T[0];c.fill();c.save();c.clip();corps(c,h*.45,h*.1,h,1.08,t+.4);c.fillStyle=M.n;c.fill();c.restore();
  /* corps en plans */
  corps(c,0,0,h,1,t);c.strokeStyle=M.n;c.lineWidth=2.4*ds;c.stroke();c.fillStyle=T[3];c.fill();c.save();c.clip();
  for(const[k,i]of[[.075,2],[.2,1],[.44,0]]){corps(c,h*k,h*k*1.05,h,1,t);c.fillStyle=T[i];c.fill()}
  /* filets : l'eau monte du pont jusqu'à la crête */
  const fil=(v,u)=>{const a=[h*(2.55-v*1.75),G+2-v*8],b=[h*(1.2-v*.72),G-h*(.05+v*.6)],d=[h*(.62-v*.72),G-h*(.6+v*.47)],w=1-u;return[w*w*a[0]+2*w*u*b[0]+u*u*d[0],w*w*a[1]+2*w*u*b[1]+u*u*d[1]]};
  for(let i=0;i<9;i++){const v=(i+.5)/9,s=((t*.75+R(i,3))%1)*1.5-.25,a=c1(s-.3),b=c1(s+.2);if(b-a<.06)continue;const P=[];for(let j=0;j<=9;j++)P.push(fil(v,a+(b-a)*j/9));trait(c,P,(i%3?2.3:3.8)*ds*h/150+1,i%3===1?M.n:T[i%2?4:3])}
  c.restore();
  /* creux du rouleau */
  creux(c,h);c.fillStyle=M.n;c.fill();c.save();c.clip();for(let i=0;i<4;i++){const k=.2+i*.2,P=[];for(let j=0;j<=8;j++){const u=j/8;P.push([h*(-.1+k*.42*sin(PI*u*.85)-u*.16),G-h*(.02+u*(.5+k*.24))])}trait(c,P,(3.4-i*.5)*ds*h/120+.8,T[i%2?1:2])}c.restore();
  /* crête : la bande d'écume naît fine sur le dos, s'épaissit, puis se casse en griffes vers le Veilleur */
  const lev=[],LN=20;for(let i=0;i<=LN;i++){const f=i/LN*10,j=min(9,f|0),v=f-j,a=LEV[max(0,j-1)],b=LEV[j],d=LEV[j+1],g=LEV[min(10,j+2)],cr=(p,q,r,z)=>.5*(2*q+(r-p)*v+(2*p-5*q+4*r-z)*v*v+(3*q-p-3*r+z)*v*v*v);lev.push([h*cr(a[0],b[0],d[0],g[0]),G+h*cr(a[1],b[1],d[1],g[1])+sin(t*7+f*.9)*h*.012])}
  const nv=u=>Math.pow(u,.7)*(1-Math.pow(c1((u-.82)/.18),2)*.75)*(.86+.14*sin(u*34+t*5));
  trait(c,lev,h*.058,M.n,nv);trait(c,lev,h*.047,M.e[0],nv);
  for(let i=0;i<9;i++){const k=[7,9,11,12.4,13.8,15.2,16.6,18,19.4][i]|0,q=lev[min(LN,k+1)],p=lev[k],z=.35+.65*(i/8),a=at2(q[1]-p[1],q[0]-p[0])-.75+.5*R(i,7),L=h*(.1+.1*z+.05*R(i,2))*(1+.18*sin(t*9+i*2.1)),cb=.7+1.1*R(i,9)+.25*sin(t*6+i),P=[];let X=p[0],Y=p[1],A=a+.3;for(let j=0;j<=7;j++){P.push([X,Y]);X+=cos(A)*L/7;Y+=sin(A)*L/7;A-=cb/7*2}
    const gf=u=>u<.7?1-u*.55:(1-.7*.55)*Math.sqrt(max(0,1-Math.pow((u-.7)/.3,2)));trait(c,P,h*(.02+.018*z),M.n,gf);trait(c,P,h*(.014+.016*z),M.e[0],gf);trait(c,P,h*(.007+.011*z),M.e[1],gf);const b=P[7];if(i>3)goutte(c,b[0]-h*.02,b[1]+h*(.02+.02*sin(t*8+i)),-30,60,h*(.008+.008*R(i,4)),M.e[1])}
  trait(c,lev,h*.027,M.e[1],nv);
  /* embruns arrachés à la crête, en larmes */
  for(let i=0;i<12;i++){const u=(t*(1+.7*R(i,34))+R(i,31))%1,X=-h*.35+R(i,32)*h*.9+u*h*.6,Y=G-h*(1.04+R(i,33)*.16+.12*u)+u*u*h*.42;goutte(c,X,Y,60,-40+u*200,(1.6+3.2*R(i,35))*(1-u)*ds,M.e[i%3?1:0])}
  /* bouillon au pied */
  for(const[k,m,dy]of[[0,1,0],[1,.7,-.03]]){c.fillStyle=M.e[k];c.beginPath();for(let i=0;i<15;i++){const u=i/14,X=-h*.72+u*h*1.05,r=h*(.022+.085*R(i,41)*sin(PI*Math.pow(u,.6)))*(1+.25*sin(t*10+i*1.9))*m;c.moveTo(X+r,G+8);c.ellipse(X,G+8-r*.5+dy*h,r*1.35,r*.85,0,0,TAU)}c.fill()}
  for(let i=0;i<7;i++){const u=(t*1.7+R(i,45))%1;goutte(c,-h*.6-u*36*ds,G+2-sin(PI*u)*h*.2*(.4+R(i,46)),-70,-120+u*240,(1.8+3*R(i,47))*(1-u*.7)*ds,M.e[1])}
  c.restore()}

/* ---- le mur de la cale : l'Ancien le frappe du revers du poing. Le mur lui-même (entier, troué, éventré) est dessiné par le décor ; ici : son état, l'éclat, les planches, l'eau ---- */
const MUR={x:940,y:220,x0:852,l:[52,70,94,118]};
/* état : 0 entier, 1 troué (premier coup), 2 éventré (second coup) ; il ne se répare pas pendant la phase */
function etat(){if(S.lames)for(const L of S.lames){const t=(gt-lameT0(L))/L.f,n=t>=3.6+L.dt?2:t>=.8?1:0,e=t>=5.2+L.dt?2:t>=2?1:0;if(e&&L.th.some(h=>S.threats.includes(h))&&(S.murC||0)<e){S.murC=e;S.murT=S.murT||{};S.murT[e]=gt}
    if(n&&L.mur!==n&&t<=LAME.len+L.dt){L.mur=n;if((S.murC||0)<n)DEC.CALE.cuireMur(ctx,n)}}return S.murC||0}   /* pendant l'élan : l'état suivant du mur se cuit d'avance s'il ne l'est pas déjà (entrée passée) */
/* planches arrachées : elles volent, touchent le pont, rebondissent une fois et y restent. sol = true : seulement celles qui sont posées (derrière l'Ancien) */
function planches(e,n,seed,sol){if(e<0)return;for(let i=0;i<n;i++){const X0=MUR.x-6-34*R(i,seed)*(n>6?2:1),Y0=MUR.y+(R(i,seed+1)-.5)*(n>6?270:70),del=.02+.1*R(i,seed+8),t=e-del;if(t<0)continue;
    const g=1500,vy=-(140+420*R(i,seed+2)),yS=GY+8+R(i,seed+3)*44,vx=-(30+(n>6?190:120)*R(i,seed+4)),w0=(R(i,seed+5)-.5)*13,T1=(-vy+Math.sqrt(vy*vy+2*g*max(1,yS-Y0)))/g,v2=170+90*R(i,seed+6),T2=2*v2/g,L=MUR.l[i%4]*(n>6?1:.75)*(.8+.4*R(i,seed+9)),aF=(R(i,seed+7)-.5)*.5,a0=(R(i,seed+10)-.5)*2.6,a1=a0+w0*T1,aR=Math.round((a1-aF)/PI)*PI+aF;
    const pose=t>T1+T2;if(!!sol!==pose)continue;let x,y,a;if(t<T1){x=X0+vx*t;y=Y0+vy*t+g*t*t/2;a=a0+w0*t}else{const u=min(t-T1,T2),k=u/T2;x=X0+vx*T1+vx*.35*u;y=yS-v2*u+g*u*u/2;a=a1+(aR-a1)*sm(k)}
    if(sol){ctx.fillStyle='rgba(2,6,10,.5)';ctx.beginPath();ctx.ellipse(x+4,y+6,L*.5,4,aF*.3,0,TAU);ctx.fill()}plancheCale(x,y,a,L)}}
/* éclat du mur : échardes en éventail, bois frais au cœur */
function echardes(c,e,n,rr,seed){const q=e/.55;if(q<=0||q>=1)return;for(let i=0;i<n;i++){const a=PI*(.55+.9*(i+R(i,seed))/n),v=.35+.65*R(i,seed+1),d=rr*v*eo3(q),x=MUR.x+cos(a)*d,y=MUR.y+sin(a)*d*.95+q*q*70,l=(9+22*R(i,seed+2))*(1-q*.5),w=(2+3*R(i,seed+3))*(1-q*.5),an=a+(R(i,seed+4)-.5)*q*9,k=[CALE_FX.bois[1],CALE_FX.bois[3],CALE_FX.frais[0],CALE_FX.frais[1]][i%4],co=cos(an),si=sin(an);
    c.fillStyle=k;c.beginPath();c.moveTo(x-co*l,y-si*l);c.lineTo(x-si*w-co*l*.2,y+co*w-si*l*.2);c.lineTo(x+co*l,y+si*l);c.lineTo(x+si*w*.6,y-co*w*.6);c.closePath();c.fill()}}
/* ce qui se voit derrière l'Ancien : planches au sol */
function murSol(){etat();const T=S.murT||{};if(T[1]!=null)planches(gt-T[1],5,71,true);if(T[2]!=null)planches(gt-T[2],12,83,true)}

/* l'eau qui entre : une seule masse, étranglée au trou, qui s'ouvre et se déchire en tombant ; filets de longueurs inégales, écume au pied */
function trombe(c,w,jet,h0,gd,YB){const xs=972,H0=h0*jet,N=16,far=(gd?300:176)*jet,near=(gd?96:44)*jet,yo=MUR.y-6-H0/2,yu=MUR.y-6+H0/2;
  /* z 0 = bord haut (tombe loin), 1 = bord bas (tombe au pied) ; s = 0 au trou, 1 au pont */
  const pt=(z,s)=>{const y0=yo+(yu-yo)*z,re=far+(near-far)*z,o=sin(w*11+z*9-s*7)*3.4*s+sin(w*23-s*13+z*21)*1.8*s;return[xs-s*re+o,y0+s*s*(YB-y0)-sin(PI*s)*(gd?20:12)*(1-z)]};
  const corps=(z0,z1,s0,s1,k)=>{c.fillStyle=k;c.beginPath();for(let j=0;j<=N;j++){const p=pt(z0,s0+(s1-s0)*j/N);j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}for(let j=N;j>=0;j--){const p=pt(z1,s0+(s1-s0)*j/N);c.lineTo(p[0],p[1])}c.closePath();c.fill()};
  /* langues qui se détachent du bord haut et du front : la masse n'a pas de contour lisse */
  for(let i=0;i<(gd?11:7);i++){const m=w*(2.1+R(i,51))+R(i,52),q=m-Math.floor(m),n0=Math.floor(m),s0=.08+.62*R(i+n0*5,53),z=-.02-.05*R(i,54)-q*(.05+.05*R(i,55)),P=[];for(let j=0;j<=7;j++)P.push(pt(.03+(z-.03)*j/7,min(1,s0+(.12+.24*q)*j/7)));trait(c,P,(gd?15:9)*(1-q*.6)*jet,EAU[0],com);if(i%2)trait(c,P.map(p=>[p[0]+1,p[1]+2]),(gd?7:4)*(1-q*.6)*jet,EAU[1],com)}
  corps(0,1,0,1,EAU[0]);corps(.14,.5,0,.97,'#17606a');corps(.68,.86,0,.95,'#17606a');
  /* filets : chacun naît et meurt à sa place, serrés au trou, plus longs vers le pied ; la masse coule au lieu de se découper en tuyaux */
  const M=gd?30:17;for(let i=0;i<M;i++){const z=c1((i+R(i,31))/M),v=1.7+1.1*R(i,32),m=w*v+R(i,33),q=m-Math.floor(m),n0=Math.floor(m),l=.35+.4*R(i+n0*7,34),a=max(0,q*(1+l)-l),b=min(1,q*(1+l));if(b-a<.05)continue;const P=[];for(let j=0;j<=8;j++)P.push(pt(z+(R(i,36)-.5)*.05*j/8,a+(b-a)*j/8));
    trait(c,P,(gd?1.4:1)*(2.2+5*R(i,35)*R(i,37))*jet*(.6+.6*b),EAU[i%4===0?3:i%4===2?2:1],com)}
  /* arête haute prise par la lune, qui se rompt vers le bas */
  for(const[a,b,wd]of[[.02,.42,5],[.36,.66,3.6],[.7,.86,2.4]]){const P=[];for(let j=0;j<=8;j++)P.push(pt(.015,a+(b-a)*j/8));trait(c,P,(gd?1.3:1)*wd*jet,EAU[2],fus);trait(c,P.map(p=>[p[0],p[1]-.8]),wd*.45*jet,EAU[3],fus)}
  /* pied : écume qui jaillit, puis retombe */
  const xa=xs-far-8,xb=xs-near+24;for(let i=0;i<(gd?6:4);i++){const m=w*(2.6+R(i,41))+R(i,42),q=m-Math.floor(m),n0=Math.floor(m);gerbe(c,lerp(xa,xb,R(i+n0*3,43)),YB-2,q*.55,gd?7:5,(gd?210:140)*jet,-.6,EAU,i*9+n0)}
  for(let i=0;i<(gd?16:10);i++){const m=w*(2.4+R(i,45))+R(i,46),q=m-Math.floor(m),x=lerp(xa-6,xb,R(i+Math.floor(m)*3,47))-q*22,r=(gd?10:7)*(.45+.8*R(i,48))*sin(PI*q)*jet;c.fillStyle=EAU[i%3===1?2:3];c.beginPath();c.ellipse(x,YB-r*.5,r*1.5,r*.75,0,0,TAU);c.fill()}}

/* ---- Lame de fond ---- */
function scene(c,L,t,F){const{voile,plank,flash,pluie,X_,XB,sm_,G_}=F,IMP={x:HX+54,y:G_-88},W0=313,d=L.dt,u=t-d; etat();
  voile(c,.2*sm_(u,3.9,1)*(1-sm_(u,5.2,.3)));
  [[t,2.0,3.2,180,1],[u,5.2,6.8,330,1.8]].forEach(([w,f,h,haut,pw])=>{const e=w-f;
    const gd=pw>1,T=S.murT||{};
    /* le choc : le bois éclate autour du poing, poussière, planches qui sautent vers nous */
    if(e>=0&&e<=2.4){c.save();c.translate(0,-6);const q=e/.45;if(q<1)onde(c,MUR.x,MUR.y,24+100*pw*eo3(q),24+100*pw*eo3(q),10*pw*(1-q),[POUS[1],POUS[2],'','#d9e6d8'],2,8);eclat(c,MUR.x,MUR.y,e/.42,110*pw,gd?18:11,[CALE_FX.bois[1],CALE_FX.bois[3],CALE_FX.frais[1],'#f3e6c8'],3,26);echardes(c,e,gd?34:18,gd?300:190,5);
      for(const dd of gd?[-1,1]:[-1])pous(c,MUR.x-10,GY+6,dd,e/.9,gd?190:110,POUS);planches(e,gd?12:5,gd?83:71,false);c.restore()}
    const part=f+.3,ee=w-part,jet=sm_(w,f+.1,.15)*(1-sm_(w,part+(gd?.5:.3),.4));
    /* la mer entre par le trou : nappes serrées à la brèche, qui s'ouvrent et tombent au ras du pont ; la vague en naît */
    if(jet>0){const h0=gd?230:56,YB=G_+6;trombe(c,w,jet,h0,gd,YB);
      for(let i=0;i<(gd?5:3);i++){const m=t*2.2+R(i,8),k=m-Math.floor(m);gerbe(c,900-i*16,MUR.y+(R(i,9)-.3)*h0,k*.6,4,gd?250:170,-1,EAU,i*7+Math.floor(m))}}
    if(ee<0)return;const k=clamp(ee/(h-part)),gr=haut*(.25+.75*eo(clamp(k*1.4))),brise=1-sm_(w,h+.04,.4),front=lerp(870+XB,W0,k);
    if(brise>0)vague(c,front+gr*.5,gr*(.55+.45*brise),brise>.98?1:brise,w);
    if(w>h&&w<h+1){const q=w-h;gerbe(c,W0,G_-70,q,20*pw|0,330*pw,-.25,EAU,23);const v=q/.45;if(v<1){eclat(c,W0,G_-86,v,150,10,EAU,6,20);onde(c,W0-10,G_+4,40+230*eo3(v),8+16*eo3(v),9*(1-v),EAU,4,4)}}});
  if(L.p1)plank(c,t,2.3,3.2,2.5,G_-.8*180,270*180/330,IMP,W0);
  plank(c,u,5.5,6.8,5.75,G_-262,270,IMP,W0);
  for(const w of L.p1?[t-4.2,u-7.8]:[u-7.8]){if(w>0&&w<.7){sparkM(IMP.x,IMP.y,w/.7,26,170,'#c9a07a',7);if(w<.4)eclat(c,IMP.x,IMP.y,w/.4,110,9,BRZ,7,10);[-1,1].forEach(dd=>plancheCale(IMP.x+30+dd*20+w*(dd>0?90:-30),IMP.y+dd*50*w+260*w*w,w*9*dd,95,1-w/.7))}}
  flash(c,'190,245,235',sm_(u,6.8,.12)*(1-sm_(u,6.92,.8))*.25);
  pluie(c,u,sm_(u,6.8,.3)*(1-sm_(u,9.2,.8)))}

/* ---- ce qui accompagne les gestes : traînée de l'ancre, chocs, poussière, vent du harpon ---- */
function comboFx(){plat(ctx,()=>{vagueChocs();vent()});
  const cb=comboAct(),H=S.clapHist||(S.clapHist=[]);
  if(S.clapTip&&cb){const q=ANCIEN.q,g=q&&q.H&&q.crown?{x:S.clapTip.x+q.H[0]-q.crown[0],y:S.clapTip.y+q.H[1]-q.crown[1]}:S.clapTip;H.push({t:gt,x:S.clapTip.x,y:S.clapTip.y,gx:g.x,gy:g.y});while(H.length&&H[0].t<gt-.5)H.shift()}else{if(H.length)H.length=0;return}
  const at=(tt,z)=>{let a=H[0],b=a,k=0;if(tt>=H[H.length-1].t)a=b=H[H.length-1];else for(let i=1;i<H.length;i++)if(tt<=H[i].t){a=H[i-1];b=H[i];k=clamp((tt-a.t)/max(1e-6,b.t-a.t),0,1);break}const x=lerp(a.x,b.x,k),y=lerp(a.y,b.y,k),gx=lerp(a.gx==null?a.x:a.gx,b.gx==null?b.x:b.gx,k),gy=lerp(a.gy==null?a.y:a.gy,b.gy==null?b.y:b.gy,k);return[x+(gx-x)*z,y+(gy-y)*z]};
  const L=cb.tis,n=L.length,Ip={x:HX+54,y:GY-88},c=ctx;
  plat(c,()=>L.forEach((ti,i)=>{
    if(cb.lg[i]){/* le long délai : le fer chauffe au bout de l'ancre, une étoile mate, elle grandit jusqu'à la chute */const T0=i?L[i-1]:cb.t0,sg=ti-T0,a=T0+sg*.18,b=T0+sg*.48;if(gt>a&&gt<b+.06){const k=sm((gt-a)/(b-a))*(1-c1((gt-b)/.06));etoile(c,S.clapTip.x,S.clapTip.y,30*k+4*k*sin(gt*50),4,BRZ,3,PI/4)}}
    const a=ti-.2;
    if(gt>a&&gt<ti+.16){/* l'air fendu : croissant entre la pointe et la verge, il se vide par la queue */const f=1-c1((gt-ti)/.16),fin=min(gt,ti),deb=max(a,fin-.16*(.2+.8*f)),N=22;if(fin-deb>.012){const pt=(u,z)=>{const s=.018,d=deb+(fin-deb)*u,A=at(max(deb,d-s),z),B=at(d,z),C=at(min(fin,d+s),z);return[(A[0]+2*B[0]+C[0])/4,(A[1]+2*B[1]+C[1])/4]};
      for(const[z,l,col,al]of[[.3,1,BRZ[0],.26],[.17,.9,BRZ[1],.36],[.075,.78,BRZ[2],.75],[.03,.6,BRZ[3],.95]]){const bas=[],ep=u=>z*Math.pow(sin(PI*Math.pow(u,1.7)),.8)*(.35+.65*f);c.globalAlpha=al*min(1,f*1.6);c.fillStyle=col;c.beginPath();for(let j=0;j<=N;j++){const u=j/N,g=1-l+l*u,p=pt(g,-.015);j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]);const b=pt(g,ep(u)-.015);bas.push(b)}for(let j=N;j>=0;j--)c.lineTo(bas[j][0],bas[j][1]);c.closePath();c.fill()}c.globalAlpha=1}}
    const e=gt-ti;
    if(e>0&&e<.9){const last=i===n-1,q=e/.36;eclat(c,Ip.x+8,Ip.y,q,last?150:105,last?15:11,BRZ,51+i,14);ecailles(c,Ip.x+10,Ip.y,e,last?14:8,last?300:220,60+i,20,40);
      if(i!==1||n===2)for(const dd of[-1,1])pous(c,mqX(330)+dd*16,GY+2,dd,e/.6,last?150:104,POUS)}}))}
/* la vague : le pied (ou l'ancre) frappe, elle naît ; elle se brise sur le Veilleur */
function vagueChocs(){const c=ctx;for(const th of S.threats){if(th.k!=='wave')continue;const e=gt-th.tl;
    if(e>=0&&e<.7){const x=th.anchor?600:662;for(const dd of[-1,1])pous(c,x+dd*20,GY+4,dd,e/.55,th.big?150:112,POUS);const q=e/.4;if(q<1)onde(c,x,GY+5,24+150*eo3(q),5+15*eo3(q),9*(1-q),EAU,7,4);gerbe(c,x,GY,e,th.big?16:11,th.big?330:260,-.5,EAU,31)}
    const b=gt-th.ti;if(b>=0&&b<.95){const ok=th.res==='ok';gerbe(c,HX+44,GY-46,b,ok?22:13,ok?380:260,ok?.7:-.7,EAU,17);const q=b/.36;if(q<1)eclat(c,HX+46,GY-60,q,ok?112:70,9,ok?OR:EAU,8,10)}}}
/* le harpon : l'air qu'il fend à l'aller, et l'eau qu'il secoue au retour */
function vent(){const q=ANCIEN.q,h=q&&q.harp;if(!h||!S.kingHeart)return;const hp=S.threats.find(t=>t.k==='hpOut'&&gt>=t.ti-.38&&gt<=t.ret);if(!hp)return;const c=ctx,X=S.kingHeart.x+12,ox=X+h.o[0],oy=GY+h.o[1],co=cos(h.an),si=sin(h.an);
  const vol=max(0,hyp(h.o[0]-q.hF[0],h.o[1]-q.hF[1])-20),k=gt<hp.ti?sm(vol/60):1-c1((gt-hp.ti)/.12);
  if(k>0)for(const[dy,l,w,o]of[[-15,150,4,70],[13,200,5,40],[-5,130,3,-20]]){const P=[];for(let j=0;j<=8;j++){const s=o-min(l,vol+30)*(1-j/8),y=dy*(1-.3*j/8);P.push([ox+co*s-si*y,oy+si*s+co*y])}trait(c,P,w*k,EAU[1],com);trait(c,P,w*.45*k,EAU[3],com)}
  const e=gt-hp.ti;if(e>0&&e<.36){const th=hp.res==='ok';eclat(c,HX+44,HY-4,e/.36,th?120:84,11,th?OR:BRZ,13,8)}
  const r=(gt-hp.p2)/(hp.ret-hp.p2);if(r>.02&&r<1)for(let i=0;i<8;i++){const u=(gt*2.4+R(i,2))%1;goutte(c,ox-co*(60+i*9)+R(i,5)*10,oy+u*u*90,0,140,2.6*(1-u),EAU[2+i%2])}}
/* la planche qui se décroche du plafond : elle pend par un bout, puis tombe ; instants et points de choc du jeu */
function rafter(r1,r2){let x,y,a=-.15,al=1;const t0=r1.t0;
  if(gt<r1.ti){const s0=t0+.15,k=ein(clamp((gt-s0)/(r1.ti-s0),0,1)),v=1-c1((gt-t0)/.26);x=mqX(lerp(220,354,k));y=mqY(lerp(30,255,k))-96*v*v;a=lerp(.7,-.15,k)+.55*v+sin((gt-t0)*26)*.05*(1-k)}
  else if(gt<r2.ti){const k=clamp((gt-r1.ti)/(r2.ti-r1.ti),0,1);x=mqX(lerp(354,338,k));y=mqY(lerp(255,279,ein(k))-sin(PI*k)*52);a=-.15+sin(PI*k)*-.12}
  else{const k=clamp((gt-r2.ti)/.35,0,1);x=mqX(338+20*k);y=mqY(lerp(279,394,ein(k)));al=1-clamp((gt-r2.ti-.24)/.15,0,1);a=-.15+.2*k}
  for(let i=0;i<10;i++){const u=(gt-t0-.05*R(i,1))/(.5+.3*R(i,2));if(u<=0||u>=1)continue;ctx.fillStyle=CALE_FX.bois[1+i%3];const s=2+2*R(i,3);ctx.fillRect(mqX(140+R(i,4)*150),u*u*300-6,s*1.6,s)}
  const e=gt-r1.ti,g=gt-r2.ti;if(e>0&&e<.34)eclat(ctx,mqX(284),mqY(308),e/.34,86,9,BRZ,41,10);if(g>0&&g<.34)eclat(ctx,mqX(274),mqY(330),g/.34,96,10,BRZ,43,10);
  if(g>.3&&g<.95)for(const dd of[-1,1])pous(ctx,x+dd*30,GY+3,dd,(g-.3)/.6,80,POUS);
  return[x,y,a,al]}

/* ---- la Rouille : volutes cuites, nées de la coque frappée ; la densité et l'éclaircie du jeu ---- */
const NU=['nu0','nu1','nu2'];
NU.forEach((k,s)=>{ANCIEN.PIECES[k]=[[-170,-120,340,240],c=>{const L=[];for(let i=0;i<15;i++){const a=i/15*TAU+s,r=.35+.6*R(i,s+20);L.push([cos(a)*92*r,sin(a)*50*r,34+30*R(i,s+30)])}
    L.push([0,0,66]);for(const[col,dx,dy,m]of[['#3a1a12',0,0,1],['#52271a',-5,-7,.86],['#6d3a26',-10,-14,.62],['#8b543a',-14,-20,.36]]){c.fillStyle=col;c.beginPath();for(const[x,y,r]of L){c.moveTo(x+dx+r*m,y+dy);c.ellipse(x+dx,y+dy,r*m,r*m*.8,0,0,TAU)}c.fill()}
    /* volutes au pinceau */c.lineCap='round';for(let i=0;i<9;i++){const x=(R(i,s+40)-.5)*170,y=(R(i,s+41)-.5)*84,r=12+16*R(i,s+42);croissant(c,x,y,r*1.5,r*.8,3.3+R(i,s)*.5,5.2,4,'#94603f')}}]});
const HUL=[936,MUR.y-6];
function rust(){const Q=S.rust;if(!Q||gt<Q.t0)return;const c=ctx;
  if(gt>=Q.st&&!Q.sf){Q.sf=1;S.shake=max(S.shake,14);MUSIC.fx('rumble');MUSIC.fx('chainSlip')}
  const e=gt-Q.st,D=rustDens(),a=clamp(e/(Q.tc-Q.st),0,1)*D,cl=rustClear(),fr=1150*eo(c1(e/(Q.tc-Q.st+.35))),near=(x,y)=>1-cl*(1-halo(hyp(x-HX,y-(GY-90))/RUST_HALO));
  if(e<0)return;c.save();
  if(gt<Q.tc+.8){const am=7*max(0,1-e/(Q.tc-Q.st+.8));for(const x of[120,330,540,830])CALE.chaine(c,[[x,-10],[x+sin(gt*37+x)*am*.3,50],[x+sin(gt*37+x)*am*.7,100],[x+sin(gt*37+x)*am,150+(x%3)*40]],Math.round((160+(x%3)*40)/11),6,'#4a2c24','#a06a50')}
  const n=LB.lowMem?14:RUSTP.length,s0=(c.globalAlpha);
  for(let i=0;i<n;i++){const p=RUSTP[i],x0=(p.x+gt*p.v+W+160)%(W+160)-80,y0=p.y*.9+10,d=hyp(x0-HUL[0],y0-HUL[1]),k=c1((fr-d)/170);if(k<=0)continue;const q=near(x0,y0);/* l'éclaircie : la volute est chassée loin du Veilleur en s'effaçant */const px=1-q,vx=x0-HX,vy=y0-(GY-90),dd=hyp(vx,vy)||1,b=eo3(k),x=lerp(HUL[0],x0,.35+.65*b)+vx/dd*px*90,y=lerp(HUL[1],y0,.35+.65*b)+vy/dd*px*60,s=p.r/88*(.35+.65*b)*(1+.05*sin(gt*.9+p.o));
    c.globalAlpha=s0*.62*min(1,k*1.6)*D*q;if(c.globalAlpha<.02)continue;c.save();c.translate(x,y);c.rotate(sin(gt*.3+p.o)*.12);c.scale(i%2?s:-s,s);ANCIEN.put(c,NU[i%3],1);c.restore()}
  c.globalAlpha=s0;if(e<1.1){eclat(c,HUL[0],HUL[1],e/.5,170,14,BRZ,9,30);echardes(c,e,14,200,15);ecailles(c,HUL[0],HUL[1],e,20,330,12,40,80)}
  /* écailles qui neigent */
  const R0=max(fr,1);for(let i=0;i<34;i++){const x=(i*97+gt*(16+i%5*6))%W,y=(i*53+gt*(34+i%7*8))%(H+10);if(hyp(x-HUL[0],y-HUL[1])>R0)continue;const z=.75*a*near(x,y);if(z<.03)continue;c.globalAlpha=s0*z;c.fillStyle=ROU[1+i%3];const w=1.4+i%3,h=.6+Math.abs(sin(gt*4+i))*2;c.fillRect(x,y,w*1.6,h)}
  c.restore()}
/* le voile par-dessus le Veilleur : même opacité, même éclaircie que le jeu ; volutes cuites à la place des halos */
function haze(){const Q=S.rust;if(!Q||gt<Q.st)return;const a=clamp((gt-Q.st)/(Q.tc-Q.st),0,1)*rustDens(),cl=rustClear(),x=HX+64.7,y=GY-166,RR=700,near=d=>1-cl*(1-halo(d/RUST_HALO)),c=ctx,g=c.createRadialGradient(x,y,0,x,y,RR);
  for(let i=0;i<=24;i++){const d=i/24*RR,u=clamp((d-30)/300,0,1),k=u<.45?u/.45:(u-.45)/.55,al=u<.45?lerp(.34,.8,k):lerp(.8,.88,k),r=u<.45?100:lerp(100,66,k),gg=u<.45?lerp(42,40,k):lerp(40,26,k),bb=u<.45?lerp(34,33,k):lerp(33,30,k);g.addColorStop(i/24,`rgba(${r|0},${gg|0},${bb|0},${al*a*near(d)})`)}
  c.save();const s0=c.globalAlpha;c.fillStyle=g;c.fillRect(-20,-20,W+40,H+40);const n=LB.lowMem?9:16;
  for(let i=0;i<n;i++){const px=((R(i,61)*1300+gt*(16+R(i,62)*26))%1300)-170,py=30+R(i,63)*430,q=near(hyp(px-x,py-y));if(q<.03)continue;c.globalAlpha=s0*(.2+.16*R(i,64))*a*q;const s=.7+.8*R(i,65);c.save();c.translate(px,py);c.scale(i%2?s:-s,s*.8);ANCIEN.put(c,NU[i%3],1);c.restore()}
  c.restore()}

/* ---- le Glas : le son sort de sous la cloche en croissants d'ambre, tournés vers le Veilleur ---- */
const GLA=['#7a4416','#d9923a','#ffd88c','#fff6d6'];
function toll(){const Hd=S.kingTop||{x:664,y:GY-252},Ip={x:HX+54,y:GY-88},c=ctx,an=at2(Ip.y-Hd.y,Ip.x-Hd.x);
  plat(c,()=>{for(const th of S.threats){if(th.k!=='toll'||gt<th.tw)continue;const hq=c1((gt-th.tw)/.45);if(hq<1)onde(c,Hd.x,Hd.y,34+92*eo(hq),30+80*eo(hq),12*(1-hq),GLA,3,5);
    const p=(gt-th.tw)/(th.ti-th.tw);if(th.res&&gt>th.okT+.35)continue;const k=min(p,1),x=lerp(Hd.x,Ip.x,k),y=lerp(Hd.y,Ip.y,k),z=th.res?1-c1((gt-th.okT)/.3):1,vib=sin(gt*46)*1.6;
    const rx=22+22*k,ry=26+36*k;for(let i=3;i>=0;i--){const b=(17+3*k)*i,e=(8.5+4*k)*(1-i*.2)*z;if(p*1.4<i*.18)continue;son(c,x-cos(an)*(b+rx)+(i%2?vib:-vib)*.6,y-sin(an)*(b+rx),rx*(1-i*.1),ry*(1-i*.15),1.12,e,GLA,an)}
    if(th.res){const q=(gt-th.okT)/.34;if(q<1){eclat(c,Ip.x,Ip.y,q,th.res==='ok'?120:80,10,th.res==='ok'?OR:GLA,5,6)}}}})}
/* la cloche de tête vibre : deux gerbes de croissants de part et d'autre (repère du corps, appelé par drawBoss1) */
/* dernier glas : la cloche de tête sonne une fois, l'onde s'éteint avec la lampe */
function glasFin(u){if(u>1.9)return;const c=ctx,q=ANCIEN.q,h=q&&q.head;if(!h)return;const x=700+h[0]-20,y=GY+h[1]-34;c.save();for(let i=0;i<3;i++){const k=c1((u-i*.22)/1.4);if(k<=0||k>=1)continue;const r=54+130*eo(k),e=7*(1-k)*c1(k*9);for(const s of[-1,1])son(c,x,y,r,r*.92,.55,e,GLA,s>0?-.35:PI+.35)}c.restore()}
function tollTete(a){const c=ctx,q=ANCIEN.q,h=q&&q.head,x=h?h[0]:-34,y=GY+(h?h[1]:-250)-34;c.save();for(let i=0;i<3;i++){const u=(gt*1.7+i/3)%1,r=58+58*u,e=6.5*sin(PI*u)*c1(a*1.3);for(const s of[-1,1])son(c,x,y,r,r*.92,.5,e,GLA,s>0?-.35:PI+.35)}c.restore()}
function echoes(){if(!S.echoes||!S.echoes.length)return;S.echoes=S.echoes.filter(e=>gt-e.t0<1);plat(ctx,()=>{for(const e of S.echoes){const age=gt-e.t0,u=c1(age/.6),h=headPos(),tx=h.x-30,ty=h.y-34,an=at2(ty-e.y,tx-e.x);
    if(u<1){const k=eout(u),x=lerp(e.x,tx,k),y=lerp(e.y,ty,k);for(let i=2;i>=0;i--)son(ctx,x-cos(an)*(24+i*17),y-sin(an)*(24+i*17),24,46-i*8,1.1,11-i*2.6,OR,an)}
    else{const q=(age-.6)/.4;eclat(ctx,tx,ty,q,110,11,OR,4,8);onde(ctx,tx,ty,24+74*eo(q),22+66*eo(q),9*(1-q),OR,6,5)}}})}

/* ---- les contres : l'or du Lumen, en aplats ---- */
const bez=(P)=>u=>{const w=1-u;return P.length===3?[w*w*P[0][0]+2*w*u*P[1][0]+u*u*P[2][0],w*w*P[0][1]+2*w*u*P[1][1]+u*u*P[2][1]]:[w*w*w*P[0][0]+3*w*w*u*P[1][0]+3*w*u*u*P[2][0]+u*u*u*P[3][0],w*w*w*P[0][1]+3*w*w*u*P[1][1]+3*w*u*u*P[2][1]+u*u*u*P[3][1]]};
const suite=P=>{const l=[0];for(let i=1;i<P.length;i++)l.push(l[i-1]+hyp(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const L=l[l.length-1]||1;return u=>{const s=u*L;let i=1;while(i<P.length-1&&s>l[i])i++;const k=(s-l[i-1])/((l[i]-l[i-1])||1);return[lerp(P[i-1][0],P[i][0],k),lerp(P[i-1][1],P[i][1],k)]}};
/* la lumière s'amasse à la lanterne : filets courbes qui convergent, un cœur mat qui grossit */
function charge(k,ka,kb,x,y,dark){const u=(k-ka)/(kb-ka);if(u<=0||u>=1)return;const o=min(1,u*4,(1-u)*6+.2),c=ctx;plat(c,()=>{if(dark){c.fillStyle=`rgba(1,3,12,${dark*o})`;c.fillRect(-30,-30,W+60,H+60)}
  for(let i=0;i<16;i++){const q=(u*2+i*.137)%1,a=i*2.399+q*1.1,r=(1-q*q)*(120+(i%5)*26)+14,P=[];for(let j=0;j<=6;j++){const s=j/6;const rr=r+(1-s)*(18+44*q),aa=a-(1-s)*.35;P.push([x+cos(aa)*rr,y+sin(aa)*rr])}const w=(2+3.6*q)*o;trait(c,P,w,OR[0],com);trait(c,P,w*.62,OR[2],com)}
  etoile(c,x,y,(14+40*u)*o,6,OR,3,u*2)})}
/* apothéose : colonne d'or qui se resserre, grandes lames, ondes brisées, parcelles qui montent */
function apo(k,kb,kc,x,y,flash){const u=(k-kb)/(kc-kb);if(u<0||u>1)return;const c=ctx,z=1-c1((u-.08)/.42),w=92*eo(c1(u/.08))*z;plat(c,()=>{
  if(w>1)for(const[m,i]of[[1,0],[.7,1],[.42,2],[.2,3]]){c.fillStyle=OR[i];c.globalAlpha=i?.95:.6;c.beginPath();const W_=w*m;c.moveTo(x-W_*.55,-40);c.quadraticCurveTo(x-W_*.5,y*.6,x-W_,y);c.quadraticCurveTo(x-W_*.6,y+(GY-y)*.5,x-W_*1.25,GY+8);c.lineTo(x+W_*1.25,GY+8);c.quadraticCurveTo(x+W_*.6,y+(GY-y)*.5,x+W_,y);c.quadraticCurveTo(x+W_*.5,y*.6,x+W_*.55,-40);c.closePath();c.fill()}
  c.globalAlpha=1;eclat(c,x,y,u/.62,330,20,OR,8,0);for(let i=0;i<2;i++){const v=(u-i*.13)/.55;if(v>0&&v<1)onde(c,x,y,40+320*eo3(v),36+290*eo3(v),20*(1-v),OR,2+i*3,6)}
  for(let i=0;i<22;i++){const t=u-.1*R(i,1),al=(1-c1((u-.6)/.4))*c1(t/.12);if(al<=0)continue;const X=x+(R(i,2)-.5)*320+sin(u*6+i)*12,Y=y+90-R(i,3)*150-u*(60+110*R(i,4)),s=(3+4.5*R(i,5))*al;c.fillStyle=OR[1+i%3];c.beginPath();c.moveTo(X,Y-s*1.5);c.lineTo(X+s*.7,Y);c.lineTo(X,Y+s*1.5);c.lineTo(X-s*.7,Y);c.closePath();c.fill()}
  if(flash&&u<.22){c.fillStyle=`rgba(255,244,212,${.4*(1-u/.22)})`;c.fillRect(-30,-30,W+60,H+60)}})}
/* le coup porté : étoile, lames, fêlures d'or qui restent un instant, rouille arrachée, la tête qui résonne */
const FEL=[[[0,0],[-6,-12],[6,-28],[-4,-48]],[[0,0],[-16,0],[-26,-12],[-46,-14]],[[0,0],[10,4],[28,0],[26,-12],[42,-24]],[[0,0],[12,22],[6,36]],[[0,0],[-14,16],[-30,20]]];
function impact(k,hk,p,sp){const cn=S.cnt,e=(k-hk)*cn.dur;if(e<0)return;const c=ctx,h=S.kingHead||{x:694,y:GY-204};
  if(!cn.kh)cn.kh=1;plat(c,()=>{const g=c1(e/.09),f=1-c1((e-.35)/.55);if(f>0)for(const L of FEL){const q=suite(L.map(v=>[p.x+v[0]*1.15,p.y+v[1]*1.15])),P=[];for(let j=0;j<=8;j++)P.push(q(g*j/8));const d=v=>1-v*.92;trait(c,P,5.4*f,OR[0],d);trait(c,P,3.6*f,OR[1],d);trait(c,P,1.7*f,OR[3],d)}
    eclat(c,p.x,p.y,e/.5,185,17,OR,9,18);const q=e/.5;if(q<1)onde(c,p.x,p.y,26+128*eo3(q),20+96*eo3(q),19*(1-q),OR,5,5);
    ecailles(c,p.x,p.y,e,20,300,14,60,70);
    const r=e/.8;if(r<1)for(let i=0;i<2;i++){const v=r*1.25-i*.2;if(v>0&&v<1)for(const s of[-1,1])son(c,h.x-28,h.y-52,46+92*v,42+84*v,.55,9*(1-v),OR,s>0?-.35:PI+.35)}
    if(sp==='wave'||sp==='dwave'||sp==='lame')gerbe(c,655,GY-4,e,22,420,.1,[AMB.t[2],AMB.t[3],AMB.e[0],AMB.e[1]],3)})}
/* sillon d'or qui court sur le pont, puis éclate au pied de l'Ancien */
function sillon(u,a,dy,w){const x0=HX+36,x1=640,c=ctx,y=GY-1+dy;if(a<=.02)return;const pt=v=>[lerp(x0,x1,v),y+sin(v*21)*1.6];ruban(c,pt,u>=1?1+.42*(1-a):u,(w||7)*a,OR,.62);if(u>=1){const q=1-a;for(let i=0;i<5;i++){const s=(i-2)*17,h=(44+(i%2)*28)*min(1,q*5+.3);trait(c,[[x1+s,GY+2],[x1+s*1.25,GY-h*.5],[x1+s*1.6,GY-h]],6*a,OR[0],v=>1-v);trait(c,[[x1+s,GY+2],[x1+s*1.25,GY-h*.5],[x1+s*1.6,GY-h]],3.4*a,OR[2],v=>1-v)}}}
const orVague=(x,h,a)=>{if(a<=0||h<2)return;ctx.save();ctx.translate(x,GY-424);ctx.scale(-1,1);vague(ctx,h*.2,h*.95,a,gt,true);ctx.restore()};
function counter(k){const cn=S.cnt,sp=cn.spell,c=ctx,A={x:S.orbX,y:S.orbY},bx=S.orbX+24,by=S.orbY-30,h=headPos();
  if(sp==='finish'){const F=SP.finish,T=gt-cn.t,n=F.strikes,p=c1(T/finishAt(n-1)),FX=FINISH_FX.rows,hx=h.x-30,hy=h.y-34;
    if(n>1&&T>finishAt(n-2)&&T<finishAt(n-1))fadeAll(FINISH_FX.hold*sm01((T-finishAt(n-2))/(finishAt(n-1)-finishAt(n-2))));
    plat(c,()=>{/* le fil d'or tendu entre les deux cloches : il tremble, il s'épaissit à chaque résonance */
      const fil=(m,am)=>{const P=[];for(let i=0;i<=26;i++){const q=i/26;P.push([lerp(bx,hx,q),lerp(by,hy,q)+sin(q*30-gt*36)*(2+11*p)*am*sin(PI*q)-26*sin(PI*q)])}return P},w=1.8+4.6*p,un=u=>.7+.3*sin(u*18-gt*14),P=fil(1,1);trait(c,P,w,OR[0],un);trait(c,P,w*.66,OR[1],un);trait(c,P,w*.3,OR[3],un);
      for(let i=0;i<n;i++){const age=T-finishAt(i);if(age<0||age>.8)continue;const g=.4+.6*i/(n-1),Z=FX[min(i,FX.length-1)],u=c1(age/.75),r=Z[3]*eo3(u);onde(c,bx,by,r*.55+14,r*.5+14,(6+7*g)*(1-u),OR,2+i,5);onde(c,hx,hy,r+20,r*.92+20,(8+13*g)*(1-u),OR,5+i,6);eclat(c,hx,hy,age/.5,Z[1]*2.1,10+3*i,OR,3+i,8);ecailles(c,hx,hy+30,age,8+6*i,220+70*i,20+i,90,80)}
      const pl=1+.3*Math.exp(-6*max(0,T-finishAt(Math.floor(p*n))));etoile(c,bx,by,(12+15*p)*pl,6,OR,4,gt*.6)});return}
  const hk=cn.hitAt/cn.dur,kk=(k-.12)/(hk-.12)*.8,Hh=heartPos(),Tp=S.kingTop||{x:664,y:GY-252},q0=ANCIEN.q,X=Hh.x+12,mo=p=>[X+p[0],GY+p[1]];
  if(sp==='harpoon'){/* l'or saute au fer du harpon, remonte la hampe, le poing, le bras, jusqu'au cœur */
    plat(c,()=>{if(q0&&q0.harp&&k>.05&&k<hk+.32){const o=q0.harp,tp=mo([o.o[0]+cos(o.an)*128*o.s,o.o[1]+sin(o.an)*128*o.s]),v=c1((k-.06)/(hk-.06)),B=q0.B,J=bez([[A.x,A.y],[(A.x+tp[0])/2,min(A.y,tp[1])-70],tp]),f=[];for(let i=0;i<=8;i++)f.push(J(i/8));const br=[tp,mo(q0.hF),mo(B([-128,-200])),mo(B([-70,-226])),[Hh.x,Hh.y]],lis=[];for(let i=0;i<4;i++){const a=br[max(0,i-1)],b=br[i],d=br[i+1],g=br[min(4,i+2)];for(let j=1;j<=6;j++){const v=j/6,cr=z=>.5*(2*b[z]+(d[z]-a[z])*v+(2*a[z]-5*b[z]+4*d[z]-g[z])*v*v+(3*b[z]-a[z]-3*d[z]+g[z])*v*v*v);lis.push([cr(0),cr(1)])}}const M=suite([...f,...lis]),e=eio(v);
      ruban(c,M,k<hk?e:1+(k-hk)/.32*.6,11,OR,.6);if(v<1&&v>0){const t=M(e);etoile(c,t[0],t[1],17,5,OR,2,gt*9)}}});
    impact(k,hk,Hh,sp);return}
  if(sp==='wave'||sp==='dwave'||sp==='lame'){const L=sp==='lame',g=c1((k-.12)/(hk-.12)/.62),a=1-c1((k-.42)/.4),a2=max(a,.05),ex=1-c1((g-.85)/.15),Z=KING_K;
    if(L){charge(k,Z.charge[0],Z.charge[1],A.x,A.y,.5);const s=(k-Z.surge[0])/(Z.surge[1]-Z.surge[0]);if(s>0&&s<1)plat(c,()=>onde(c,A.x,A.y,40+700*eo3(s),30+480*eo3(s),34*(1-s),OR,3,10))}
    if(k>.12&&k<.85)plat(c,()=>{const e=eout(g);sillon(g>=1?1:e,a2,3,L?10:7);if(sp==='dwave'&&k>.2)sillon(c1((k-.2)/.3),a2,-7,5);
      if(L)orVague(lerp(HX+40,640,eout(c1(g-.12)))-70,104*(1-g*.35),a2*ex);orVague(lerp(HX+40,640,e),(L?150:86)*(1-g*(L?.35:.4))*(.35+.65*c1(g*5)),a2*ex);
      if(g>.85)gerbe(c,640,GY,(g-.85)/.15*.12+max(0,k-.12-(hk-.12)*.62)*cn.dur,L?26:16,L?460:340,.1,[AMB.t[2],AMB.t[3],AMB.e[0],AMB.e[1]],5)});
    plat(c,()=>ruban(c,bez([[640,GY-6],[606,GY-160],[Hh.x,Hh.y]]),(kk-.35)*2.2,L?14:11,OR,.6));
    impact(k,hk,Hh,sp);if(L)apo(k,hk,Z.end,Hh.x,Hh.y,true);return}
  if(sp==='rust'){const Z=KING_K,fl=k>Z.surge[0]?c1(1-(k-Z.surge[0])/.15):0,s=(k-Z.surge[0])/(Z.surge[1]-Z.surge[0]);charge(k,Z.charge[0],Z.charge[1],A.x,A.y,.62);
    plat(c,()=>{if(fl>0){const g=c.createRadialGradient(HX,GY-90,0,HX,GY-90,RUST_HALO);for(let i=0;i<=10;i++)g.addColorStop(i/10,`rgba(255,240,200,${.42*fl*(1-halo(i/10))})`);c.fillStyle=g;c.fillRect(-20,-20,W+40,H+40)}
      if(s>0&&s<1)onde(c,A.x,A.y,40+700*eo3(s),30+480*eo3(s),34*(1-s),OR,3,10);if(kk>0&&kk<.6){const v=kk/.6;ecailles(c,A.x+60,A.y,v*.9,24,520,7,160,160)}
      ruban(c,bez([[A.x,A.y],[490,170],[Hh.x,Hh.y]]),(kk-.2)*1.67,16,OR,.55)});
    impact(k,hk,Hh,sp);apo(k,hk,Z.end,Hh.x,Hh.y,true);return}
  /* l'ancre : la clochette du bâton sonne, ses croissants d'or courent jusqu'à la cloche de tête */
  plat(c,()=>{if(k>.1&&k<.8){const env=1-c1((k-.1)/.7);c.save();c.translate(bx,by-6);c.rotate(sin(gt*38)*.45*env);for(const[m,i]of[[1.35,0],[1.1,1],[.66,3]]){c.fillStyle=OR[i];c.beginPath();c.moveTo(-10*m*env,8*m*env);c.quadraticCurveTo(-8*m*env,-10*m*env,0,-12*m*env);c.quadraticCurveTo(8*m*env,-10*m*env,10*m*env,8*m*env);c.closePath();c.fill()}c.restore()}
    const an=at2(Tp.y-by,Tp.x-bx);for(let i=0;i<4;i++){const q=(kk/.8-i*.13)/(1-.39);if(q>0&&q<1){const v=eout(q)*.5+q*.5,x=lerp(bx,Tp.x-14,v),y=lerp(by,Tp.y,v)-34*sin(PI*v);son(c,x-cos(an)*30,y-sin(an)*30,24+16*v,34+34*v,1.05,(9+6*v)*(q>.9?(1-q)*10:1),OR,an)}}});
  impact(k,hk,Tp,sp)}
/* la grande onde de la chute */
function fall(){if(S.phase!==1||!S.koFin||!(S.mode==='ko'||(S.cine&&S.cine.k==='out')))return;const Z=FINISH_FX.fall,tt=gt-S.koT;if(tt<0||tt>Z.dur)return;const u=tt/Z.dur,Hh=S.kingHeart||{x:700,y:GY-192},c=ctx;
  if(!S.koFinB){S.koFinB=true;S.shake=max(S.shake,Z.shake)}
  plat(c,()=>{for(let i=0;i<2;i++){const q=c1(u*1.15-i*.14);if(q>0&&q<1)onde(c,Hh.x,Hh.y,40+Z.ring*.8*eo3(q),36+Z.ring*.7*eo3(q),24*(1-q),OR,3+i*2,11)}
    onde(c,Hh.x,GY+6,40+Z.wave*eo3(u),6+Z.wave*.08*eo3(u),16*(1-u),EAU,6,5);eclat(c,Hh.x,Hh.y,u/.8,420,24,OR,11,40);ecailles(c,Hh.x,Hh.y,tt,40,420,31,120,160);gerbe(c,Hh.x-20,GY,tt,26,460,0,EAU,41)});
  fadeAll(Z.flash*.8*(1-c1(tt/.4)),'255,246,218')}
return{etat,murSol,MUR,vague,scene,comboFx,rafter,rust,haze,toll,tollTete,glasFin,echoes,counter,charge,apo,fall,eclat,onde,etoile,ruban,trait}})();
