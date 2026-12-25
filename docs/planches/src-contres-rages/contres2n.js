/* ===== C2, naissance du Phare : la Sans-Fond s'extirpe de la poitrine de l'Ancien (Kevin, 25 déc., 10 h 37) =====
   Ses trois bras ont déjà pris appui. Elle pousse trois fois : la tôle l'enserre, plie, la retient, elle retombe un peu, recommence, et au troisième effort tout cède (la rupture du jeu).
   EXA : l'instant où la scène attend ; EXD : la durée ajoutée. e : secondes depuis EXA. */
{const{TAU,cl,sm,eo,w,lp,HZ}=LB.grands,PI=Math.PI,RO=['#1a0d14','#43242a','#7d4238','#c98a66'];
CFK.EXA=3.45;CFK.EXD=1.9;const D=CFK.EXD,EF=[[.12,.36],[.72,.98],[1.32,1.6]];
/* sa hauteur hors du trou, 0 à 1 : elle gagne, puis glisse en arrière */
const HK=[[0,0],[.12,-.04],[.36,.36],[.5,.33],[.72,.2],[.98,.66],[1.1,.62],[1.32,.46],[1.6,.92],[1.72,.9],[D,1.06]],h=e=>{let i=0;while(i<HK.length-2&&e>=HK[i+1][0])i++;const a=HK[i],b=HK[i+1];return lp(a[1],b[1],sm(w(e,a[0],b[0])))},
 eff=e=>Math.min(1,EF.reduce((m,[a,b],i)=>Math.max(m,sm(w(e,a-.06,a+.08))*(1-sm(w(e,b+.02,b+.24)))*(.7+.15*i)),0)+.9*w(e,1.74,D)),E=()=>CFK.exT;
CFK.exB=(B,t)=>{if(CFK.exT==null||t>4)return;const e=E(),k=1-sm(w(t,3.5,3.95)),q=h(e),f=eff(e),z=lp(.5,.8,cl(q)),tw=.17*Math.sin(e*5.2+.4)*(.4+.6*f),G=B.y-B.y+437;const Y=CFK.exY||0;
 const o={x:Y.x+7*Math.sin(e*5.2)*f+1.7*Math.sin(e*83)*f,y:Y.y+lp(36,-40,q),k:z,et:.12+.42*f+.12*Math.sin(e*31)*f,se:lp(.5,.2,cl(q))+.06*f,rot:tw};
 B.x=lp(B.x,o.x,k);B.y=lp(B.y,o.y,k);B.k=lp(B.k,o.k,k);B.r=50*B.k;B.et=lp(B.et,o.et,k);B.se=lp(B.se,o.se,k);B.rot=lp(B.rot,o.rot,k);B.lean=B.rot*.5};
CFK.exO=()=>CFK.exE?.12+.88*sm(w(E(),.74,.9)):0;
CFK.exG=(g,t)=>CFK.exE?.35+1.1*eff(E()):g;
CFK.exS=()=>CFK.exE?1.5+5.5*eff(E()):0;
/* l'épave encaisse : elle se soulève et se tord avec elle */
CFK.exEpave=(c,X,G,W)=>{CFK.cageOn=1;CFK.cageW=W;CFK.cageB=c.getTransform();const e=E(),f=eff(e);c.save();c.translate(X,G);c.transform(1,.006*Math.sin(e*61)*f,.022*Math.sin(e*5.2)*f+.004*Math.sin(e*77)*f,1+.022*f,0,0);c.translate(-X,-G)};
/* ---- la vraie cage (Kevin, 25 déc., 11 h 22) : la brèche du torse et ses trois barreaux, repris du dessin du jeu dans leur propre repère. Rien n'est ajouté : les barreaux ploient, celui du milieu casse (le Phare n'en garde que deux), et le seul débris est le bout qui lui manque ---- */
CFK.cage=(c,o)=>{if(!CFK.cageOn)return false;const K=CFK.cageK=Object.assign(o,{m:c.getTransform()}),e=E(),W=CFK.cageW,b=mo(-2,34),k=sm(w(e,0,.3));CFK.exY={x:lp(W.C0.x,b[0],k),y:lp(W.C0.y-6,b[1],k)};
 /* dans l'épave, à leur vraie place : elle derrière les barreaux, le collier et la tête devant */dedans(c,W);c.save();c.setTransform(K.m);barreaux(c,K,e,eff(e));c.restore();return true};
const mo=(x,y)=>{const p=CFK.cageB.inverse().multiply(CFK.cageK.m).transformPoint(new DOMPoint(x,y));return[p.x,p.y]};
/* elle, dans la brèche : le bord du bas la coupe, elle sort par le haut */
const dedans=(c,W)=>{c.save();c.setTransform(CFK.cageK.m);c.beginPath();c.moveTo(-220,-300);c.lineTo(220,-300);c.lineTo(220,-3);BAS.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(-220,-6);c.closePath();c.clip();c.setTransform(CFK.cageB);W.corps(c);c.restore()};
const BA=[[[-34,-57],[-46,-14],[-37,8],[-30,28],[-33,57]],[[-5,-61],[-15,-22],[-6,2],[4,24],[-2,60]],[[24,-59],[17,-16],[25,6],[34,28],[29,55]]],
 pb=(B,t)=>{const h=t<.5?0:2,u=(t<.5?t:t-.5)*2,a=1-u,[p,q,r]=[B[h],B[h+1],B[h+2]];return[a*a*p[0]+2*a*u*q[0]+u*u*r[0],a*a*p[1]+2*a*u*q[1]+u*u*r[1]]},
 CAS=.9,F0=.44,F1=.57,recule=e=>EF.reduce((m,[a,b],i)=>m+[9,8,9][i]*eo(w(e,a+.02,b)),0);
/* un barreau, de t0 à t1, tel que le jeu le peint : encre, bronze, deux filets de lumière */
const barre=(c,K,P)=>{const tr=(l,col,dx)=>{c.strokeStyle=col;c.lineWidth=l;c.lineCap='butt';c.lineJoin='round';c.beginPath();P.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0]+dx,p[1]));c.stroke()};tr(7.6,K.ENCRE,0);tr(6.4,K.BR[1],0);tr(1.3,'rgba(130,240,255,.75)',-1.6);tr(1,'rgba(120,236,255,.45)',1.9)};
const plie=(P,O,a)=>{const L=Math.hypot(P[P.length-1][0]-O[0],P[P.length-1][1]-O[1])||1;return P.map(p=>{const x=p[0]-O[0],y=p[1]-O[1],q=a*Math.pow(Math.hypot(x,y)/L,1.3),C=Math.cos(q),S_=Math.sin(q);return[O[0]+x*C-y*S_,O[1]+x*S_+y*C]})};
const barreaux=(c,K,e,f,dv)=>{const n=16,px=recule(e)+7*f;BA.forEach((B,i)=>{if(dv&&!i)return;const t=Math.sin(e*83+i*2)*1.3*f,at=v=>{const p=pb(B,v),k=Math.pow(Math.sin(PI*v),.8);return[p[0]+k*((i-1)*px+(i===1?5*f:0)+t),p[1]]},R=(a,b)=>{const P=[];for(let j=0;j<=n;j++)P.push(at(lp(a,b,j/n)));return P},d=e-CAS;
  if(i!==1||d<0)barre(c,K,R(0,1));else{/* cassé net : chaque moitié se rabat vers l'extérieur et vibre */const o=eo(w(d,0,.12)),v=.3*Math.exp(-d*5)*Math.sin(d*44);for(const[a,b,s]of[[0,F0,1],[1,F1,-1]]){const P=plie(R(a,b),pb(B,a),s*(.62*o+v)*(s>0?-1:-1));barre(c,K,P);const z=P[n];c.fillStyle='#e0a27c';c.beginPath();c.ellipse(z[0],z[1],3.1,1.6,s*.5,0,TAU);c.fill()}}
  for(const v of[0,1]){const p=pb(B,v);K.rivet(c,p[0],p[1]+(v?-1:1),3.4)}})};
