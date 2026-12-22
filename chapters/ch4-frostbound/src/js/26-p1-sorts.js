/* ---------- phase I : les sorts des Frères (planche docs/planches/c4-p1-da.html) ----------
   Ce qui touche le sol est posé en vraie fuite (PG : un point du monde u au rang y), donc rien ne glisse. q : un sort (22-p1-logic.js), q.ch = avance de la terrasse à son impact.
   ph : 'sol' sous les personnages, 'dos' derrière le Veilleur, 'dev' devant. */
const T4=K4.T,poly=K4.poly,PG=(u,y,cam)=>P1D.PX(u-cam,y);
/* avancée du sillon, 0 à 1 : le second gel part d'un coup, le gel gardé court à moitié puis attend */
function gelU(q,T){return q.echo?Math.pow(cl((T-q.t0)/1.1),1.7):q.hold?.42*es((T-q.t0)/.55)+.58*Math.pow(cl((T-(q.th-.65))/.65),1.8):Math.pow(cl((T-q.t0)/1.2),1.7)}
/* lance : elle se forme au-dessus de la paume, recule, puis file droit ; s : 0 au départ, 1 à l'impact */
function lanceGeo(b,q,P,T){const F=[P.hand[0]-q.dir*4,P.hand[1]-17],Hh=[q.ch+VX+q.dir*22,q.hit?VY-84:VY-76],dx=Hh[0]-F[0],dy=Hh[1]-F[1],L=Math.hypot(dx,dy)||1,fl=.34+L/1100,tl=q.th-fl,
  /* recul d'élan avant le départ (le long de la ligne de vol), puis accélération jusqu'à l'impact */
  pb=9*es((T-(tl-.3))/.3),B0=[F[0]-dx/L*pb,F[1]-dy/L*pb],s=(T-tl)/fl,k=s<=0?0:s<1?s*s:2*s-1,D=[Hh[0]-B0[0],Hh[1]-B0[1]];
  return{x:B0[0]+D[0]*k,y:B0[1]+D[1]*k+(s<=0?Math.sin(T*2.3)*1.5*(1-pb/9):0),a:Math.atan2(dy,dx),s,Hh}}
/* feuillets : ils se rangent en colonne, des chevilles à la tête, partent en ligne, puis retombent et restent dans la neige */
function drawPages(c,b,q,st,P,T,cam,ph){const lg=q.long||0,N=lg?16:9,sp=lg?lg/N:.028;if(T<q.t0-.3||T>q.th+lg+8)return;const op=es((T-(q.t0-.3))/.45)*(1-es((T-(q.th+lg+.2))/.5));
  if(ph!=='dos')return;
  bookShape(c,P.hand[0]-cam,P.hand[1],op,q.dir);
  for(let k=0;k<N;k++){const hk=VY-22-((k*3)%7)*17.5,C=[P.hand[0]-q.dir*(20+(k%2)*9),hk],arr=q.th+k*sp,dx=(q.ch+P1T.v*(arr-q.th))+VX+q.dir*20-C[0],fl=.36+Math.abs(dx)/1100,tl=arr-fl,
      tk=lg?tl-.8:q.t0+.12+k*.07,rise=es((T-tk)/.5);if(rise<=0)continue;const s=(T-tl)/fl;
    let x=lerp(P.hand[0],C[0],rise),y=lerp(P.hand[1]-8,C[1],rise),a=Math.sin(T*2.6+k*1.7)*.35,f=Math.cos(T*3.1+k*2.3);
    if(s>0){/* vol en ligne, puis la page ralentit, retombe et se pose dans la neige : elle y reste */
      const kk=s<1?s*s:1+2*(1-Math.exp(-(s-1)*1.3))/1.3,fall=es((s-1.15)/2.6);x=C[0]+q.dir*7+(dx-q.dir*7)*kk;
      y=lerp(C[1]+(Math.sin(kk*5+k)-Math.sin(k))*3,VY+9+(k%3)*8,fall);a*=(1-cl(s*3))+0;f=lerp(Math.cos(T*3.1+k*2.3+kk*9),.3,fall);a=Math.sin(kk*4+k)*.5*(1-fall)*cl(s*2)+a*(1-cl(s*2))}
    else x+=q.dir*7*es((T-(tl-.28))/.28);
    pageShape(c,x-cam,y,a,f,.7+.75*rise)}}
