/* ---------- phase I : les sorts des Frères (planche docs/planches/c4-p1-da.html) ----------
   Ce qui touche le sol est posé en vraie fuite (PG : un point du monde u au rang y), donc rien ne glisse. q : un sort (22-p1-logic.js), q.ch = avance de la terrasse à son impact.
   ph : 'sol' sous les personnages, 'dos' derrière le Veilleur, 'dev' devant. */
const T4=K4.T,poly=K4.poly,PG=(u,y,cam)=>P1D.PX(u-cam,y);
/* avancée du sillon, 0 à 1 : le second gel part d'un coup, le gel gardé court à moitié puis attend */
function gelU(q,T){return q.echo?Math.pow(cl((T-q.t0)/1.1),1.7):q.hold?.42*es((T-q.t0)/.55)+.58*Math.pow(cl((T-(q.th-.65))/.65),1.8):Math.pow(cl((T-q.t0)/1.2),1.7)}
/* lance : elle pousse dans son poing fermé, à hauteur de poitrine ; il s'arme, se jette, et la lâche en plein geste ; elle file droit. s : 0 quand la main s'ouvre, 1 à l'impact ; prise : du poing à la pointe */
const LANCE1={prise:64,lache:.16,ech:.96};
function lanceGeo(b,q,P,T){const Z=P.prise,Hh=[q.ch+VX+q.dir*22,q.hit?VY-84:VY-76],a=Math.atan2(Hh[1]-Z[1],Hh[0]-Z[0]),an=Math.atan2(Math.sin(a)*.5,Math.cos(a)),fl=GE1.vol(b,q)-LANCE1.lache,s=(T-(q.th-fl))/fl;q.an=an;
  /* elle part déjà lancée par le bras, puis accélère jusqu'à l'impact */
  const p=LANCE1.prise*LANCE1.ech,B0=[Z[0]+Math.cos(an)*p,Z[1]+Math.sin(an)*p],k=s<=0?0:s<1?.4*s+.6*s*s:1.6*s-.6;return{x:B0[0]+(Hh[0]-B0[0])*k,y:B0[1]+(Hh[1]-B0[1])*k,an,s,Hh}}
