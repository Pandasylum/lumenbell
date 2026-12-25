/* ===== C4, les ultimes portés par l'esprit : le plein soleil contre la glace (planche seule ; rien dans le jeu avant validation) =====
   Les contres validés restent dessous (l'acier qui rougit, la lune dans le ventre) : c'est l'esprit qui apporte maintenant la chaleur et qui frappe. */
ESP.LW=900;
{const {TAU,W,H,cl,sm,eo,w,lp,HZ,sec,rais,braises,coup}=LB.grands,PI=Math.PI;
const GLA=['#173c63','#4f93bd','#a6d6e6','#f4fdff'],SOL=['#5d7389','#b4c0cb','#ffe2ae','#fff4cc','#fffefa'],OR4=['#e8a24a','#ffe08a','#fffdf0'];
/* sous nos coups, plus d'étoile : ce sont les morceaux et les braises qui disent le choc */
{const o=LB.grands.coup;LB.grands.coup=function(){if(!CFK.on)return o.apply(this,arguments)}}
/* étincelles en quatre gerbes, étalées le long de la surface touchée */
const gerbes=(c,p,d,n,v,an,ou,larg,sd)=>{for(let g=0;g<4;g++){const q=(g-1.5)/1.5;EL.traits(c,[p[0]-Math.sin(an)*q*larg,p[1]+Math.cos(an)*q*larg],d-HZ(g,sd)*.05,Math.round(n/4),v,sd+g*7,an+q*ou*.5,ou/5,['#ffd27a','#fffdf0'])}};
const halo=(c,x,y,r,k,a,b)=>{if(k<.01)return;const G=c.createRadialGradient(x,y,2,x,y,r);G.addColorStop(0,'rgba('+(a||'255,248,214')+','+k+')');G.addColorStop(.35,'rgba('+(b||'255,206,110')+','+.4*k+')');G.addColorStop(1,'rgba(240,160,70,0)');c.fillStyle=G;c.fillRect(x-r,y-r,2*r,2*r)};
/* ---------- les Frères : la lame du soleil ----------
   On ne le tue pas, on tranche son gel : le premier passage emporte les cristaux de son dos, le second la lanterne de glace qu'il tient. La lame touche aussi la terrasse : la neige s'ouvre jusqu'à la pierre, et reste ouverte. */
{const C=[.98,1.5],E={K:2.3,sol:0,L:36,ne:[.05,.45],part:[2.0,2.7],cour:.15,cles:null,
 arme:{ne:[.25,.6],fn:(()=>{const P=new Path2D('M-8 -7L10 -8C44 -13 82 -10 116 12C84 7 48 7 10 9L-8 7Z'),F=new Path2D('M-8 0L10 1C48 -2 84 0 116 12C84 7 48 7 10 9L-8 7Z');return c=>{ESP.or(c,P,F,[0,-12,0,12]);c.fillStyle='#c9701f';c.fillRect(-9,-12,7,24);c.fillStyle='#fffbe6';c.fillRect(-9,-12,2.2,24)}})()}};
 const cl0=x=>[[0,18,-102,-1.45,0,.3,1,x],[.42,2,-70,.9,-.1,.5,1.6,x],[.74,-8,-60,1.2,-.18,.7,1.9,x-10],[C[0],34,-92,-.12,.16,1.7,5,x+16,1],[1.12,28,-124,-1.2,.04,1.2,3,x+18],[1.32,14,-132,-1.8,-.1,.8,2,x+34],[C[1],36,-66,.5,.34,1.9,5.6,x+74,1],[1.62,34,-58,.72,.36,1.7,4.6,x+76],[2.1,30,-74,.3,.16,.7,2,x+66],[9,26,-100,-1.3,0,.3,1,x+60]];
 const pt=ESP.pts(E,[116,12],[8,0]);
 /* l'entaille dans la neige : un bord qui a de l'épaisseur, la pierre mouillée au fond, la chaleur qui s'en va */
 const L1=[[-70,8],[-20,1],[36,4],[84,-3],[150,1],[214,-6],[268,-3],[330,-9]],fente=(c,cam,u)=>{const d=u-C[1];if(d<0)return;const X=CFK.fr,q=eo(w(d,0,.1)),ch=1-sm(w(d,.5,4.5)),U=[],D=[],n=36,m=Math.round(n*q),px=(x,y)=>CFK.o.PX(X.u0+x-cam,X.y+y);for(let i=0;i<=m;i++){const v=i/n*(L1.length-1),a=Math.min(L1.length-2,v|0),r=v-a,x=lp(L1[a][0],L1[a+1][0],r),y=lp(L1[a][1],L1[a+1][1],r)+14,h=(16*Math.pow(Math.sin(PI*Math.min(1,i/n)),.6))*(.6+.75*HZ(i,71));U.push([px(x,y)+(HZ(i,72)-.5)*5,X.y+y-h*.55]);D.push([px(x,y)+(HZ(i,73)-.5)*5,X.y+y+h*.6])}
  if(U.length<2)return;const f=(a,b,col)=>{c.fillStyle=col;c.beginPath();a.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));b.slice().reverse().forEach(p=>c.lineTo(p[0],p[1]));c.fill()},o=(P,k)=>P.map((p,i)=>[p[0],p[1]+k*(.5+.8*HZ(i,74))]);
  f(o(U,-4.5),D,'#e9f6f4');f(U,o(D,3.2),'#8fbdd0');f(U,D,'#16263f');f(o(U,2.6),D,'#24405e');f(o(U,-1),U,'#5d8fb0');
  if(ch>.02){const A=c.globalAlpha;c.globalAlpha=A*ch;f(o(D,-4.4),o(D,.6),'#c9601c');f(o(D,-2.2),o(D,.2),'#ffce78');c.globalAlpha=A;for(let i=4;i<U.length-3;i+=6)halo(c,U[i][0],U[i][1]+4,40,.22*ch)}};
 CFK.freres={E,C:[[C[0],.02],[C[1],.05]],
 gestes(h,u){if(u>2.9)return;const k=sm(w(u,.0,.35))*(1-sm(w(u,2.3,2.9)));if(k<=0||u>C[1]+.9)return;h.pose='raise';h.k=k*(1-sm(w(u,1.9,2.4)));h.glow=Math.max(h.glow,k)},
 derriere(c,u,cam){E.sol=CFK.fr.sol;E.cles=E.cles||cl0(104);if(u<2.8){ESP.nuit(c,u,E,.34);
   const k=sm(w(u,.3,1))*(1-sm(w(u,2,2.8)));halo(c,CFK.fr.x+60,E.sol-150,430,.42*k);ESP.corps(c,u,E)}fente(c,cam,u)},
 devant(c,u,L,cam){if(!L||u>4.4)return;const X=CFK.fr,O=CFK.o;if(u<2.9)EL.lien(c,L,u,E);const v=ESP.vie(E,u);
  C.forEach(h=>ESP.sillage(c,u,E,h-.12,h+.03,u=>{const[p,q]=pt(u);return[p,[lp(p[0],q[0],.42),lp(p[1],q[1],.42)]]},.16));if(v>0)ESP.arme(c,u,E);
  /* premier passage : le dos */{const d=u-C[0],p=[X.x+34,X.y-112];if(d>=0&&d<1.4){gerbes(c,p,d,24,620,-.9,1.7,22,8);O.N.debris(c,p[0],p[1],d,{n:16,r0:34,v:360,s:.42,dir:-.7,ouv:2,sol:X.y+6,vie:1.35,seed:61,ech:.6});braises(c,p[0],p[1],d,24,300,21,-.9,2,1)}}
  /* second : la lanterne, puis la neige qui s'ouvre d'un bout à l'autre */{const d=u-C[1],p=[X.x-28,X.y-62];if(d>=0&&d<1.8){gerbes(c,p,d,22,560,-.4,1.8,20,9);O.N.debris(c,p[0],p[1],d,{n:12,r0:24,v:330,s:.4,dir:-.8,ouv:2.2,sol:X.y+6,vie:1.3,seed:67,ech:.5});
  /* la neige ouverte retombe en mottes, de part et d'autre */for(let i=0;i<46;i++){const e=d-.1*HZ(i,81);if(e<=0)continue;const x0=lp(-62,322,HZ(i,81)),vx=(HZ(i,82)-.35)*150,vy=-(90+250*HZ(i,83)),y0=X.y+13,z=(2.2+5*HZ(i,84)*HZ(i,85))*(1-sm(w(d,1.2,1.8))),so=y0+(HZ(i,86)-.4)*22,Y=Math.min(so,y0+vy*e+430*e*e),X_=O.PX(X.u0+x0+vx*Math.min(e,.75)-cam,X.y+10),a=HZ(i,87)*6+(Y<so?e*5:0);c.save();c.translate(X_,Y);c.rotate(a);c.fillStyle='#7fb0c8';c.beginPath();c.moveTo(-z,z*.5);c.lineTo(-z*.5,-z*.8);c.lineTo(z*.7,-z*.7);c.lineTo(z*1.1,z*.3);c.lineTo(z*.2,z*.9);c.fill();c.fillStyle='#f3fbf8';c.beginPath();c.moveTo(-z*.8,z*.1);c.lineTo(-z*.5,-z*.8);c.lineTo(z*.7,-z*.7);c.lineTo(z*.6,z*.1);c.fill();c.restore()}}}
  EL.lumiere(c,X.x,X.y-80,Math.max(.32*v,.42*Math.exp(-Math.abs(u-C[1])*3)*(u>=C[1]?1:0)),620,'255,220,150')}};}