/* boule : son rayon grossit en roulant */
function bouleGeo(b,q,st,T){const tr=q.th-P1T.roule,s=(T-tr)/P1T.roule,stop=es((T-q.th-1.5)/.6);return{r:(q.big?16+30*cl(s):12+17*cl(s))*es((T-(tr-.7))/.6),flat:1-.4*stop}}
function drawCast(c,b,q,st,P,T,cam,ph){if(q.k==='mur')return;if(q.k==='gel')drawGel(c,b,q,st,T,cam,ph);else if(q.k==='lance')drawLance(c,b,q,st,P,T,cam,ph);else if(q.k==='pages')drawPages(c,b,q,st,P,T,cam,ph);else drawBoule(c,b,q,st,T,cam,ph)}
/* sillon de gel : il court dans la dalle, la glace perce derrière sa tête et culmine sous le Veilleur */
const drawGel=(c,b,q,st,T,cam,ph)=>{if(T<q.t0||T>q.th+6.5)return;const ya=st.y+b.dy+6,yi=VY+5,Ua=st.uu-q.dir*34/P1D.S(ya),Ui=Uh(q.ch,yi,q.dir*10),r=rnd(7+b.i*3+(q.dir<0?50:0)),n=16,W=[];for(let i=0;i<=n;i++){const u=i/n,y=lerp(ya,yi,u)+(i%2?-3:3)*(r()+.3)*(i===n?0:1);W.push([lerp(Ua,Ui,u),y])}
  const pts=W.map(p=>[PG(p[0],p[1],cam),p[1]]),u=gelU(q,T),d=T-q.th,sink=1-es((d-.3)/.45);
  if(ph==='sol'){G4.sillon(c,pts,u,3.6,1-es((d-.9)/1.2));if(u>.02&&u<1){const k=Math.min(n,Math.floor(u*n)),h=pts[k];LB.fx.etoile(c,h[0],h[1]-2,17,6,T*5,'#fbfff6',.3)}return}
  if(ph!=='dos')return;
  for(let j=1;j<=n;j++){const uj=j/n,g=es((u-uj+.02)/.09);if(g<=0)continue;const big=j>=n-2,k=big?Math.max(g*sink,.26*g*(1-es((d-5)/1.5))):g*sink;if(k<=.02)continue;big?G4.gPt(c,j+b.i,pts[j][0],pts[j][1]+4,[.8,1.12,.9][j-n+2]*(q.big?1.3:1),k*(1+.12*bell((d-.02)/.12))):G4.gPt(c,j*2+b.i,pts[j][0],pts[j][1]+3,.38+.1*(j%3),k)}
  G4.poudre(c,pts[n][0],pts[n][1],d+.03,44,34,b.i,.7);G4.bris(c,pts[n][0],pts[n][1]-26,d,12,110,300+b.i,.6)};
