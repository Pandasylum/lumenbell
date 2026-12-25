/* ===== C2, les rages : le lieu frappe avec le Veilleur. Ancien : la membrure de gauche de la brèche, arrachée du mur, devient un bélier, puis la mer entre par la brèche avec ses épaves. Phare : le navire du port tire sa bordée, puis le filet du gréement, foudroyé.
   u : secondes depuis le départ du contre ; H : l'instant du dégât du jeu. ===== */
{const Z=LB.grands,{TAU,cl,sm,eo,w,lp,HZ,sec,braises,bois,corps,charge}=Z,PI=Math.PI,K2=CFK.K2,{poudre,chaine,eclair,brise,plie,ROU}=K2,LG=()=>[S.orbX||255,S.orbY||300];
const BO=['#1b1512','#4a3826','#7c5f3f','#b99463'],TO=['#2a120e','#5a2a1e','#a35a3c','#e0a070'];
const pol=(c,P,col)=>{c.fillStyle=col;c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()};
/* tôles arrachées : elles ont une tranche, tournent sur elles-mêmes, tombent et restent */
const toles=(c,p,d,n,v,sd,an,ou,sol)=>{if(d<0)return;for(let i=0;i<n;i++){const a=an+(HZ(i,sd)-.5)*ou,s=v*(.5+.6*HZ(i,sd+1)),vx=Math.cos(a)*s,vy=Math.sin(a)*s,G=1300,ys=sol+34*HZ(i,sd+2),T=(-vy+Math.sqrt(vy*vy+2*G*(ys-p[1])))/G,t=Math.min(d,T),x=p[0]+vx*t+(d>T?vx*.12*eo((d-T)*3):0),y=p[1]+vy*t+.5*G*t*t,z=9+13*HZ(i,sd+3),r=t*(5+6*HZ(i,sd+4))*(i%2?1:-1),e=d>T?.42:.35+.65*Math.abs(Math.cos(t*9+i));
 if(d>T){c.fillStyle='rgba(1,5,9,.5)';c.beginPath();c.ellipse(x,ys+4,z*1.1,3,0,0,TAU);c.fill()}c.save();c.translate(x,y);c.scale(1,e);c.rotate(r);const P=[[-1,-.55],[-.3,-.8],[.1,-.45],[.75,-.7],[1,.1],[.5,.7],[-.2,.45],[-.85,.65]].map((q,j)=>[q[0]*z*(.8+.4*HZ(i*9+j,sd)),q[1]*z]);pol(c,P.map(q=>[q[0]+1.6,q[1]+4]),TO[0]);pol(c,P,TO[1+i%2]);c.strokeStyle=TO[3];c.lineWidth=1.3;c.beginPath();P.slice(0,4).forEach((q,j)=>j?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();c.restore()}};
/* une poutre : fil du bois, bout cassé, face éclairée ; L demi-longueur, r demi-épaisseur */
const poutre=(c,L,r,sd,cas)=>{const g=cas?[[L-6,-r],[L+12,-r*.3],[L-3,-.05*r],[L+17,r*.45],[L-8,r]]:[[L,-r],[L+4,0],[L,r]];const P=[[-L,-r],...g,[-L,r],[-L-5,0]];pol(c,P,BO[1]);pol(c,[[-L,-r],[g[0][0],-r],[g[0][0]-2,-r*.35],[-L,-r*.35]],BO[2]);pol(c,[[-L,-r],[g[0][0],-r],[g[0][0],-r+2],[-L,-r+2]],BO[3]);pol(c,[[-L,r*.45],[g[g.length-1][0],r*.45],g[g.length-1],[-L,r]],'#2c2219');c.strokeStyle='rgba(20,14,10,.55)';c.lineWidth=1.2;for(let i=0;i<6;i++){const x=-L+8+2*L*HZ(i,sd)*.8,y=-r*.2+r*.9*(HZ(i,sd+1)-.4);c.beginPath();c.moveTo(x,y);c.lineTo(Math.min(L-8,x+30+50*HZ(i,sd+2)),y+1);c.stroke()}};
CFK.tole=toles;const secs=(C,f)=>u=>Math.min(30,C.reduce((a,h,i)=>a+(u>=h?f[i]*Math.exp(-(u-h)*7):0),0));

/* tôle crevée : bord déchiqueté, languettes repliées vers nous, la lueur de la bête au fond */
const creve=(c,x,y,r,sd)=>{const n=13,A=[],B=[];for(let i=0;i<n;i++){const t=(i+.5*HZ(i,sd))/n*TAU,k=r*(.68+.5*HZ(i,sd+1));A.push([x+Math.cos(t)*k,y+Math.sin(t)*k*.86,t]);}
 c.save();c.lineJoin='round';c.strokeStyle='rgba(14,5,12,.3)';c.lineWidth=7;pol(c,A,'#07090d');c.stroke();const G=c.createRadialGradient(x,y,1,x,y,r*.8);G.addColorStop(0,'rgba(44,150,156,.6)');G.addColorStop(1,'rgba(10,30,40,0)');c.fillStyle=G;c.fill();
 c.strokeStyle='#a35a3c';c.lineWidth=2.6;c.stroke();c.strokeStyle='#130910';c.lineWidth=1.1;c.stroke();
 for(let i=0;i<n;i++){if(HZ(i,sd+4)<.3)continue;const p=A[i],q=A[(i+1)%n],l=r*(.32+.4*HZ(i,sd+2)),t=(p[2]+(i===n-1?q[2]+TAU:q[2]))/2+(HZ(i,sd+3)-.5)*.7,m=[(p[0]+q[0])/2+Math.cos(t)*l,(p[1]+q[1])/2+Math.sin(t)*l*.86];pol(c,[[p[0]+2,p[1]+3],[m[0]+2,m[1]+4],[q[0]+2,q[1]+3]],'rgba(8,3,8,.45)');pol(c,[p,m,q],m[1]<y?'#c47a52':'#7a4030');c.strokeStyle='#160a10';c.lineWidth=1;c.stroke();c.strokeStyle='#f0b88c';c.lineWidth=.9;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(m[0],m[1]);c.stroke()}
 /* fentes qui partent du trou, le long de la fonte */for(let j=0;j<3;j++){let X=A[j*4+1][0],Y=A[j*4+1][1],t=A[j*4+1][2];for(const[d,k]of[[0,0]]){const P=[[X,Y]];for(let i=0;i<4;i++){t+=(HZ(i,sd+j*5)-.5)*1.1;X+=Math.cos(t)*r*.26;Y+=Math.sin(t)*r*.26;P.push([X,Y])}c.strokeStyle='#120810';c.lineWidth=1.8;c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}}c.restore()};

/* les plaies du Phare, dans le repère de chaque étage : [étage, x, y, rayon, graine, instant à la rage 1, à la rage 2, à l'ultime]. Celles d'une rage restent aux suivantes ; en Normal, l'ultime ouvre celle que la rage 2 n'a pas donnée */
const PLP=[['t1',-14,-88,24,11,1.14,0,0],['t0',-24,-46,26,12,1.27,0,0],['cage',-2,44,15.5,17,99,1.62,1.25]];
CFK.plaiesPh=(c,P,z)=>{const j={pr1:5,pr2:6,phare:7}[CFK.k];if(!CFK.on||!j)return;PLP.forEach(q=>{const m=P[q[0]];if(!m||CFK.u<q[j]&&!(j===7&&window.__DV)||z&&(q[0]==='cage')!==(z>1))return;c.save();c.translate(m.x,m.y);c.rotate(m.r||0);c.scale(m.sx,m.sy);creve(c,q[1],q[2],q[3],q[4]);c.restore()})};
/* ======== Ancien, rage 1 : la membrure ========
   Kevin, 25 déc. : l'objet qui frappe doit exister dans le décor. L'esprit arrache la membrure de gauche de la brèche (celle du mur, x = 400) : même dessin, même bois.
   Les planches qu'elle tenait partent avec elle, la brèche reste élargie, ses deux bouts restent au mur. */
CFK.memb=(()=>{const X=400,Y0=168,Y1=366,YM=267,CR=.62,SN=.9,h=(i,s)=>HZ(i,s)-.5;
 /* cassure en long, dans le fil du bois : échardes inégales */const dent=(y,s,k)=>{const P=[[X-19,y]];let x=X-15,i=0;while(x<X+30){const l=5+8*HZ(i,s),a=k*(.35+1.25*HZ(i,s+20));P.push([x,y+a*.5],[x+l*(.3+.4*HZ(i,s+40)),y-a],[x+l,y+a*.35]);x+=l;i++}P.push([X+33,y]);return P};
 const HA_=dent(Y0,3,9),BA_=dent(Y1,5,8),MI_=dent(YM,9,10),che=P=>{const p=new Path2D();P.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));p.closePath();return p},inv=P=>P.slice().reverse();
 /* la membrure est bombée vers la brèche au milieu ; son contour, au nu du dessin du jeu */
 const flanc=(y,s)=>{const u=(y-56)/380,b=-9*Math.sin(PI*u);return X+b+(s<0?-12*(1+.16*u)-.5:12*(1+.16*u)+9.5)},bord=(A,B)=>{const G=[],D=[];const ya=A[0][1],yb=B[0][1];for(let i=0;i<=8;i++){const y=lp(Y0-30,Y1+30,i/8);G.push([flanc(y,-1),y]);D.push([flanc(y,1),y])}return che([...G,...inv(D)])};
 const corpsM=bord(HA_,BA_),bande_=(A,B)=>che([...A,...inv(B)]),tout=bande_(HA_,BA_),haute=bande_(HA_,MI_),basse=bande_(MI_,BA_);
 /* ce qui reste au mur : au-dessus et au-dessous des cassures */const reste=new Path2D();reste.addPath(che([[-300,-60],[1400,-60],[1400,Y0],...inv(HA_),[-300,Y0]]));reste.addPath(che([[-300,700],[1400,700],[1400,Y1],...inv(BA_),[-300,Y1]]));
 let im=null,rg=null,pret=0;const K=2;
 const cuit=mur=>{if(pret)return;pret=1;rg=CFK.rangs.filter(v=>v.y>=170&&v.y<=330);
  rg.forEach((v,i)=>{const x=388+16*HZ(i,61),l=i%3===1?24:9+8*HZ(i,62);v.a=[x,[[x,v.y+.6],[x+l,v.y+10+4*h(i,63)],[x+l*.25,v.y+15],[x-4*HZ(i,64),v.y+23.4]]]});
  im=document.createElement('canvas');im.width=220*K;im.height=300*K;const g=im.getContext('2d');g.setTransform(K,0,0,K,-340*K,-120*K);mur(g)};
 const colle=c=>c.drawImage(im,340,120,220,300);
 const piece=(c,cl_)=>{c.save();c.clip(cl_);c.save();c.clip(corpsM);colle(c);c.restore();c.restore()};
 /* le bois frais des cassures, dans l'épaisseur */const frais=(c,P,s)=>{c.save();c.clip(corpsM);const y=P[0][1],G=c.createLinearGradient(0,y-14*s,0,y+22*s);G.addColorStop(0,'rgba(226,188,132,.95)');G.addColorStop(.45,'rgba(168,126,80,.75)');G.addColorStop(1,'rgba(120,86,54,0)');const Q=P.concat([[X+33,y+24*s],[X-19,y+24*s]]);c.fillStyle=G;c.fill(che(Q));c.clip(che(Q));/* le fil du bois */c.lineWidth=1;for(let i=0;i<9;i++){const x=X-13+i*4.4;c.strokeStyle=i%2?'rgba(60,36,20,.55)':'rgba(250,226,180,.5)';c.beginPath();c.moveTo(x,y-16*s);c.lineTo(x+1.5,y+(8+10*HZ(i,33))*s);c.stroke()}c.restore()};
 const poutreM=(c,q)=>{if(!im)return;const v=CFK.u;piece(c,q<0?basse:q>0?haute:tout);if(q>=0&&v>=CR)frais(c,HA_,1);if(q<=0&&v>=SN)frais(c,BA_,-1);if(q>0)frais(c,MI_,-1);if(q<0)frais(c,MI_,1)};
 /* une planche du bordé, celle du mur, entre la membrure et la brèche */
 const planche=(c,i)=>{const v=rg[i],p=che([...v.a[1],...inv(v.g)]);c.save();c.clip(p);colle(c);c.restore()};
 /* avant de céder : elle tremble, le haut casse, elle bascule vers lui autour de son pied */
 const bascule=u=>u<CR?0:-.3*Math.pow(w(u,CR,SN),1.5);
 const pli=(c,u)=>{const a=bascule(u),k=w(u,.42,CR)*(u<CR?1:.4);c.translate(X,Y1);c.rotate(a);c.translate(-X-5*k+1.6*k*Math.sin(u*95),-Y1)};
 return{X,Y0,Y1,YM,CR,SN,reste,bascule,poutre:poutreM,planche,n:()=>rg?rg.length:0,rang:i=>rg[i],
  parti(mur){if(!CFK.on||S.phase!==1)return false;const k=CFK.k;if(k!=='ar1'&&k!=='ar2'&&k!=='anc')return false;cuit(mur);return k!=='ar1'||CFK.u>=.42},
  tient(c){const u=CFK.k==='ar1'?CFK.u:9;if(u>=CR)frais(c,HA_,-1);if(u>=SN){frais(c,BA_,1);return}for(let i=0;i<rg.length;i++){c.save();const a=-bascule(u)*(.12+.2*HZ(i,71))*(i%2?1:-1);c.translate(460,rg[i].y+12);c.rotate(a);c.translate(-460-30*Math.max(0,-bascule(u)),-rg[i].y-12);planche(c,i);c.restore()}c.save();pli(c,u);poutreM(c,0);c.restore()}}})();
{const M=CFK.memb,H=1.5,H2=2.34,KO=[628,290],DB=101,GR=40,K=2.3,L=46,SOL=432,
 /* clé de l'esprit : le bout de son bâton est en P, sa main se place d'après l'angle du bâton */
 cle=(t,P,sa,hx,le,ca,ve,dur)=>[t,hx,(P[1]-SOL)/K-Math.sin(sa)*L,sa,le,ca,ve,P[0]-K*(hx+Math.cos(sa)*L),dur],
 /* l'angle de la membrure : 0 debout, PI/2 la pointe vers le boss */
 ANG=u=>u<M.SN?M.bascule(u):u<1.2?lp(-.3,1.32,sm(w(u,M.SN,1.2))):u<H?lp(1.32,1.6,w(u,1.2,H)):u<1.98?lp(1.6,.3,sm(w(u,H+.06,1.98))):u<H2?lp(.3,1.85,Math.pow(w(u,1.98,H2),1.8)):1.85,
 dir=a=>[Math.sin(a),-Math.cos(a)],PH=(p,a)=>{const d=dir(a);return[p[0]-(DB+GR-4)*d[0],p[1]-(DB+GR-4)*d[1]]},
 E={K,sol:SOL,L,cour:0,ne:[.02,.3],part:[2.55,3],lune:'96,190,204',cles:[[0,20,-104,-1.5,0,.3,1,200],cle(.42,[408,264],.12,42,.14,.8,2.4),cle(M.CR,[402,265],.1,38,-.04,.7,1.4),cle(M.SN,[368,268],.04,30,-.26,.9,-1.2),cle(1.2,[232,212],-.35,-2,-.34,.8,-1.4),cle(H,PH(KO,1.6),.04,50,.36,1.8,5.6,1),cle(1.98,[372,124],-.9,22,-.16,.9,-1),cle(H2,PH([650,268],1.85),-.06,50,.38,1.8,5.4,1),[2.75,42,-98,-.5,.16,.8,2,286],[9,24,-104,-1.4,0,.3,1,282]]};
 /* centre de la membrure : elle est liée au bout du bâton, et la prise glisse vers son talon pendant l'élan */
 const pos=u=>{const a=ANG(u),d=dir(a),b=ESP.bout(E,u),g=GR*sm(w(u,M.SN,1.2)),k=1-sm(w(u,M.SN,M.SN+.12)),c0=[M.X+Math.sin(M.bascule(M.SN))*99,M.Y1-99*Math.cos(M.bascule(M.SN))];return[lp(b[0]+d[0]*g,c0[0],k),lp(b[1]+d[1]*g,c0[1],k),a]};
 const pose=(c,x,y,a,q,e)=>{c.save();c.translate(x,y);if(e!=null)c.scale(1,e);c.rotate(a);c.translate(-M.X+4,-M.YM);M.poutre(c,q);c.restore()};
 /* après le dernier coup : elle se rompt en deux ; chaque moitié tombe, rebondit et reste sur le pont */
 const moitie=(c,q,d)=>{const p=pos(H2),D=dir(p[2]),o=[p[0]+D[0]*50*q,p[1]+D[1]*50*q],v=q>0?[-150,-330,-7.2,470]:[-60,-120,2.6,484],G=1500,T=(-v[1]+Math.sqrt(v[1]*v[1]+2*G*(v[3]-o[1])))/G,t=Math.min(d,T),r=d-T,ang=q>0?PI/2-TAU+.06:PI/2+.05,z=t/T,x=o[0]+v[0]*t-(r>0?18*eo(r*3):0),y=o[1]+v[1]*t+.5*G*t*t-(r>0?16*Math.abs(Math.sin(r*9))*Math.exp(-r*6):0),a=lp(p[2],ang,z);
  if(d>T*.7){c.fillStyle='rgba(1,5,9,.5)';c.beginPath();c.ellipse(x,v[3]+13,60,5,0,0,TAU);c.fill()}
  c.save();c.translate(x,y);c.rotate(a);c.translate(-M.X+4,-(M.YM-50*q));M.poutre(c,q);c.restore();return[T,x,v[3]]};
 /* les planches du bordé : arrachées, elles tournent, tombent ; celles qui touchent le pont y restent */
 const vole=(c,i,d)=>{const v=M.rang(i),x0=426,y0=v.y+12,vx=-150-190*HZ(i,81),vy=-150-170*HZ(i,82),G=1300,ys=452+40*HZ(i,83),T=(-vy+Math.sqrt(vy*vy+2*G*(ys-y0)))/G,t=Math.min(d,T),r=(5+5*HZ(i,84))*(i%2?1:-1),e=d>T?.42:.4+.6*Math.abs(Math.cos(t*7+i)),x=x0+vx*t-(d>T?26*eo((d-T)*3):0);if(d>T){c.fillStyle='rgba(1,5,9,.45)';c.beginPath();c.ellipse(x,ys+5,36,4,0,0,TAU);c.fill()}
  c.save();c.translate(x,y0+vy*t+.5*G*t*t);c.scale(1,e);c.rotate(d>T?.12*(HZ(i,85)-.5)+PI*Math.round(r*T/PI):r*t);c.translate(-x0,-y0);M.planche(c,i);c.restore()};
 CFK.ar1={H,E,C:[H,H2],zoom:[[M.SN,.05],[H,.09],[H2,.08]],fin:4.25,sec:u=>secs([M.CR,M.SN,H,H2],[7,16,30,26])(u)+(u>.45&&u<M.SN?2.5*w(u,.45,M.SN):0),
  bras(u){if(u>3)return null;const a=sm(w(u,.05,.35)),b=sm(w(u,.5,1.12)),z=eo(w(u,1.2,1.46)),l=sm(w(u,1.62,1.98)),k=eo(w(u,2.12,2.36)),f=sm(w(u,2.6,3.1));return{staffA:lp(-1.42+.7*a-1.1*b+1.75*z-1.1*l+1.1*k,-1.42,f),lean:lp(.12*a-.34*b+.46*z-.3*l+.32*k,0,f)}},
  sol(c,u){const d=u-M.SN;if(d>0)for(let i=0;i<M.n();i++)if(i%2===0)vole(c,i,d)},
  fond(c,u){const v=ESP.vie(E,u);if(v>0)Z.nuit(c,.3*v);EL.noir(c,u,[H,H2],[.7,.5]);if(v>0)ESP.corps(c,u,E)},
  corps:plie(E,[H,H2],[-.24,-.2],{y:.5}),
  dev(c,u){charge(c,LG(),u,.3);if(u<2.6)EL.lien(c,LG(),u,E);EL.lumiere(c,640,290,Math.max(cl(sec(u,[H],1)),.8*cl(sec(u,[H2],1))),420,'255,214,150');
   /* elle cède en haut, puis au pied : échardes, poussière du mur, clous */
   for(const[t,x,y,n,a]of[[M.CR,M.X,M.Y0,30,2.6],[M.SN,M.X,M.Y1,34,-2.2],[M.SN,430,262,40,PI]]){const e=u-t;if(e<0||e>1.4)continue;bois(c,x,y,e,n,420,x+y,a,2.6,470,BO);poudre(c,x,y,e,.4,n);braises(c,x,y,e,12,260,n+3,a,2.2,.7,'#ffe9b0')}
   {const d=u-M.SN;if(d>0)for(let i=0;i<M.n();i++)if(i%2)vole(c,i,d)}
   if(u>=.3&&u<H2){const lie=(x,y,a,k)=>{/* trois tours de lumière serrent la prise dans la crosse */const o=c.globalAlpha;c.save();c.translate(x,y);c.rotate(a);for(const j of[-7,0,7])for(const[l,col]of[[6,'rgba(190,98,30,.7)'],[3.6,'#ffc850'],[1.4,'#fffbe6']]){c.globalAlpha=o*k;c.strokeStyle=col;c.lineWidth=l;c.lineCap='round';c.beginPath();c.moveTo(-14,j-3);c.quadraticCurveTo(0,j+5,21,j-1);c.stroke()}c.restore();c.globalAlpha=o};
    if(u<M.SN){const a=M.bascule(u);lie(M.X-7+Math.sin(a)*102,M.Y1-102*Math.cos(a),a,sm(w(u,.36,.44)))}
    else{const p=pos(u);if(u>1.24&&u<H+.03||u>2.06)for(let i=4;i>0;i--){const q=pos(u-i*.012);c.save();c.globalAlpha*=.08*(5-i)/2;pose(c,q[0],q[1],q[2],0);c.restore()}const vb=u>H?.05*Math.exp(-(u-H)*7)*Math.sin((u-H)*60):0;pose(c,p[0],p[1],p[2]+vb,0);const b=ESP.bout(E,u);lie(b[0],b[1],p[2],1)}}
   else if(u>=H2)for(const q of[-1,1])moitie(c,q,u-H2);
   [[H,KO,46,1],[H2,[646,266],44,.9]].forEach(([h,p,n,k],i)=>{const e=u-h;if(e<0)return;EL.traits(c,p,e,24*k|0,900*k,i*9+3,i?.7:-.1,3.4,['#a35a3c','#ffe0b0']);toles(c,p,e,i?8:11,520*k,i*17+5,-1.5,3,446);if(e<1.3){bois(c,p[0],p[1],e,n,560*k,i*13+3,-1,3.6,440,ROU);bois(c,p[0]-20,p[1],e,i?44:16,i?480:340,i*7+31,-2.2,2.6,440,BO);braises(c,p[0],p[1],e,30*k|0,420,i*5+7,-1.2,3.2,1.1,'#ffe9b0')}});
   for(const[t,x]of[[.62,560],[.78,410]]){const e=u-H2-t;if(e>=0)poudre(c,x,478,e,.4,x)}}}}

