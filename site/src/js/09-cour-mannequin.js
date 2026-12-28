/* ---------- le mannequin d'entraînement ----------
   Une quintaine : un poteau dans une vieille meule, une traverse qui pivote, un treuil au pied qui file la corde. Paille, bois, vieux mantelet de Veilleur, masque taillé ; sa lanterne est de bois, elle n'a jamais brûlé.
   Tout est placé par angle autour du poteau (a = lacet + angle de la pièce ; x = -cos a, z = sin a vers nous) : il tourne en gardant son volume, dessiné à plat pièce par pièce.
   M = {y lacet (0 : il regarde le Veilleur), sp vitesse de rotation (rad/s, soulève la cape), lean penché (rad), hy lacet de la tête en plus, hl tête penchée, lu lumière reçue 0 à 1, maigre paille perdue 0 à 1} */
const MANN=(()=>{const {TAU,cl,ez,lp,rn,poly,css,ramp,mx}=LB.vol,{trait,bois,lanterneBois,BO}=COUR_D;
const PA=['#1f1523','#47323b','#7e5d4d','#b48a65','#e2b98a','#fbe2bc'],TI=['#0c1024','#1a2142','#2b3868','#465688','#7888b8','#bcc8ea'],PI_=['#140d21','#2a1b39','#48304f','#785069','#bb8686','#ffdcbf'];
const BR=[88,64],HE=-168,CO=['#2a1920','#6e4e44','#b88a6c'];   /* traverse : longueurs ; hauteur ; corde */
const AX=(a,r)=>[-Math.cos(a)*r,Math.sin(a)*r];
/* lumière d'une pièce tournée vers a : lanterne à gauche (chaude), lune à droite derrière */
const lum=(a,lu)=>{const x=-Math.cos(a),z=Math.sin(a);return .3+.12*z+.3*Math.pow(cl(-x),1.4)*(.55+.45*lu)+.24*Math.pow(cl(x),2.2)};
const chaud=(c,k)=>css(mx(c,'#ffb060',k));
function corde(c,p,w){w=w||2.6;trait(c,p,CO[0],w+1);trait(c,p,CO[1],w);c.save();c.setLineDash([2.4,3.4]);trait(c,p,CO[2],w*.5);c.restore()}
/* la meule et le treuil, qui ne tournent pas ; tr = angle du treuil */
let SOC=null;const K_=()=>Math.max(1,Math.min(4,LB.dpr*1.6));
function meule(c){const r=rn(5),{pave}=HUB_P,N=9,bord=[];c.fillStyle=css(ramp(PI_,.08));c.beginPath();c.ellipse(0,0,52,12,0,0,TAU);c.fill();c.fillRect(-52,-15,104,15);
  for(let i=0;i<N;i++){const a=Math.PI*(i+.03)/N,b=Math.PI*(i+.97)/N,m=(a+b)/2;pave(c,(u,v)=>{const t=lp(a,b,u);return[-Math.cos(t)*52,Math.sin(t)*12-15*v]},Math.max(4,104*Math.abs(Math.cos(a)-Math.cos(b))/2),15,.24+.3*cl(-Math.cos(m)*.6)+.26*cl(-Math.cos(m)+.35)+(r()-.5)*.08,r,1,PI_,.62)}
  const el=(rx,ry,y,v,dx)=>{c.fillStyle=css(ramp(PI_,v));c.beginPath();c.ellipse(dx||0,y,rx,ry,0,0,TAU);c.fill()};el(52,12,-15,.62);el(50.4,11.4,-14.7,.46);
  {const g=c.createLinearGradient(-50,0,50,0);g.addColorStop(0,css(ramp(PI_,.4)));g.addColorStop(1,css(ramp(PI_,.66)));c.fillStyle=g;c.beginPath();c.ellipse(0,-14.9,49,10.8,0,0,TAU);c.fill()}
  c.save();c.beginPath();c.ellipse(0,-14.9,49,10.8,0,0,TAU);c.clip();/* méplats, grain, rayons */for(let i=0;i<46;i++){const a=r()*TAU,d=Math.sqrt(r())*46,x=Math.cos(a)*d,y=-15+Math.sin(a)*d*.22,l=2+6*r();c.fillStyle=css(ramp(PI_,.5+.12*x/50+(r()<.5?-.09:.09)),.55);c.beginPath();c.ellipse(x,y,l,l*.24,0,0,TAU);c.fill()}
  for(let i=0;i<18;i++){const a=i/18*TAU+.1+(r()-.5)*.04,p=(d,e)=>[Math.cos(a+e)*d,-15+Math.sin(a+e)*d*.222],d1=45+3*r();poly(c,[p(16,0),p(d1,.1),p(d1,.155),p(16,.05)],css(ramp(PI_,.2),.8));poly(c,[p(16,.05),p(d1,.155),p(d1,.185),p(16,.07)],css(ramp(PI_,.8),.4))}
  for(let i=0;i<70;i++){const a=r()*TAU,d=Math.sqrt(r())*48;c.fillStyle=r()<.6?'rgba(18,8,30,.4)':'rgba(255,222,196,.35)';c.fillRect(Math.cos(a)*d,-15+Math.sin(a)*d*.22,.9,.6)}c.restore();
  /* l'œillard */el(15,3.6,-15,.7,.5);el(13.6,3.1,-14.8,.1);
  /* un éclat parti sur l'arête, une fêlure qui descend */poly(c,[[17,-4.6],[25,-5.6],[23,-2.6],[19,-1.6]],css(ramp(PI_,.3)));poly(c,[[17,-4.6],[25,-5.6],[24,-6.6],[18,-6]],css(ramp(PI_,.72)));
  for(let i=0;i<=22;i++){const a=-2.5+i*.125;bord.push([Math.cos(a)*51.6,-15+Math.sin(a)*11.8])}HUB_P.fil(c,bord,[255,214,182],.85,1.1,9);const dev=[];for(let i=0;i<=14;i++){const a=.15+i*.17;dev.push([Math.cos(a)*51.6,-15+Math.sin(a)*11.9])}HUB_P.fil(c,dev,[255,206,160],.6,.8,13)}
function socle(c,x,y,tr){c.save();c.translate(x,y);c.fillStyle='rgba(16,7,28,.55)';c.beginPath();c.ellipse(0,6,62,14,0,0,TAU);c.fill();
  /* une vieille meule : son chant en pierres cintrées, son dessus usé en rond, ses rayons creusés au ciseau, l'œillard d'où sort le poteau */
  if(!SOC||SOC.k!==K_())SOC={k:K_(),e:LB.cacheLayer(116,46,q=>{q.translate(58,29);meule(q)},{k:K_(),jet:true})};c.drawImage(SOC.e,-58,-29,116,46);
  /* treuil : deux joues, un tambour où la corde s'enroule, une manivelle */
  const tx=32,ty=-29;bois(c,[[tx+10,ty-10],[tx+15,ty-10],[tx+17,-14],[tx+9,-14]],.24,7,3);c.fillStyle=CO[0];c.fillRect(tx-11,ty-8,22,16);for(let i=0;i<7;i++){c.strokeStyle=i%2?CO[1]:'#8f6955';c.lineWidth=2.6;c.beginPath();c.moveTo(tx-9+i*3,ty-7.4);c.quadraticCurveTo(tx-7.4+i*3,ty,tx-9+i*3,ty+7.4);c.stroke()}
  bois(c,[[tx-16,ty-11],[tx-10,ty-11],[tx-9,-12],[tx-18,-12]],.4,8,3);trait(c,[[tx-16,ty-11],[tx-18,-12]],css(ramp(BO,.66)),1);c.fillStyle='#1c1320';c.beginPath();c.arc(tx-13,ty,3.6,0,TAU);c.fill();const m=[tx-13+Math.cos(tr)*9,ty+Math.sin(tr)*9];trait(c,[[tx-13,ty],m],'#33232f',3.4);trait(c,[m,[m[0]-7,m[1]+1]],css(ramp(BO,.55)),3.6);
  c.restore()}
/* la petite lanterne posée sur la meule et les entailles du poteau : le seul clin d'œil. h : hauteurs, de plus en plus serrées, comme on grandit */
const ENT=[43,56,67,76.500,84,90];
function poteau(c,lu){const w=8.500;bois(c,[[-w,-150],[w,-150],[w+1,-12],[-w-1,-12]],.34,13,7);poly(c,[[3,-150],[w,-150],[w+1,-12],[4,-12]],css(ramp(BO,.12),.6));poly(c,[[w-2,-150],[w,-150],[w+1,-12],[w-1,-12]],'rgba(255,214,182,.55)');poly(c,[[-w,-150],[-w+2.400,-150],[-w+1.600,-12],[-w-1,-12]],css(mx(ramp(BO,.72),'#ffb060',.3*lu)));
  poly(c,[[-w-2.500,-24],[w+2.500,-24],[w+3,-15],[-w-3,-15]],'#1c1320');trait(c,[[-w-2.500,-24],[w+2.500,-24]],'rgba(255,214,182,.7)',1);
  ENT.forEach((h,i)=>{const y=-h,l=9+(i%2)*1.500;poly(c,[[-w-.8,y-1.900],[-w+l,y-.5],[-w+l,y+.6],[-w-.8,y+1.900]],'#140c10');trait(c,[[-w-.6,y+2.200],[-w+l-1,y+1.100]],css(mx('#d9a985','#ffe9cb',lu)),1.100)})}
/* corps : profil de la botte de paille */
const PR=[[-186,8],[-178,18],[-164,27],[-146,25],[-130,18.500],[-122,21],[-104,33]],prof=y=>{let i=0;while(i<PR.length-2&&y>PR[i+1][0])i++;const a=PR[i],b=PR[i+1];return lp(a[1],b[1],ez(cl((y-a[0])/(b[0]-a[0]))))};
function paille(c,M){const mg=M.maigre||0,kr=1-.22*mg;c.fillStyle=css(ramp(PA,.24+.05*M.lu));c.beginPath();for(let i=0;i<=16;i++){const y=lp(-186,-106,i/16);i?c.lineTo(-prof(y)*kr,y):c.moveTo(-prof(y)*kr,y)}for(let i=16;i>=0;i--){const y=lp(-186,-106,i/16);c.lineTo(prof(y)*kr,y)}c.closePath();c.fill();c.lineCap='round';
  const r=rn(17);for(let i=0;i<120;i++){const th=r()*TAU,y0=-186+r()*50,ln=26+r()*36,k=r(),a=M.y+th,z=Math.sin(a);if(z<-.15||r()<mg*.3)continue;const y1=Math.min(-98-r()*8,y0+ln),x=y=>-Math.cos(a+(y-y0)*.003)*prof(y)*kr*(1.02);
    c.strokeStyle=css(mx(ramp(PA,lum(a,M.lu)+.28*(k-.35)),'#ff9a50',.12*M.lu*cl(Math.cos(a))));c.lineWidth=1.1+k*1.5;c.beginPath();c.moveTo(x(y0),y0);c.quadraticCurveTo(x((y0+y1)/2),(y0+y1)/2,x(y1)*(y1>-112?1.06:1),y1);c.stroke()}
  for(const y of[-128.5,-126]){c.strokeStyle=y<-127?CO[0]:CO[1];c.lineWidth=3;c.beginPath();c.ellipse(0,y,18.500*kr+1,4,0,0,Math.PI);c.stroke()}c.strokeStyle=CO[2];c.lineWidth=1;c.setLineDash([2.500,3]);c.beginPath();c.ellipse(0,-126,18.500*kr+1,4,0,.1,Math.PI-.1);c.stroke();c.setLineDash([])}
/* le point faible : une pièce de feutre rouge cousue sur la paille, cachée sous le manteau */
function piece(c,M){if(!M.cible)return;const a=M.y,z=Math.sin(a);if(z<.1)return;const k=.55+.3*M.lu,R=['#2c0f18','#5e1f26','#96352c','#cc6038','#f0a860'];c.save();c.translate(-Math.cos(a)*22,-147);c.scale(.35+.65*z,1);
  const e=(r,col)=>{c.fillStyle=col;c.beginPath();for(let i=0;i<=18;i++){const b=i/18*TAU,q=r*(1+.05*Math.sin(i*2.4+r));i?c.lineTo(Math.cos(b)*q,Math.sin(b)*q):c.moveTo(Math.cos(b)*q,Math.sin(b)*q)}c.fill()};
  e(17,R[0]);e(15.500,css(ramp(R,k-.12)));e(10.500,css(mx('#c9a05a','#ffe0a0',.5*M.lu)));e(7,css(ramp(R,k)));e(3,'#ffe9b0');
  c.strokeStyle='#f0d3a0';c.lineWidth=1.300;for(let i=0;i<10;i++){const b=i/10*TAU+.2;c.beginPath();c.moveTo(Math.cos(b)*13.300,Math.sin(b)*13.300);c.lineTo(Math.cos(b)*18,Math.sin(b)*18);c.stroke()}c.restore()}
/* mantelet et cape : lés cousus côte à côte ; chaque lé pend, ou s'ouvre quand il tourne. av : les lés devant le corps */
const NL=17,A0=.98,A1=TAU-.98;
function cape(c,M,av,t){const sp=Math.abs(M.sp||0),op=cl(sp/11),r=rn(29),bas=[],tr=[];for(let i=0;i<=NL;i++){bas.push(r());tr.push(r())}
  const cs=M.clos||0,a0=lp(A0+.22*(M.ou||0),.05,cs),pt=(i,v)=>{const th=lp(a0,TAU-a0,i/NL),L=lp(66,112,ez(cl(Math.min(i,NL-i)/3.2+cs*.8)))*(.93+.1*bas[i]),al=lp(.13+.05*Math.sin(t*1.5+i*.8),.98+.09*Math.sin(t*17+i*1.7),op)*(.75+.34*v*op),R=lp(9,29,cl(v*4.500))+(v>.22?Math.sin(al)*L*(v-.22):0)+(i%2?1.800:-1.200)*v*(1-op*.4),h=-186+(v<.22?Math.pow(v/.22,1.500)*22:22+Math.cos(al)*L*(v-.22)),a=M.y+th-(M.sp||0)*.055*v*v;return[-Math.cos(a)*R,h+Math.sin(a)*R*.17,Math.sin(a),a]};
  const S=[];for(let i=0;i<NL;i++){const z=pt(i+.5|0,.6)[2]+pt(i+1,.6)[2];if((z>0)===av)S.push([z,i])}S.sort((a,b)=>a[0]-b[0]);
  for(const [z,i] of S){const V=[0,.1,.22,.45,.7,1],g=V.map(v=>pt(i,v)),d=V.map(v=>pt(i+1,v)),a=(g[3][3]+d[3][3])/2,ded=z<0,pl=i%2?.07:-.06,k=(ded?.06:lum(a,M.lu)*.86-.06)+pl;const G=g[5],D=d[5],m=[(G[0]+D[0])/2,(G[1]+D[1])/2-(tr[i]>.62?13:tr[i]>.3?-5:3)];
    c.fillStyle=css(ramp(TI,k));c.beginPath();c.moveTo(g[0][0],g[0][1]);for(let j=1;j<6;j++)c.lineTo(g[j][0],g[j][1]);c.lineTo(m[0],m[1]);c.lineTo(D[0],D[1]);for(let j=4;j>=0;j--)c.lineTo(d[j][0],d[j][1]);c.closePath();c.fill();c.strokeStyle=css(ramp(TI,k));c.lineWidth=.8;c.stroke();
    if(!ded){/* pli : un pan plus clair d'un seul côté, puis l'usure */
      poly(c,[g[2],[lp(g[3][0],d[3][0],.42),g[3][1]],[lp(g[5][0],m[0],.7),lp(g[5][1],m[1],.7)],g[5],g[4],g[3]],css(ramp(TI,k+.13),.75));if(tr[i]>.72)poly(c,[[lp(g[3][0],d[3][0],.3),lp(g[3][1],g[4][1],.3)],[lp(g[3][0],d[3][0],.85),lp(g[3][1],g[4][1],.36)],[lp(g[4][0],d[4][0],.8),g[4][1]],[lp(g[4][0],d[4][0],.28),lp(g[3][1],g[4][1],.92)]],css(mx(ramp(TI,k+.05),'#7a6a70',.4)));
      /* reste du galon doré, usé */
      if(tr[i]<.6)trait(c,[[lp(G[0],m[0],.06),lp(G[1],m[1],.06)-2.500],[lp(G[0],m[0],.94),lp(G[1],m[1],.94)-2.500]],css(mx('#6c4d42','#c8946a',cl(k*1.4))),1.700)}}
  if(av){/* bord du mantelet sur les épaules */c.lineCap='round';for(let i=0;i<NL;i++){const p=pt(i,.27),q=pt(i+1,.27);if(p[2]+q[2]<0)continue;trait(c,[[p[0],p[1]+3],[q[0],q[1]+3]],css(ramp(TI,.1),.8),2.400);trait(c,[[p[0],p[1]],[q[0],q[1]]],css(mx('#5e4440','#c8946a',cl(lum(p[3],M.lu)))),1.500)}}}
/* un bras de la traverse, et ce qu'il porte ; rend le bout */
const bout=(M,s)=>{const a=M.y+(s?Math.PI:0),R=BR[s],z=Math.sin(a);return[-Math.cos(a)*R,HE+z*12,z,a]};
function bras(c,M,s,t){const b=bout(M,s),a=b[3],e=4.600,z=1+.14*b[2],n=Math.abs(Math.cos(a)),k=.3+.2*lum(a+(s?0:0),M.lu)+(s?0:.1);const x0=-Math.cos(a)*14,y0=HE+b[2]*2;
  if(n>.12){const p=[[x0,y0-e],[b[0],b[1]-e*z],[b[0],b[1]+e*z],[x0,y0+e]];bois(c,p,k,s?3:4,4,BR[s]-14);trait(c,[p[0],p[1]],b[0]>0?'rgba(255,214,182,.75)':css(mx(ramp(BO,.8),'#ffc070',.4*M.lu)),1.100)}
  /* bout scié : on voit ses cernes quand il vient vers nous */
  const w=e*z*(.35+.75*Math.abs(b[2]));c.fillStyle=css(ramp(BO,.62));c.beginPath();c.ellipse(b[0],b[1],b[2]>0?w:w*.5,e*z,0,0,TAU);c.fill();if(b[2]>.25){c.strokeStyle=css(ramp(BO,.36));c.lineWidth=1;c.beginPath();c.ellipse(b[0],b[1],w*.55,e*z*.55,0,0,TAU);c.stroke()}
  const lx=lp(x0,b[0],.86),ly=lp(y0,b[1],.86);trait(c,[[lx,ly-e*z-.8],[lx,ly+e*z+.8]],'#1c1320',3.200);
  if(s){const g=(M.sp||0)*.07+.05*Math.sin(t*1.300)+(M.bal||0);c.save();c.translate(lx,ly+4);c.rotate(-g*Math.sign(b[0]||1));trait(c,[[0,0],[0,9]],'#2a1c2c',2);lanterneBois(c,0,8,.95*z,0,.36+.26*lum(a,M.lu));c.restore()}
  else{c.strokeStyle='#2a1c2c';c.lineWidth=2.400;c.beginPath();c.arc(b[0],b[1]+e*z+3.400,3.400,0,TAU);c.stroke()}
  return b}
/* la corde du sac est nouée à son cou : une boucle lâche sous la capuche, qui glisse quand il tourne ; le nœud reste du côté de la poulie et suit chaque balancement */
const COL=[-17,-174],noeudM=M=>[COL[0]+1.4*Math.cos(M.y),COL[1]+1.2*Math.sin(M.y)-(M.hl||0)*9];
function collier(c,M){const h=(M.hl||0)*.6,N=noeudM(M),n=14,P=[];for(let i=0;i<=n;i++){const a=Math.PI*i/n,x=-Math.cos(a)*18,y=Math.sin(a)*6.5;P.push([x*Math.cos(h)-y*Math.sin(h),COL[1]+x*Math.sin(h)+y*Math.cos(h)])}P[0]=N;
  corde(c,P.map(p=>[p[0]+.6,p[1]+2.4]),1.2);corde(c,P,2.8);
  /* le nœud : deux tours serrés et un bout qui pend, chassé par la rotation */
  const v=Math.max(-1,Math.min(1,(M.sp||0)/9));corde(c,[[N[0]+1,N[1]+1],[N[0]-1-5*Math.abs(v),N[1]+8-2*Math.abs(v)],[N[0]-2-11*Math.abs(v),N[1]+15-7*Math.abs(v)]],1.6);
  c.save();c.translate(N[0],N[1]);c.rotate(.5+h);for(const [col,q] of[[CO[0],1.2],[CO[1],0]]){c.fillStyle=col;c.beginPath();c.ellipse(0,0,4.6+q,3.8+q,0,0,TAU);c.fill()}for(const x of[-1.6,1.5])trait(c,[[x-.8,-3],[x+.8,3]],CO[2],1.2);c.restore()}
/* tête : capuche du vieux mantelet, masque de bois à fente en T, sans lumière */
function tete(c,M,t){const a=M.y+(M.hy||0),C=-Math.cos(a),z=Math.sin(a),lu=M.lu;c.save();c.translate(0,-184);c.rotate(M.hl||0);
  /* sac de paille et capuche : pointe rabattue à l'opposé du visage */
  const px=-C*15,k0=lum(Math.PI/2,lu)*.8;const H=new Path2D(),d=px<0?-1:1,q0=Math.abs(px);H.moveTo(-19*d,4);H.bezierCurveTo(-27*d,-14,-22*d,-40,(-3+q0*.2)*d,-43);H.bezierCurveTo((4+q0*.5)*d,-45,(q0*1.200+6)*d,-43,(q0*.9+13)*d,-32);H.bezierCurveTo((22+q0*.35)*d,-27,26*d,-10,19*d,4);H.quadraticCurveTo(0,11,-19*d,4);H.closePath();c.fillStyle=css(ramp(TI,k0));c.fill(H);c.save();c.clip(H);
  poly(c,[[8,-46],[34,-46],[34,14],[14,14],[17,-14]],css(ramp(TI,k0-.2)));poly(c,[[-30,-46],[-8,-46],[-17,-22],[-15,14],[-30,14]],css(mx(ramp(TI,k0+.2),'#ffb060',.16*lu)));poly(c,[[21,-40],[34,-40],[34,10],[21.500,8],[24,-12]],css(ramp(TI,.86),.85));for(let i=0;i<4;i++){c.strokeStyle=css(ramp(TI,k0+(i%2?.12:-.14)),.8);c.lineWidth=1.600;c.beginPath();c.moveTo(px*1.300+i*2,-37);c.quadraticCurveTo(-12+i*9+px*.4,-30,-16+i*10+px*.3,2);c.stroke()}
  /* reprise cousue, visible de dos */
  if(z<.1){const q=C*-8;poly(c,[[q-6,-26],[q+6,-27],[q+7,-14],[q-5,-13]],css(mx(ramp(TI,k0),'#6d5a5c',.5)));c.setLineDash([2,2]);trait(c,[[q-6,-26],[q+6,-27],[q+7,-14],[q-5,-13],[q-6,-26]],css(PA[3]),.9);c.setLineDash([])}c.restore();
  if(z>-.3){const f=Math.sqrt(Math.max(.02,1-C*C*.72))*cl((z+.3)*2.200),cx=C*9.500;c.save();c.translate(cx,-17);c.scale(f,1);
    c.fillStyle='#07081a';c.beginPath();c.ellipse(0,0,18.500,22.500,0,0,TAU);c.fill();c.save();c.beginPath();c.ellipse(C*2,1,15.500,19.500,0,0,TAU);c.clip();
    const v=.42+.14*lu;for(let i=0;i<4;i++){const x=-16+i*8.200;bois(c,[[x+.4,-21],[x+7.800,-21],[x+7.800,22],[x+.4,22]],v+[.12,.02,-.05,-.17][i],30+i,3)}
    poly(c,[[-10.500,-8.500],[10.500,-8.500],[10,-2.600],[3,-2.600],[2.200,13],[-2.200,13],[-3,-2.600],[-10,-2.600]],'#0a0810');trait(c,[[-10,-2.200],[-3.200,-2.200],[-2.400,13.300],[2.300,13.300]],css(mx(ramp(BO,.8),'#ffd9a0',.4*lu)),1);if(M.oeil>0){c.globalAlpha=M.oeil;poly(c,[[-9.500,-7.500],[9.500,-7.500],[9,-3.500],[2.300,-3.500],[1.600,12],[-1.600,12],[-2.300,-3.500],[-9,-3.500]],'#ffdf8c');c.globalAlpha=1}
    trait(c,[[7,-20],[5.500,-13],[8,-9]],'#140c10',1.200);c.restore();c.strokeStyle=css(mx('#5e4440','#c8946a',.6+.3*lu));c.lineWidth=2;c.beginPath();c.ellipse(0,0,18.500,22.500,0,0,TAU);c.stroke();c.restore()}
  /* paille qui sort du col */
  const r=rn(8);for(let i=0;i<13;i++){const b=r()*TAU+M.y,x=-Math.cos(b)*15;if(Math.sin(b)<-.1)continue;trait(c,[[x,2],[x*1.400+(r()-.5)*5,9+r()*7]],css(ramp(PA,.4+r()*.35)),1.500)}c.restore()}
/* boule de cuir bourrée de paille, r rayon, a rotation, v clarté */
function boule(c,x,y,r,a,v){v=v==null?.5:v;const R=['#1a101b','#3c2229','#6b3f3a','#9c654e','#cf9877','#f2cfab'];c.save();c.translate(x,y);c.fillStyle=css(ramp(R,v*.5));c.beginPath();c.arc(0,0,r,0,TAU);c.fill();c.save();c.clip();c.fillStyle=css(ramp(R,v));c.beginPath();c.arc(-r*.2,-r*.24,r*.92,0,TAU);c.fill();c.fillStyle=css(ramp(R,v+.2));c.beginPath();c.arc(-r*.34,-r*.4,r*.52,0,TAU);c.fill();
  c.rotate(a);c.strokeStyle=css(ramp(R,v*.3));c.lineWidth=Math.max(1,r*.1);for(const s of[-1,1]){c.beginPath();c.ellipse(s*r*.95,0,r*.75,r*1.050,0,0,TAU);c.stroke()}c.strokeStyle=css(ramp(R,v+.36));c.lineWidth=Math.max(.7,r*.07);for(const s of[-1,1])for(let i=-2;i<=2;i++){const q=i*.34,X=s*(r*.95-r*.75*Math.cos(q)),Y=r*1.050*Math.sin(q);c.beginPath();c.moveTo(X-r*.1,Y);c.lineTo(X+r*.1,Y+r*.03);c.stroke()}c.restore();
  c.strokeStyle='rgba(255,214,182,.7)';c.lineWidth=Math.max(1,r*.09);c.beginPath();c.arc(0,0,r*.95,-.9,.75);c.stroke();c.restore()}
/* tout le mannequin, pieds en (x, y) ; rend le bout du bras à la corde et la tête, dans le repère de la cour */
function dessine(c,x,y,M,t){socle(c,x,y,M.tr||0);const fl=M.lean||0;c.save();c.translate(x,y-14);c.rotate(fl);c.translate(0,14);poteau(c,M.lu);const A=bout(M,0),B=bout(M,1);
  cape(c,M,false,t);if(A[2]<0)bras(c,M,0,t);if(B[2]<0)bras(c,M,1,t);paille(c,M);piece(c,M);cape(c,M,true,t);if(A[2]>=0)bras(c,M,0,t);if(B[2]>=0)bras(c,M,1,t);collier(c,M);tete(c,M,t);c.restore();
  const C=Math.cos(fl),S=Math.sin(fl),W=(px,py)=>[x+px*C-(py+14)*S,y-14+px*S+(py+14)*C];return{A:W(A[0],A[1]+11),z:A[2],tete:W(0,-201),torse:W(0,-150),tr:[x+32,y-37]}}
/* où le nœud se trouve dans la cour, pieds en (x, y) */
const noeud=(x,y,M)=>{const N=noeudM(M),C=Math.cos(M.lean||0),S=Math.sin(M.lean||0);return[x+N[0]*C-(N[1]+14)*S,y-14+N[0]*S+(N[1]+14)*C]};
return{dessine,noeud,boule,corde,bout,HE,PA,ENT}})();