/* lance de glace : elle pousse cristal par cristal au-dessus de la paume, recule, file avec un ruban de givre */
const drawLance=(c,b,q,st,P,T,cam,ph)=>{if(T<q.t0||T>q.th+3.4)return;const g=es((T-q.t0)/.6),G=lanceGeo(b,q,P,T),X=G.x-cam;
  if(q.hit&&G.s>=1){if(ph==='dev'){G4.bris(c,G.Hh[0]-cam,G.Hh[1],T-q.th,22,200,410,.8);LB.fx.lames(c,G.Hh[0]-cam,G.Hh[1],6,20+60*es((T-q.th)/.12),11,.5,9*(1-cl((T-q.th)/.3)),['#3f96bf','#c9f0f2','#fbfff6'])}return}
  if(ph==='sol'&&G.s>0&&G.s<2.5){c.fillStyle='rgba(8,26,66,.34)';c.beginPath();c.ellipse(X+q.dir*70,VY+6,62,3.6,0,0,TAU);c.fill()}
  if(ph!=='dos'||G.s>=2.6)return;const an=Math.atan2(Math.sin(G.a)*.5,Math.cos(G.a)),ca=Math.cos(an),sa=Math.sin(an);
  if(G.s>0){const L=60+170*cl(G.s*1.6),x0=X-ca*120,y0=G.y-sa*120;LB.fx.ruban(c,v=>x0-ca*L*(1-v),v=>y0-sa*L*(1-v)+Math.sin(v*9-T*16)*3*(1-v),0,1,1,T,G4.RUB)}
  else{/* éclats de givre qui viennent se souder au fût */const r=rnd(40+b.i),f=(T-q.t0)/.6;if(f<1)for(let k=0;k<7;k++){const a=r()*TAU,d=(26+r()*26)*(1-es(f)),x=X-ca*130*r()*g+Math.cos(a)*d,y=G.y-sa*60*r()*g+Math.sin(a)*d;G4.dEclat(c,x,y,a+T*3,.24*cl(f*4))}}
  G4.dLance(c,X,G.y,an,g,.96);if(G.s<=0&&g>.9)LB.fx.etoile(c,X,G.y,(7+9*bell((T-(q.th-.75))/.2)),4,T*1.2,'#fbfff6',.3)};
/* feuillet : page des archives, raide de gel, cornée ; deux faces, écriture passée, bord de givre */
const pageShape=(c,x,y,a,fl,s)=>{c.save();c.translate(x,y);c.rotate(a);const k=.3+.7*Math.abs(fl),v=fl<0;c.scale(s*1.12,s*1.12*k);const B=Math.sin(x*.02+a)*2.4;
  c.fillStyle=v?'#7fb0c6':'#cfe3dc';c.beginPath();c.moveTo(-9,-7);c.quadraticCurveTo(0,-7-B,9,-6.4);c.lineTo(9.4,6);c.quadraticCurveTo(0,7-B,-9,7);c.closePath();c.fill();c.fillStyle=v?'#4f86a8':'#9cc3cb';c.beginPath();c.moveTo(-9,2.4);c.quadraticCurveTo(0,3-B,9.2,1);c.lineTo(9.4,6);c.quadraticCurveTo(0,7-B,-9,7);c.closePath();c.fill();
  c.strokeStyle='rgba(24,52,88,.6)';c.lineWidth=.9;c.beginPath();for(const [q,l] of [[-4,6],[-1.8,3],[.4,6],[2.6,1]]){c.moveTo(-6.4,q);c.quadraticCurveTo(0,q-B*.8,l,q)}c.stroke();
  poly(c,[[9,-6.4],[4.6,-6.8],[9.2,-1.8]],'#f8fcf1');c.strokeStyle='#fbfff6';c.lineWidth=1.1;c.beginPath();c.moveTo(-9,-7);c.quadraticCurveTo(0,-7-B,9,-6.4);c.stroke();c.restore()};
/* registre ouvert : cuir bleu nuit, tranches de pages, signet passé */
const bookShape=(c,x,y,op,dir)=>{if(op<=0)return;c.save();c.translate(x,y-5);c.scale(dir*1.7,1.7);const a=.15+.8*op,wx=Math.sin(a)*13,wy=Math.cos(a)*13;
  poly(c,[[0,4],[-wx-1,3.4-wy],[-wx-1,-7-wy],[0,-7]],T4('robe',.18));poly(c,[[0,4],[wx+1,3.4-wy],[wx+1,-7-wy],[0,-7]],T4('robe',.34));for(let i=0;i<3;i++){poly(c,[[0,2-i*.9],[-wx+1+i*.5,1.6-wy-i*.8],[-wx+1+i*.5,-6-wy],[0,-6.5]],['#6f9db6','#9cc3cb','#cfe3dc'][i]);poly(c,[[0,2-i*.9],[wx-1-i*.5,1.6-wy-i*.8],[wx-1-i*.5,-6-wy],[0,-6.5]],['#86b6cb','#c4dcd8','#eef7ec'][i])}
  c.strokeStyle='rgba(24,52,88,.5)';c.lineWidth=.6;c.beginPath();for(let i=0;i<4;i++){c.moveTo(1.6,-5+i*1.6);c.lineTo(wx-3,-5.4-wy+i*1.6);c.moveTo(-1.6,-5+i*1.6);c.lineTo(-wx+3,-5.4-wy+i*1.6)}c.stroke();
  poly(c,[[-.8,1],[.8,1],[1.4,9],[0,7.4],[-1.2,9]],T4('or',.55));c.restore()};
