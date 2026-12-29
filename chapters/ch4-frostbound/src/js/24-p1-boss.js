/* ---------- BR4 : les Frères de givre (planche docs/planches/c4-p1-da.html) ----------
   Vrai volume en 2.5D dessinée : tout tourne autour d'un axe vertical (robe à plis, pèlerine, capuche, cordon, cristaux), chaque pièce selon sa distance à l'axe ;
   l'une passe devant l'autre, donc le demi-tour n'écrase ni ne retourne jamais le dessin. Gestes : POSE (main proche hn, main de la lanterne hf), coude calculé (ik), toujours plié. */
const SH_N=[-18,-102],SH_F=[8,-106],UA=26,FA=28;
const POSE={rest:{hn:[-22,-62],hf:[-13,-64],palm:'hold'},lift:{hn:[-50,-94],hf:[-42,-96],palm:'hold'},down:{hn:[-52,-46],hf:[-13,-64],palm:'down'},genou:{hn:[-34,-52],hf:[-17,-84],palm:'down'}};
const mixPose=(a,b,u)=>({hn:L2(a.hn,b.hn,u),hf:L2(a.hf,b.hf,u),palm:u>.35?b.palm:a.palm});
function ik(S,Hd){let d=[Hd[0]-S[0],Hd[1]-S[1]],l=Math.hypot(d[0],d[1])||1;const mx=UA+FA-1.5;let H=Hd;if(l>mx){H=[S[0]+d[0]/l*mx,S[1]+d[1]/l*mx];l=mx}
  const ca=cl((UA*UA+l*l-FA*FA)/(2*UA*l),-1,1),al=Math.acos(ca),a0=Math.atan2(H[1]-S[1],H[0]-S[0]);
  const e1=[S[0]+Math.cos(a0+al)*UA,S[1]+Math.sin(a0+al)*UA],e2=[S[0]+Math.cos(a0-al)*UA,S[1]+Math.sin(a0-al)*UA];
  return{E:e1[1]>e2[1]?e1:e2,H}}