/* la lance dans le poing : c est posé à la prise ; e : l'échelle du Frère, pen : le buste penché ; elle pousse du poing vers les deux bouts */
const lancePoing=(q,T,e,pen)=>c=>{const g=es((T-q.t0)/.6),s=LANCE1.ech/e*(.12+.88*g);c.rotate((q.an==null?q.dir<0?Math.PI:0:q.an)-pen);G4.dLance(c,LANCE1.prise*s,0,0,1,s)};
/* feuillets : ils se rangent en colonne, des chevilles à la tête, partent en ligne, puis retombent et restent dans la neige */
function drawPages(c,b,q,st,P,T,cam,ph){if(q.long)return pagesTour(c,b,q,st,P,T,cam,ph);const lg=q.long||0,N=lg?16:9,sp=lg?lg/N:.028;if(T<q.t0-.3||T>q.th+lg+8)return;const op=es((T-(q.t0-.3))/.45)*(1-es((T-(q.th+lg+.2))/.5));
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
function drawCast(c,b,q,st,P,T,cam,ph){if(q.k==='mur')return;if(q.k==='gel')drawGel(c,b,q,st,T,cam,ph);else if(q.k==='lance')drawLance(c,b,q,st,P,T,cam,ph);else if(q.k==='pages')drawPages(c,b,q,st,P,T,cam,ph);else drawBoule(c,b,q,st,T,cam,ph)}
/* sillon de gel : il court dans la dalle, la glace perce derrière sa tête et culmine sous le Veilleur */
const drawGel=(c,b,q,st,T,cam,ph)=>{if(T<q.t0||T>q.th+6.5)return;const ya=st.y+b.dy+6,yi=VY+5,Ua=st.uu-q.dir*34/P1D.S(ya),Ui=Uh(q.ch,yi,q.dir*10),r=rnd(7+b.i*3+(q.dir<0?50:0)),n=16,W=[];for(let i=0;i<=n;i++){const u=i/n,y=lerp(ya,yi,u)+(i%2?-3:3)*(r()+.3)*(i===n?0:1);W.push([lerp(Ua,Ui,u),y])}
  const pts=W.map(p=>[PG(p[0],p[1],cam),p[1]]),u=gelU(q,T),d=T-q.th,sink=1-es((d-.3)/.45);
  if(ph==='sol'){G4.sillon(c,pts,u,3.6,1-es((d-.9)/1.2));if(u>.02&&u<1){const k=Math.min(n,Math.floor(u*n)),h=pts[k];LB.fx.etoile(c,h[0],h[1]-2,17,6,T*5,'#fbfff6',.3)}return}
  if(ph!=='dos')return;
  for(let j=1;j<=n;j++){const uj=j/n,g=es((u-uj+.02)/.09);if(g<=0)continue;const big=j>=n-2,k=big?Math.max(g*sink,.26*g*(1-es((d-5)/1.5))):g*sink;if(k<=.02)continue;big?G4.gPt(c,j+b.i,pts[j][0],pts[j][1]+4,[.8,1.12,.9][j-n+2]*(q.big?1.3:1),k*(1+.12*bell((d-.02)/.12))):G4.gPt(c,j*2+b.i,pts[j][0],pts[j][1]+3,.38+.1*(j%3),k)}
  G4.poudre(c,pts[n][0],pts[n][1],d+.03,44,34,b.i,.7);G4.bris(c,pts[n][0],pts[n][1]-26,d,12,110,300+b.i,.6)};
/* lance de glace en vol, avec un ruban de givre ; tenue, c'est la main du Frère qui la dessine (lancePoing) */
const drawLance=(c,b,q,st,P,T,cam,ph)=>{if(T<q.t0||T>q.th+3.4)return;const g=es((T-q.t0)/.6),G=lanceGeo(b,q,P,T),X=G.x-cam;
  if(q.hit&&G.s>=1){if(ph==='dev'){G4.bris(c,G.Hh[0]-cam,G.Hh[1],T-q.th,22,200,410,.8);LB.matiere.rais(c,G.Hh[0]-cam,G.Hh[1],6,20+60*es((T-q.th)/.12),11,.5,9*(1-cl((T-q.th)/.3)),['#3f96bf','#c9f0f2','#fbfff6'])}return}
  if(ph==='sol'&&G.s>0&&G.s<2.5){c.fillStyle='rgba(8,26,66,.34)';c.beginPath();c.ellipse(X+q.dir*70,VY+6,62,3.6,0,0,TAU);c.fill()}
  if(ph!=='dos'||G.s>=2.6)return;const an=G.an,ca=Math.cos(an),sa=Math.sin(an);
  if(G.s>0){const L=60+170*cl(G.s*1.6),x0=X-ca*120,y0=G.y-sa*120;LB.fx.ruban(c,v=>x0-ca*L*(1-v),v=>y0-sa*L*(1-v)+Math.sin(v*9-T*16)*3*(1-v),0,1,1,T,G4.RUB)}
  else{/* éclats de givre qui viennent se souder au fût */const r=rnd(40+b.i),f=(T-q.t0)/.6;if(f<1)for(let k=0;k<7;k++){const a=r()*TAU,d=(26+r()*26)*(1-es(f)),x=X-ca*130*r()*g+Math.cos(a)*d,y=G.y-sa*60*r()*g+Math.sin(a)*d;G4.dEclat(c,x,y,a+T*3,.24*cl(f*4))}}
  if(G.s>0)G4.dLance(c,X,G.y,an,1,LANCE1.ech);if(G.s<=0&&g>.9)LB.fx.etoile(c,X,G.y,(7+9*bell((T-(q.th-.75))/.2)),4,T*1.2,'#fbfff6',.3)};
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
const drawBoule=(c,b,q,st,T,cam,ph)=>{const tr=q.th-P1T.roule;if(T<tr-P1T.marche.forme)return;const R=P1T.marche,g=RET.rayon(q,T),ya=st.y+b.dy+5,yi=VY+5,Ua=st.uu-q.dir*52/P1D.S(ya),Ui=Uh(q.ch,yi,R.front+(q.big?R.grosse:R.gros)[2]),s=T-tr;
  const f=RET.bouge(T,q,(Ua-Ui)*q.dir),U=lerp(Ua,Ui,f),y=lerp(ya,yi,Math.min(f,1)),x=PG(U,y,cam);if(x<-P1D.E-90)return;
  if(ph==='sol'){const a=cl(1-(T-q.th-2)/3);if(T>tr&&a>0){c.globalAlpha=a;const x0=PG(Ua,ya,cam),w=g*.34;poly(c,[[x0,ya-2],[x,y-w],[x,y+w*.7],[x0,ya+2]],'#5b97bc');poly(c,[[x0,ya+1],[x,y+w*.6],[x,y+w*.8],[x0,ya+1.8]],'#d6ebec');c.globalAlpha=1}return}
  if(ph!=='dos')return;const gd=T<tr-.15?((T-(tr-R.forme))/.9)%1:2;
  if(gd<1)for(let k=0;k<6;k++){const a=k*1.05+gd*2.4,d=54*(1-es(gd))+4;LB.fx.virgule(c,x,y-6,d,d*.4,a,a+.8,3.4,k%2?'#f8fcf1':'#a2cbdb')}
  if(s>0&&T<q.th+1.4)NS1.sillage(c,x,y,g,cl(3*(q.th+1.4-T)),T);
  NS1.boule(c,x,y,g,-Math.abs(U-Ua)/16+(s<0?.5*Math.sin(s*8)*Math.min(1,-s*3.6):0),1-.4*es((T-q.th-1.5)/.6))};
/* ---------- champ de glace : des amas fixes dans le monde, dont la hauteur suit une loi env(u, y, k) ; ph : derrière ou devant le Veilleur ---------- */
const RW=[370,382,394,405,418,431,445,459];
function champ(c,cam,u0,u1,pas,env,grand,sd,ph,ymax){for(let i=0;i<RW.length;i++){const y=RW[i];if(ph==='dos'?y>VY+2:y<=VY+2)continue;if(ymax&&y>ymax)continue;const s0=P1D.S(y);for(let k=Math.floor(u0/pas)-1;k<=u1/pas+1;k++){const h=P1D.HS(k+sd,i*3+sd),u=(k+.5*(i&1)+(h-.5)*.4)*pas,x=PG(u,y,cam);if(u<u0-pas||u>u1+pas||x<-P1D.E-70||x>960+P1D.E+70)continue;const g=env(u,y,h);if(g>.03)(grand?G4.gAmas:G4.gBas)(c,k*7+i*3+99,x,y+3,s0*(.62+.3*h),g)}}}
/* mur de glace : un récif en travers de la terrasse, annoncé par ses sillons */
const murs=(c,T,cam,ph)=>{S.f.murs.forEach(m=>{const i=m.n%7;const xs=PG(m.u,VY,cam);if(xs<-P1D.E-120||xs>960+P1D.E+120||T<m.t0-.5)return;const d=T-m.t0,a=es((d+.5)/.5);
    if(ph==='sol'){[[-26,1],[2,2],[27,3]].forEach(([o,z])=>{const r=rnd(z*7+i),p=[];for(let j=0;j<=9;j++){const y=lerp(369,461,j/9);p.push([PG(m.u+o+(r()-.5)*15,y,cam),y])}G4.sillon(c,p,a,3.2,1-.7*es((d-.6)/1))});return}
    for(let j=0;j<RW.length;j++){const y=RW[j];if(ph==='dos'?y>VY+2:y<=VY+2)continue;const h=P1D.HS(j+i*7,3),g=es((d-.12*Math.abs(y-VY)/50-h*.2)/1.1)*(1+.1*bell((d-1.05)/.25))*(y>VY+2?.78:1);G4.gAmas(c,j+i,PG(m.u+(h-.5)*20,y,cam),y+3,P1D.S(y)*(.62+.2*h),g)}
    if(ph==='dev'&&d>0&&d<2)for(let k=0;k<3;k++)NS1.nait(c,PG(m.u,VY-24+k*24,cam),VY-24+k*24,d-k*.14,.8+.2*k,i*5+k)})};
/* ultime : la déferlante. Les amas dorment dans le sol ; ils se dressent quand le front passe, puis se couchent derrière lui */
const drawWave=(c,q,T,cam,ph)=>{const k=q.i,th=q.th,tall=k===1,vol=P1T.ult.vol,tl=th-vol,d=T-tl;if(d<-.05||d>3)return;const Ui=Uh(q.ch,VY),Ua=q.b.u-50,v=(Ui-Ua)/vol,Uf=Ua+v*Math.max(d,0),fin=1-es((d-1.9)/.9),yb=tall?VY-3:null;
  const env=(u,y,h)=>{const x=(u-Uf)/Math.sign(v)*-1;/* > 0 : le front l'a déjà franchi */const m=x<-26?0:x<14?es((x+26)/40):1-es((x-(tall?120:86)-h*50)/130);return m*fin*(u<Ua+8?1:0)*(.85+.3*h)};
  if(ph==='sol'){/* la dalle gèle derrière le front, puis la nappe s'éteint en fondu ; le sol qui cède devant : DF */
    c.globalAlpha=.75*fin;const y1=tall?VY+2:463,f=(y)=>PG(Uf,y,cam);c.fillStyle=LB.vol.lg(c,f(415)+40,0,Math.max(f(415)+70,Math.min(PG(Ua,415,cam)-20,f(415)+290)),0,[[0,'rgba(191,230,234,1)'],[.5,'rgba(191,230,234,.6)'],[1,'rgba(191,230,234,0)']]);c.beginPath();c.moveTo(f(368),368);for(let j=0;j<=8;j++){const y=lerp(368,y1,j/8);c.lineTo(f(y)-(j%2?16:0),y)}const L0=Math.min(PG(Ua,y1,cam),f(y1)+330);c.lineTo(L0,y1);c.quadraticCurveTo(L0+16,lerp(368,y1,.4),Math.min(PG(Ua,368,cam),f(368)+300),368);c.closePath();c.fill();c.globalAlpha=1;
    return}
  champ(c,cam,Uf-30,Uf+320,tall?44:40,env,tall,k*17,ph,yb);
  if(ph===(tall?'dos':'dev')&&d<1.9){for(let j=0;j<4;j++){const y=lerp(374,tall?VY:456,j/3),q=((T*2.2+j*.27)%1);G4.poudre(c,PG(Uf,y,cam)-8,y,q*.7+.02,34,tall?60:30,j+k,.72)}}};
/* rage 2 : le front de glace dans le dos du chœur ; il gagne à chaque coup */
const tide=(c,T,ph)=>{const R2=S.f.r2;if(!R2)return;const e=es((T-(R2.t0+1))/2.5)*(1-es((T-(R2.t1-2))/3));if(e<=0)return;const cam=S.f.cam;let lu=0;for(const th of R2.joints)lu=Math.max(lu,bell((T-th+.2)/.9));
  const xs=-130+110*e+34*lu+Math.sin(T*.9)*5,Uf=cam+P1D.VP[0]+(xs-P1D.VP[0])/P1D.S(VY);
  if(ph==='sol'){c.globalAlpha=.7*e;c.fillStyle='#bfe6ea';c.beginPath();c.moveTo(-P1D.E,366);for(let j=0;j<=8;j++){const y=lerp(366,464,j/8);c.lineTo(PG(Uf+(j%2?70:44),y,cam),y)}c.lineTo(-P1D.E,464);c.fill();c.globalAlpha=1;for(let j=0;j<5;j++){const y=376+j*20,p=[];for(let q=0;q<=6;q++){const Y=y+(P1D.HS(j*7+q,6)-.5)*12;p.push([PG(Uf+30+(50+90*P1D.HS(j,5))*q/6,Y,cam),Y])}G4.sillon(c,p,1,2.6,e)}return}
  champ(c,cam,Uf-(xs+P1D.E)*1.1-60,Uf+20,46,(u,y,h)=>es((Uf-u+30)/60)*e*(.8+.3*h),true,5,ph);if(ph==='dev')for(let j=0;j<3;j++){const q=((T*1.3+j*.33)%1);G4.poudre(c,xs+20,390+j*28,q*.8+.02,46,40,j,.85)}};
/* brèche : dalle effondrée en vraie fuite, assises de la terrasse en dessous, mer de nuages au fond du trou */
const gaps=(c,T,cam,lan)=>{const Q=P1D.Q,YT=369,YB=P1D.YF+2;S.f.gaps.forEach(g=>{const gi=g.n%9,sd=800+g.n,tq=g.t;const xm=PG(g.u+g.w/2,VY,cam);if(xm<-P1D.E-160||xm>960+P1D.E+160)return;let op=1;
    if(T<tq+1){const a=es((T-(tq-2.2))/.6);if(a<=0)return;op=es((T-(tq-1.3))/.8);if(op<1){const r=rnd(sd),L=[],D=[];for(let i=0;i<=8;i++){const y=lerp(YT,YB,i/8);L.push([PG(g.u+(r()-.5)*11+(i%2)*6,y,cam),y]);D.push([PG(g.u+g.w+(r()-.5)*11-(i%2)*6,y,cam),y])}DF.annonce(c,S.f,g,cam,a,lan,[L,D],T)}
      DF.saute(c,g,cam,T-(tq-1.3));if(op<=.02)return}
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