/* boule : neige tassée, facettes de lumière qui tournent, traînée de poudre ; elle laisse un sillon creusé */
const snowBall=(c,x,y,r,rot,flat)=>{if(r<1.5)return;c.fillStyle='rgba(8,26,66,.42)';c.beginPath();c.ellipse(x-r*.2,y+1,r*1.18,r*.26,0,0,TAU);c.fill();
  c.save();c.translate(x,y-r*flat);c.scale(1,flat);const p=new Path2D(),n=11;for(let i=0;i<=n;i++){const a=rot+i*TAU/n,q=r*(1+.05*Math.sin(i*2.7)),x1=Math.cos(a)*q,y1=Math.sin(a)*q;if(!i)p.moveTo(x1,y1);else{const m=a-TAU/n/2;p.quadraticCurveTo(Math.cos(m)*r*1.09,Math.sin(m)*r*1.09,x1,y1)}}c.fillStyle='#6ba0c2';c.fill(p);c.save();c.clip(p);
  c.fillStyle='#3b6f9f';c.beginPath();c.arc(-r*.62,r*.6,r*.86,0,TAU);c.fill();c.fillStyle='#b4d9de';c.beginPath();c.arc(r*.3,-r*.26,r*.84,0,TAU);c.fill();c.fillStyle='#f8fcf1';c.beginPath();c.arc(r*.44,-r*.44,r*.56,0,TAU);c.fill();
  c.rotate(rot);for(let k=0;k<9;k++){const a=k*2.4,d=r*(.24+.62*((k*.618)%1)),X=Math.cos(a)*d,Y=Math.sin(a)*d,l=(Math.cos(a+rot)*.7-Math.sin(a+rot)*.7);LB.fx.virgule(c,X,Y,r*.2,r*.13,a,a+3.1,r*.07,l>0?'rgba(107,160,194,.9)':'rgba(214,235,236,.6)')}
  for(let k=0;k<4;k++){const a=k*1.6+.5;K4.cristal(c,Math.cos(a)*r*.78,Math.sin(a)*r*.78,a+TAU/4,r*.36,r*.08,.04)}
  c.restore();c.strokeStyle='#fbfff6';c.lineWidth=1.5;c.lineCap='round';c.beginPath();c.arc(0,0,r-.4,-1.9,.35);c.stroke();c.restore()};
const drawBoule=(c,b,q,st,T,cam,ph)=>{const tr=q.th-P1T.roule;if(T<tr-.8)return;const G=bouleGeo(b,q,st,T),ya=st.y+b.dy+5,yi=VY+5,Ua=st.uu-q.dir*52/P1D.S(ya),Ui=Uh(q.ch,yi,6),s=(T-tr)/(q.th-tr),dur=q.th-tr;
  let f=0;if(s>0)f=s<1?Math.pow(s,1.3):1+1.3/dur*(Math.min(T-q.th,1.5)-Math.pow(Math.min(T-q.th,1.5),2)/3);const U=lerp(Ua,Ui,f),y=lerp(ya,yi,Math.min(f,1)),x=PG(U,y,cam);if(x<-P1D.E-90)return;
  if(ph==='sol'){const a=cl(1-(T-q.th-2)/3);if(T>tr&&a>0){c.globalAlpha=a;const x0=PG(Ua,ya,cam),w=G.r*.34;poly(c,[[x0,ya-2],[x,y-w],[x,y+w*.7],[x0,ya+2]],'#5b97bc');poly(c,[[x0,ya+1],[x,y+w*.6],[x,y+w*.8],[x0,ya+1.8]],'#d6ebec');c.globalAlpha=1}return}
  if(ph!=='dos')return;const gd=(T-(tr-.7))/.7;
  if(gd>0&&gd<1)for(let k=0;k<6;k++){const a=k*1.05+gd*2.4,d=54*(1-es(gd))+4;LB.fx.virgule(c,x,y-6,d,d*.4,a,a+.8,3.4,k%2?'#f8fcf1':'#a2cbdb')}
  const go=s>0&&T<q.th+1.4;if(go)for(let k=0;k<4;k++){const d=((T*1.9+k*.25)%1),z=G.r*(.5-.36*d);c.fillStyle=k%2?'#d6ebec':'#a2cbdb';c.globalAlpha=.8*(1-d);c.beginPath();c.ellipse(x+G.r*(.6+d*1.5),y-z*.6-G.r*.5*Math.sin(d*2.4),z,z*.6,0,0,TAU);c.fill();c.globalAlpha=1}
  snowBall(c,x,y,G.r,-Math.abs(U-Ua)/16,G.flat)};