const BR4=(()=>{
const {R,T,TAU,cl,lp,poly,ramp,ligne,brise,cristal}=K4,sin=Math.sin,cos=Math.cos,HP=Math.PI/2;
const TH0=-1.02,TOUR=TAU+2*TH0;                                  /* trois quarts gauche ; demi-tour par le dos jusqu'au trois quarts droit */
/* tons : clarté × chaleur de la lanterne, calculés une fois */
const lut=(rr,w)=>{const a=[];for(let h=0;h<6;h++)for(let i=0;i<28;i++){const m=ramp(rr,i/27),q=h/5*w*(.75+.6*i/27);a.push('rgb('+[m[0]+(246-m[0])*Math.min(1,q),m[1]+(160-m[1])*Math.min(1,q),m[2]+(78-m[2])*Math.min(1,q*.85)].map(Math.round).join(',')+')')}return(v,h)=>a[Math.max(0,Math.min(5,Math.round((h||0)*5)))*28+Math.max(0,Math.min(27,Math.round(v*27)))]};
const CAPE_=['#071022','#12253f','#24456a','#47779b','#8dbdd0','#eef8ee'];
/* cinq hommes, pas cinq copies (b.i, le rang du Frère) : la laine de chacun a passé autrement, et chacun a sa carrure. Seul le dessin change : ni leur place, ni leur main, ni leur lanterne.
   teinte de l'étoffe et sa part, carrure de la robe, longueur de la pèlerine, capuche [largeur, hauteur, penchée], barbe de glace */
const PORT=[{t:null,l:1,p:0,c:[1,1,0]},{t:[92,100,112],k:.2,l:.88,p:9,c:[.9,1.1,-.02]},{t:[48,92,106],k:.17,l:1.12,p:-5,c:[1.1,.95,.03]},{t:[78,84,122],k:.17,l:1.05,p:5,c:[1.02,.96,.11],barbe:1},{t:[104,140,158],k:.12,l:.95,p:-3,c:[.96,1.06,-.06]}];
/* la teinte tient dans les tons moyens : l'ombre et le givre restent ceux du chapitre */
const teint=(rr,P)=>!P.t?rr:rr.map((h,j)=>{const q=P.k*Math.sin(Math.PI*(j+.6)/rr.length),m=[1,3,5].map(o=>parseInt(h.substr(o,2),16)),g=(m[0]+m[1]+m[2])/(P.t[0]+P.t[1]+P.t[2]);return'#'+m.map((x,o)=>Math.max(0,Math.min(255,Math.round(x+(P.t[o]*g*1.04-x)*Math.min(1,q*1.9)))).toString(16).padStart(2,'0')).join('')});
const TON_=PORT.map(P=>[lut(teint(R.robe,P),.5),lut(teint(CAPE_,P),.5)]);let [RB,RC]=TON_[0];
const GL=lut(R.glace,.35),PE=lut(['#16283c','#38566e','#6d8fa3','#a5c3cc','#e0eee8'],.55);
/* leur neige (LB.matiere.enneige), cuite : l'épaule une fois par côté ; le crâne tous les seizièmes de tour, et la pointe suit entre deux par un léger biais */
const NEI=(()=>{const Q={},N=8,garde=(n,w,h,f)=>{const k=Math.min(3,LB.dpr*1.25),q=n+k;return Q[q]||(Q[q]=LB.cacheLayer(w,h,f,{k}))},E_=(...a)=>LB.matiere.enneige(...a),
  q2=(a,m,b)=>[.3,.65,1].map(t=>[(1-t)*(1-t)*a[0]+2*t*(1-t)*m[0]+t*t*b[0],(1-t)*(1-t)*a[1]+2*t*(1-t)*m[1]+t*t*b[1]]);
  /* le dessus de la capuche, de gauche à droite : mêmes points que capuche() */
  const dessus=S=>{const g=[-13-S*3,-155],p=[-S*13,-171],d=[13-S*3,-154],L=S<-.25?[[-14,-149],g]:S>.25?[[p[0]-1.5,-165]]:[[-19,-146],g];
    if(S<=.25)L.push(...q2(g,[lp(g[0],p[0],.5)-1,-166],p));else L.push(p);S<-.25?L.push(...q2(p,[p[0]+7,-167],[-S*25,-157])):L.push(...q2(p,S>.25?[lp(p[0],d[0],.6)+2,-164.5]:[d[0]*.6,-168],d));if(S<=.25&&S>=-.25)L.push([19,-146]);return L};
  return{epaule:sd=>garde('e'+sd,44,40,c=>{c.translate(22,28);E_(c,sd>0?[[-13,-13],[-7,-14.5],[0,-12],[5,-5],[8,3]]:[[-8,3],[-5,-5],[0,-12],[7,-14.5],[13,-13]],{h:4.6,lap:7,fin:5,pente:[.3,.85],mur:sd>0?[1,0]:[0,1],v:sd>0?0:-.16,cote:1,coule:1,givre:.6,sd:sd>0?14:23})}),
  crane(c,S){const b=Math.round(S*N),S0=b/N,k=(S-S0)*13/22;c.save();c.transform(1,0,k,1,k*147,0);c.drawImage(garde('c'+b,76,52,g=>{g.translate(38,182);E_(g,dessus(S0),{h:2.3,lap:13,fin:S0>.25?6:12,pente:[.08,.5],tas:[[-S0*13,4.5,-.55]],cote:1,coule:2,givre:.6,sd:31})}),-38,-182,76,52);c.restore()},
  /* le givre pris dans l'ourlet de la capuche, plus épais en haut : cuit par quarante-huitième de tour */
  ourlet(c,th,ox){const b=Math.round(th/TAU*48),t=b/48*TAU,C=cos(t),X=16.5*sin(t),vis=cl((C+.35)/.5),rx=(3.6+13.4*Math.max(0,C))*vis+1.2;c.drawImage(garde('o'+b,60,56,g=>{g.translate(30-X,162);E_(g,Array.from({length:13},(_,i)=>{const a=-2.95+i*.225;return[X+(rx+1.6)*cos(a),-127+20.6*sin(a)]}),{h:3.6,lap:2.6,fin:9,pente:[-.1,.5],cote:1,coule:0,givre:.25,sd:37})}),ox-30,-162,60,56)}}})();
/* éclairement d'une face tournée de a (gauche -, droite +) : lune derrière à droite, rebond froid à gauche */
const lum=a=>.17+.18*Math.max(0,-sin(a))+.62*Math.pow(Math.max(0,sin(a)-.12)/.88,1.7)+.08*cos(a);
/* solide drapé : profil (y, rayon) du haut vers le bas, n plis, th rotation ; hem(k) allonge et décale le bas ; ton(a) */
function drape(c,th,n,Y,Ra,pli,onde,hem,ton,W,arete){const st=TAU/n,m=Y.length,L=[];for(let k=0;k<n;k++){let a=th+k*st+.16*sin(k*5.3);a-=TAU*Math.round(a/TAU);if(Math.abs(a)<HP+st*.55)L.push([Math.max(-HP,Math.min(HP,a)),k])}L.sort((p,q)=>p[0]-q[0]);
  const pt=(a,j,f,k)=>{const u=j/(m-1),r=Ra[j]*(1+f*pli*(.25+u)),h=j===m-1?hem(k,f):0;return[r*sin(a)+onde(a,u),Y[j]+cos(a)*Ra[j]*.13*u+h]};
  const N=L.length,V=[],P=[];for(let i=0;i<=N;i++){const a=i===0?-HP:i<N?(L[i-1][0]+L[i][0])/2:HP,k=i<N?L[i][1]:L[N-1][1]+1;V.push(Y.map((_,j)=>pt(a,j,-1,k)))}for(let i=0;i<N;i++)P.push(Y.map((_,j)=>pt(L[i][0],j,1,L[i][1])));
  const cote=(p,rev)=>{const m=p.length;if(!rev){for(let j=1;j<m-1;j++){const a=p[j],b=p[j+1];j===m-2?c.quadraticCurveTo(a[0],a[1],b[0],b[1]):c.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}}else for(let j=m-2;j>0;j--){const a=p[j],b=p[j-1];j===1?c.quadraticCurveTo(a[0],a[1],b[0],b[1]):c.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}};
  const face=(A,B)=>{c.beginPath();c.moveTo(A[0][0],A[0][1]);cote(A);c.lineTo(B[m-1][0],B[m-1][1]);cote(B,1);c.closePath()};
  /* dessous sombre entre les pointes du bas */
  c.fillStyle=ton(-9,0);c.beginPath();c.moveTo(V[0][m-2][0]+4,V[0][m-2][1]);c.lineTo(V[0][m-1][0]+6,Y[m-1]+2);c.lineTo(V[N][m-1][0]-6,Y[m-1]+2);c.lineTo(V[N][m-2][0]-4,V[N][m-2][1]);c.fill();
  for(let i=0;i<N;i++){const a=L[i][0],w=W*Math.max(0,cl(.05-sin(a)*1.1));face(V[i],P[i]);c.fillStyle=ton(a-.55,w);c.fill();face(P[i],V[i+1]);c.fillStyle=ton(a+.6,0);c.fill()}
  if(arete){c.lineCap='round';for(let i=0;i<N;i++){const a=L[i][0];if(a>-.1){c.strokeStyle=ton(1.45,0);c.globalAlpha=.25+.6*Math.max(0,sin(a));c.lineWidth=1;c.beginPath();c.moveTo(P[i][0][0],P[i][0][1]);cote(P[i]);c.stroke()}}c.globalAlpha=1}
  return{V,P,N,trace(p){c.beginPath();c.moveTo(p[0][0],p[0][1]);cote(p)}}}
/* cristaux : azimut depuis la face, hauteur, distance à l'axe, longueur, largeur, relevé (rad) ; un port par Frère */
const CX=[[[2.5,-104,20,34,5.4,.55],[3.3,-112,14,40,5.8,.2],[3.9,-96,22,28,4.8,.75],[2.9,-84,23,24,4.4,1.05],[3.7,-74,22,17,3.6,1.25],[2.1,-92,22,19,3.6,.9]],
  [[3.1,-110,16,46,6,.12],[2.4,-98,22,26,4.6,.7],[3.8,-100,21,30,5,.6],[3.4,-82,23,20,4,1.1]],
  [[2.7,-108,18,30,5,.4],[3.5,-106,19,36,5.6,.5],[4.1,-88,22,22,4.2,.95],[2.3,-86,22,28,4.8,.95],[3.1,-66,21,18,3.8,1.3],[3.2,-114,10,26,4.4,.05]],
  [[2.6,-112,15,42,5.8,.3],[3.6,-94,22,36,5.4,.85],[4,-108,19,26,4.6,.6],[2.3,-80,22,20,4,1.15]],
  [[3.4,-114,13,48,5.6,-.05],[2.8,-106,19,34,5,.45],[3.9,-90,22,24,4.6,1],[2.5,-94,22,22,4.2,.8],[3.2,-78,22,16,3.6,1.2]]];
function manche(c,S,E_,H,v0,w,t,k){/* manche de moine, en cloche : naît sous l'épaule, s'ouvre au poignet, son bord pend et balance ; envers sombre */
  const an=Math.atan2(H[1]-E_[1],H[0]-E_[0]),ux=cos(an),uy=sin(an),C=[H[0]-ux*7,H[1]-uy*7],dir=C[0]<S[0]?-1:1,pe=25+2.6*sin(t*1.3+k*2),A=[C[0]+uy*4*dir*-1,C[1]-7],D=[C[0]-dir*(5+2*sin(t*1.3+k*2-.8)),C[1]+pe],Ar=[S[0]+dir*-3,S[1]+33],up=[lp(S[0],A[0],.5),Math.min(S[1],A[1])+Math.abs(A[1]-S[1])*.38-5];
  const haut=()=>{c.moveTo(S[0],S[1]-6);c.quadraticCurveTo(up[0],up[1],A[0],A[1])},bas=()=>{c.quadraticCurveTo(lp(D[0],Ar[0],.35),D[1]-3,lp(D[0],Ar[0],.6),lp(D[1],Ar[1],.6)-1);c.quadraticCurveTo(lp(D[0],Ar[0],.85),lp(D[1],Ar[1],.9),Ar[0],Ar[1])};
  c.beginPath();haut();c.quadraticCurveTo(A[0]+dir*3,lp(A[1],D[1],.5),D[0],D[1]);bas();c.closePath();c.fillStyle=RB(v0,w*.6);c.fill();c.save();c.clip();
  c.fillStyle=RB(v0+.2,w);c.beginPath();haut();c.lineTo(A[0],A[1]+8);c.quadraticCurveTo(up[0],up[1]+11,S[0],S[1]+5);c.closePath();c.fill();
  c.fillStyle=RB(v0-.2,0);c.beginPath();c.moveTo(Ar[0],Ar[1]+4);c.lineTo(lp(S[0],Ar[0],.8),S[1]+14);c.quadraticCurveTo(lp(S[0],C[0],.5),lp(S[1],C[1],.5)+15,lp(C[0],D[0],.6)-dir*3,lp(C[1],D[1],.5));c.lineTo(D[0]-dir*2,D[1]+6);c.closePath();c.fill();
  for(const [u,q] of [[.25,.5],[.5,.75],[.8,.95]])ligne(c,[[lp(S[0],A[0],.3+u*.3),lp(S[1],A[1],.3+u*.3)+3],[lp(Ar[0],D[0],q)+dir*2,lp(Ar[1],D[1],q)-14],[lp(Ar[0],D[0],q),lp(Ar[1],D[1],q)-1]],RB(v0+(u>.4?.16:-.26),w*.6),1.3);c.restore();
  c.save();c.translate((A[0]+D[0])/2,(A[1]+D[1])/2);c.rotate(Math.atan2(D[1]-A[1],D[0]-A[0])-HP);const hl=Math.hypot(D[0]-A[0],D[1]-A[1])/2;c.fillStyle='#030814';c.beginPath();c.ellipse(0,0,4.6,hl,0,0,TAU);c.fill();/* le bord du tissu : sa lèvre proche seule prend le jour, sinon le tour entier se lit comme une anse */c.strokeStyle=RC(.3,w*.6);c.lineWidth=2;c.beginPath();c.ellipse(0,0,4.6,hl,0,0,TAU);c.stroke();c.strokeStyle=RC(.6,w);c.lineWidth=1.3;c.beginPath();c.ellipse(0,0,4.6,hl,0,HP*.2,HP*1.5);c.stroke();c.restore();
  c.strokeStyle=RC(.86,w);c.lineWidth=1.1;c.beginPath();haut();c.stroke();
  for(let q=0;q<3;q++){const u=.5+q*.22,x=lp(A[0],D[0],u),y=lp(A[1],D[1],u)+2,l=5+3*((q*7+k)%3);poly(c,[[x-1.5,y],[x+1.7,y],[x+.4,y+l]],GL(.84,0))}
  return[C,an]}
/* main gelée : paume, quatre doigts à deux phalanges, pouce ; m : hold, up, down */
/* m : hold, up, down ; tient : ce que la main pince entre le pouce et l'index (une plume), dessiné droit, l'origine à la prise */
function main4(c,H,C,an,m,v,w,tient){c.save();c.translate(H[0],H[1]);c.rotate(an);if(cos(an)<0)c.scale(1,-1);brise(c,[[-Math.hypot(H[0]-C[0],H[1]-C[1]),0],[0,0]],PE(v-.18,w),5.4);
  c.fillStyle=PE(v,w);c.beginPath();c.ellipse(1.5,0,5.2,4.1,0,0,TAU);c.fill();c.fillStyle=PE(v+.22,w);c.beginPath();c.ellipse(1.6,-1.4,4,2,0,0,TAU);c.fill();
  if(tient){const D=(P,u)=>{brise(c,P,PE(v-.24,w),3);brise(c,P,PE(v+u,w),1.9)};D([[3.4,2.6],[7.4,4.4],[5,6.6]],-.06);D([[4,1.4],[8.8,2.8],[7.2,6]],-.02);D([[4,-.4],[9.6,.6],[11.6,4.4]],.02);
    c.save();c.translate(10.8,2.6);if(cos(an)<0)c.scale(1,-1);c.rotate(-an);tient(c);c.restore();D([[3.6,-2.6],[9.4,-2.8],[11.8,2]],.16);D([[-.6,1.6],[4.6,4.2],[10.2,3.4]],.2);c.restore();return}
  for(let k=3;k>=0;k--){const y=-2.8+k*1.9,p=m==='hold'?[[4,y],[8,y+1],[7,y+4.4]]:m==='up'?[[4,y],[9.6,y-1.4+k*.4],[13.4,y-5+k*.8]]:[[4,y],[9.8,y+1],[13.2,y+4.4]];brise(c,p,PE(v-.24,w),3);brise(c,p,PE(v+(k<2?.14:0),w),1.9)}
  const pc=m==='hold'?[[0,-3],[5,-5.6],[7.4,-3]]:[[-1,-3],[2.6,-7],[6.4,-8.4]];brise(c,pc,PE(v-.2,w),3.2);brise(c,pc,PE(v+.16,w),2);c.restore()}
/* hauteur de la prise au-dessus du milieu de la lanterne : elle pend et se balance de là */
const PRISE_L=22;
/* lanterne de glace des novices : w s'allume (annonce), br se brise */
function lanterne(c,p,w,br,t,s){if(br>=1)return;c.save();c.translate(p[0],p[1]-PRISE_L);c.rotate(sin(t*1.7)*.07);c.translate(0,PRISE_L);if(br>0)c.globalAlpha*=1-br;const m=(v,k)=>GL(v+(1-v)*k*.7,0);
  if(w>.05)LB.da.glow(c,0,0,30+14*w,'190,240,250',.5*w);
  poly(c,[[-7,-7],[7,-7],[5.8,9],[-5.8,9]],m(.34,w));poly(c,[[0,-7],[7,-7],[5.8,9],[1,9]],m(.7,w));poly(c,[[-6,-6],[-1.6,-6],[-2.6,2],[-5,5]],m(.56,w));poly(c,[[2,-6],[5,-6],[3,5]],m(.95,w));
  if(w>.2)LB.fx.foyer(c,0,1,3+4.4*w,t*2,['rgba(150,226,244,.9)','#d6f8fa','#ffffff']);
  const f=v=>T('fer',v);c.fillStyle=f(.2);c.fillRect(-8,-9,16,2.6);c.fillRect(-7,8,14,3);c.fillRect(-.9,-7,1.8,15);poly(c,[[-8.6,-9],[0,-16.5],[8.6,-9]],f(.26));poly(c,[[.6,-16],[8.6,-9],[3,-9]],f(.72));c.fillStyle=f(.9);c.fillRect(-8,-9,16,.9);
  LB.anse(c,LB.chaine.de(f(.34),f(.95)),6.4,-10.4,-PRISE_L,1.9,.62);
  for(let k=0;k<4;k++)poly(c,[[-6+k*3.6,11],[-3.6+k*3.6,11],[-4.8+k*3.6,14+((k*5)%4)*1.6]],GL(.8,0));c.restore()}
/* un Frère : mêmes sorties que drawBro (main, lanterne, poitrine, bouche dans le monde). o : pose, yaw (0 à 1), w, br, bob, dx, warm (chaleur de la lanterne du Veilleur), marche */
function dessine(c,x,y,b,o,t){o=o||{};const qui=(b.i||0)%PORT.length,PO_=PORT[qui];[RB,RC]=TON_[qui];x+=o.dx||0;const v=b.v,s=b.s,pz=o.pose||POSE.rest,yaw=o.yaw||0,th=TH0-TOUR*yaw,sf=sin(th)/sin(TH0),front=cos(th),W=o.warm||0,ph=t*1.1+v*2.1+(b.i||0)*1.3,mv=o.marche||0,sou=sin(ph)*.8,hd=[0,4,-3][v],Yb=y+b.dy-(o.bob||0),G=o.genou||0,n_=FB.N(b),pl=FB.pli(b,t),acc=o.acc||0,av=o.av||0,pen=o.pen||0,chu=43*G+pl[0]*(1-.5*G)+acc,inc=(.3*G+pl[1]*(1-.45*G))*sin(th)+pen;   /* à genoux : le buste descend de chu et s'incline vers l'avant */
  /* ombre portée par la lune, vers nous, et contact */
  {const lx=P1D.LU[0],k=(x-lx)/900,g=y+b.dy;c.save();c.translate(0,g);c.scale(1,1-.38*G);c.translate(0,-g);c.fillStyle='rgba(6,22,60,.36)';c.beginPath();c.moveTo(x-36*s,g-2);c.quadraticCurveTo(x-34*s+k*60,g+20,x-20*s+k*150,g+46);c.quadraticCurveTo(x+k*190,g+66,x+22*s+k*150,g+45);c.quadraticCurveTo(x+38*s+k*60,g+18,x+38*s,g-2);c.fill();c.restore();c.fillStyle='rgba(4,14,42,.45)';c.beginPath();c.ellipse(x,g+1,43*s,6.4*s,0,0,TAU);c.fill()}
  c.save();c.translate(x+(o.shake?sin(t*60)*o.shake:0),Yb);c.scale(s,s);
  const buste=sou*.4+mv*sin(t*5.2)*1.2,cx=CX[qui],posC=q=>{const a=th+q[0];return{a,x:q[2]*sin(a)+buste*.6,z:cos(a),y:q[1]}};
  const pousse=q=>{const p=posC(q),r=sin(p.a),l=q[3]*(1-.8*(o.fonte||0));if(FB.casse(n_,cx.indexOf(q)))return FB.moignon(c,p.x,p.y,r*q[5]*1.05+.1*r,l,q[4]*1.05,q[0]);cristal(c,p.x,p.y,r*q[5]*1.05+.1*r,l*(.55+.45*Math.abs(r))*(1+.02*sin(ph*2+q[0])),q[4],p.z<0?.04:.02)};
  const bras=k=>{/* mains tournées avec le corps ; épaules sous la pèlerine */
    const rot=p=>[p[0]*sf,p[1]],hf=rot(pz.hf),hn=rot(pz.hn),sF=[SH_F[0]*sf*.6-cos(th)*-6,SH_F[1]+hd*.4],sN=[SH_N[0]*sf*.9,SH_N[1]+hd*.4],f=ik(sF,hf),n=ik(sN,hn);
    if(k!==2){const [C1,a1]=manche(c,sF,f.E,f.H,.12,W*.25,t,1);const l=[f.H[0]+cos(a1)*7,f.H[1]+sin(a1)*7+PRISE_L+1];/* l'anse passe dans les doigts repliés */if(o.tl==null)lanterne(c,l,o.w||0,o.br||0,t);else if(o.tl<1){c.save();c.translate(l[0]+(-60-l[0])*o.tl,l[1]+(-6-l[1])*o.tl*o.tl);c.rotate(-1.9*o.tl);lanterne(c,[0,0],0,0,0);c.restore()};main4(c,f.H,C1,a1,'hold',.34,W*.4)}
    if(k!==1){const [C2,a2]=manche(c,sN,n.E,n.H,.4,W*.8,t+.4,2);main4(c,n.H,C2,a2,pz.palm,.55,W*.7,pz.tient)}};
  const haut=f=>{if(!G&&!n_&&!inc&&!av&&!acc)return f();c.save();c.translate(av,chu-70);c.rotate(inc);c.translate(0,70);f();c.restore()};
  const LI=o.libre||0,PI2=o.pieds,souche=dos=>{if(LI<=0)return;c.save();c.translate((o.glace||0)/s,(o.bob||0)/s);for(let i=0;i<17;i++){const a=(i+.5)/17*TAU+v,z=sin(a);if((z<0)!==dos)continue;const X=43*cos(a),Y=z*6.2-1,q=(i*7+v*3)%17,w=4.2+q*.22,h=(6+q*.95)*LI*(o.glace<-0||cos(a)>-.2||!o.glace?1:.55),k=.44+.4*Math.max(0,cos(a)),l=(q%5-2)*1.1;poly(c,[[X-w,Y+2],[X-w*.62+l,Y-h*.72],[X+l+w*.1,Y-h],[X+w*.55+l,Y-h*.5],[X+w,Y+2]],GL(k,W*.4));poly(c,[[X,Y+2],[X+l+w*.1,Y-h],[X+w*.55+l,Y-h*.5],[X+w,Y+2]],GL(Math.min(1,k+.26),0))}c.restore()};
  souche(true);
  haut(()=>{for(const q of cx)if(cos(th+q[0])<=0)pousse(q);if(front<-.12)bras()});
  /* ses pieds, pris dans des bandes gelées */
  if(PI2&&LI>0)for(const n of [1,0]){const [X,h]=PI2[n],d=sin(th)<0?-1:1;c.save();c.translate(X/s+d*(n?14:30),-h+(o.bob||0)/s);c.rotate(d*-.035*h);c.scale(d,1);poly(c,[[-8,-17],[5,-17],[7,-8],[20,-3.5],[21,1],[-9,1]],RB(n?.1:.2,W*.4));poly(c,[[5,-15],[7,-8],[20,-3.5],[19,-2],[4,-5]],RB(n?.3:.5,W*.6));poly(c,[[12,-6],[21,-3],[23,1],[13,1]],GL(n?.4:.7,W*.4));c.restore()}
  /* robe : quinze plis raides de gel ; l'ourlet est pris en pointes */
  const suit=a=>{if(!PI2)return 0;const A=PI2[0][0]/s+8,B=PI2[1][0]/s-10,m=(A+B)/2,S=sin(a);return S<0?lp(m,Math.min(A,B),-S):lp(m,Math.max(A,B),S)};
  const on=(a,u)=>Math.pow(u,1.5)*suit(a)+u*u*(sin(ph-u*2+a)*1.5+mv*sin(t*5.2+a*.8-u*2)*4-sin(th)*9)+(buste+sin(th)*4)*(1-u)+(G?G*sin(th)*(u<.5?13*(1-2*u):u<.9?15:9):0)+(u<.5?av+44*sin(pen)*(1-2*u):av*(1-Math.pow(2*u-1,1.5))-(u<.99?pen*9:0));
  const HE=k=>{k=((k%15)+15)%15;return(k*7)%15};
  const rb=drape(c,th,15,[-114+chu,-92+chu,-70+chu,lp(-38,-15,G),-2-(PI2?7.5:3.5)*LI],[17,21,17.5*(1+PO_.l)/2,lp(28,35,G)*PO_.l,lp(40,47,G)*(1+PO_.l)/2],.10,on,(k,f)=>f>0?2+HE(k)*.42:-5-HE(k+3)*.5,(a,w)=>a<-8?'#040914':RB(lum(a),w),W,1);
  /* gelures montées du sol : langues de glace qui suivent les plis, claires côté lune */
  for(let i=0;i<rb.N;i++){const p=rb.P[i],q=rb.V[i+1],h=(12+HE(i*3+v*5)*2.1)*(1-.72*LI),m4=p[4],m3=p[3],u=h/38,z=Math.max(0,sin(Math.asin(Math.max(-1,Math.min(1,m4[0]/42)))));poly(c,[[lp(m4[0],q[4][0],-.5),m4[1]+1],[lp(m4[0],m3[0],u*.5)-2,lp(m4[1],m3[1],u*.45)],[lp(m4[0],m3[0],u),lp(m4[1],m3[1],u)],[lp(m4[0],q[4][0],.45),lp(m4[1],m3[1],u*.4)],[lp(m4[0],q[4][0],.9),q[4][1]+3]],GL(.4+.42*z,W*(1-z)*.5));poly(c,[[m4[0],m4[1]+1],[lp(m4[0],m3[0],u),lp(m4[1],m3[1],u)],[lp(m4[0],q[4][0],.45),lp(m4[1],m3[1],u*.4)],[lp(m4[0],q[4][0],.7),q[4][1]+3]],GL(.62+.38*z,W*(1-z)*.4))}
  /* liseré de lune sur le bord droit, chaleur sur le bord gauche */
  c.strokeStyle='rgba(228,248,244,.85)';c.lineWidth=1.5;c.lineCap='round';rb.trace(rb.V[rb.N].slice(1));c.stroke();if(W>.03){c.strokeStyle='rgba(255,190,104,'+Math.min(.95,W*1.1)+')';c.lineWidth=1.7;rb.trace(rb.V[0].slice(1));c.stroke()}
  c.save();c.translate(av,chu);
  /* cordon : or passé, nœud devant, deux brins */
  {const a=[],r=18.4;for(let i=0;i<=8;i++){const q=-HP+Math.PI*i/8;a.push([r*sin(q)+buste*.7,-70+cos(q)*3.4])}ligne(c,a,T('or',.14),4.4);ligne(c,a.map(p=>[p[0],p[1]-.7]),T('or',.46),2.4);c.strokeStyle=T('or',.78);c.lineWidth=1;c.beginPath();for(let i=1;i<8;i++){c.moveTo(a[i][0]-1.4,a[i][1]+1);c.lineTo(a[i][0]+1,a[i][1]-2)}c.stroke();
    const na=th+.12;if(cos(na)>-.1){const X=19*sin(na)+buste*.7,Y=-67+3*cos(na);for(const k of [0,1]){const w=sin(ph*1.3+k)*1.6+mv*sin(t*5.2+k)*3,lg=1-.45*G,p=[[X,Y],[X-1+k*4,Y+12*lg],[X-2+k*5+w,Y+(25+k*6)*lg]];ligne(c,p,T('or',.14),3.4);ligne(c,p,T('or',.5),1.8);poly(c,[[p[2][0]-2,p[2][1]-1],[p[2][0]+2,p[2][1]-1],[p[2][0]+1.4,p[2][1]+6],[p[2][0]-1.4,p[2][1]+6]],T('or',.6))}c.fillStyle=T('or',.3);c.beginPath();c.ellipse(X,Y,4,3.4,.3,0,TAU);c.fill();c.fillStyle=T('or',.72);c.beginPath();c.ellipse(X+.8,Y-1,2,1.4,.3,0,TAU);c.fill()}}
  c.restore();
  haut(()=>{if(front>=-.12)bras(1);
  /* pèlerine : seconde nappe de plis, plus claire, bord festonné de givre */
  const eC=n_?FB.ouvre(c,n_,v,th):null;const pel=drape(c,th*1+.2,12,[-119,-110,-95+PO_.p*.4,-80+PO_.p],[9,22,28,31],.07,(a,u)=>buste+sin(th)*(5-2*u)+u*u*sin(ph*1.1+a-1)*.9,(k,f)=>f>0?3.6:-1.5,(a,w)=>a<-8?'#050b19':RC(lum(a)*.95+.06,w),W,0);
  c.fillStyle=GL(.86,0);c.beginPath();for(let i=0;i<pel.N;i++){const p=pel.P[i][3],l=3+((i*5+v)%4)*1.7;c.moveTo(p[0]-2,p[1]-1);c.lineTo(p[0]+2,p[1]-1);c.lineTo(p[0]+.3,p[1]+l);c.closePath()}c.fill();
  for(let i=0;i<pel.N;i++){const A=pel.V[i][3],Bq=pel.P[i][3],D=pel.V[i+1][3];c.strokeStyle=T('neige',Bq[0]>0?.96:.4);c.lineWidth=1.3;c.beginPath();c.moveTo(A[0],A[1]);c.quadraticCurveTo(Bq[0],Bq[1]+1.6,D[0],D[1]);c.stroke()}
  if(eC)FB.ferme(c,eC,2.1,W,v+4);if(front>=-.12)bras(2);
  for(const q of cx)if(cos(th+q[0])>0)pousse(q);
  /* neige sur les épaules */
  for(const sd of (o.fonte||0)>=1?[]:n_?[sin(th)<0?-1:1]:[-1,1]){const f=o.fonte||0,X=sd*20+buste;c.save();c.translate(X,-104);c.scale(1-.5*f,1-f);const g=NEI.epaule(sd);c.drawImage(g,-22,-28,44,40);c.restore()}
  if(G||n_){const g=Math.max(G,n_*.2);c.translate(5*sin(th)*g,5*g-108);c.rotate((.3*G+pl[2]*(1-.5*G))*sin(th));c.translate(0,108)}c.translate(0,-108);c.rotate(o.nod||0);c.translate(0,108);capuche(c,th+(o.tete||0),v,hd,ph,t,W,buste,o,PO_)});
  /* sa lanterne au sol, devant lui : le toit de fer couché, la glace en éclats */
  souche(false);
  if(o.tl!=null?o.tl>=1:G>.25){const g=o.tl!=null?1:es((G-.25)/.5),d=sin(th)<0?-1:1;c.save();c.globalAlpha*=g;c.translate(d*62,4-10*(1-g));c.scale(d,1);c.fillStyle='rgba(4,14,42,.4)';c.beginPath();c.ellipse(0,2,19,3.4,0,0,TAU);c.fill();
    for(const [X,h,w,k] of [[-14,7,5,.4],[-8,11,6,.72],[13,8,5,.9],[18,4,4,.6]]){poly(c,[[X-w*.6,2],[X-1,2-h],[X+w*.6,2]],GL(k,W*.4));poly(c,[[X-1,2-h],[X+w*.6,2],[X,2]],GL(Math.min(1,k+.25),0))}
    c.rotate(.5);poly(c,[[-8.6,0],[0,-8],[8.6,0]],T('fer',.24));poly(c,[[.6,-7.6],[8.6,0],[3,0]],T('fer',.7));c.fillStyle=T('fer',.9);c.fillRect(-8,-.4,16,1.2);c.restore()}
  c.restore();
  const M=p=>{if(!pen&&!av)return[x+(p[0]*sf+G*18*sin(th))*s,y+b.dy+(p[1]+chu)*s];const a=p[0]*sf,z=p[1]+70;return[x+(a*cos(pen)-z*sin(pen)+av+G*18*sin(th))*s,y+b.dy+(a*sin(pen)+z*cos(pen)-70+chu)*s]};return{hand:M(ik(SH_N,pz.hn).H),lant:M([pz.hf[0]-1,pz.hf[1]+17]),chest:M([-8,-90]),mouth:cos(th)>-.2?(pen||av?M([-31,-122]):[x+(-31*sf+G*18*sin(th))*s,y+b.dy+(chu-122)*s]):null}}
/* capuche : la pointe suit l'arrière, l'ouverture suit l'avant ; dedans, un trou, des crocs de glace, deux lueurs fixes */
function capuche(c,th,v,hd,ph,t,W,bu,o,PO_){const S=sin(th),C=cos(th);c.save();c.translate(bu*1.2+S*8,hd+3+sin(ph*.9)*.5);c.rotate([0,.05,-.04][v]-((o.penche||0)+PO_.c[2])*S+sin(ph*.6)*.012);c.translate(0,-104);c.scale(PO_.c[0],PO_.c[1]);c.translate(0,104);
  const av=d=>Math.max(0,d*S)*7,X=[[-15,-108],[-22-av(-1),-122],[-22-av(-1)*1.15,-139],[-13-S*3,-155],[-S*13,-169],[-S*27,-160+Math.abs(C)*4],[13-S*3,-154],[22+av(1)*1.15,-139],[22+av(1),-122],[15,-108]];
  /* la pointe tombe vers l'arrière : elle passe devant quand il nous tourne le dos */
  const F=new Path2D();F.moveTo(X[0][0],X[0][1]);F.bezierCurveTo(X[1][0],X[1][1],X[2][0],X[2][1],X[3][0],X[3][1]);F.quadraticCurveTo(lp(X[3][0],X[4][0],.5)-2,-168,X[4][0],X[4][1]);
  if(Math.abs(S)>.25){const d=-Math.sign(S);d>0?(F.quadraticCurveTo(X[4][0]+9,-168,X[5][0],X[5][1]+3),F.quadraticCurveTo(X[4][0]+6,-157,X[6][0],X[6][1])):F.quadraticCurveTo(X[6][0]+4,-164,X[6][0],X[6][1])}else F.quadraticCurveTo(X[6][0]*.6,-168,X[6][0],X[6][1]);
  F.bezierCurveTo(X[7][0],X[7][1],X[8][0],X[8][1],X[9][0],X[9][1]);F.quadraticCurveTo(0,-101,X[0][0],X[0][1]);F.closePath();
  c.fillStyle=RC(.3,0);c.fill(F);c.save();c.clip(F);
  /* pans : l'ombre à gauche, la lune à droite, plis qui filent vers la pointe */
  const pk=[X[4][0]*1.2,X[4][1]];poly(c,[[-32,-104],[-32,-150],pk,[-9-S*5,-134],[-10,-104]],RC(.2,W*.55));poly(c,[[32,-104],[32,-152],pk,[8-S*4,-136],[11,-104]],RC(.5,0));poly(c,[[34,-104],[34,-150],[pk[0]+2,pk[1]-2],[17-S*2,-138],[19,-104]],RC(.8,0));
  for(const [a,w] of [[-.9,1.2],[-.3,1.6],[.35,1.4],[.9,1.1]]){const x1=21*sin(a);ligne(c,[pk,[lp(pk[0],x1,.6)+2,-142],[x1,-112]],RC(a>.2?.36:.06,0),w)}
  K4.B(c,null,[-26,-170,52,66],10,'rgba(230,248,244,.13)',31+v,-1.1,18,2);c.restore();
  const vis=cl((C+.35)/.5);
  if(vis>0){const ox=16.5*S,rx=(3.6+13.4*Math.max(0,C))*vis+1.2,oy=-127,ry=19;const O=new Path2D();O.moveTo(ox-S*2,oy-ry-1);O.bezierCurveTo(ox+rx*1.25,oy-ry*.7,ox+rx*1.15,oy+ry*.62,ox+S*1,oy+ry);O.bezierCurveTo(ox-rx*1.15,oy+ry*.62,ox-rx*1.25,oy-ry*.7,ox-S*2,oy-ry-1);O.closePath();
    c.strokeStyle=RC(.5,W*.9);c.lineWidth=5;c.stroke(O);c.strokeStyle=RC(.78,W);c.lineWidth=1.4;c.stroke(O);c.fillStyle='#02050d';c.fill(O);c.save();c.clip(O);
    c.fillStyle='rgba(40,96,140,.34)';c.beginPath();c.ellipse(ox-S*7,oy+3,rx*.8,14,0,0,TAU);c.fill();
    /* deux lueurs fixes, qui vacillent à peine ; plus vives quand il lance */
    const e=(.72+.12*sin(t*3.1+v)+.3*(o.w||0))*(o.vie!=null?o.vie:1-.7*(o.genou||0)),ch=o.chaud||0;for(const q of [-.42,.42]){const x=ox-S*3+9.2*sin(q)*Math.max(.32,C)*1.25,y=oy-2.4+(q<0?.4:0);if(!LB.lowMem)LB.da.glow(c,x,y,9,ch>.5?'255,190,104':'150,226,246',.55*e*(ch?Math.abs(2*ch-1):1));c.fillStyle='rgba('+(222+33*ch|0)+','+(250-26*ch|0)+','+(252-92*ch|0)+','+Math.min(1,o.vie!=null?e:e+.15*(1-(o.genou||0)))+')';c.beginPath();c.moveTo(x-2.6,y-.3);c.quadraticCurveTo(x,y-1.8,x+2.6,y+.5);c.quadraticCurveTo(x,y+1.7,x-2.6,y-.3);c.fill()}
    /* crocs : rangée du haut longue et inégale, rangée du bas courte */
    for(let i=0;i<7;i++){const u=(i+.5)/7*2-1,x=ox+rx*1.02*u-S*1,y=oy-ry*Math.sqrt(1-u*u*.86)-1,l=7+((i*5+v*3)%5)*2.3;poly(c,[[x-2,y],[x+2,y],[x+.4,y+l]],GL(.5,W*.5));poly(c,[[x+.2,y],[x+2,y],[x+.4,y+l]],GL(.95,W*.3))}
    for(let i=0;i<6;i++){const u=(i+.5)/6*2-1,x=ox+rx*.95*u,y=oy+ry*Math.sqrt(1-u*u*.86)+1,l=4+((i*7+v)%4)*1.8;poly(c,[[x-1.8,y],[x+1.8,y],[x-.2,y-l]],GL(.6,W*.5))}c.restore();
    if(PO_.barbe)for(let i=0;i<7;i++){/* son souffle a gelé : une barbe de glace pend de l'ouverture */const u=(i+.5)/7*2-1,x=ox+rx*.86*u,y=oy+ry*Math.sqrt(1-u*u*.72)-1,l=(11+((i*5)%4)*3.4)*(1-.45*Math.abs(u));poly(c,[[x-2.4,y],[x+2.4,y],[x+.5-S*1.5,y+l]],GL(.46,W*.4));poly(c,[[x+.1,y],[x+2.4,y],[x+.5-S*1.5,y+l]],GL(.86,W*.2))}
    /* givre pris dans l'ourlet de la capuche : un croissant inégal, plus épais en haut */
    NEI.ourlet(c,th,ox)}
  /* neige sur le crâne, épaisse côté vent, et liseré */
  if((o.fonte||0)>=1){c.restore();return}if(o.fonte){c.globalAlpha*=1-o.fonte*o.fonte;c.translate(0,-150);c.scale(1,1-.6*o.fonte);c.translate(0,150)}NEI.crane(c,S);
  c.strokeStyle='rgba(232,250,244,.9)';c.lineWidth=1.5;c.beginPath();c.moveTo(X[6][0],X[6][1]);c.bezierCurveTo(X[7][0],X[7][1],X[8][0],X[8][1],X[9][0],X[9][1]);c.stroke();c.restore()}
return{dessine}})();
/* levée du geste d'un coup : monte avant l'annonce, retombe en glissant après le coup */
function castRaise(q,T){const a0=q.k==='boule'?q.th-P1T.roule-.75:q.t0-.3,a1=q.k==='boule'?q.th-P1T.roule+1:q.th+.15;return es((T-a0)/.55)*(1-es((T-a1)/.6))}
/* main et lanterne d'un Frère, sans le dessiner : d'où partent les sorts, où porte le contre (l'axe tourne avec lui) */
function broPts(b,st){const s=st.k*st.sc,fx=1-2*(st.o.yaw||0),nk=ik(SH_N,st.o.pose.hn),n=nk.H,f=ik(SH_F,st.o.pose.hf).H,pe=st.o.pen||0,Wp=p=>{const a=p[0]*fx,z=p[1]+70;return[st.wx+(st.o.dx||0)+(a*Math.cos(pe)-z*Math.sin(pe)+(st.o.av||0))*s,st.y+b.dy+(a*Math.sin(pe)+z*Math.cos(pe)-70+(st.o.acc||0))*s]};const an=Math.atan2(n[1]-nk.E[1],(n[0]-nk.E[0])*fx),co=Math.cos(an),si=Math.sin(an),fy=co<0?-2.6:2.6;   /* prise : au creux du poing, comme main4 */
 return{hand:Wp(n),prise:Wp([(n[0]*fx+co*10.8-si*fy)*fx,n[1]+si*10.8+co*fy]),lant:Wp([f[0]-1,f[1]+15]),mouth:Wp([-22,-126])}}
