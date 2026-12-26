/* ---------- III : ce qui tourne autour du Veilleur (planche docs/planches/c4-orbites.html, repères dans 10-orbite) ; le dôme brisé, tout se referme sur lui (pinceC4) ---------- */
const TOUR3=(()=>{const {w,sm,lp,HZ,pt,prof,ombre,vents}=ORB,sin=Math.sin,cos=Math.cos;
/* ---- III · les copies du Scribe : elles sortent de son pupitre une à une, chacune prend sa place sur l'orbite ; l'anneau est fermé quand le tenir commence ---- */
const pli=(c,im,x,y,s,sx,r,al,bo)=>{if(s<=0||al<=0)return;const n=Math.abs(sx)<.45?5:8,kx=im.width/244,g=c.globalAlpha;c.save();c.globalAlpha=g*al;c.translate(x,y);c.rotate(r);c.scale(s*sx,s*1.25);const f=u=>u*u*-14+bo*u;
  for(let i=0;i<n;i++){const u0=i/n*2-1,u1=(i+1)/n*2-1,X=-122+244*i/n,W=244/n+.8,m=(f(u1)-f(u0))/(244/n);c.save();c.transform(1,m,0,1,0,f(u0)-m*X);c.drawImage(im,(X+122)*kx,0,Math.min(im.width-(X+122)*kx,W*kx),im.height,X,-94,Math.min(W,122-X),188);c.restore()}c.restore()};
const N9=9;
const copies=(t,b)=>{const {part:D0,ferme}=P3T.appel.copie,D1=-ferme,f=b.from+ferme,T=b.t,v0=TAU*(N9-1)/N9/(D0-D1-.45),v1=1.9,v2=5.2,H=T-f,
    /* tête de la file : vive à l'arrivée, elle freine au début du tenir, puis accélère jusqu'au bout */
    th=u=>{let a=v0*(Math.min(u,f)-(f+D1-D0));if(u>f){const d=Math.min(u,T)-f,br=Math.min(d,.35);a+=v1*d+(v0-v1)*(br-br*br/.7)+(v2-v1)*d*d*d/(3*H*H)}if(u>T){const d=Math.min(u-T,.8);a+=v2*(d-d*d/1.6)}return a},
    A0=-.28,q=[];for(let j=0;j<N9;j++)q.push({j,a:A0+th(t)-j*TAU/N9,af:A0+th(T+.34)-j*TAU/N9,ne:f+D1-D0+j*TAU/N9/v0});
  /* à la fin du tenir chacune monte se pendre à la place la plus proche : aucun croisement devant lui */
  [...q].sort((x,y)=>cos(x.af)-cos(y.af)).forEach((p,i)=>p.k=i);
  const R=lp(lp(196,158,sm(w(t,f-1,f))),141,sm(w(t,f,T)))*pinceC4(),op=sm(w(t,T+.05,T+.65));
  return q.map(p=>{const u=w(t,p.ne-.34,p.ne+.12),s=sm(u),P=pt(VX+10,HY,p.a,R+70*op,82+44*op-6*sin(t*9+p.j*2)*w(t,f,f+.4)*(1-op)),z=P[2],L=copieP(p.k,t),py=P[1]+z*12*(1-op),x=lp(lp(612,P[0],s),L[0],op),y=lp(lp(322,py,s)-46*sin(Math.PI*s),L[1],op);
    return{j:p.k,x,y,z:lp(s<.95?lp(.35,z,s):z,.2,op),s:lp(lp(.1,.335*prof(z),s),.31,op),sx:lp(lp(1,Math.max(.2,Math.abs(sin(p.a))),s),1,op),r:lp(lp(-1.1,.1*cos(p.a)+.05*sin(t*3+p.j),s),sin(t+p.j)*.07,op),v:u,op}}).filter(p=>p.v>0)};
const copie=(c,p,X,end,burn)=>{if(end>=1)return;const pg=S3.pg,al=(1-end)*Math.min(1,p.v*5),y=p.y-end*70*p.op,bo=sin(X.T*2.4+p.j)*7;
  pli(c,pg[0],p.x,y,p.s,p.sx,p.r,al*(1-burn)*(p.z>0?.96:1),bo);if(burn>0)pli(c,pg[1],p.x,y,p.s,p.sx,p.r,al,bo);const d=w(-p.z,-.3,.85)*(1-p.op);if(d>0)pli(c,pg[2],p.x,y,p.s,p.sx,p.r,al*.86*d,bo)};

/* ---- III · la tempête du Grand Blanc : les feuillets sortent de sa gueule, font le tour du Veilleur, et l'étau se resserre ---- */
const NT=132;                                /* il crache de E0 à E1 avant le choc ; l'anneau est fermé quand il s'arrête */
const feuilles=(t,T,M,E0,E1)=>{const L=[],e=t-T,v0=TAU/(E0-E1),ac=(13.8-v0)/(2*E1),tour=u=>{const k=T-E1;let a=v0*(Math.min(u,k)-(T-E0));if(u>k){const d=Math.min(u,T)-k;a+=v0*d+ac*d*d}if(u>T){const d=Math.min(u-T,.9);a+=(v0+2*ac*E1)*(d-d*d/1.8)}return a},th=tour(t),R=lp(168,128,sm(w(t,T-E1-.1,T)))*pinceC4(),br=e>0?1-Math.pow(1-Math.min(1,e/1.1),2.2):0;
  for(let i=0;i<NT;i++){const n=i/NT,h0=((i*.618)%1),q=HZ(i,3),y=HZ(i,5),ne=T-E0+n*(E0-E1),u=t-ne;if(u<=0)continue;const a=-.42+th-tour(ne)+(q-.5)*.5,s=sm(w(u,0,.3)),z0=sin(a),H=(10+190*h0)*lp(.8,1.16,(1-z0)/2),P=pt(VX+6,HY+2,a,(R+y*30)*(1+(1.7+y)*br),H+70*br*(h0+.2)-120*Math.max(0,e-.35)*Math.max(0,e-.35)),z=lp(.25,P[2],s);
    L.push([lp(M[0],P[0],s),lp(M[1],P[1],s)-18*sin(Math.PI*s),z,a*1.7+i,(1.02+.42*q)*prof(z)*Math.min(1,.3+u*4)*(1-.35*br),i,e>0?1-w(e,.35,1.1):Math.min(1,u*9)])}
  return L.sort((p,q)=>p[2]-q[2])};
const PF=['#f1f7f0','#d5e8ea','#b5d3de','#9ac4d3'],PM=['#79a5bc','#6693ad','#5d8aa6','#79a5bc'],PD=['#23425f','#2a4d6c','#1d3853','#2f5473'];
const tempete=(c,b,t,X,M)=>{const T=b.t,e=t-T,{sort,crache}=P3T.appel.tempete,E0=T-b.from+sort,E1=E0-crache;if(t<T-E0||e>1.12)return;const L=feuilles(t,T,M,E0,E1),k=w(t,T-E1-.35,T-E1)*(1-w(e,.05,.4)),R=lp(158,122,sm(w(t,T-E1,T)))*pinceC4()+(e>0?230*e:0),pp=lp(.3,1,pinceC4()),a=(t-T+9)*(5+0)+(t>T-E1?3.2*Math.pow(Math.min(t,T)-T+E1,2):0),
  dr=d=>{for(const f of L){if((f[2]<0)!==d)continue;c.globalAlpha=f[6];leaf(c,f[0],f[1],f[3],f[4]*(d?1:pp),(f[2]>.3?PF:f[2]>-.25?PM:PD)[f[5]%4],true)}c.globalAlpha=1};
  X.back.push(()=>{ombre(c,VX+6,HY,R,.3*k);vents(c,VX+6,HY,t,{n:9,R,H:180,a,al:k},true);dr(true)});X.front.push(()=>{dr(false);vents(c,VX+6,HY,t,{n:9,R,H:150,a,al:k},false)})};

/* ---- III · le brasier, son contre : la moitié lointaine de la spirale brûle derrière le Veilleur, puis la tornade marche sur la bête ---- */
const brasier=(c,u,e,T,P,dos)=>{if(e>=0){if(dos)return;if(e<.5)for(let i=0;i<4;i++){const a=i*TAU/4+T*3,r=40+e*230;FEU4.flux(c,v=>[P[0]+cos(a+v*1.9)*r*(.5+.5*v),P[1]+sin(a+v*1.9)*r*.7*(.5+.5*v)],v=>15*sin(Math.PI*Math.min(1,.1+.85*v))*(1-e*1.4),w(e,.1,.5),1,T+i,{n:9,vol:3})}NS3.choc(c,e,P,1.15,10);return}
  const k=sm(w(u,.46,1)),fire=sm(w(u,.12,.46)),ar=sm(w(u,0,.26)),cx=lp(VX+6,P[0],k),y0=lp(HY+4,P[1]+120,k)-46*sin(Math.PI*k),H=lp(196,230,k),R=v=>lp(lp(300,126,ar),30+88*v,Math.min(1,k*2)),W0=T*8.4,loin=z=>k<.5&&z<0;
  const F=[];for(let i=0;i<78;i++){const v=(i*.618)%1,a=HZ(i,9)*TAU+W0*.92,z=sin(a),p=pt(cx,y0,a,R(v)+12*HZ(i,2),H*v+6);F.push([p[0],p[1],z,a,fire>v*.92,i])}F.sort((a,b)=>a[2]-b[2]);
  const fl=()=>{for(const [x,y,z,a,lit,i] of F){if(loin(z)!==!!dos)continue;const s=1.15*prof(z*(1-k*.6));c.globalAlpha=ar;leaf(c,x,y,a*1.3,s,lit?(i%3?AMB.b:AMB.d):(z>.3?PF:z>-.25?PM:PD)[i%4],!lit);if(lit&&i%4===0)flame(c,x,y+4,30*prof(z*.8),9,T,i,z<0?.8:.95)}c.globalAlpha=1};
  /* trois langues de feu montent en spirale ; chaque demi-tour est peint du bon côté du Veilleur */
  const G=()=>{const Z=[];for(let j=0;j<3;j++){const o1=j*TAU/3,A=v=>v*7.5-W0+o1,X=v=>{const p=pt(cx,y0,A(v),R(v),H*v);return[p[0]+16*sin(v*5-T*3)*v,p[1]]},Wd=v=>(5.5+6*v+(11.5+16*v)*Math.min(1,k*3))*(.4+.6*fire)*(.45+.55*Math.min(1,v*4))*(1+.32*sin(A(v))*(1-k));let v0=0;while(v0<fire-.01){let m=Math.floor(A(v0+1e-4)/Math.PI),v1=Math.min(fire,((m+1)*Math.PI+W0-o1)/7.5);if(k>=.5)v1=fire;const z=sin(A((v0+v1)/2));if(loin(z)===!!dos)Z.push([X,Wd,Math.max(0,v0-.012),Math.min(fire,v1+.012),j*.33]);v0=v1+1e-4}}return Z};
  if(!dos){ombre(c,cx,HY,126,.26*ar*(1-Math.min(1,k*3)))}
  if(dos)fl();if(fire>.03){const Z=G();if(Z.length)FEU4.fondu(c,Z,T,{v:3.4,n:14,dents:dos?.4:.9,roule:.26,plein:k<.5?1:0,tons:dos?['#5e1a16','#a03a1a','#dc7a2c','#ffc468']:null})}
  if(!dos){if(k>.05)FEU4.masse(c,cx,y0-H*.42,34*Math.min(1,k*2),T*2,{fy:-1.2,al:.95});fl();if(fire>.4)FEU4.braises(c,cx,y0-H*.5,(T*1.5)%.6,{n:14,R:170,seed:3+((T*1.5/.6)|0)%9,vie:.6})}};
/* le feuillet épouse le dôme : la même page, pliée sur la courbe, de plus en plus tendue ; la déchirure s'ouvre au milieu */
const drape=(c,x,y,s,r,sy,k,dech,pg)=>{const n=16,kx=pg.width/244,F=u=>u*u*92*k-8*k;c.save();c.translate(x,y);c.rotate(r*(1-k));c.scale(s,s);
  for(let i=0;i<n;i++){const u0=i/n*2-1,u1=(i+1)/n*2-1,X=-122+244*i/n,q=244/n+.8,m=(F(u1)-F(u0))/(244/n);c.save();c.transform(1,m,0,sy,0,F(u0)-m*X);c.drawImage(pg,(X+122)*kx,0,Math.min(pg.width-(X+122)*kx,q*kx),pg.height,X,-94,Math.min(q,122-X),188);c.restore()}
  if(dech>0){const h=80*sy*dech;c.fillStyle='#0a1c3a';c.beginPath();c.moveTo(-5*dech,-94*sy-6*k);c.lineTo(3,-94*sy+h*.55);c.lineTo(-3,-94*sy+h*.8);c.lineTo(2,-94*sy+h*1.6);c.lineTo(5,-94*sy+h*.75);c.lineTo(9*dech,-94*sy-6*k);c.closePath();c.fill();c.strokeStyle='#fdf9e8';c.lineWidth=1.6;c.stroke()}c.restore()};
return{copies,copie,tempete,brasier,drape}})();