/* ---------- champ de glace : des amas fixes dans le monde, dont la hauteur suit une loi env(u, y, k) ; ph : derrière ou devant le Veilleur ---------- */
const RW=[370,382,394,405,418,431,445,459];
function champ(c,cam,u0,u1,pas,env,grand,sd,ph,ymax){for(let i=0;i<RW.length;i++){const y=RW[i];if(ph==='dos'?y>VY+2:y<=VY+2)continue;if(ymax&&y>ymax)continue;const s0=P1D.S(y);for(let k=Math.floor(u0/pas)-1;k<=u1/pas+1;k++){const h=P1D.HS(k+sd,i*3+sd),u=(k+.5*(i&1)+(h-.5)*.4)*pas,x=PG(u,y,cam);if(u<u0-pas||u>u1+pas||x<-P1D.E-70||x>960+P1D.E+70)continue;const g=env(u,y,h);if(g>.03)(grand?G4.gAmas:G4.gBas)(c,k*7+i*3+99,x,y+3,s0*(.62+.3*h),g)}}}
/* mur de glace : un récif en travers de la terrasse, annoncé par ses sillons */
const murs=(c,T,cam,ph)=>{S.f.murs.forEach(m=>{const i=m.n%7;const xs=PG(m.u,VY,cam);if(xs<-P1D.E-120||xs>960+P1D.E+120||T<m.t0-.5)return;const d=T-m.t0,a=es((d+.5)/.5);
    if(ph==='sol'){[[-26,1],[2,2],[27,3]].forEach(([o,z])=>{const r=rnd(z*7+i),p=[];for(let j=0;j<=9;j++){const y=lerp(369,461,j/9);p.push([PG(m.u+o+(r()-.5)*15,y,cam),y])}G4.sillon(c,p,a,3.2,1-.7*es((d-.6)/1))});return}
    for(let j=0;j<RW.length;j++){const y=RW[j];if(ph==='dos'?y>VY+2:y<=VY+2)continue;const h=P1D.HS(j+i*7,3),g=es((d-.12*Math.abs(y-VY)/50-h*.2)/1.1)*(1+.1*bell((d-1.05)/.25))*(y>VY+2?.78:1);G4.gAmas(c,j+i,PG(m.u+(h-.5)*20,y,cam),y+3,P1D.S(y)*(.62+.2*h),g)}
    if(ph==='dev'&&d>0)for(let k=0;k<3;k++)G4.poudre(c,PG(m.u,VY-24+k*24,cam),VY-24+k*24,d-k*.18,70,40,i*5+k,1.1)})};
