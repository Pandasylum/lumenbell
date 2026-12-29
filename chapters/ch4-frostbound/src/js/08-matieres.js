/* ---------- K4 : les matières du chapitre (planches docs/planches/c4-p1-da.html et suivantes) ----------
   Une source froide (la lune), une source chaude (la lanterne du Veilleur). Pierre, glace, neige, fer, tissu : une rampe chacune (R), jamais une couleur en dur.
   Tout ce qui est fixe est cuit une fois ; en direct, seulement ce qui bouge. S'appuie sur LB.da et LB.vol. */
const K4=(()=>{
const D=LB.da,V=LB.vol,{TAU,cl,ez,lp,rn,lg,poly,brush:B}=D,{ramp,css,mx}=V;
const E=LB.ailes.X+10;                                             /* décor prolongé de chaque côté : ailes du téléphone en paysage, plus la marge des secousses */
const R={
  pierre:['#071229','#10244a','#1d3d6b','#356391','#5f96b8','#a3cfdc','#e8f5ee'],
  loin:['#214a7c','#386a9a','#5a8fb5','#86b6cb','#b5d6dc','#e6f1e6'],
  glace:['#0d3565','#1c5f94','#3f96bf','#86cfe0','#c9f0f2','#fbfff6'],
  neige:['#3b6f9f','#6ba0c2','#a2cbdb','#d6ebec','#f8fcf1'],
  fer:['#050b18','#0d1a2e','#1a3048','#31506c','#6f9db6','#cfe6ea'],
  robe:['#050d1e','#0b1c36','#142f52','#214a74','#3c7299','#8fc0d2','#e2f3ee'],
  bois:['#0b0d16','#1a1b28','#2e2c38','#4a4248','#75645c','#b39a80'],
  or:['#1d1410','#4a3320','#7d5a32','#b48a4c','#e6c886','#fff3cf'],
  chaud:['#3a1c12','#8a4a20','#d98a38','#ffc768','#fff0c0']};
const T=(r,v,a)=>css(ramp(R[r],v),a==null?1:a);
const {lisse}=LB.vol.trace;
const ligne=(c,P,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';lisse(c,P);c.stroke()};
const brise=(c,P,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()};
const {forme}=LB.vol.trace;
/* le même ton, en #rrggbb, pour les pièces communes */
const hexa=(r,v)=>'#'+ramp(R[r],cl(v)).map(n=>Math.max(0,Math.min(255,Math.round(n))).toString(16).padStart(2,'0')).join('');
/* une pierre du chapitre : LB.pierre dans les tons de la nuit ; F(u, v) sa face, l et h sa taille vraie, v sa clarté, q son tirage, s le côté de la lune */
const PIR={lis:'226,242,240',nuit:'4,12,34'},bloc=(c,F,l,h,v,q,s)=>LB.pierre(c,F,l,h,.5,q,s||1,{...PIR,pal:[hexa('pierre',v-.24),hexa('pierre',v),hexa('pierre',v+.3)]});
/* rangs de pierres dans une forme : ton par bloc (vf(x,y) de 0 à 1), joint sombre ; chaque pierre est taillée (LB.pierre). F(x, y) déforme le mur (fuite) ; o.r : une autre matière, posée en aplats */
function rangs(c,p,b,hh,sw,vf,seed,o){o=o||{};const r=rn(seed),rr=o.r||'pierre',J=o.j||1.4,W=o.F||((x,y)=>[x,y]);c.save();if(p)c.clip(p);else if(!o.F){c.beginPath();c.rect(...b);c.clip()}c.fillStyle=T(rr,o.joint==null?.06:o.joint);if(o.F)poly(c,[W(b[0],b[1]),W(b[0]+b[2],b[1]),W(b[0]+b[2],b[1]+b[3]),W(b[0],b[1]+b[3])],c.fillStyle);else c.fillRect(b[0],b[1],b[2],b[3]);
  for(let y=b[1]-r()*hh*.4;y<b[1]+b[3];){const h=hh*(.84+r()*.32);for(let x=b[0]-r()*sw;x<b[0]+b[2];){const w=sw*(.6+r()*.8),m=x+w/2,v=vf(m,y+h/2)+(r()-.5)*(o.bruit==null?.1:o.bruit),j=J/2;
      if(rr==='pierre'){const X=x+j,Y=y+h-j,l=w-J,k=h-J;if(y+h>b[1]&&x+w>b[0])bloc(c,(u,z)=>W(X+l*u,Y-k*z),l,k,v,r,o.s)}
      else{const q=[[x+j,y+j+r()],[x+w-j,y+j+r()],[x+w-j-r(),y+h-j],[x+j+r(),y+h-j]];poly(c,q,T(rr,v));
      c.fillStyle=T(rr,v+.2,.75);c.fillRect(x+j+1,y+j+.3,w-J-2,J*.8);if(r()<.6){c.fillStyle=T(rr,v-.12,.6);c.fillRect(x+j+1,y+h-J*1.6,w-J-2,J)}
      if(r()<.35){const u=x+w*(.2+r()*.5);c.fillStyle=T(rr,v+(r()<.5?.12:-.12),.6);poly(c,[[u,y+h*.35],[u+w*.24,y+h*.3],[u+w*.18,y+h*.6],[u-2,y+h*.62]],c.fillStyle)}}
      x+=w}y+=h}
  if(rr!=='pierre'){B(c,null,b,Math.round(b[2]*b[3]/900),T(rr,.95,o.touche==null?.13:o.touche),seed*3+1,o.an==null?-.3:o.an,hh*1.6,hh*.16);B(c,null,b,Math.round(b[2]*b[3]/800),T(rr,0,.2),seed*5+1,o.an==null?-.3:o.an,hh*1.8,hh*.22)}c.restore()}
/* un fût rond, en assises : c déjà posé au pied, sd le côté du jour, k sa part de lumière, h la hauteur (au-dessus de sa moitié, les lits se voient d'en dessous), lum(a) la clarté à l'angle a */
const lumR=(sd,k)=>a=>.13+.05*Math.cos(a)+.62*k*Math.pow(Math.max(0,(Math.sin(a)*sd-.05)/.95),1.25);
function rond(c,sd,k,q,h,lum){lum=lum||lumR(sd,k);
  /* une assise : de y0 (bas) à y1 (haut), rayons r0 et r1, n pierres sur le tour, cb : la courbure vue d'en bas */
  const assise=(y0,y1,r0,r1,n,ph,dv)=>{const cb=(y0+y1)/2<-(h*.55)?-.08:.05;c.fillStyle=T('pierre',.03);poly(c,[[-r0,y0],[r0,y0],[r1,y1],[-r1,y1]],c.fillStyle);const d=Math.PI/n;for(let i=-1;i<=n;i++){let a=-Math.PI/2+(i+ph)*d,e=a+d;a=Math.max(-Math.PI/2,a+.02);e=Math.min(Math.PI/2,e-.02);if(e-a<.12)continue;const m=(a+e)/2,R0=(r0+r1)/2,l=Math.max(3,(Math.sin(e)-Math.sin(a))*R0);
      bloc(c,(u,v)=>{const g=a+(e-a)*u,r=lp(r0,r1,v);return[Math.sin(g)*r,lp(y0-.5,y1+.5,v)+Math.cos(g)*r*cb]},l,y0-y1-1,lum(m)+(dv||0)+(q()-.5)*.08,q,sd)}};
  const ro=(y0,y1,r0,r1)=>{/* le rond : ses bords tournent à l'ombre, un jour froid, à peine, sur le flanc : la pierre ne luit pas */const g=c.createLinearGradient(-r0,0,r0,0),A=sd>0?[[0,.62],[.22,.3],[.6,0],[.9,0],[1,.3]]:[[0,.3],[.1,0],[.4,0],[.78,.3],[1,.62]];for(const [u,a] of A)g.addColorStop(u,'rgba(3,9,28,'+a+')');poly(c,[[-r0,y0],[r0,y0],[r1,y1],[-r1,y1]],g);const L=c.createLinearGradient(-sd*r0,0,sd*r0,0);for(const [u,a] of [[0,0],[.5,.02],[.68,.2],[.84,.62],[.93,.5],[1,.12]])L.addColorStop(u,'rgba(150,200,220,'+a*k*.38+')');poly(c,[[-r0,y0],[r0,y0],[r1,y1],[-r1,y1]],L)};
  return{assise,ro}}
/* le dessus d'une dalle déjà peinte : F(u, v) sa face, z son chanfrein, hy sa hauteur à l'écran, m sa clarté, r son tirage */
function dalle(c,F,z,hy,m,r){/* l'épaisseur : chanfrein du bas et du côté à l'ombre ; méplats, piqûres, coin écorné */poly(c,[F(0,1),F(1,1),F(1-z/90,1-z/hy),F(z/90,1-z/hy)],'rgba(4,14,40,.3)');poly(c,[F(1,0),F(1,1),F(1-z/70,1-z/hy),F(1-z/70,.06)],'rgba(4,14,40,.2)');
      for(let j=0;j<3;j++){const u=.06+.6*r(),v=.12+.4*r(),w=.14+.22*r(),t=.24+.26*r();poly(c,[F(u,v),F(u+w,v+t*.16),F(u+w*.86,v+t),F(u+w*.14,v+t*.84)],r()<.5?T('pierre',.4+.45*m,.11):'rgba(4,14,40,.1)')}for(let j=0;j<5;j++){const p=F(.05+.9*r(),.1+.75*r());c.fillStyle=r()<.6?'rgba(4,14,40,.4)':T('neige',.8,.2);c.fillRect(p[0],p[1],1+1.5*r(),.9)}
      if(r()<.2){const g=r()<.5?0:1,k=g?-1:1,w=.04+.05*r(),t=.25+.25*r();poly(c,[F(g,1),F(g+k*w*1.5,1),F(g+k*w*.8,1-t*.6),F(g,1-t)],'rgba(4,14,40,.55)');brise(c,[F(g+k*w*1.5,1),F(g+k*w*.8,1-t*.6),F(g,1-t)],T('neige',.8,.3),.8)}}
/* un rang de claveaux le long d'une ligne L : de e0 à e1 au-dehors (la gauche du trait), chaque pierre longue d'environ l */
function claveaux(c,L,e0,e1,l,vf,r,s,mince){const S=[0];for(let i=1;i<L.length;i++)S.push(S[i-1]+Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]));const t=S[S.length-1],n=Math.max(1,Math.round(t/l)),at=(d,e)=>{let i=1;while(i<L.length-1&&S[i]<d)i++;const a=L[i-1],b=L[i],q=S[i]-S[i-1]||1,u=(d-S[i-1])/q,N=k=>{const p=L[Math.max(0,k-1)],o=L[Math.min(L.length-1,k+1)],z=Math.hypot(o[0]-p[0],o[1]-p[1])||1;return[(o[1]-p[1])/z,-(o[0]-p[0])/z]},m=N(i-1),w=N(i);return[lp(a[0],b[0],u)+lp(m[0],w[0],u)*e,lp(a[1],b[1],u)+lp(m[1],w[1],u)*e]};
  for(let i=0;i<n;i++){const p=at((i+.5)*t/n,e0);if(mince){/* un chanfrein : une facette par pierre, ébréchée, jamais un filet continu */const g=(u,e)=>at((i+u)*t/n,e),a=.03+.06*r(),b=.93+.05*r(),v=vf(p[0],p[1])+(r()-.5)*.2,w=.25+.5*r(),k=lp(e0,e1,.25+.4*r());poly(c,[g(a,e0),g(.5,e0),g(b,e0),g(b-.03,e1),g(w+.08,e1),g(w,k),g(w-.09,e1),g(a+.02,e1)],T('pierre',v));continue}bloc(c,(u,v)=>at((i+.02+.96*u)*t/n,lp(e0,e1,v)),t/n,e1-e0,vf(p[0],p[1])+(r()-.5)*.09,r,s||1)}}
/* un membre de remplage (meneau, rayon, lancette) le long de P, large de wd : face et chanfrein taillés pierre par pierre, longues de l ; s : le côté du chanfrein clair. Jamais un trait plein à reflet continu, qui fait tube de plastique */
function membre(c,P,wd,l,v,s,q,dv){c.save();c.lineCap='butt';c.lineJoin='miter';c.strokeStyle=T('pierre',.02);c.lineWidth=wd+2;c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();c.restore();const h=wd/2,z=wd*.28;claveaux(c,P,s>0?-h:-h+z,s>0?h-z:h,l,()=>v,q,s,wd<5);claveaux(c,P,s>0?h-z:-h+z,s>0?h:-h,l,()=>v+(dv==null?.24:dv),q,s,1)}
/* le bois et le fer du chapitre : la trousse commune, dans la nuit */
const BO={...LB.bois.de({bois:['#0a0d1a','#181c2e','#2b2d40','#46444f','#726a6c','#b0a699'],fer:R.fer}),pose:LB.bois.pose,rectP:LB.bois.rectP};
/* neige d'un rebord, d'un chapiteau, d'un pied de mur : la neige posée commune (LB.matiere.enneige), en congères inégales, d'un bout à l'autre ; h son épaisseur, le clair est du côté s (1 : droite) */
function neige(c,x0,x1,y,h,seed,s){const w=x1-x0,b=Math.min(w*.2,h*1.1+2),n=Math.floor(w/64),r=rn(seed);
  LB.matiere.enneige(c,[[x0-2.5,y+h*.32],[x0+b*.4,y+h*.05],[x0+b,y],[x1-b,y],[x1-b*.4,y+h*.05],[x1+2.5,y+h*.32]],{h,lap:Math.max(1.6,Math.min(8,h*.66)),fin:Math.min(w*.3,h*1.7+2),pente:[.2,.75],tas:Array.from({length:n},(_,k)=>[x0+w*(k+.2+.6*r())/n,14+24*r(),r()*1.05-.45]),givre:h<4?.25:.45,coule:h<5?0:Math.round(w/90),cote:s||1,sd:1+Math.abs(Math.round(seed||0))%59})}
/* glacon : un seul glaçon, d'eau gelée ; (x, y) naissance, l longueur, w demi-largeur au pied, q tirage. Il s'évase au pied, s'affine par bosses, un peu tors ; rond (ombre d'un côté, jour de l'autre), on voit la pierre au travers ; casse : le bout manque */
function glacon(c,x,y,l,w,q,casse){const N=9,b=(q()-.5)*l*.07,f=q()*TAU,k=casse?.5+.2*q():1,G=[],D=[],A=u=>{const e=w*(Math.pow(1-u,.8)*(.74+.1*Math.sin(u*(7+l*.12)+f))+.5*Math.pow(1-Math.min(1,u/.22),2)),m=x+b*u*u+.12*w*Math.sin(u*5+f);return[m,y+l*u,Math.max(.16,e)]};
  for(let i=0;i<=N;i++){const p=A(k*i/N);G.push([p[0]-p[2],p[1]]);D.push([p[0]+p[2],p[1]+(casse&&i===N?-w*.5:0)])}
  const P=[...G,...D.reverse()],g=lg(c,x-w,0,x+w,0,[[0,T('glace',.2,.95)],[.24,T('glace',.42,.92)],[.5,T('glace',.6,.84)],[.78,T('glace',.84,.94)],[1,T('glace',.62,.97)]]);poly(c,P,g);
  /* l'eau du coeur, plus sombre ; le reflet, mince, coupé par une bosse */const fil=(u0,u1,d,e,v,a)=>{const L=[],M=[];for(let i=0;i<=5;i++){const u=lp(u0,u1,i/5)*k,p=A(u),z=p[2]*e*Math.sin(Math.PI*i/5);L.push([p[0]+p[2]*d-z,p[1]]);M.push([p[0]+p[2]*d+z,p[1]])}poly(c,[...L,...M.reverse()],T('glace',v,a))};
  fil(.06,.62,-.3,.26,.1,.42);const h=.3+.2*q();fil(.04,h,.42,.17,1,.92);fil(h+.07,.9,.36,.2,1,.8);
  /* pied blanchi par le gel */const z=lg(c,0,y-1,0,y+Math.min(l*.3,w*2.4),[[0,T('glace',.96,.9)],[1,T('glace',.9,0)]]);poly(c,P,z);
  if(casse){const p=A(k);poly(c,[[p[0]-p[2],p[1]],[p[0]+p[2],p[1]-w*.5],[p[0]+p[2]*.2,p[1]+w*.12]],T('glace',.98))}else if(l>9&&q()<.3){const p=A(1);c.fillStyle=T('glace',.96);c.beginPath();c.ellipse(p[0],p[1]+.3,.34+w*.05,.6+w*.08,0,0,TAU);c.fill()}}
/* glaçons sous une arête, de x0 à x1 : l'eau a coulé à quelques endroits, le reste est nu. Des grappes soudées au pied autour d'un grand, des isolés, des trous ; tous naissent d'un bourrelet de gel qui suit la pierre.
   len : longueur des plus grands ; pas : écart moyen ; bord(x) : où finit la pierre, quand elle n'est pas droite */
function glacons(c,x0,x1,y,len,seed,pas,bord){const r=rn(seed),Y=bord||(()=>y),e=pas||7,L=[],W=x1-x0;let x=x0+e*.5*r();
  while(x<x1-e*.15){const n=r()<.36?1:2+Math.floor(r()*2.6),l=len*(n===1?.22+.4*r():.5+.62*r()*r()+.12*r()),m=Math.floor(r()*n);for(let i=0;i<n&&x<x1;i++){const h=i===m?l:l*(.16+.42*r()),w=.8+h*(.066+.034*r())+len*.014;/* là où la pierre file trop raide, ou au ras du bout, l'eau ne s'arrête pas */if(x-w*1.3>x0&&x+w*1.3<x1&&Math.abs(Y(x+w)-Y(x-w))<w*(bord?4.2:9))L.push([x,h,w]);x+=w*(1.15+.55*r())+e*.1}x+=e*(.35+1.7*r()*r())}
  /* le bourrelet : épais là où ça coule, presque rien ailleurs */const n=Math.max(8,Math.round(W/Math.max(.9,e*.22))),H=[],B=[];for(let i=0;i<=n;i++){const u=x0+W*i/n;let g=0;for(const [a,h,w] of L)g=Math.max(g,(w*.9+.4)*Math.max(0,1-Math.abs(u-a)/(w*2.1)));H.push([u,Y(u)-.5]);B.push([u,Y(u)+(g+.25+.45*r())*Math.min(1,Math.min(i,n-i)/2)])}
  /* sur une pierre en pente, le pied part du plus haut et la pierre le coupe : il en sort de biais, jamais une tête plate */c.save();if(bord){c.beginPath();c.moveTo(x0-20,y+900);for(const [u,v] of H)c.lineTo(u,v+.4);c.lineTo(x1+20,y+900);c.clip()}for(const [a,h,w] of L.slice().sort((p,q)=>q[1]-p[1])){const v=bord?Math.min(Y(a-w*1.2),Y(a),Y(a+w*1.2)):y;glacon(c,a,v+.2,h+Y(a)-v,w,r,h>len*.3&&r()<.14)}c.restore();
  poly(c,[...H,...B.slice().reverse()],T('neige',.7,.95));poly(c,[...B,...B.slice().reverse().map(([u,v])=>[u,lp(Y(u),v,.55)])],T('glace',.62,.7))}
/* cristal : prisme de glace à trois pans, pointe biseautée ; (x,y) pied, a angle (0 : vers le haut), l longueur, w demi-largeur, v clarté */
function cristal(c,x,y,a,l,w,v){if(l<1)return;v=v||0;c.save();c.translate(x,y);c.rotate(a);const t=l*.74;
  poly(c,[[-w,0],[-w*.86,-t],[-w*.1,-l],[w*.9,-t*.9],[w,0]],T('glace',.3+v));poly(c,[[w*.2,0],[w*.3,-t*.94],[-w*.1,-l],[w*.9,-t*.9],[w,0]],T('glace',.74+v));poly(c,[[-w*.35,0],[-w*.25,-t],[-w*.1,-l],[w*.3,-t*.94],[w*.2,0]],T('glace',.5+v));
  poly(c,[[-w*.86,-t],[-w*.1,-l],[-w*.25,-t]],T('glace',.88+v));c.strokeStyle=T('glace',1,.85);c.lineWidth=Math.max(.7,w*.16);c.beginPath();c.moveTo(w,-1);c.lineTo(w*.9,-t*.9);c.lineTo(-w*.1,-l);c.stroke();c.restore()}
/* pic : un mont à facettes et ravins (LB.vol.mont), la neige tient sur le haut ; o.m sa clarté, o.k son contraste, o.s le côté de la lune */
function pic(c,x,base,w,h,r,o){const rr=o.r||'loin',m=o.m,k=o.k*1.7;LB.vol.mont(c,x,base-h,w,h+4,1+(r()*900|0),[x+(o.s||1)*900,0],{sh:hexa(rr,m-k),mo:hexa(rr,m),lit:hexa(rr,m+k),ns:hexa(rr,m+k*.35),nm6:hexa('neige',.55+m*.3),nl:hexa('neige',.98),rim:T('neige',1,.6)},o.ne||.5,1)}
/* tour de l'ordre, en pierres posées sur l'ellipse que voit un œil à eye (LB.vol.revol) ; (x, by) pied, s échelle, side : côté de la lune. Même silhouette que LB.da.fleche */
function tour(c,x,by,s,o){o=o||{};const side=o.side||1,Rp=o.R||R.pierre,Rt=o.Rt||R.pierre,base={eye:-60,D:420,side,R:Rp},f=o.fin||1;c.save();c.translate(x,by-8*s);c.scale(s,s);let v;
  const lum=(k,b)=>a=>b+.1*Math.cos(a)+k*Math.pow(Math.max(0,(Math.sin(a)*side-.1)/.9),1.3);
  V.revol(c,{...base,prof:y=>27-(8-y)*.08,y0:8,y1:-6,hh:6.5*f,sw:11*f,seed:3+x|0,lum:lum(.62,.2)});
  V.revol(c,{...base,prof:y=>15+(y+80)/76*6.5,y0:-5,y1:-81,hh:7.4*f,sw:10*f,seed:13+x|0,lum:lum(.7,.17)});
  v=V.revol(c,{...base,prof:y=>22,y0:-84,y1:-92,hh:4,sw:7*f,seed:23+x|0,lum:lum(.6,.26)});V.arete(c,v,-92,Rp,side,1.1,1.1);
  V.revol(c,{...base,prof:y=>14.6,y0:-92,y1:-123,hh:5.4*f,sw:7*f,seed:33+x|0,lum:lum(.7,.17)});
  c.fillStyle=o.baie||T('pierre',.02);c.fill(new Path2D('M-6 -97V-111Q-6 -119 0 -119Q6 -119 6 -111V-97Z'));c.strokeStyle=css(ramp(Rp,.8));c.lineWidth=1.1;c.stroke(new Path2D('M'+(side*6)+' -97V-111Q'+(side*6)+' -119 0 -119'));
  v=V.revol(c,{...base,R:Rt,prof:y=>20,y0:-124,y1:-128,hh:4,sw:6*f,seed:43+x|0,lum:lum(.6,.16)});
  V.revol(c,{...base,R:Rt,prof:y=>{const u=(-127-y)/49;return Math.max(.8,20*(1-u)*(1-.42*Math.sin(Math.PI*u)*.55))},y0:-127,y1:-176,hh:4.1*f,sw:4.6*f,j:.35,bruit:.16,ecaille:1,seed:53+x|0,lum:lum(.62,.14)});
  if(o.neige!==0){/* neige sur le versant du toit, sur la collerette ; glaçons dessous */
    c.fillStyle=T('neige',.95);c.fill(new Path2D(side>0?'M0 -178Q3 -160 12 -141Q17 -132 20 -129Q12 -131 9 -127Q6 -133 3 -129Q0 -138 -3 -134Q-2 -160 0 -178Z':'M0 -178Q-3 -160 -12 -141Q-17 -132 -20 -129Q-12 -131 -9 -127Q-6 -133 -3 -129Q0 -138 3 -134Q2 -160 0 -178Z'));
    c.fillStyle=T('neige',.45);c.fill(new Path2D(side>0?'M0 -178Q-3 -160 -9 -144Q-6 -146 -3 -136Q-1 -160 0 -178Z':'M0 -178Q3 -160 9 -144Q6 -146 3 -136Q1 -160 0 -178Z'));
    glacons(c,-20,20,-123.5,9,77+x|0,3.2);neige(c,-21,21,-92.5,3.4,91+x|0,side);glacons(c,-21,21,-84,12,97+x|0,3.6)}
  c.restore()}
/* nappe de lumière sur un calque : fond en bas d'une forme */
const voile=(c,y0,y1,col,a0,a1,x0,x1)=>{c.fillStyle=lg(c,0,y0,0,y1,[[0,css(col,a0)],[1,css(col,a1)]]);c.fillRect(x0==null?-E:x0,Math.min(y0,y1),(x1==null?960+2*E:x1-x0),Math.abs(y1-y0))};
/* la dorure commune, dans l'or terni du chapitre (LB.laiton) */
const OR=LB.laiton(T,'or');
/* le fer des chaînes du chapitre (LB.chaine) */
const CH=()=>LB.chaine.de('#2a4c74','#a9cbe0');
return{CH,OR,E,R,T,D,V,TAU,cl,ez,lp,rn,lg,poly,B,css,ramp,mx,lisse,ligne,brise,forme,rangs,bloc,rond,lumR,dalle,claveaux,membre,BO,hexa,neige,glacon,glacons,cristal,pic,tour,voile}})();