/* ======== Ancien, rage 2 : sa vague, retournée ========
   Kevin, 25 déc. : elle part de l'Ancien, le Veilleur la retourne, et ça doit se comprendre d'un coup d'œil. Elle arrive dans sa couleur (0 à TB_), bute sur la lanterne, se cabre,
   le doré la gagne depuis le point de contact, sa crête bascule (TB_ à .95), puis elle repart sur lui avec ses épaves. */
{const cle2=(t,P,sa,hx,le,ca,ve,dur)=>[t,hx,(P[1]-432)/2.3-Math.sin(sa)*50,sa,le,ca,ve,P[0]-2.3*(hx+Math.cos(sa)*50),dur],H=1.5,H2=1.95,E={K:2.3,sol:432,L:50,cour:0,ne:[.02,.32],part:[2,2.5],lune:'96,190,204',cles:[[0,22,-100,-1.3,0,.3,1,168],cle2(.3,[296,292],-.02,44,.24,1.2,3,1),cle2(.62,[288,286],-.08,38,.1,1.4,3.6),cle2(.84,[262,176],-.95,20,-.2,.9,1),cle2(1.02,[272,166],-1,20,-.2,.8,.6),cle2(H,[470,262],-.12,50,.36,1.8,5.6,1),[1.75,46,-94,-.3,.26,1.2,4,258],[2.1,42,-100,-.5,.14,.8,2,256],[9,24,-104,-1.4,0,.3,1,250]]};
 /* ce que la vague porte : [avance sur la crête, hauteur, instant, demi-longueur, point touché, reste planté : point du buste où il est entré (0 : il ricoche)] ; le premier entre par la plaie du bélier, les deux autres crèvent la cage et s'arrêtent derrière son barreau du milieu */
 const EP=[[60,.5,H,92,[640,292],[-66,-143]],[20,.8,1.66,70,[612,214],0],[36,.24,1.78,78,[694,330],[-2,-174]],[-10,.95,H2,100,[770,214],[-6,-203]]];
 const LA=[3.02,3.2,3.4,3.1];/* les mâts glissent hors de la fonte et tombent devant le quai */
 const TB_=.32,CT=[292,318],
 /* la vague : xc son milieu, h sa hauteur, sx son sens (1 : vers le Veilleur, -1 : vers l'Ancien), sy, k : la crête penche */
 mer=u=>{const r=eo(w(u,H,H+.6)),f=w(u,.42,.95),t=f<.45?lp(1,.42,sm(f/.45)):-lp(.42,.7+.3*w(u,1,H),sm((f-.45)/.55)),z=Math.pow(w(u,.98,H),1.7),h=lp(lp(60,140,sm(w(u,0,TB_))),206,sm(w(u,.45,1.2)))*(1-r)+(1-r)*3*Math.sin(u*9),
  xc=u<TB_?lp(735,408,Math.pow(w(u,0,TB_),.85)):lp(408,424,sm(w(u,TB_,.7)))+44*z;return{xc,h,sx:t,sy:1+.5*Math.sin(PI*w(u,TB_,1.1)),k:.2*sm(w(u,TB_,.5))*(1-sm(w(u,.52,.74)))-.42*sm(w(u,.58,.8))*(1-sm(w(u,.9,1.25)))-.16*z*(1-r),al:sm(w(u,0,.08))*(1-sm(w(u,H+.15,H+.6)))}},
 /* sa couleur : le doré part du point de contact et la gagne ; il la quitte quand elle se brise */
 lame_=(c,M,u,dx,q,al,t)=>{if(!CFK.J||M.h*q<5)return;const X=M.xc+dx-M.sx*.9*M.h*q,go=g=>{c.save();c.translate(X,430);c.transform(M.sx,0,M.k,M.sy,0,0);c.translate(0,-430);CFK.J.V.vague(c,0,M.h*q,al*M.al,t,g);c.restore()};go(false);const R=u<TB_?0:720*Math.pow(w(u,TB_,.92),1.25),o=1-.85*sm(w(u,H+.1,H+.5));if(R>2){c.save();c.beginPath();for(let i=0;i<=40;i++){const a=i/40*TAU,m=R*(1+.1*Math.sin(a*5+u*7)+.06*Math.sin(a*9-u*11));c.lineTo(CT[0]+Math.cos(a)*m,CT[1]+Math.sin(a)*m)}c.clip();c.globalAlpha*=o;go(true);c.restore()}};
 CFK.ar2={H,E,sort:'lame',C:[H,H2],zoom:[[H,.08],[H2,.06]],fin:4.25,sec:u=>secs([H,1.66,1.78,H2],[26,10,10,20])(u)+(u>.5&&u<H?4*w(u,.5,H):0),
  bras(u){if(u>3)return null;const a=sm(w(u,.05,.28)),b=sm(w(u,.58,.9)),z=eo(w(u,1.14,1.46)),f=sm(w(u,2.2,2.9));return{staffA:lp(-1.42+1.1*a-1.35*b+1.25*z,-1.42,f),lean:lp(.24*a-.4*b+.4*z,0,f)}},
  sol(c,u){const d=u-.5;EL.eau.flaque(c,[[560,462,250,18,3],[760,478,150,10,5],[360,474,110,9,8]],d,1);EL.planches(c,[[572,470,84,.5,36],[668,478,70,.6,28]],u-H,['#1a1f1f','#46483f','#8a8a72'])},
  fond(c,u){const v=ESP.vie(E,u);if(v>0)Z.nuit(c,.3*v);EL.noir(c,u,[H],[.5]);
   /* la mer monte derrière la coque, puis force la brèche : lames serrées contre les planches */const m=sm(w(u,-.2,.2))*(1-sm(w(u,.22,.42)));if(m>.02&&CFK.J){c.save();c.beginPath();c.moveTo(470,70);c.lineTo(488,150);c.lineTo(462,230);c.lineTo(486,330);c.lineTo(500,430);c.lineTo(812,430);c.lineTo(842,392);c.lineTo(808,340);c.lineTo(838,286);c.lineTo(804,232);c.lineTo(834,170);c.lineTo(806,120);c.lineTo(826,70);c.closePath();c.clip();c.globalAlpha*=Math.min(1,m*3);for(const[X,q,z]of[[830,.8,3],[700,1,2],[560,.9,1]])CFK.J.V.vague(c,X-60*(1-m),210*q*m,1,u*1.2+z);c.restore()}
   for(let i=0;i<5;i++){const e=u-.04-.05*i;EL.eau.gouttes(c,[478+10*HZ(i,3),150+66*i],e,18,430,i*7+5,.3,1.2,452)}
   if(v>0)ESP.corps(c,u,E)},
  corps:(()=>{const f=plie(E,[H,1.66,1.78,H2],[-.2,-.07,-.07,-.18],{y:.4});return(c,fn,u)=>f(c,g=>{const V=g.getTransform().inverse();fn(g);const N_=CFK.MB?V.multiply(CFK.MB):null;EP.forEach(([,,t,L,,pl],i)=>{const d=u-t;if(!pl||d<0||!N_)return;const o=N_.transformPoint(new DOMPoint(...pl)),p=[o.x,o.y];CFK['mat'+i]=p;if(u>LA[i])return;if(i){g.save();const Q=[[-260,-330],[-13,-330],[-13,-230],[-14.5,-215],[-11,-200],[-7,-190],[-5,-175],[-6.5,-140],[-6.5,0],[-260,0]].map(q=>N_.transformPoint(new DOMPoint(...q)));g.beginPath();Q.forEach((q,j)=>j?g.lineTo(q.x,q.y):g.moveTo(q.x,q.y));g.closePath();g.clip()}/* le mât est planté dans la fonte et bouge avec lui : il vibre, puis ploie */g.save();g.translate(p[0],p[1]);g.rotate((p[1]-330)*.002+.09*Math.exp(-d*5)*Math.sin(d*46)-.12*sm(w(d,1,2.2)));g.beginPath();g.rect(-2*L-20,-60,2*L+22,120);g.clip();g.translate(-L,0);poutre(g,L,10,i*5+3,1);const G=g.createLinearGradient(L-26,0,L,0);G.addColorStop(0,'rgba(5,8,12,0)');G.addColorStop(1,'rgba(5,8,12,.9)');g.fillStyle=G;g.fillRect(L-26,-10,28,20);g.restore();if(i)g.restore()})},u)})(),
  dev(c,u){charge(c,LG(),u,.3);if(u<2.3)EL.lien(c,LG(),u,E);EL.lumiere(c,650,280,cl(sec(u,[H,H2],1)),420,'150,226,226');const M=mer(u);
   const epave=(o,i)=>{const[a,h,t,L,p,plante]=o,d=u-t;c.save();if(d<0){const q=Math.pow(w(u,t-.16,t),1.4),X=M.xc-M.sx*((30-i*34)+M.h*.12),Y=430-M.h*M.sy*(.2+.7*h)+5*Math.sin(u*9+i*2),A=lp(PI+.22,TAU-.2,sm(w(u,.5+.03*i,.92+.03*i)))+.08*Math.sin(u*6+i*2),B=TAU+(p[1]-330)*.002;
     c.translate(lp(X,p[0]-L,q),lp(Y,p[1],q));c.rotate(lp(A,B,q));c.globalAlpha*=sm(w(u,.02+.03*i,.16+.03*i));poutre(c,L,10,i*5+3,1)}
     else if(plante){const e=u-LA[i],P=CFK['mat'+i];if(e<0||e>.8||!P){c.restore();return}c.translate(P[0]-L-240*e,P[1]+20*e+.5*1500*e*e);c.rotate(-.15-.9*e);poutre(c,L,10,i*5+3,1)}
     else{const T=.77,q=Math.min(d,T);c.translate(p[0]-L-160*q,p[1]-220*q+.5*1300*q*q);c.rotate(-PI/T*q);poutre(c,L*.8,10,i*5+3,1)}c.restore()};
   lame_(c,M,u,16*M.sx,.86,.96,u*1.3+2);
   EP.forEach(epave);lame_(c,M,u,-30*M.sx,.5,.97,u*1.5);
   /* elle bute sur la lanterne : le choc, la gerbe, l'eau qui s'écrase contre la lumière */{const d=u-TB_;if(d>=0){EL.lumiere(c,CT[0],CT[1],Math.exp(-d*3.2),260,'255,214,130');EL.traits(c,CT,d,18,560,5,-1.35,1.9,['#ffc850','#fffbe6']);EL.eau.gouttes(c,CT,d,46,560,9,-1.2,1.8,456);EL.eau.gouttes(c,[CT[0]+40,250],d-.1,34,420,19,-1.6,2,456);
     const k=sm(w(u,TB_,TB_+.05))*(1-sm(w(u,.62,.86)));if(k>0){/* la lumière tient l'eau : un front clair le long de la vague */c.save();c.globalAlpha*=k;for(const[l,col]of[[16,'rgba(255,190,80,.22)'],[8,'rgba(255,214,120,.45)'],[3,'#fffbe6']]){c.strokeStyle=col;c.lineWidth=l;c.lineCap='round';c.beginPath();for(let i=0;i<=14;i++){const v=i/14,y=440-190*v,x=CT[0]-4+34*Math.pow(Math.abs(v-.55)*1.6,2)+3*Math.sin(v*17+u*40);i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}c.restore()}
     /* l'écume de la crête qui bascule */const b=u-.62;for(let i=0;i<4;i++)EL.eau.gouttes(c,[M.xc-30+26*i,430-M.h*1.15],b-.05*i,16,330,i*7+31,-.6,1.6,456)}}
   EP.forEach(([,,t,L,p],i)=>{const d=u-t,k=i%3?.7:1;if(d<0)return;EL.traits(c,p,d,18*k|0,780*k,i*9+3,-.2,3,['#a35a3c','#ffe0b0']);toles(c,p,d,i%3?4:8,500*k,i*17+45,-1.5,3,446);EL.eau.gouttes(c,p,d,60*k|0,620*k,i*7+3,-1.4,4,450);if(d<1.3){bois(c,p[0],p[1],d,26*k|0,480,i*13+3,-1,3.6,440,ROU);bois(c,p[0]-10,p[1],d,14,380,i*7+61,-2.2,2.4,440,BO)}});
   /* elle se brise sur lui, encore dorée : deux lames rejaillissent contre la coque et retombent, des paquets d'or partent en l'air */{const d=u-H;if(d>0&&d<.95&&CFK.J)for(const[x,h,s,y,t0]of[[764,42,-1,1.4,.1],[606,78,1,1.25,.02]]){const e=d-t0,k=eo(w(e,0,.2))*(1-sm(w(e,.2,.8)));if(h*k<5)continue;c.save();c.translate(x-s*85*eo(w(e,0,.7)),434);c.transform(s,0,-.12*k,y,0,0);c.translate(0,-430);CFK.J.V.vague(c,0,h*k,.96*(1-sm(w(e,.5,.8))),u*1.4+x,true);c.restore()}
    const OR_=['rgba(240,166,60,.9)','rgba(255,240,196,.92)'];EL.eau.gouttes(c,[640,300],d,90,680,5,-1.6,3.6,452,OR_);EL.eau.gouttes(c,[690,430],d-.06,60,620,23,-1.57,1.9,452,OR_);EL.eau.ruisselle(c,[[606,170,420],[660,120,430],[716,150,430],[772,210,430],[640,250,440],[800,190,400]],u-H-.2,sm(w(u,H+.2,H+.6))*(1-sm(w(u,3.2,3.9))))}}}}

/* ======== Phare, rage 1 : la bordée du navire ======== */
{const SB=[[372,333],[403,334],[434,335],[465,335]],IT=[[1.14,[652,372],26],[1.27,[700,292],24],[1.4,[628,176],0],[1.56,[742,96],0]],H=1.56,VO=.1,
 E={K:1.72,sol:336,L:54,cour:0,ne:[.05,.42],part:[2,2.6],lune:'104,176,214',cles:[[0,18,-100,-1.4,0,.3,1,396],[.5,22,-112,-1.7,-.1,.7,2,392],[.95,14,-116,-2,-.2,.9,2.6,390],[1.02,42,-100,-.35,.24,1.8,5,400,1],[1.5,42,-101,-.4,.2,1.2,3,402],[2,34,-104,-.8,.1,.6,1.6,402],[9,24,-104,-1.4,0,.3,1,402]]};
 const boum=(c,u)=>SB.forEach((p,i)=>{const t=IT[i][0]-VO,d=u-t;
  /* le sabord s'éclaire, le canon sort */const o=sm(w(u,.4+.08*i,.62+.08*i));if(o>0){pol(c,[[p[0]-6,p[1]-5],[p[0]+6,p[1]-5],[p[0]+6,p[1]+5],[p[0]-6,p[1]+5]],'#06141a');const G=c.createRadialGradient(p[0],p[1],1,p[0],p[1],16),a=o*(d<0?.35+.4*w(u,t-.4,t):.9*Math.exp(-d*3)+.12);G.addColorStop(0,'rgba(255,214,130,'+a+')');G.addColorStop(1,'rgba(230,140,50,0)');c.fillStyle=G;c.fillRect(p[0]-16,p[1]-16,32,32);const R=(d<0?11*o:11-8*Math.exp(-d*5)*Math.min(1,d*30))*1.25;c.save();c.translate(p[0],p[1]);c.rotate(-.24);pol(c,[[-4,-3.6],[R,-2.8],[R+2,-3.6],[R+2,3.6],[R,2.8],[-4,3.6]],'#101c22');pol(c,[[-4,-3.4],[R+2,-3.4],[R+2,-1.6],[-4,-1.6]],'#5f8a8e');c.restore()}});
 CFK.pr1={H,E,C:[H],zoom:[[1.14,.02],[1.27,.02],[1.4,.03],[H,.09]],fin:4.05,sec:secs([1.14,1.27,1.4,H],[13,13,15,30]),
  bras(u){if(u>3)return null;const a=eo(w(u,.02,.3)),z=eo(w(u,.95,1.05)),f=sm(w(u,1.9,2.7));return{staffA:lp(-1.42-.35*a+1.15*z,-1.42,f),lean:lp(-.12*a+.3*z,0,f)}},
  sol(c,u){EL.feu.marque(c,[[560,456,60,7,9]],u-1.2,.6)},
  fond(c,u){const v=ESP.vie(E,u);if(v>0){Z.nuit(c,.3*v);/* il sort du pont du navire : la coque reste devant lui */c.save();c.beginPath();c.rect(-100,-300,1200,300+314);c.clip();ESP.corps(c,u,E);c.restore()}boum(c,u);
   SB.forEach((p,i)=>{const d=u-IT[i][0]+VO;if(d<0)return;if(d<1.6){/* la fumée part au ras de l'eau */const A=c.globalAlpha;for(let j=0;j<9;j++){const q=d/1.6,R=(7+13*HZ(j,i))*(.5+1.5*eo(q)),x=p[0]+14+60*HZ(j,i+3)*eo(q*1.4),y=p[1]-4-(8+26*HZ(j,i+5))*eo(q);c.globalAlpha=A*.62*(1-sm(q))*Math.min(1,d*25);c.drawImage(Z.bouffee(['#2c4a52','#7da3a4','#d6e6dc'],j%4),x-R,y-R,2*R,2*R)}c.globalAlpha=A}
    if(d<.16){const k=1-d/.16;for(const[l,h,col]of[[62,9,'#e0762a'],[46,6,'#ffc45a'],[28,3.4,'#fff8dc']]){c.save();c.translate(p[0]+12,p[1]-3);c.rotate(-.24);pol(c,[[0,-h*.5],[l*.3*k,-h*k],[l*k,0],[l*.3*k,h*k],[0,h*.5]],col);c.restore()}}})},
  corps:(()=>{const f=plie(E,IT.map(i=>i[0]),[-.05,-.06,-.07,-.16],{y:.3});return(c,fn,u)=>f(c,g=>{fn(g);const o=ctx;/* la fonte crevée par chaque boulet */},u)})(),
  dev(c,u){charge(c,LG(),u,.3);/* le Veilleur donne l'ordre : un trait de lumière file jusqu'au navire */{const L=LG(),q=w(u,.12,.46);if(q>0&&q<1){const P=v=>[lp(L[0],400,v),lp(L[1],330,v)-60*Math.sin(PI*v)];LB.fx.ruban(c,v=>P(v)[0],v=>P(v)[1],Math.max(0,q*1.5-.5),Math.min(.999,q*1.3),1,u,[[7,'#b4531f',1],[4,'#f09a38',.85],[2,'#fff8dc',.6]])}}
   EL.lumiere(c,700,230,cl(sec(u,IT.map(i=>i[0]),1)),420,'255,206,130');
   IT.forEach(([t,p],i)=>{const d=u-t,S0=SB[i],F=i===3;if(d<0&&d>-VO){for(let j=7;j>=0;j--){const q=cl(1+(d-j*.009)/VO);if(q<=0)continue;const x=lp(S0[0]+14,p[0],q),y=lp(S0[1]-4,p[1],q)-26*Math.sin(PI*q),r=lp(3,F?13:10,q);c.globalAlpha=j?.16*(8-j)/4:1;c.fillStyle=j?'#ffb050':'#0c1218';c.beginPath();c.arc(x,y,r,0,TAU);c.fill();if(!j){c.fillStyle='#7da3a4';c.beginPath();c.arc(x-r*.3,y-r*.35,r*.35,0,TAU);c.fill()}}c.globalAlpha=1}
    if(d<0)return;const k=F?1.3:.85;EL.traits(c,p,d,22*k|0,860*k,i*9+3,-.35,3.6,['#a35a3c','#ffe0b0']);toles(c,p,d,F?12:5,480*k,i*17+5,-1.3,3.2,448);if(d<1.3){bois(c,p[0],p[1],d,40*k|0,520*k,i*13+3,-1,4.2,446,ROU);braises(c,p[0],p[1],d,28*k|0,430,i*5+7,-1,3.6,1.1,'#ffe0a0')}poudre(c,p[0],p[1]+10,d,F?.6:.35,i+3,['206,196,176','110,120,116','40,60,66'])})}}}

/* ======== Phare, rage 2 : le filet du gréement, foudroyé ======== */
{const H=1.62,TL=.98,TF=1.36,FN=2.2,E={K:2.35,sol:432,L:48,cour:0,capeUp:.12,ne:[0,.3],part:[2,2.5],lune:'104,176,214',cles:[[0,20,-96,-1.25,.02,.3,1,196],[.34,-4,-104,-2.5,-.2,.8,2.4,182],[.5,-6,-104,-2.6,-.24,.8,2.2,180],[.74,46,-108,-.5,.3,2,6,226,1],[1,40,-106,-.75,.12,1,2.4,226],[1.24,20,-112,-1.45,-.14,1,3,214],[TF,40,-100,-.3,.28,2,5.6,236,1],[2,38,-100,-.4,.2,1,2.6,236],[9,22,-100,-1.4,0,.3,1,228]]};
 const R=()=>Math.floor(CFK.u*18),fl=k=>.68+.32*HZ(R(),k),NX=9,NY=8;
 /* le filet : replié au bout du bâton, il s'ouvre en vol, tombe sur la tour et l'épouse */
 const PQ=(i,j,a,b,u)=>{/* ramassé : accroché à la crosse, il pend et traîne en retard sur le geste, plis serrés en haut */const L=ESP.bout(E,u-.1*b);return[L[0]+a*lp(5,30,Math.pow(b,.7))*(1+.35*Math.sin(j*1.9+i))+7*Math.sin(j*1.3+u*9)*b,L[1]-6+b*98+7*Math.sin(i*2.3+j)*b]},
  nap=(i,j,u)=>{const a=i/(NX-1)*2-1,b=j/(NY-1);/* au départ, les haubans du quai, à gauche ; la crosse les arrache */if(u<.66){const HB=[lp(lp(40,90,b),lp(236,106,b),(a+1)/2),lp(-6,226,b)],q=Math.pow(w(u,.4,.56),1.6),tr=2.5*Math.sin(u*80+i)*w(u,.3,.42)*(1-q),B_=PQ(i,j,a,b,u);return[lp(HB[0]+tr-18*w(u,.34,.46)*Math.sin(PI*b),B_[0],q),lp(HB[1],B_[1],q)]}const L=PQ(i,j,a,b,Math.min(u,.8)),v=w(u,.66,TL),o=eo(v),
   /* sa place sur la tour : serré à la tête, large au pied */hw=lp(66,146,Math.pow(b,.9))*(1-.13*eo(w(u,TL,TL+.25))),S_=[742+a*hw-10*b,lp(36,440,b)+26*(1-a*a)*(.4+b*.4)-8],
   F=[lp(L[0],742+a*150*(1+.12*Math.sin(j+u*14)*(1-v)),o),lp(L[1],210+(b-.5)*250,o)-190*Math.sin(PI*v)*.55+14*Math.sin(i*1.3+u*17)*(1-v)*Math.min(1,v*8)],q=sm(w(u,.84,TL));return[lp(F[0],S_[0],q),lp(F[1],S_[1],q)]};
 const brule=(i,j)=>FN+.5*HZ(i*7+j,3);
 CFK.haub=()=>CFK.on&&(CFK.k==='pr2'?CFK.u>=.3:window.__DV&&/^(phare|sf1|fond)$/.test(CFK.k)||CFK.k==='sf2');
 /* ce qu'il en reste en haut du mât : des bouts rompus */
 CFK.haubR=(c,col)=>{for(let i=0;i<=6;i++){const x=40+196*i/6,l=16+44*HZ(i,91),dx=(98-x)*l/232+6*(HZ(i,92)-.5);c.lineCap='round';for(const[o,s,w_]of[[0,'#07131b',2.6],[1.1,'rgba('+col+',.34)',.9]]){c.strokeStyle=s;c.lineWidth=w_;c.beginPath();c.moveTo(x+o,-6);c.quadraticCurveTo(x+dx*.4+o+3,l*.5,x+dx+o,l);c.stroke()}}};
 CFK.pr2={H,E,C:[H],zoom:[[TL,.03],[TF,.03],[H,.09]],fin:4.05,sec:u=>secs([TL,TF,H],[12,14,30])(u)+(u>TF&&u<FN?4:0),
  bras(u){if(u>3.2)return null;const a=sm(w(u,.05,.4)),b=eo(w(u,.56,.72)),d=sm(w(u,1,1.22)),z=eo(w(u,1.26,TF)),f=sm(w(u,2.3,3));return{staffA:lp(-1.42-.7*a+1.5*b-1*d+1.05*z,-1.42,f),lean:lp(-.2*a+.4*b-.36*d+.36*z,0,f)}},
  sol(c,u){EL.feu.marque(c,[[640,454,70,7,9],[820,456,70,7,4]],u-H,1)},
  fond(c,u){const v=ESP.vie(E,u);if(v>0){Z.nuit(c,.36*v);ESP.corps(c,u,E)}const e=u>1.12&&u<TF?.6*fl(3):0;if(e){const G=c.createRadialGradient(214,-70,20,214,-70,520);G.addColorStop(0,'rgba(190,228,246,'+.6*e+')');G.addColorStop(1,'rgba(30,70,110,0)');c.fillStyle=G;c.fillRect(-150,-160,1260,700)}},
  corps:(()=>{const f=plie(E,[TL,H],[-.07,-.18],{y:.4});return(c,fn,u)=>f(c,g=>{g.save();if(u>TF&&u<FN){const k=fl(2)*(1-w(u,1.9,FN));g.translate(3.6*k*Math.sin(u*97),0)}fn(g);g.restore()},u)})(),
  dev(c,u){const L=ESP.bout(E,u);charge(c,LG(),u,.3);if(u<2.4)EL.lien(c,LG(),u,E);EL.lumiere(c,742,230,u<TF?0:u<FN?.6*fl(6):.5*Math.exp(-(u-FN)*4),560,'255,206,120');
   /* les mailles : cordage mouillé, ombre dessous, liseré */if(u>.22){const P=[];for(let j=0;j<NY;j++){P.push([]);for(let i=0;i<NX;i++)P[j].push(nap(i,j,u))}const on=u>=TF&&u<FN,front=u<TF?-1:lp(-.1,1.15,w(u,TF,H)),A=c.globalAlpha,al=sm(w(u,.22,.3));c.lineCap='round';
    const fil=(a,b,i,j,n)=>{const t=brule(i,j),d=u-t;if(d>0){if(d<.7){/* le brin brûlé tombe */const y=420*d*d;c.globalAlpha=A*(1-d/.7);c.strokeStyle='#2a2018';c.lineWidth=2;c.beginPath();c.moveTo(a[0],a[1]+y);c.lineTo(lp(a[0],b[0],.6),lp(a[1],b[1],.6)+y*1.1);c.stroke();c.fillStyle='#ffb050';c.beginPath();c.arc(a[0],a[1]+y,2.2*(1-d/.7),0,TAU);c.fill();c.globalAlpha=A}return}
     const m=[(a[0]+b[0])/2,(a[1]+b[1])/2+4];c.globalAlpha=A*al;for(const[l,col,o]of[[5.4,'rgba(3,8,12,.55)',2.4],[3.6,'#221a14',0],[2.2,'#8a7350',-.3],[.8,'#d8c08e',-.9]]){c.strokeStyle=col;c.lineWidth=l;c.beginPath();c.moveTo(a[0],a[1]+o);c.quadraticCurveTo(m[0],m[1]+o,b[0],b[1]+o);c.stroke()}
     if(on){const f=1-(i+j*.2)/(NX+1);if(f*0+((a[1]-30)/420)<=front&&HZ(n,R())>.45)eclair(c,a,b,1.9,R()*5+n,fl(n%9),0,1.5)}c.globalAlpha=A};
    for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){if((i+j)%2)continue;const a=P[j][i];if(j<NY-1){if(i<NX-1)fil(a,P[j+1][i+1],i,j,j*31+i);if(i>0)fil(a,P[j+1][i-1],i,j,j*31+i+400)}}
    for(let j=1;j<NY;j++)for(let i=0;i<NX;i++){if((i+j)%2||u>brule(i,j))continue;const p=P[j][i];c.globalAlpha=A*al;c.fillStyle='#221a14';c.beginPath();c.arc(p[0],p[1],4,0,TAU);c.fill();c.fillStyle='#b99463';c.beginPath();c.arc(p[0]-.7,p[1]-.9,2.3,0,TAU);c.fill()}c.globalAlpha=A;
    /* les plombs du bord, qui claquent sur le quai */for(let i=0;i<NX;i+=1){const p=P[NY-1][i];if(u>FN+.4)break;c.fillStyle='#130f1b';c.beginPath();c.ellipse(p[0],p[1]+5,5.4,6.4,0,0,TAU);c.fill();c.fillStyle='#675e76';c.beginPath();c.ellipse(p[0]-1.4,p[1]+3,2.2,2.8,0,0,TAU);c.fill();const d=u-TL;if(d>0&&d<.7)EL.eau.gouttes(c,[p[0],446],d,5,160,i,-PI/2,2,452)}}
   /* le ciel tombe dans son bâton, le bâton le jette dans le filet */if(u>1.14&&u<TF+.03)for(let i=0;i<2;i++)eclair(c,[L[0]+[40,-60][i],-140],L,[8,3][i],R()*7+i*31+4,fl(1),[5,2][i],[4,1.4][i]);
   const f=1-sm(w(u,1.9,FN));if(u>=TF&&f>0){const A=[606,250];for(let i=0;i<2;i++)eclair(c,L,A,[8,3][i],R()*3+i*17,f*fl(4),[3,1][i],[6,2][i]);
    /* elle remonte par les mailles jusqu'à la cloche */const q=w(u,TF,H);const C_=[[606,250],[650,320],[700,268],[772,300],[806,226],[726,186],[776,150],[742,92]];for(let i=0;i<C_.length-1;i++){const k=cl(q*(C_.length-1)-i);if(k<=0)break;eclair(c,C_[i],[lp(C_[i][0],C_[i+1][0],k),lp(C_[i][1],C_[i+1][1],k)],5.4,300+R()*2+i*9,f*fl(i),i%2,4.8)}
    if(u>=H)for(const[a,b,l]of[[[742,60],[700,-140],9],[[742,60],[826,-140],4]])eclair(c,a,b,l*(1-.5*w(u,H,2)),700+R()*3+l,f,5,l*.6)}
   {const d=u-H,p=[742,96];if(d>=0){EL.traits(c,p,d,34,980,9,-PI/2,5,['#a35a3c','#fff0c8']);toles(c,p,d,13,520,25,-1.5,3.4,448);if(d<1.3){bois(c,p[0],p[1],d,52,600,13,-PI/2,5,446,ROU);braises(c,p[0],p[1],d,46,520,17,-PI/2,5,1.3,'#ffe9b0')}}
    [[1.42,[640,190]],[1.5,[846,190]],[1.56,[700,300]],[1.86,[770,330]]].forEach(([t,q],i)=>{const e=u-t;if(e<0)return;toles(c,q,e,4,360,i*11+61,-1.4,3,448);if(e<1.3){bois(c,q[0],q[1],e,16,360,i*7+3,-1.4,4,446,ROU);braises(c,q[0],q[1],e,18,320,i+9,-1.4,4,1,'#ffe0a0')}})}}}}
}