/* ultime : la déferlante. Les amas dorment dans le sol ; ils se dressent quand le front passe, puis se couchent derrière lui */
const drawWave=(c,q,T,cam,ph)=>{const k=q.i,th=q.th,tall=k===1,vol=P1T.ult.vol,tl=th-vol,d=T-tl;if(d<-.05||d>3)return;const Ui=Uh(q.ch,VY),Ua=q.b.u-50,v=(Ui-Ua)/vol,Uf=Ua+v*Math.max(d,0),fin=1-es((d-1.9)/.9),yb=tall?VY-3:null;
  const env=(u,y,h)=>{const x=(u-Uf)/Math.sign(v)*-1;/* > 0 : le front l'a déjà franchi */const m=x<-26?0:x<14?es((x+26)/40):1-es((x-(tall?120:86)-h*50)/130);return m*fin*(u<Ua+8?1:0)*(.85+.3*h)};
  if(ph==='sol'){const ys=tall?[372,384,396,407]:[372,385,398,411,425,440,455];/* la dalle gèle derrière le front ; les sillons courent devant */
    c.globalAlpha=.75*fin;const y1=tall?VY+2:463;c.fillStyle='#bfe6ea';c.beginPath();const f=(y)=>PG(Uf,y,cam);c.moveTo(f(368),368);for(let j=0;j<=8;j++){const y=lerp(368,y1,j/8);c.lineTo(f(y)-(j%2?16:0),y)}const L0=Math.min(PG(Ua,y1,cam),f(y1)+330);c.lineTo(L0,y1);c.quadraticCurveTo(L0+16,lerp(368,y1,.4),Math.min(PG(Ua,368,cam),f(368)+300),368);c.closePath();c.fill();c.globalAlpha=1;
    ys.forEach((y,j)=>{if(j%2&&!tall)return;const l=(90+P1D.HS(j,k)*150)*es(d/.3)*fin,p=[];let X=0;for(let q=0;q<=8;q++){const Y=y+(P1D.HS(j*9+q,k+4)-.5)*13*(q?1:0);p.push([PG(Uf-l*X,Y,cam),Y]);X+=.06+.13*P1D.HS(q+j*5,k+8)}G4.sillon(c,p,1,2.2+1.6*P1D.HS(j,9))});return}
  champ(c,cam,Uf-30,Uf+320,tall?44:40,env,tall,k*17,ph,yb);
  if(ph===(tall?'dos':'dev')&&d<1.9){for(let j=0;j<4;j++){const y=lerp(374,tall?VY:456,j/3),q=((T*2.2+j*.27)%1);G4.poudre(c,PG(Uf,y,cam)-8,y,q*.7+.02,34,tall?60:30,j+k,.72)}}};
/* rage 2 : le front de glace dans le dos du chœur ; il gagne à chaque coup */
const tide=(c,T,ph)=>{const R2=S.f.r2;if(!R2)return;const e=es((T-(R2.t0+1))/2.5)*(1-es((T-(R2.t1-2))/3));if(e<=0)return;const cam=S.f.cam;let lu=0;for(const th of R2.joints)lu=Math.max(lu,bell((T-th+.2)/.9));
  const xs=-130+110*e+34*lu+Math.sin(T*.9)*5,Uf=cam+P1D.VP[0]+(xs-P1D.VP[0])/P1D.S(VY);
  if(ph==='sol'){c.globalAlpha=.7*e;c.fillStyle='#bfe6ea';c.beginPath();c.moveTo(-P1D.E,366);for(let j=0;j<=8;j++){const y=lerp(366,464,j/8);c.lineTo(PG(Uf+(j%2?70:44),y,cam),y)}c.lineTo(-P1D.E,464);c.fill();c.globalAlpha=1;for(let j=0;j<5;j++){const y=376+j*20,p=[];for(let q=0;q<=6;q++){const Y=y+(P1D.HS(j*7+q,6)-.5)*12;p.push([PG(Uf+30+(50+90*P1D.HS(j,5))*q/6,Y,cam),Y])}G4.sillon(c,p,1,2.6,e)}return}
  champ(c,cam,Uf-(xs+P1D.E)*1.1-60,Uf+20,46,(u,y,h)=>es((Uf-u+30)/60)*e*(.8+.3*h),true,5,ph);if(ph==='dev')for(let j=0;j<3;j++){const q=((T*1.3+j*.33)%1);G4.poudre(c,xs+20,390+j*28,q*.8+.02,46,40,j,.85)}};