/* ---------- la Sentinelle : le bouclier du soleil ---------- */
{const h=1.5,E={K:2.8,sol:424,L:16,ne:[.05,.5],part:[2.3,2.95],cour:0,capeUp:.2,
 cles:[[0,22,-104,-1.5,0,.3,1,128],[.42,24,-112,-.8,-.06,.5,1.6,128],[.95,30,-112,-.5,-.08,.6,1.8,134],[1.3,8,-96,-.35,-.22,.7,1.8,112],[h,50,-92,-.05,.3,1.9,5.6,330,1],[h+.08,53,-90,-.02,.33,1.8,5,346],[2.2,50,-92,-.05,.26,.7,2,342],[9,40,-96,-.3,.05,.3,1,330]],
 /* rond, bombé, vu de trois quarts : un soleil gravé, douze rayons, un bord épais */
 arme:{ne:[.22,.62],fn:(c,u)=>{const e=u<h?0:Math.exp(-(u-h)*6),cx=8,rx=17,ry=43,A=c.globalAlpha;c.save();c.fillStyle='#b4631f';c.beginPath();c.ellipse(cx-7,0,rx,ry,0,0,TAU);c.fill();c.fillStyle='#d98a26';c.beginPath();c.ellipse(cx-3.5,0,rx,ry,0,0,TAU);c.fill();
  const G=c.createLinearGradient(cx-rx,-ry,cx+rx,ry);G.addColorStop(0,'#fff4c8');G.addColorStop(.4,'#ffcf62');G.addColorStop(1,'#e2932e');c.fillStyle=G;c.beginPath();c.ellipse(cx,0,rx,ry,0,0,TAU);c.fill();c.strokeStyle='#fffbe6';c.lineWidth=1.3;c.stroke();c.strokeStyle='#b4631f';c.lineWidth=1.6;c.beginPath();c.ellipse(cx+.6,0,rx*.84,ry*.86,0,0,TAU);c.stroke();
  for(let i=0;i<12;i++){const a=i*TAU/12+.13,p=(r,d)=>[cx+1+Math.cos(a+d)*rx*r,Math.sin(a+d)*ry*r],q=[p(.42,-.17),p(i%2?.66:.78,0),p(.42,.17)];c.fillStyle=i%2?'#c97a22':'#b4631f';c.beginPath();q.forEach((z,j)=>c[j?'lineTo':'moveTo'](z[0],z[1]));c.fill()}
  c.fillStyle='#c97a22';c.beginPath();c.ellipse(cx+1.4,0,rx*.4,ry*.38,0,0,TAU);c.fill();c.fillStyle='#fff6d2';c.beginPath();c.ellipse(cx+2.4,0,rx*.33,ry*.32,0,0,TAU);c.fill();if(e>.02){c.globalAlpha=A*e;c.fillStyle='#fffdf0';c.beginPath();c.ellipse(cx,0,rx,ry,0,0,TAU);c.fill()}c.restore()}}};
 const pt=ESP.pts(E,[12,-40],[12,40]),feu=u=>sm(w(u,.6,1.1))*(1-sm(w(u,h+.3,h+1))),cen=u=>ESP.bout(E,u,10);
 /* ce que le bouclier fait à l'armure : il entre par la poitrine ouverte et crève la dossière ; le bord est de la vraie tôle, on voit la salle au travers, et cela reste jusqu'à sa mort */
 const TR=[[-66,-238],[-58,-250],[-52,-246],[-47,-264],[-37,-257],[-29,-270],[-22,-256],[-12,-259],[-15,-243],[-4,-236],[-14,-226],[-8,-211],[-21,-212],[-27,-198],[-37,-208],[-48,-197],[-52,-211],[-64,-211],[-59,-224]],ME=[-35,-232];
 CFK.tole={cuit(){const P=__PL;return this.b||(this.b=P.cadree(P.BU,c=>{const b=P.Q.buste2;c.drawImage(b,...b.cadre);const T=P.T,n=TR.length,I=TR.map((m,i)=>{const x=m[0]-ME[0],y=m[1]-ME[1],l=Math.hypot(x,y),k=1+(4+6*HZ(i,4))/l;return[ME[0]+x*k,ME[1]+y*k]});
   c.save();c.globalCompositeOperation='source-atop';c.lineJoin='round';P.traj(c,I);c.closePath();c.strokeStyle='rgba(2,6,18,.75)';c.lineWidth=7;c.stroke();for(let i=0;i<n;i++){const j=(i+1)%n,a=Math.atan2((TR[i][1]+TR[j][1])/2-ME[1],(TR[i][0]+TR[j][0])/2-ME[0]),v=.5+.42*Math.sin(a+.6);P.pol(c,[TR[i],TR[j],I[j],I[i]],T('acier',v));P.pol(c,[TR[i],I[i],[(I[i][0]+I[j][0])/2,(I[i][1]+I[j][1])/2]],T('acier',Math.min(1,v+.22)))}
   P.traj(c,I);c.closePath();c.strokeStyle=T('acier',.95);c.lineWidth=.9;c.stroke();
   for(const L of [[[-4,-236],[8,-240],[14,-232],[27,-236],[36,-228]],[[-8,-211],[4,-204],[10,-208],[22,-198]],[[-29,-270],[-24,-280],[-28,-290]]]){LB.fx.brisure(c,L,1,3,'#020817',.35);LB.fx.brisure(c,L.map(q=>[q[0]+1,q[1]+1.2]),1,1,T('acier',.9),.35)}c.restore();
   c.save();c.globalCompositeOperation='destination-out';P.pol(c,TR,'#000');c.restore();
   /* langues de tôle tordues vers le vide */for(const i of [2,6,9,12,15]){const m=TR[i],a=TR[i-1],e=TR[i+1],q=[m[0]+(ME[0]-m[0])*.34+4,m[1]+(ME[1]-m[1])*.3+3];P.pol(c,[a,q,e],T('acier',.2));P.pol(c,[a,q,m],T('acier',.62))}}))},
  /* les morceaux : taillés dans la dossière, chassés derrière elle, ils restent au sol */
  bouts(ch){const P=__PL;this.m=this.m||{};return this.m[ch]||(this.m[ch]=[[[-66,-238],[-52,-246],[-47,-264],[-37,-257],[-35,-232],[-59,-224]],[[-37,-257],[-29,-270],[-12,-259],[-15,-243],[-4,-236],[-35,-232]],[[-35,-232],[-14,-226],[-8,-211],[-27,-198],[-37,-208]],[[-35,-232],[-37,-208],[-48,-197],[-64,-211],[-59,-224]]].map((L,i)=>{const k=1.25,g=L.reduce((a,q)=>[a[0]+q[0]/L.length,a[1]+q[1]/L.length],[0,0]),Z=L.map(q=>[g[0]+(q[0]-g[0])*k,g[1]+(q[1]-g[1])*k]);return LB.cacheLayer(80,80,c=>{c.translate(40-g[0],40-g[1]);P.brut(c,Z,x=>{P.pol(x,[[-140,-300],[60,-300],[60,-160],[-140,-160]],P.T('acier',.5));P.pol(x,Z.map((q,j)=>j%2?q:[q[0]+9,q[1]+7]),P.T('acier',.28));P.pol(x,[Z[0],Z[1],g],P.T('acier',.8))},0);if(ch){c.globalCompositeOperation='source-atop';c.fillStyle='rgba(206,74,18,.62)';c.fillRect(-400,-400,900,900);}},{k:2})}))},
  vole(c,u){const d=u-h;if(d<0)return;const M=this.bouts(0),F=this.bouts(1),q0=1-sm(w(d,.5,2.6));[[300,-240,7],[390,-120,-5.4],[250,-60,4.2],[170,-300,-7.6]].forEach((v,i)=>{const q=Math.round(v[2]*.9/Math.PI)*Math.PI+[.2,-.16,.1,-.12][i];__PL.piece(c,[x=>{x.drawImage(M[i],-40,-40,80,80);if(q0>0){const A=x.globalAlpha;x.globalAlpha=A*q0;x.drawImage(F[i],-40,-40,80,80);x.globalAlpha=A}},-35+[-10,8,10,-8][i],-232+[-10,-12,14,14][i],v[0],v[1],[-7,-6,-8,-5][i],0,q,0],d)})}};
 CFK.forge={E,C:[[h,.0]],
 derriere(c,u){const v=ESP.vie(E,u);if(v<=0)return;ESP.nuit(c,u,E,0);EL.noir(c,u,[h],[.8]);
  /* le jour se lève derrière la rosace, et entre */{const k=sm(w(u,.35,1.2))*(1-sm(w(u,2.2,3.1))),R=[397,195];c.save();c.beginPath();c.arc(R[0],R[1],138,0,TAU);c.clip();c.globalCompositeOperation='overlay';halo(c,R[0],R[1],190,.95*k);c.globalCompositeOperation='lighter';halo(c,R[0],R[1],170,.4*k);c.restore();const L={r:760,a:[]};for(let i=0;i<7;i++)L.a.push([.12+i*.13,.03+.035*HZ(i,3),.6+.4*HZ(i,6)]);rais(c,R[0],R[1],L,.2*k,'255,226,160')}
  ESP.corps(c,u,E)},
 /* le bouclier prend le soleil et le rend : un large faisceau chauffe l'armure */
 devant(c,u,T,L){const v=ESP.vie(E,u);if(u<5)EL.lien(c,L,u,E);if(v<=0&&u>4)return;const b=cen(u),k=feu(u);if(k>0&&u<h+.1){const a=k*(1-w(u,h-.06,h+.1));for(let n=0;n<11;n++){const z=1-n*.088,X=690,G=c.createLinearGradient(b[0]-10,0,X+110,0),r=n<4?'255,196,96':n<8?'255,222,146':'255,248,220',al=.06*a;G.addColorStop(0,'rgba('+r+',0)');G.addColorStop(.16,'rgba('+r+','+al*1.5+')');G.addColorStop(.6,'rgba('+r+','+al+')');G.addColorStop(1,'rgba('+r+',0)');c.fillStyle=G;c.beginPath();c.moveTo(b[0]-10,b[1]-96*z);c.lineTo(X+110,230-190*z);c.lineTo(X+110,230+190*z);c.lineTo(b[0]-10,b[1]+96*z);c.fill()}
   for(let i=0;i<26;i++){const q=(u*1.5+HZ(i,1))%1,x=lp(b[0]+20,660,q),y=lp(b[1]+(HZ(i,2)-.5)*170,230+(HZ(i,2)-.5)*260,q);c.globalAlpha=a*Math.sin(PI*q);c.fillStyle=i%2?'#fff6d6':'#ffd27a';c.beginPath();c.ellipse(x,y,5+4*HZ(i,4),1.4,Math.atan2(230-b[1],660-b[0]),0,TAU);c.fill()}c.globalAlpha=1}
  if(v>0)halo(c,b[0]+20,b[1],190,.5*v*Math.max(k,.25));
  ESP.sillage(c,u,E,h-.12,h+.02,pt,.22);ESP.arme(c,u,E);const d=u-h;if(d>=0&&d<1.4){const p=[598,228];gerbes(c,[640,206],d,44,900,-.1,2.2,60,8);braises(c,p[0],p[1],d,44,520,31,0,2.4,1.3)}
  EL.lumiere(c,620,230,Math.max(.45*k,d<0?0:Math.exp(-d*1.6)),700,'255,220,150')}};}
