/* ================= Le combat contre le Premier : le jeu de la planche =================
   Une scène = des sorts posés l'un après l'autre sur une même ligne de temps. Tout est fonction du temps : on peut s'arrêter et revenir. */
const {T,ez,bz,poly,ligne}=K6,{cl,sm,lp,w,HZ,meche,piste,TAU}=OM,ESP=LB.esprit,K=LB.contre,PI=Math.PI,Sn=Math.sin,Cs=Math.cos;
/* le Veilleur, le Premier, son esprit : leurs places. E1 : taille du Premier ; RD : rayon de notre dôme */
const GY=452,HX=120,PX=450,E1=1.18,BX=668,BY=GY-12,RD=LB.DOME_FX.r,GARDE=[HX+114,GY-80];
/* lumière blanche, puis ombre de l'Umbryn : du plus sombre au plus clair */
const BL=['#33407a','#7f92cb','#c3d0f3','#f0f5ff','#ffffff'],OB=['#07051a','#1a1240','#3a2a78','#7a64c8','#e4dcff'],AM=['#8e4714','#d98a26','#ffc850','#ffe9a8','#fffbe6'];
const lueur=(c,x,y,r,rgb,a)=>{if(a<=.01)return;c.save();c.globalCompositeOperation='screen';LB.da.glow(c,x,y,r,rgb,a);c.restore()},mil=(a,b,u)=>[lp(a[0],b[0],u),lp(a[1],b[1],u)];
const NOMG={tap:'Bloquer',saut:'Sauter',tenir:'Tenir',rel:'Relâcher'};
const cloche=(t,a,m,b)=>t<=a||t>=b?0:t<m?sm((t-a)/(m-a)):1-sm((t-m)/(b-m));
/* ---------- pièces de dessin ---------- */
/* bande effilée le long d'un chemin f(v), v de a à b : trois tons mats, du bord sombre au cœur clair */
function bande(c,f,a,b,e,col,al,n){if(b-a<=.004||al===0)return;n=n||18;const P=[],N=[];for(let i=0;i<=n;i++)P.push(f(lp(a,b,i/n)));for(let i=0;i<=n;i++){const p=P[Math.max(0,i-1)],q=P[Math.min(n,i+1)],h=Math.hypot(q[0]-p[0],q[1]-p[1])||1;N.push([-(q[1]-p[1])/h,(q[0]-p[0])/h])}
  const A=c.globalAlpha;c.globalAlpha=A*(al==null?1:al);for(const [k,j] of [[1,0],[.66,1],[.3,2]]){c.fillStyle=col[j];c.beginPath();const z=i=>e*.5*k*Math.pow(Sn(PI*Math.min(1,i/n*.98+.01)),.7)*(P[i][2]==null?1:P[i][2]);for(let i=0;i<=n;i++)c.lineTo(P[i][0]+N[i][0]*z(i),P[i][1]+N[i][1]*z(i));for(let i=n;i>=0;i--)c.lineTo(P[i][0]-N[i][0]*z(i),P[i][1]-N[i][1]*z(i));c.fill()}c.globalAlpha=A}