/* rage 1 : trois souffles qui se tressent en un seul, se fendent sur la garde */
const breathStream=(c,T,srcs)=>{const R1=S.f.r1,d=T-(R1.h0-.6),cd=es((T-R1.cond)/.9)*(1-es((T-(R1.h1+.1))/.5));
  if(cd>0)srcs.forEach((m,k)=>{for(let j=0;j<3;j++){const q=((T*.9+j*.33+k*.2)%1);c.globalAlpha=cd*Math.sin(Math.PI*q)*.8;LB.fx.virgule(c,m[0]-6-q*16,m[1]-2,12+10*(1-q),9+7*(1-q),2.2+q*3,4.8+q*3,3.4,j%2?'#eef9f4':'#8fc8da')}c.globalAlpha=1});
  if(d<0||T>R1.h1+.9)return;const f=cl(d/.6),fr=f*f*(3-2*f),tl=es((T-R1.h1)/.5),al=1-es((T-R1.h1-.25)/.5),cx=VX+66,cy=VY-80;
  srcs.forEach((m,k)=>G4.souffle(c,[[m[0]-6,m[1]],[m[0]-70,m[1]+10+Math.sin(T*6+k*2)*10],[cx+120,cy+(k-1)*16+Math.sin(T*7+k*2.1)*12],[cx,cy+(k-1)*5]],tl,Math.max(tl,fr),5,24-k*3,T+k,al,k*2));
  const f2=es((d-.5)/.35);if(f2>0&&tl<.98)for(const s of [-1,1]){G4.souffle(c,[[cx+4,cy+s*6],[cx-14,cy+s*54],[cx-90,cy+s*(66+(s<0?14:-4))],[cx-330,cy+s*(58+(s<0?46:2))]],tl,Math.max(tl,f2),20,9,T*1.1+s,al*.95,s*3);G4.poudre(c,cx-10,VY+6,((T*2.4+(s>0?.5:0))%1)*.6+.02,50,26,s+3,.65)}
  /* aiguilles de givre emportées */
  if(f2>0)for(let i=0;i<10;i++){const u=((T*2.1+i*.137)%1);if(u>fr||u<tl)continue;const m=srcs[i%3],x=lerp(m[0]-10,cx+6,u),y=lerp(m[1],cy,u*u*(3-2*u))+Math.sin(i*2.4+u*5)*14*Math.sin(Math.PI*u);G4.dEclat(c,x,y,Math.PI+.1*Math.sin(i),.3*al)}
  if(f2>0){c.globalAlpha=al;LB.fx.lames(c,cx,cy,6,(26+7*Math.sin(T*31))*f2*(1-tl),9,T*3,6,['#6fbcd6','#dff6f4','#fbfff6']);c.globalAlpha=1}};