/* ---------- le Grand Blanc : le harpon de soleil, lancé dans le flanc ---------- */
{const h=1.5,E={K:2.7,sol:404,L:74,ne:[.05,.5],part:[2.3,2.95],cour:.1,
 cles:[[0,24,-106,-1.5,-.02,.3,1,104],[.45,22,-116,-1.35,-.06,.5,1.6,104],[.9,10,-122,-.5,-.16,.7,1.9,100],[1.32,-14,-120,-.22,-.3,.8,2,86],[h-.02,34,-108,.0,.3,1.9,5.4,196,1],[1.62,32,-96,.1,.33,1.6,4,204],[2.1,30,-96,-.2,.2,.7,2,200],[9,30,-104,-1.3,0,.3,1,190]]};
 const HP={ne:[.3,.7]},main=u=>{const b=ESP.main(E,u);return[b[0],b[1],ESP.geste(E,u).sa]};
 /* il part de la main, file, se plante et reste ; il fond avec l'esprit */
 const t0=h-.13,pose=(u,B)=>{const M=main(Math.min(u,t0)),q=w(u,t0,h);if(q<=0)return[M[0]+58,M[1]-6+4*Math.sin(u*40)*w(u,1,1.3),M[2]+.08];const a=main(t0),A=[a[0]+58,a[1]-6],x=lp(A[0],B[0],q),y=lp(A[1],B[1],q)-74*Math.sin(PI*q);return[x,y,Math.atan2(B[1]-A[1]-74*PI*Math.cos(PI*q),B[0]-A[0])]};
 const harpon=(c,x,y,a,k,al,e,enf)=>{c.save();c.globalAlpha*=al;c.translate(x,y);c.rotate(a);c.scale(2.5*k,2.5*k);const G=c.createLinearGradient(-96,0,-4,0);G.addColorStop(0,'rgba(217,138,38,0)');G.addColorStop(.4,'#e2932e');G.addColorStop(1,'#ffd36a');c.strokeStyle=G;c.lineCap='round';c.lineWidth=5.6;c.beginPath();c.moveTo(-96,0);c.lineTo(-2,0);c.stroke();c.strokeStyle='rgba(255,250,226,.9)';c.lineWidth=1.4;c.beginPath();c.moveTo(-70,-1.4);c.lineTo(-2,-1.4);c.stroke();if(e>=0&&enf){c.beginPath();c.rect(-120,-60,120+enf,120);c.clip()}c.translate(-34,0);ESP.ARMES.harpon(c);if(e>.02){c.globalAlpha*=e;c.fillStyle='#fffdf0';c.beginPath();c.ellipse(40,0,46,9,0,0,TAU);c.fill()}c.restore()};
 CFK.lune={E,h,
 derriere(c,u,T){if(ESP.vie(E,u)<=0)return;EL.noir(c,u,[h],[.8]);ESP.corps(c,u,E)},
 devant(c,u,T,L,S,P){if(u<5)EL.lien(c,L,u,E);const v=ESP.vie(E,u);if(v<=0)return;const B=[P[0],P[1]],k=sm(w(u,...HP.ne)),e=u<h?.35*w(u,.8,1.35):Math.exp(-(u-h)*5),al=k*v;let[x,y,a]=pose(u,B);if(u>h)a=.62+S.a;
  if(u>t0)for(let i=5;i>0;i--){const t=u-i*.013;if(t<t0||t>h)continue;const q=pose(t,B);harpon(c,q[0],q[1],q[2],1,.16*al,0)}halo(c,x,y,170,.55*al*(u<h?1:.7));harpon(c,x+(u>h?6*Math.sin((u-h)*60)*Math.exp(-(u-h)*9):0),y,a,.4+.6*k,al,e,u>h?-4:0);
  const d=u-h;if(d>=0&&d<1.4){gerbes(c,B,d,20,820,-2.2,1.9,30,8);braises(c,B[0],B[1],d,40,460,33,-PI/2,5,1.3)}
  EL.lumiere(c,B[0],B[1],Math.max(.3*v,d<0?0:Math.exp(-d*1.6)),700,'255,220,150')}};}
/* ---------- le Grand Blanc, dernier coup : l'esprit tend sa lanterne, tout son soleil entre par la gueule ---------- */
{const E={K:2.7,sol:404,L:44,ne:[-.1,.26],part:[1.3,1.75],cour:.3,
 cles:[[0,26,-106,-1.4,-.04,.3,1,96],[.2,10,-92,-.6,-.12,.5,1.6,92],[.42,54,-80,.12,.24,1.2,3.4,140,1],[1.0,55,-79,.1,.26,1.1,3,146],[1.3,30,-92,-.5,.06,.6,2,134],[9,28,-106,-1.4,0,.3,1,130]]};
 CFK.fin={E,lampe:u=>ESP.bout(E,u,6),
 derriere(c,u){if(ESP.vie(E,u)>0)ESP.corps(c,u,E)},
 devant(c,u,T,L,S){const v=ESP.vie(E,u);if(v<=0)return;EL.lien(c,L,u+.1,E);const b=this.lampe(u);halo(c,b[0],b[1],210,.8*v*sm(w(u,.1,.4)));EL.lumiere(c,b[0]+160,b[1],.7*v*sm(w(u,.25,.5)),700,'255,220,150')}};}
}
