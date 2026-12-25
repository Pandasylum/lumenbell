/* ===== C4, les ultimes portés par l'esprit : le plein soleil contre la glace (planche seule ; rien dans le jeu avant validation) =====
   Les contres validés restent dessous (l'acier qui rougit, la lune dans le ventre) : c'est l'esprit qui apporte maintenant la chaleur et qui frappe. */
{const {TAU,W,H,cl,sm,eo,w,lp,HZ,sec,rais,braises,coup}=LB.grands,PI=Math.PI;
const GLA=['#173c63','#4f93bd','#a6d6e6','#f4fdff'],SOL=['#5d7389','#b4c0cb','#ffe2ae','#fff4cc','#fffefa'],OR4=['#e8a24a','#ffe08a','#fffdf0'];
const halo=(c,x,y,r,k,a,b)=>{if(k<.01)return;const G=c.createRadialGradient(x,y,2,x,y,r);G.addColorStop(0,'rgba('+(a||'255,248,214')+','+k+')');G.addColorStop(.35,'rgba('+(b||'255,206,110')+','+.4*k+')');G.addColorStop(1,'rgba(240,160,70,0)');c.fillStyle=G;c.fillRect(x-r,y-r,2*r,2*r)};
/* ---------- la Sentinelle : le bouclier du soleil ---------- */
{const h=1.5,E={K:2.8,sol:424,L:16,ne:[.05,.5],part:[2.3,2.95],cour:0,capeUp:.2,
 cles:[[0,22,-104,-1.5,0,.3,1,128],[.42,24,-112,-.8,-.06,.5,1.6,128],[.95,30,-112,-.5,-.08,.6,1.8,134],[1.3,8,-96,-.35,-.22,.7,1.8,112],[h,50,-92,-.05,.3,1.9,5.6,330,1],[h+.08,53,-90,-.02,.33,1.8,5,346],[2.2,50,-92,-.05,.26,.7,2,342],[9,40,-96,-.3,.05,.3,1,330]],
 /* rond, bombé, vu de trois quarts : un soleil gravé, douze rayons, un bord épais */
 arme:{ne:[.22,.62],fn:(c,u)=>{const e=u<h?0:Math.exp(-(u-h)*6),cx=8,rx=17,ry=43,A=c.globalAlpha;c.save();c.fillStyle='#b4631f';c.beginPath();c.ellipse(cx-7,0,rx,ry,0,0,TAU);c.fill();c.fillStyle='#d98a26';c.beginPath();c.ellipse(cx-3.5,0,rx,ry,0,0,TAU);c.fill();
  const G=c.createLinearGradient(cx-rx,-ry,cx+rx,ry);G.addColorStop(0,'#fff4c8');G.addColorStop(.4,'#ffcf62');G.addColorStop(1,'#e2932e');c.fillStyle=G;c.beginPath();c.ellipse(cx,0,rx,ry,0,0,TAU);c.fill();c.strokeStyle='#fffbe6';c.lineWidth=1.3;c.stroke();c.strokeStyle='#b4631f';c.lineWidth=1.6;c.beginPath();c.ellipse(cx+.6,0,rx*.84,ry*.86,0,0,TAU);c.stroke();
  for(let i=0;i<12;i++){const a=i*TAU/12+.13,p=(r,d)=>[cx+1+Math.cos(a+d)*rx*r,Math.sin(a+d)*ry*r],q=[p(.42,-.17),p(i%2?.66:.78,0),p(.42,.17)];c.fillStyle=i%2?'#c97a22':'#b4631f';c.beginPath();q.forEach((z,j)=>c[j?'lineTo':'moveTo'](z[0],z[1]));c.fill()}
  c.fillStyle='#c97a22';c.beginPath();c.ellipse(cx+1.4,0,rx*.4,ry*.38,0,0,TAU);c.fill();c.fillStyle='#fff6d2';c.beginPath();c.ellipse(cx+2.4,0,rx*.33,ry*.32,0,0,TAU);c.fill();if(e>.02){c.globalAlpha=A*e;c.fillStyle='#fffdf0';c.beginPath();c.ellipse(cx,0,rx,ry,0,0,TAU);c.fill()}c.restore()}}};
 const pt=ESP.pts(E,[12,-40],[12,40]),feu=u=>sm(w(u,.6,1.1))*(1-sm(w(u,h+.3,h+1))),cen=u=>ESP.bout(E,u,10);
 CFK.forge={E,C:[[h,.0]],
 derriere(c,u){const v=ESP.vie(E,u);if(v<=0)return;ESP.nuit(c,u,E,0);EL.noir(c,u,[h],[.8]);
  /* le jour se lève derrière la rosace, et entre */{const k=sm(w(u,.35,1.2))*(1-sm(w(u,2.2,3.1))),R=[397,195];c.save();c.beginPath();c.arc(R[0],R[1],138,0,TAU);c.clip();c.globalCompositeOperation='overlay';halo(c,R[0],R[1],190,.95*k);c.globalCompositeOperation='lighter';halo(c,R[0],R[1],170,.4*k);c.restore();const L={r:760,a:[]};for(let i=0;i<7;i++)L.a.push([.12+i*.13,.03+.035*HZ(i,3),.6+.4*HZ(i,6)]);rais(c,R[0],R[1],L,.2*k,'255,226,160')}
  ESP.corps(c,u,E)},
 /* le bouclier prend le soleil et le rend : un large faisceau chauffe l'armure */
 devant(c,u,T,L){const v=ESP.vie(E,u);if(u<5)EL.lien(c,L,u,E);if(v<=0&&u>4)return;const b=cen(u),k=feu(u);if(k>0&&u<h+.1){const a=k*(1-w(u,h-.06,h+.1));for(let n=0;n<11;n++){const z=1-n*.088,X=690,G=c.createLinearGradient(b[0]-10,0,X+110,0),r=n<4?'255,196,96':n<8?'255,222,146':'255,248,220',al=.06*a;G.addColorStop(0,'rgba('+r+',0)');G.addColorStop(.16,'rgba('+r+','+al*1.5+')');G.addColorStop(.6,'rgba('+r+','+al+')');G.addColorStop(1,'rgba('+r+',0)');c.fillStyle=G;c.beginPath();c.moveTo(b[0]-10,b[1]-96*z);c.lineTo(X+110,230-190*z);c.lineTo(X+110,230+190*z);c.lineTo(b[0]-10,b[1]+96*z);c.fill()}
   for(let i=0;i<26;i++){const q=(u*1.5+HZ(i,1))%1,x=lp(b[0]+20,660,q),y=lp(b[1]+(HZ(i,2)-.5)*170,230+(HZ(i,2)-.5)*260,q);c.globalAlpha=a*Math.sin(PI*q);c.fillStyle=i%2?'#fff6d6':'#ffd27a';c.beginPath();c.ellipse(x,y,5+4*HZ(i,4),1.4,Math.atan2(230-b[1],660-b[0]),0,TAU);c.fill()}c.globalAlpha=1}
  if(v>0)halo(c,b[0]+20,b[1],190,.5*v*Math.max(k,.25));
  ESP.sillage(c,u,E,h-.12,h+.02,pt,.22);ESP.arme(c,u,E);const d=u-h;if(d>=0&&d<1.4){const p=[598,228];EL.eclat(c,p,d,3.1,0,7,OR4);EL.buches(c,p,d,12,620,31,0,2.6,444,{T:GLA,k:1.1});EL.traits(c,p,d,60,980,8,-.15,2.6,['#ffd27a','#fffdf0']);braises(c,p[0],p[1],d,44,520,31,0,2.4,1.3)}
  EL.lumiere(c,620,230,Math.max(.45*k,d<0?0:Math.exp(-d*1.6)),700,'255,220,150')}};}
/* ---------- le Grand Blanc : le harpon de soleil, lancé dans le flanc ---------- */
{const h=1.5,E={K:2.7,sol:404,L:74,ne:[.05,.5],part:[2.3,2.95],cour:.1,
 cles:[[0,24,-106,-1.5,-.02,.3,1,104],[.45,22,-116,-1.35,-.06,.5,1.6,104],[.9,10,-122,-.5,-.16,.7,1.9,100],[1.32,-14,-120,-.22,-.3,.8,2,86],[h-.02,48,-108,.0,.3,1.9,5.4,196,1],[1.62,46,-96,.1,.33,1.6,4,204],[2.1,42,-96,-.2,.2,.7,2,200],[9,30,-104,-1.3,0,.3,1,190]]};
 const HP={ne:[.3,.7]},main=u=>{const b=ESP.main(E,u);return[b[0],b[1],ESP.geste(E,u).sa]};
 /* il part de la main, file, se plante et reste ; il fond avec l'esprit */
 const t0=h-.13,pose=(u,B)=>{const M=main(Math.min(u,t0)),q=w(u,t0,h);if(q<=0)return[M[0]+58,M[1]-6+4*Math.sin(u*40)*w(u,1,1.3),M[2]+.08];const a=main(t0),A=[a[0]+58,a[1]-6],x=lp(A[0],B[0],q),y=lp(A[1],B[1],q)-26*Math.sin(PI*q);return[x,y,Math.atan2(B[1]-A[1],B[0]-A[0])+.28*Math.cos(PI*q)*-.6]};
 const harpon=(c,x,y,a,k,al,e)=>{c.save();c.globalAlpha*=al;c.translate(x,y);c.rotate(a);c.scale(2.5*k,2.5*k);const G=c.createLinearGradient(-96,0,-4,0);G.addColorStop(0,'rgba(217,138,38,0)');G.addColorStop(.4,'#e2932e');G.addColorStop(1,'#ffd36a');c.strokeStyle=G;c.lineCap='round';c.lineWidth=5.6;c.beginPath();c.moveTo(-96,0);c.lineTo(-2,0);c.stroke();c.strokeStyle='rgba(255,250,226,.9)';c.lineWidth=1.4;c.beginPath();c.moveTo(-70,-1.4);c.lineTo(-2,-1.4);c.stroke();c.translate(-34,0);ESP.ARMES.harpon(c);if(e>.02){c.globalAlpha*=e;c.fillStyle='#fffdf0';c.beginPath();c.ellipse(40,0,46,9,0,0,TAU);c.fill()}c.restore()};
 CFK.lune={E,h,
 derriere(c,u,T){if(ESP.vie(E,u)<=0)return;EL.noir(c,u,[h],[.8]);ESP.corps(c,u,E)},
 devant(c,u,T,L,S,P){if(u<5)EL.lien(c,L,u,E);const v=ESP.vie(E,u);if(v<=0)return;const B=[P[0]-14,P[1]],k=sm(w(u,...HP.ne)),e=u<h?.35*w(u,.8,1.35):Math.exp(-(u-h)*5),al=k*v;const[x,y,a]=pose(u,B);
  if(u>t0)for(let i=5;i>0;i--){const t=u-i*.013;if(t<t0||t>h)continue;const q=pose(t,B);harpon(c,q[0],q[1],q[2],1,.16*al,0)}halo(c,x,y,170,.55*al*(u<h?1:.7));harpon(c,x+(u>h?6*Math.sin((u-h)*60)*Math.exp(-(u-h)*9):0),y,a,.4+.6*k,al,e);
  const d=u-h;if(d>=0&&d<1.4){EL.eclat(c,B,d,2.9,PI*.9,5,OR4);EL.buches(c,B,d,11,520,33,-PI/2,3.6,470,{T:GLA,k:1.1});EL.traits(c,B,d,54,900,8,-PI/2,5,['#ffd27a','#fffdf0']);braises(c,B[0],B[1],d,40,460,33,-PI/2,5,1.3)}
  EL.lumiere(c,B[0],B[1],Math.max(.3*v,d<0?0:Math.exp(-d*1.6)),700,'255,220,150')}};}
/* ---------- le Grand Blanc, dernier coup : l'esprit tend sa lanterne, tout son soleil entre par la gueule ---------- */
{const E={K:2.7,sol:404,L:80,ne:[-.1,.26],part:[1.5,2.1],cour:.3,
 cles:[[0,26,-112,-1.4,-.04,.3,1,96],[.2,16,-112,-1.0,-.12,.5,1.6,92],[.42,42,-100,-.34,.18,1.2,3.4,132,1],[1.1,44,-99,-.3,.22,1.1,3,138],[1.35,36,-106,-.6,.06,.6,2,134],[9,28,-110,-1.4,0,.3,1,130]]};
 CFK.fin={E,lampe:u=>ESP.bout(E,u,6),
 derriere(c,u){if(ESP.vie(E,u)>0)ESP.corps(c,u,E)},
 devant(c,u,T,L,S){const v=ESP.vie(E,u);if(v<=0)return;EL.lien(c,L,u+.1,E);const b=this.lampe(u);halo(c,b[0],b[1],210,.8*v*sm(w(u,.1,.4)));EL.lumiere(c,b[0]+160,b[1],.7*v*sm(w(u,.25,.5)),700,'255,220,150')}};}
}