/* brèche : dalle effondrée en vraie fuite, assises de la terrasse en dessous, mer de nuages au fond du trou */
const gaps=(c,T,cam)=>{const Q=P1D.Q,YT=369,YB=P1D.YF+2;S.f.gaps.forEach(g=>{const gi=g.n%9,sd=800+g.n,tq=g.t;const xm=PG(g.u+g.w/2,VY,cam);if(xm<-P1D.E-160||xm>960+P1D.E+160)return;let op=1;
    if(T<tq+1){const a=es((T-(tq-2.2))/.6);if(a<=0)return;op=es((T-(tq-1.3))/.8);const rc=rnd(850+gi);if(op<1)for(let k=0;k<3;k++){const p=[];for(let i=0;i<=7;i++){const y=lerp(YT,YB,i/7);p.push([PG(g.u+g.w*(.25+.25*k)+(rc()-.5)*18,y,cam),y])}G4.sillon(c,p,a,3.4)}
      G4.poudre(c,xm,VY+10,T-(tq-1.3),90,50,gi,1.2);G4.bris(c,xm,VY,T-(tq-1.3),18,150,900+gi,1);if(op<=.02)return}
    const r=rnd(sd),L=[],D=[],n=8,u0=g.u+g.w*(1-op)/2,uw=g.w*op;for(let i=0;i<=n;i++){const y=lerp(YT,YB,i/n);L.push([PG(u0+(r()-.5)*11+(i%2)*6,y,cam),y]);D.push([PG(u0+uw+(r()-.5)*11-(i%2)*6,y,cam),y])}
    const h=new Path2D();h.moveTo(L[0][0],L[0][1]);L.forEach(q=>h.lineTo(q[0],q[1]));h.lineTo(L[n][0],560);h.lineTo(D[n][0],560);D.slice().reverse().forEach(q=>h.lineTo(q[0],q[1]));h.closePath();c.save();c.clip(h);const xa=Math.min(L[0][0],L[n][0])-20,xb=Math.max(D[0][0],D[n][0])+20;
    c.fillStyle=LB.vol.lg(c,0,YT,0,545,[[0,'#0c2148'],[.4,'#153c6e'],[.72,'#4a8db6'],[1,'#b4d9de']]);c.fillRect(xa,YT,xb-xa,200);
    /* mur du fond de la terrasse, qui plonge ; puis la nuée, éclairée par la lune */
    {const w=1180*P1D.SA,o=((cam*P1D.SA)%w+w)%w;for(let k=-1;k<3;k++)c.drawImage(Q.face,k*w-o,YT-2,w,60);c.fillStyle=LB.vol.lg(c,0,YT,0,YT+60,[[0,'rgba(5,16,42,.3)'],[1,'rgba(12,33,72,.96)']]);c.fillRect(xa,YT-2,xb-xa,62)}
    c.globalAlpha=.9;c.drawImage(Q.nua,xa-300-((T*9+gi*70)%240),470,1100,86);c.globalAlpha=1;
    /* joues : l'épaisseur des dalles, celle qui regarde la lune est claire */
    const joue=(P,s,v)=>{for(let i=0;i<n;i++){const a=P[i],b=P[i+1],e=10+i*2.4;poly(c,[a,b,[b[0]+s*(6+i*.5),b[1]+e+2],[a[0]+s*(6+i*.5),a[1]+e]],T4('pierre',v+.07*((i*5)%3)));poly(c,[[a[0]+s*6,a[1]+e],[b[0]+s*6,b[1]+e+2],[b[0]+s*5,b[1]+e+17],[a[0]+s*5,a[1]+e+14]],T4('pierre',v*.45+.05*((i*3)%2)))}};
    joue(D,-1,.2);joue(L,1,.56);c.restore();
    c.lineJoin='round';c.strokeStyle='#eef7ec';c.lineWidth=2.4;c.beginPath();L.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();c.strokeStyle='#8fc0cf';c.lineWidth=1.8;c.beginPath();D.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();
    for(let k=1;k<n;k+=2){const q=L[k],l=10+r()*17;poly(c,[[q[0],q[1]+3],[q[0]+7,q[1]+5],[q[0]+4,q[1]+5+l]],T4('glace',.8));const z=D[k];poly(c,[[z[0]-7,z[1]+5],[z[0],z[1]+3],[z[0]-4,z[1]+5+l*.8]],T4('glace',.5))}
    /* dalles soulevées, restées au bord */
    const bl=(x,y,w,s)=>{poly(c,[[x-w,y],[x-w*.5,y-11*s],[x+w*.7,y-8*s],[x+w,y+2]],T4('pierre',.72));poly(c,[[x-w,y],[x+w,y+2],[x+w*.9,y+8*s],[x-w*.9,y+6*s]],T4('pierre',.3));c.fillStyle='#f8fcf1';c.beginPath();c.ellipse(x-w*.1,y-9*s,w*.5,2.6*s,.06,0,TAU);c.fill()};
    if(op>.7){bl(L[3][0]-15,L[3][1]+2,13,.9);bl(D[5][0]+18,D[5][1]+2,16,1.1);bl(D[1][0]+13,D[1][1]+1,9,.7)}})};
/* éclat ambre du contre : ruban de feu du C1, de lanterne à lanterne */
const elan=(c,a,b,d)=>{if(d<-.16||d>.16)return;const u1=es((d+.16)/.16),u0=es((d+.07)/.2),m=[(a[0]+b[0])/2,Math.min(a[1],b[1])-26],q=i=>v=>{const w=1-v;return w*w*a[i]+2*w*v*m[i]+v*v*b[i]};LB.fx.ruban(c,q(0),q(1),u0,u1,1,d*3,LB.fx.RUBAN?LB.fx.RUBAN.feu:[[13,'#8e2418',1],[9,'#d4501f',.82],[5,'#ff9a35',.6],[2.4,'#ffe08a',.4]])};