/* un éclat de sa lumière : cristal long, deux faces, une arête ; il pointe vers a */
function eclat(c,x,y,a,l,al,tw){if(al<=0||l<=1)return;c.save();c.translate(x,y);c.rotate(a);c.scale(l/50,l/50);c.globalAlpha*=al==null?1:al;const q=.75+.25*Cs(tw||0),h=9*q;poly(c,[[-24,0],[-6,-h],[30,0],[-6,h]],BL[1]);poly(c,[[-24,0],[-6,-h],[30,0]],BL[3]);poly(c,[[-6,-h],[30,0],[-4,-h*.2]],BL[4]);poly(c,[[-24,0],[-6,h],[-4,h*.2]],BL[0]);poly(c,[[-24,0],[-4,h*.2],[30,0],[-4,-h*.2]],BL[2]);c.restore()}
/* une chaîne le long d'un chemin de points : maillons de face et de profil, à pas égal ; so : hauteur du sol, pour son ombre */
function fil(c,P,s,v,so){const D=[0];for(let i=1;i<P.length;i++)D.push(D[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const L=D[D.length-1],n=Math.round(L/(s*1.42)),at=d=>{let i=1;while(i<P.length-1&&D[i]<d)i++;const u=cl((d-D[i-1])/((D[i]-D[i-1])||1));return[lp(P[i-1][0],P[i][0],u),lp(P[i-1][1],P[i][1],u)]};if(n<1)return;
  if(so!=null){c.save();c.strokeStyle='rgba(4,5,18,.5)';c.lineWidth=s*.8;c.lineCap='round';c.beginPath();let on=0;for(const p of P){if(p[1]>so-46){on?c.lineTo(p[0]+2,Math.max(so+3,p[1]+3)):c.moveTo(p[0]+2,Math.max(so+3,p[1]+3));on=1}else on=0}c.stroke();c.restore()}
  for(let i=0;i<n;i++){const d=L*(i+.5)/n,p=at(d),a_=at(Math.max(0,d-s*.7)),b=at(Math.min(L,d+s*.7)),a=Math.atan2(b[1]-a_[1],b[0]-a_[0]);c.save();c.translate(p[0],p[1]);c.rotate(a);for(const [e,z,dy] of [[s*.62,.03,0],[s*.38,v||.48,0],[s*.12,(v||.48)+.42,-s*.1]]){c.strokeStyle=T('fer',z);c.lineWidth=e;c.beginPath();c.ellipse(0,dy,s*1.05,i%2?s*.2:s*.62,0,0,TAU);c.stroke()}c.restore()}}
/* une lumière qui court le long de points ; u : 0 à 1 */
const surP=(P,u)=>{const m=cl(u)*(P.length-1),i=Math.min(P.length-2,Math.floor(m));return mil(P[i],P[i+1],m-i)};
function court(c,P,u,k,col){if(u<=0||u>1.35)return;const f=v=>surP(P,v);bande(c,f,cl(u-.42),cl(u),15*k,col||AM.slice(1),u>1?1-(u-1)/.35:1,20);if(u<1){const p=f(u);lueur(c,p[0],p[1],60*k,col===BL?'226,234,255':'255,206,120',.9)}}
/* les traits d'un choc meurent sur la dalle, ils ne passent pas au travers */
const traits=(c,...q)=>{c.save();c.beginPath();c.rect(-220,-200,1500,GY+214);c.clip();LB.esprit.traits(c,...q);c.restore()};
/* choc de lumière : la même grammaire que les contres du jeu */
const choc=(c,p,u,k,an,sd,col)=>{ESP.eclat(c,p,u,k,an==null?PI:an,sd||3,col||[AM[1],AM[2],AM[4]]);traits(c,p,u,Math.round(8+7*k),300+170*k,sd||3,an==null?-1.2:an,2.6,col?[col[1],col[2]]:['#ffcf6e','#fffbe6'])};
const BLC=[BL[1],BL[2],BL[4]],OBC=[OB[2],OB[3],OB[4]];
/* poussière en mèches, au ras de la dalle */
function poudre(c,x,u,n,sd,k,col){if(u<=0||u>1)return;for(let i=0;i<n;i++){const s=i%2?1:-1,v=.4+.6*HZ(i,sd),d=(60+90*v)*k*(1-Math.pow(1-u,2.4)),L=[];for(let j=0;j<=8;j++){const m=j/8;L.push([x+s*(d*(.35+.65*m)+8),GY+4-(5+26*HZ(i,sd+1)*k)*Math.pow(m,1.5)*sm(u*2)-3*Sn(m*6+i)*m])}meche(c,L,(4+6*HZ(i,sd+2))*k*(1-u*.5),col||'#7c86b4',.5*Sn(PI*Math.min(1,u*1.05)))}}
/* des morceaux de pierre : de vraies faces, un rebond, puis ils restent */
function pierres(c,x,y,d,n,sd,k,vx){if(d<0)return;for(let i=0;i<n;i++){const h=HZ(i,sd),z=(4+8*h*h)*k,g=1200,v=(HZ(i,sd+1)-.5)*340*k+(vx||0),vy=-(120+300*HZ(i,sd+2))*Math.sqrt(k),sol=GY+3+15*HZ(i,sd+3)-z*.4,X0=x+(HZ(i,sd+4)-.5)*46*k,t1=(-vy+Math.sqrt(vy*vy+2*g*Math.max(1,sol-y)))/g,D=Math.min(d,t1),q=cl((d-t1)/.22),X=X0+v*D+v*.09*sm(q),Y=d<t1?y+vy*d+g/2*d*d:sol-z*1.2*Sn(PI*q),r=(D*(4+5*h)+q*.8)*(v<0?-1:1)+i,P=[0,1,2,3,4].map(j=>{const a=r+j*TAU/5;return[X+Cs(a)*z*(.8+.4*HZ(i*5+j,sd+6)),Y+Sn(a)*z*.72*(.8+.4*HZ(i*5+j,sd+7))]});
  c.fillStyle='rgba(4,5,18,.4)';c.beginPath();c.ellipse(X+2,sol+z*.5,z*(1.1-.5*cl((sol-Y)/120)),z*.26,0,0,TAU);c.fill();poly(c,P,T('marbre',.2));poly(c,[P[0],P[1],P[2],[X,Y]],T('marbre',.44));poly(c,[P[1],P[2],[X,Y]],T('marbre',.62))}}
/* ---------- ses blessures ---------- : elles restent */
Object.assign(US,{/* la manche est partie : l'avant-bras nu, la marque des maillons dans la peau, ce qui reste du canon au coude */
 bras(c,E,H){const q=PR.os(c,E,H,8,8.6,6.2,'peau7',.6),n=4;for(let i=0;i<n;i++){const p=q.at(.34+.17*i,i%2?1.6:-1.2),a=Math.atan2(H[1]-E[1],H[0]-E[0]);c.save();c.translate(p[0],p[1]);c.rotate(a+.25);for(const [e,col] of [[3,T('peau7',.2,.75)],[1.5,'rgba(112,34,46,.85)']]){c.strokeStyle=col;c.lineWidth=e;c.beginPath();c.ellipse(0,0,4.6,i%2?1.4:3.6,0,0,TAU);c.stroke()}c.restore()}
  /* le bord arraché : tôle tordue, doublure bleue qui pend */const N=[q.at(-.04,10.5),q.at(.2,11),q.at(.12,5),q.at(.3,2),q.at(.17,-2.5),q.at(.27,-7),q.at(.12,-10.5),q.at(-.06,-10.5)];poly(c,N.map(p=>[p[0]+1,p[1]+2.4]),T('nuit',.28));poly(c,N,T('acier7',.34));poly(c,[N[0],N[1],N[2],q.at(0,3)],T('acier7',.66));const b=q.at(.14,-8);meche(c,[b,[b[0]+3,b[1]+8],[b[0]+1,b[1]+17],[b[0]+4,b[1]+25]],6,T('nuit',.46),1);
  c.fillStyle=T('acier7',.3);c.beginPath();c.arc(E[0],E[1],8.6,0,TAU);c.fill();c.fillStyle=T('acier7',.62);c.beginPath();c.arc(E[0]-1.300,E[1]-1.500,6.200,0,TAU);c.fill();c.fillStyle=T('acier7',.9);c.beginPath();c.arc(E[0]-3,E[1]-3.300,2.200,0,TAU);c.fill()},
 /* la cape, ouverte dans le dos : on voit la doublure et la nuit au travers, les deux pans pendent */
 cape(c,L,t){const A=L[1],Z=L[2],m=(u,k)=>mil(bz(A,u),bz(Z,u),k),N=9,G=[],D=[];for(let i=0;i<=N;i++){const u=lp(.2,1,i/N),o=.05+.27*Math.pow(i/N,.8),j=(HZ(i,5)-.5)*.13,k=(HZ(i,7)-.5)*.13;G.push(m(u,.42-o+(i&&i<N?j:0)));D.push(m(u,.42+o*.8+(i&&i<N?k:0)))}G[0]=D[0]=m(.16,.42);G[N][1]+=6;D[N][1]+=6;
  poly(c,[...G,...D.slice().reverse()],T('nuit',.12));/* la doublure du pan le plus loin */poly(c,[...G,...G.map((p,i)=>mil(p,D[i],.34)).reverse()],T('nuit',.34));ligne(c,G,T('ivoire',.96),1.6);ligne(c,D,T('ivoire',.3),2.2);ligne(c,D.map(p=>[p[0]+1.4,p[1]]),T('ivoire',.98),1.1);
  /* des fils et des lambeaux */for(let i=2;i<N;i++){const p=(i%2?G:D)[i],s=i%2?1:-1,l=7+10*HZ(i,9);meche(c,[p,[p[0]+s*4,p[1]+l*.4],[p[0]+s*(6+2*Sn(t*2+i)),p[1]+l]],4.4,T('ivoire',i%3?.7:.5),1)}}});
/* le sol après ses chaînes : les dalles soulevées autour du collier (n 1), la dalle ferrée fendue (n 2) ; vraies épaisseurs, éclairées d'en haut */
function sol(c,n1,n2){const [hx,hy,rx,ry]=SL.TROU;if(n1>0)[[-1.05,34,1],[-.35,40,.8],[.35,36,1.1],[2.55,38,1],[3.35,44,.9],[4.1,32,.8]].forEach(([a,l,k],i)=>{const e=k*n1,x=hx+Cs(a)*(rx+26),y=hy+Sn(a)*(ry+9)+2,dx=Cs(a),h=9*e,q=l*.52,P=[[x-q,y-3-(dx<0?0:h)],[x+q*.7,y-6-(dx<0?h:0)*.9],[x+q,y+4-(dx<0?h:0)],[x-q*.8,y+6-(dx<0?0:h)*.9]];c.fillStyle='rgba(4,5,16,.75)';c.beginPath();c.ellipse(x+2,y+5,q*1.15,5.5,0,0,TAU);c.fill();poly(c,[P[3],P[2],[P[2][0],P[2][1]+6+h*.5],[P[3][0],P[3][1]+6+h*.3]],T('marbre',.1));poly(c,P,T('marbre',.4+.05*(i%3)));poly(c,[P[0],P[1],mil(P[1],P[2],.3),mil(P[0],P[3],.3)],T('marbre',.62));ligne(c,[P[3],P[2]],T('marbre',.8),1.1)});
  if(n2>0){/* la fente traverse la dalle ferrée, d'un bord à l'autre : lèvre éclairée, tranche, vide */const L=[[-206,-9],[-150,3],[-112,-5],[-66,6],[-40,1]],R_=[[40,4],[72,-4],[118,8],[160,-1],[214,9]];for(const Q of [L,R_]){const m=Q.length-1,A=Q.map((p,i)=>[hx+p[0],hy+p[1]*1.4-(1.2+5*Sn(PI*i/m))*n2]),Z=Q.map((p,i)=>[hx+p[0]+3,hy+p[1]*1.4+(1.6+6*Sn(PI*i/m))*n2]);poly(c,[...A,...Z.slice().reverse()],'#04040e');poly(c,[...A,...A.map(p=>[p[0]+1,p[1]+3.4*n2]).reverse()],T('marbre',.26));ligne(c,Z,T('marbre',.78),1.5)}for(const [x,y,a] of [[-128,-2,.3],[94,3,-.25]]){/* deux ferrures arrachées, dressées */c.save();c.translate(hx+x,hy+y);c.rotate(a);poly(c,[[-20,-3],[18,-13*n2],[19,-8*n2],[-19,3]],T('fer',.2));poly(c,[[-20,-3],[18,-13*n2],[18.500,-11*n2],[-20,-.5]],T('fer',.62));c.restore()}}}
/* ---------- le Premier au combat ---------- */
const B0={x:-66,y:-128,hx:0,hy:-146,a:0,ra:0,bx:0,by:0,v:.45,lant:1,bal:0,tr:0,tir:0,clos:0,rx:0,ry:0,flux:1,rl:0,rp:0,yl:0,yp:0,px:0},AV0=PX-34*E1,AR0=PX+27*E1;
/* une botte à l'écran : posée, elle ne bouge plus ; L = [place, [départ, pose, place, levée], ...] */
const botte=(L,t)=>{let x=L[0];for(let i=1;i<L.length;i++){const [a,b,X,h]=L[i];if(t>=b){x=X;continue}if(t<=a)break;const q=(t-a)/(b-a),s=X<x?1:-.6,z=Sn(PI*q);return[lp(x,X,sm(q)),-(h||9)*z,s*(-.3*z*(1-q)+.14*z*q)]}return[x,0,0]};
/* où sont son corps, sa tête, ses mains, à l'instant t */
function corps(F,t){const p=F.P(t),A=botte(F.av,t),Z=botte(F.ar,t),X=(A[0]+Z[0])/2+3.5*E1+p.px;let sx=0,sa=0;/* le choc le secoue, puis il se raidit */for(const [h,k] of F.chocs||[]){const d=t-h;if(d>=0&&d<.7){const e=Math.exp(-d*6)*k;sx+=Sn(d*46)*2.2*e;sa+=Sn(d*31)*.035*e}}
  const vo=F.vo?F.vo(t):0,bx=p.bx+sx-3*vo,a=p.a+sa-.07*vo,V=(x,y)=>[X+(bx+x*Cs(a)-y*Sn(a))*E1,GY+(-112+p.by+x*Sn(a)+y*Cs(a))*E1];return{p,A,Z,X,bx,a,vo,tete:V(-4,-100),cou:V(0,-72),torse:V(-14,-40),dos:V(29,-74),main:[X+p.hx*E1,GY+p.hy*E1],lan:[X+(p.x-9)*E1,GY+(p.y+40)*E1],mlan:[X+p.x*E1,GY+p.y*E1]}}
function premier(c,F,t,a){if(F.grand)return EA.peint(c,t,a,F.grand);const q=corps(F,t),p=q.p;return PR.premier(c,q.X,GY,a,{s:E1,us:F.us?F.us(t):0,pl:[(q.A[0]-q.X)/E1,q.A[1]+p.yl,q.A[2]+p.rl],pp:[(q.Z[0]-q.X)/E1,q.Z[1]+p.yp,q.Z[2]+p.rp],h2:[p.x+1.2*Sn(a*.8),p.y+1.4*Sn(a*1.25)],h:[p.hx+(p.tr?p.tr*Sn(a*43)*1.5:0),p.hy+.6*Sn(a*1.25)+(p.tr?p.tr*Cs(a*37)*1.2:0)],a:q.a,ra:p.ra-.07*q.vo,bx:q.bx,by:p.by+5*q.vo,vent:p.v,lant:p.lant,bal:p.bal,tr:p.tr,tir:p.tir,clos:p.clos,rx:p.rx,ry:p.ry,flux:p.flux,anneau:SL.traine(c,a,q.X),sansQ:F.sansQ&&F.sansQ(t)})}
/* ---------- le Veilleur ---------- : sa pose au repos, celle du jeu ; un contre lui donne des clés H */
const H0={hx:40,hy:-62,sa:-1.394,q:0,iy:1,cape:0,capeUp:0,vent:1,pr:0,pv:0,lr:0,lv:0,tete:0,dx:0,glow:.3},SAUT=[.27,.36,64];
/* gestes : tap (t le coup), saut (t le passage), tenir (de, t la fin, rel relâché) ; mal : l'instant où il est touché */
function veilleur(c,F,t,a){let ps='idle',o={},dy=0,dx=0,al=1,dome=null,garde=null;const opt=(k,q)=>{ps=k;o=q};const N=K.corpsGarde;
  for(const b of F.beats){if(b.rate)continue;if(b.k==='tap'&&t>b.t-.13&&t<b.t+.5){const u=t-(b.t-.13);opt('block',{k:1,anim:N(Math.min(u,.2),t-b.t>=0?t-b.t:-1)});if(t<b.t+.42)garde=[u,t<b.t+.2?1e3:(.13+.2),t-b.t]}
    if(b.k==='saut'){const u=(t-(b.t-SAUT[0]))/(SAUT[0]+SAUT[1]),v=(t-(b.t-SAUT[0]-.1))/.1;if(u>0&&u<1){dy=-SAUT[2]*Sn(PI*Math.pow(u,.92));const f=Sn(PI*u);opt('idle',{breath:false,anim:{iy:1-.1*f,capeUp:.3*(u<.5?-.3:1)*f+.1,cape:.2*f,vent:2.4,lr:12*f,lv:7*f,pr:5*f,pv:-6*f,q:-.05*Sn(TAU*u)}})}else{const g=v>0&&v<1?Sn(PI*v*.5):t>=b.t+SAUT[1]&&t<b.t+SAUT[1]+.22?1-(t-b.t-SAUT[1])/.22:0;if(g>0)opt('idle',{breath:false,anim:{iy:1-.13*g,capeUp:.1*g}})}}
    if(b.k==='tenir'&&t>b.de&&t<b.t+.22){dome=sm(w(t,b.de,b.de+.16))*(1-sm(w(t,b.t,b.t+.2)));if(t<b.t+.05)opt('hold',{anim:K.corpsDome(t-b.de,b.coups?b.coups.reduce((m,h)=>t>=h?t-h:m,-1):-1,.5*w(t,b.t-.5,b.t))})}}
  const H=F.H&&F.H.find(h=>t>=h.t&&t<h.t+h.d);let l=null;if(H){const p=H.f(t-H.t);dx=p.dx;opt('idle',{breath:false,hand:[p.hx,p.hy],sa:p.sa,L:79,glow:p.glow,anim:{q:p.q,iy:p.iy,cape:p.cape,capeUp:p.capeUp,vent:p.vent,pr:p.pr,pv:p.pv,lr:p.lr,lv:p.lv,tete:p.tete}})}
  if(F.mal){const d=t-F.mal;if(d>=0&&d<.95){dome=null;garde=null;const e=Math.exp(-d*3.2);dx=-44*(1-Math.exp(-d*9))*(1-sm(w(d,.5,.95)));ps='hurt';o={k:sm(1-w(d,.1,.95)),rot:-.2*e}}}
  if(F.chute&&t>F.chute){ps='down';o={}}
  c.save();c.translate(dx,0);c.fillStyle=`rgba(5,4,12,${.44+.24*dy/64})`;c.beginPath();c.ellipse(HX,GY+1,42+12*dy/64,5,0,0,TAU);c.fill();c.translate(0,dy);const r=LB.drawWatcher(c,HX,GY,ps,a,{id:'p',lanternCol:'#ffe066',...o});c.restore();if(r&&r.lx!=null)l=[r.lx+dx,r.ly+dy];
  return{l,dome,garde}}
function defenses(c,F,t,a,v){if(v.garde)K.garde(c,HX,GY,v.garde[0],v.garde[1],{ch:v.garde[2]>=0?v.garde[2]:-1,tm:a,L:v.l});for(const b of F.beats)if(b.k==='tap'&&!b.rate)K.arret(c,GARDE[0],b.y||GARDE[1],t-b.t,{sol:GY+3,seed:3+Math.round(b.t*10)%7});
  if(v.dome>0)K.dome(c,HX,GY,{a:v.dome,t:a,ca:-.5,ch:F.beats.reduce((m,b)=>(b.coups||[]).reduce((m,h)=>t>=h&&t-h<.6?t-h:m,m),-1)});if(F.brise!=null)K.brise(c,HX,GY,RD,(t-F.brise)/LB.DOME_CRUSH,{bleu:1})}
let GU=null;ESP.guide(()=>GU);
/* des morceaux qui s'éteignent sur la dalle */
const rang=(t,a,b)=>t>=a&&t<b;