const BN=document.createElement('canvas');
const BAS=[[58,-3],[42,6],[54,21],[33,22],[27,37],[10,30],[0,42],[-14,33],[-33,41],[-34,24],[-54,20],[-41,6],[-57,-6]];
const calque=(c,fn,al)=>{if(BN.width!==c.canvas.width||BN.height!==c.canvas.height){BN.width=c.canvas.width;BN.height=c.canvas.height}const b=BN.getContext('2d');b.setTransform(1,0,0,1,0,0);b.clearRect(0,0,BN.width,BN.height);fn(b);c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha*=al;c.drawImage(BN,0,0);c.restore()};
CFK.extirpe=(c,W)=>{const e=E(),q=h(e),f=eff(e),K=CFK.cageK;if(!K)return;const base=c.getTransform(),inv=base.inverse(),M=K.m;
 /* une fois le barreau cassé, elle passe devant l'épave, et les barreaux restés devant elle avec */const av=sm(w(e,1,1.2));if(av>0)calque(c,x=>{x.setTransform(base);dedans(x,W);x.setTransform(M);x.save();x.beginPath();x.rect(-200,-47,400,300);x.clip();barreaux(x,{ENCRE:'#24404f',BR:[0,'#527d8d'],rivet:K.rivet},e,f,1);x.restore();},av);
 {const g=mo(0,26);W.gl(c,g[0],g[1],36+16*f,'120,244,236',.3+.3*f)}
 const m=W.bras(c);
 {/* la gueule de la brèche recouvre les racines tant que le corps est dedans */const g=mo(0,30),k=1-sm(w(q,.35,.8));for(const x of[-22,0,22]){const p=mo(x,34);W.gl(c,p[0],p[1],24,'120,244,236',.8*k)}W.gl(c,g[0],g[1],40,'120,244,236',.7*k)}
 /* le milieu du barreau cassé : le bout qui manque, et lui seul */{const d=e-CAS;if(d>=0){const o=mo(...pb(BA[1],.5)),vy=-240,g=900,yf=W.G+10,tf=(-vy+Math.sqrt(vy*vy+2*g*(yf-o[1])))/g,t=Math.min(d,tf),R=inv.multiply(M),k=Math.hypot(R.a,R.b);c.save();c.translate(o[0]-110*t,o[1]+vy*t+g*t*t/2);c.rotate(Math.atan2(R.b,R.a)-9*t);c.scale(k,k);const z=pb(BA[1],.5),P=[];for(let j=0;j<=6;j++){const p=pb(BA[1],lp(F0,F1,j/6));P.push([p[0]-z[0],p[1]-z[1]])}barre(c,{ENCRE:K.ENCRE,BR:[0,'#55808f']},P);c.restore()}}
 /* la glu qui la retient aux vrais bords de la brèche : elle s'étire, s'amincit, casse */const RI=[[46,-28],[-54,20],[33,22],[-39,-28],[-33,41],[27,37],[-34,-44]];
 for(let i=0;i<7;i++){const A=mo(...RI[i]),s=A[0]<m(0,0)[0]?-1:1,B=m(s*(.5+.32*HZ(i,411)),-.02-.42*HZ(i,412)),r=[.5,.62,.74,.86,.95,1.02,.58][i],u=cl(q/r);if(q<.24)continue;if(q<r&&!(e>.98&&r<.66)){const l=(2.8-2*u)*sm(w(q,.24,.36)),mx=(A[0]+B[0])/2+s*3,my=(A[1]+B[1])/2+9*(1-u),d=Math.hypot(B[0]-A[0],B[1]-A[1])||1,nx=-(B[1]-A[1])/d,ny=(B[0]-A[0])/d,m_=l*(.34-.2*u);for(const[k,col]of[[1.35,'#0c3a42'],[1,'#3aa79f'],[.3,'#9fe6d8']]){c.fillStyle=col;c.beginPath();c.moveTo(A[0]+nx*l*k,A[1]+ny*l*k);c.quadraticCurveTo(mx+nx*m_*k,my+ny*m_*k,B[0]+nx*l*k,B[1]+ny*l*k);c.lineTo(B[0]-nx*l*k,B[1]-ny*l*k);c.quadraticCurveTo(mx-nx*m_*k,my-ny*m_*k,A[0]-nx*l*k,A[1]-ny*l*k);c.fill()}}}
 /* l'eau de cale que chaque poussée chasse */{const p=mo(0,34);EF.forEach(([a],i)=>EL.eau.gouttes(c,p,e-a-.04,14+5*i,230,i*7+431,-PI/2,2.1,W.G+10))}};
}
/* ===== Le Phare, ultime (Kevin, 25 déc., 10 h 39 : « foudre forte, un peu de reste électrique quand elle s'effondre ») =====
   Le ciel tombe d'une seule pièce sur la tour, tient, reprend une fois ; puis des arcs courent sur la tour et sur ce qui en tombe, de plus en plus rares et fins, jusqu'à ce que la bête force sa sortie. Aucun éclat plein écran répété. */
{const{cl,sm,eo,w,lp,HZ,braises}=LB.grands,PI=Math.PI,F=CFK.phare,d0=F.dev,ec=CFK.K2.eclair,C=1.25;
/* le calendrier des arcs : des pauses de plus en plus longues */const T=[];for(let t=0,p=.035,i=0;t<5.2;i++){T.push([t,.17+.13*HZ(i,501),i]);p*=1.042;t+=p*(.6+.8*HZ(i,502))}
/* un arc qui court sur le métal : il naît, glisse le long de la pièce, meurt en étincelles */
const court=(c,A,B,l,i,d,D)=>{const q=d/D,a=Math.pow(Math.sin(PI*Math.min(1,.12+q*.88)),.5),z=.22*q;ec(c,[lp(A[0],B[0],z),lp(A[1],B[1],z)],[lp(A[0],B[0],Math.min(1,.45+q)),lp(A[1],B[1],Math.min(1,.45+q))],l,i*7+Math.floor(d*30)*3+520,a,l>2?2:1,l*.5)};
CFK.residus=(c,v,at)=>{T.forEach(([t,D,i])=>{const d=v-t;if(d<0||d>D+.5)return;const k=1-w(t,0,5.2),P=at(i);if(!P)return;if(d<D){court(c,P[0],P[1],1.1+3.2*k*k+.7*HZ(i,503),i,d,D);EL.lumiere(c,(P[0][0]+P[1][0])/2,(P[0][1]+P[1][1])/2,.5*(1-d/D)*(.35+.65*k),90,'255,206,120')}if(i%2===0)braises(c,P[1][0],P[1][1],d-D*.4,3+Math.round(6*k),120+90*k,i+530,-PI/2,2.6,.5)})};
/* sur la tour debout, repère du jeu : d'un bord d'étage à l'autre */
const tour=(X,G,h)=>i=>{const y=G-14-h*HZ(i,504),s=i%2?1:-1,l=y=>lp(112,48,cl((G-y)/290)),y2=y-(46+50*HZ(i,505))*(HZ(i,506)>.35?1:-.6),g=Math.min(G-6,y2);return[[X+s*l(y)*.9,y],[X-s*l(g)*(.2+.7*HZ(i,507)),g]]};
F.zoom=[[.5,.015],[.98,.03],[C,.12]];const s0=F.sec;F.sec=u=>Math.min(34,s0(u)+(u>C?9*Math.exp(-(u-C)*3.2)+(u>1.52?9*Math.exp(-(u-1.52)*8):0):0));
F.dev=function(c,u){if(!S.cine&&u>=C&&u<2){const d=u-C,R=Math.floor(u*20),a=d<.2?1:d<.27?.35:(1-sm(w(d,.34,.72))),X=742,Y=96,l=d<.05?34:d<.2?25:d<.27?9:24*(1-.75*w(d,.27,.7));
  /* la colonne d'air qui s'allume autour du trait, fondue sur les bords */c.save();const G=c.createLinearGradient(X-170,0,X+170,0);G.addColorStop(0,'rgba(255,200,110,0)');G.addColorStop(.38,'rgba(255,206,120,'+.26*a+')');G.addColorStop(.5,'rgba(255,248,220,'+.6*a+')');G.addColorStop(.62,'rgba(255,206,120,'+.26*a+')');G.addColorStop(1,'rgba(255,200,110,0)');c.fillStyle=G;c.fillRect(X-170,-150,340,Y+175);c.restore();
  ec(c,[X+30,-150],[X,Y],l,800+R*3,a,9,l*.55);ec(c,[X-120,-150],[X-26,Y+30],l*.36,860+R*3,a*.9,4,3);ec(c,[X+190,-150],[X+38,Y+44],l*.32,880+R*3,a*.9,4,3);
  /* elle descend toute la tour et finit dans le quai */for(let i=0;i<4;i++){const s=i%2?1:-1;ec(c,[X+s*20,Y+30],[X+s*(44+20*i),lp(Y+60,446,cl(d/.1))],l*.3,900+i*13+R*3,a*.9,3,2)}
  if(d>.05)for(let i=0;i<5;i++){const q=i/4*2-1;ec(c,[X+q*60,448],[X+q*(150+120*eo(d*3)),452+7*HZ(i,R%7)],2.2,940+i*11+R*3,a*.8,1,.6)}
  EL.lumiere(c,X,200,.95*a,520,'255,226,160')}
 d0.call(this,c,u);if((!S.cine||gt-S.cine.t0<.3)&&u>1.62)CFK.residus(c,u-1.62,tour(LX,GY-4,270))};
/* pendant l'effondrement : sur la souche et sur les pièces, là où elles sont à cet instant */
const b0=CFK.breches;CFK.breches=(c,t,P,P0,NV,X,G)=>{b0(c,t,P,P0,NV,X,G);if(CFK.k!=='phare')return;const souche=tour(X,G,196),PI_=[['cage',34,40],['tete',44,34],['brasLB',34,12],['yL',22,10],['brasRH',34,12],['epL',30,22],['epR',30,22]];
 CFK.residus(c,CFK.u-1.62,i=>{if(HZ(i,511)<.5)return souche(i);const[n,a,b]=PI_[Math.floor(HZ(i,512)*PI_.length)],q=P[n];if(!q)return souche(i);const C=Math.cos(q.r||0),S_=Math.sin(q.r||0),f=(x,y)=>[q.x+x*C-y*S_,q.y+x*S_+y*C],s=i%2?1:-1;return[f(-s*a,b*(HZ(i,513)*2-1)),f(s*a,b*(HZ(i,514)*2-1))]})};
}
