/* ===== C2, naissance du Phare : la Sans-Fond s'extirpe de la poitrine de l'Ancien (Kevin, 25 déc., 10 h 37) =====
   Ses trois bras ont déjà pris appui. Elle pousse trois fois : la tôle l'enserre, plie, la retient, elle retombe un peu, recommence, et au troisième effort tout cède (la rupture du jeu).
   EXA : l'instant où la scène attend ; EXD : la durée ajoutée. e : secondes depuis EXA. */
{const{TAU,cl,sm,eo,w,lp,HZ}=LB.grands,PI=Math.PI,RO=['#1a0d14','#43242a','#7d4238','#c98a66'];
CFK.EXA=3.45;CFK.EXD=1.9;const D=CFK.EXD,EF=[[.12,.36],[.72,.98],[1.32,1.6]];
/* sa hauteur hors du trou, 0 à 1 : elle gagne, puis glisse en arrière */
const HK=[[0,0],[.12,-.04],[.36,.36],[.5,.33],[.72,.2],[.98,.66],[1.1,.62],[1.32,.46],[1.6,.92],[1.72,.9],[D,1.06]],h=e=>{let i=0;while(i<HK.length-2&&e>=HK[i+1][0])i++;const a=HK[i],b=HK[i+1];return lp(a[1],b[1],sm(w(e,a[0],b[0])))},
 eff=e=>Math.min(1,EF.reduce((m,[a,b],i)=>Math.max(m,sm(w(e,a-.06,a+.08))*(1-sm(w(e,b+.02,b+.24)))*(.7+.15*i)),0)+.9*w(e,1.74,D)),E=()=>CFK.exT;
CFK.exB=(B,t)=>{if(CFK.exT==null||t>4)return;const e=E(),k=1-sm(w(t,3.5,3.95)),q=h(e),f=eff(e),z=lp(.52,.7,cl(q)),tw=.17*Math.sin(e*5.2+.4)*(.4+.6*f),G=B.y-B.y+437;const Y=CFK.exY||0;
 const o={x:Y.x+7*Math.sin(e*5.2)*f+1.7*Math.sin(e*83)*f,y:Y.y+lp(34,-38,q),k:z,et:.12+.42*f+.12*Math.sin(e*31)*f,se:lp(.5,.2,cl(q))+.06*f,rot:tw};
 B.x=lp(B.x,o.x,k);B.y=lp(B.y,o.y,k);B.k=lp(B.k,o.k,k);B.r=50*B.k;B.et=lp(B.et,o.et,k);B.se=lp(B.se,o.se,k);B.rot=lp(B.rot,o.rot,k);B.lean=B.rot*.5};
CFK.exO=()=>CFK.exE?.12+.88*sm(w(E(),.74,.9)):0;
CFK.exG=(g,t)=>CFK.exE?.35+1.1*eff(E()):g;
CFK.exS=()=>CFK.exE?1.5+5.5*eff(E()):0;
/* l'épave encaisse : elle se soulève et se tord avec elle */
CFK.exEpave=(c,X,G)=>{const e=E(),f=eff(e);c.save();c.translate(X,G);c.transform(1,.006*Math.sin(e*61)*f,.022*Math.sin(e*5.2)*f+.004*Math.sin(e*77)*f,1+.022*f,0,0);c.translate(-X,-G)};
const pol=(c,P,col)=>{c.fillStyle=col;c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()};
/* les tôles du trou : serrées sur elle, puis pliées vers l'extérieur par chaque poussée, et elles ne reviennent pas */
const N=13,ouv=e=>EF.reduce((m,[a,b],i)=>m+[.26,.34,.4][i]*eo(w(e,a+.02,b)),0);
const petale=(c,x,y,i,e)=>{const a=(i+.5)/N*TAU,ca=Math.cos(a),sa=Math.sin(a),o=ouv(e)+.05*Math.sin(e*57+i)*eff(e),R=lp(27,37,o),X=x+ca*R,Y=y+sa*9,l=(17+13*HZ(i,401))*(sa>0?.86:1.1)*eo(w(e,0,.34)),b=(-.5+1.75*o)*ca,ux=Math.sin(b*1.15),uy=-Math.cos(b*1.15)+(sa>0?.75*o:0),w_=(9+4*HZ(i,402))*eo(w(e,0,.2)),T=[X+ux*l,Y+uy*l],tx=-sa*w_,ty=ca*2.4;
 const P=[[X-tx,Y-ty],[X-tx*.7+ux*l*.55,Y-ty*.7+uy*l*.5],[T[0]+(HZ(i,403)-.5)*5,T[1]],[X+tx*.5+ux*l*.62,Y+ty*.5+uy*l*.66],[X+tx,Y+ty]];
 c.lineJoin='round';pol(c,P.map(p=>[p[0]+1.6,p[1]+2.4]),RO[0]);pol(c,P,sa>0?RO[2]:RO[1]);if(sa>0)pol(c,[P[0],P[1],P[2],[(P[2][0]+X)/2,(P[2][1]+Y)/2]],'#5f322f');c.strokeStyle=RO[0];c.lineWidth=1.1;c.beginPath();P.forEach((p,j)=>j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.stroke();c.strokeStyle=RO[3];c.lineWidth=1;c.beginPath();c.moveTo(P[1][0],P[1][1]);c.lineTo(P[2][0],P[2][1]);c.lineTo(P[3][0],P[3][1]);c.stroke();return T};
CFK.extirpe=(c,K)=>{const e=E(),q=h(e),f=eff(e),x=K.C0.x,y=K.C0.y-6;CFK.exY={x,y};
 /* le trou, derrière elle */c.save();const G=c.createRadialGradient(x,y,2,x,y,40);G.addColorStop(0,'#1d5a62');G.addColorStop(.6,'#0a2a34');G.addColorStop(1,'#050d14');c.fillStyle=G;c.beginPath();c.ellipse(x,y,lp(28,38,ouv(e)),10,0,0,TAU);c.fill();const T=[];for(let i=0;i<N;i++)if(Math.sin((i+.5)/N*TAU)<=0)T[i]=petale(c,x,y,i,e);
 /* elle : ce qui dépasse du trou */c.save();c.beginPath();c.moveTo(x-260,y-330);c.lineTo(x+260,y-330);c.lineTo(x+260,y);c.lineTo(x+lp(28,38,ouv(e)),y);c.ellipse(x,y,lp(28,38,ouv(e)),10,0,0,PI);c.lineTo(x-260,y);c.closePath();c.clip();K.corps(c);c.restore();
 K.gl(c,x,y+4,34+16*f,'120,244,236',.4+.35*f);for(let i=0;i<N;i++)if(!T[i])T[i]=petale(c,x,y,i,e);
 const m=K.bras(c);
 /* la glu qui la retient : elle s'étire, s'amincit, casse */for(let i=0;i<7;i++){const s=i%2?1:-1,j=[8,11,6,0,5,12,7][i],A=T[j],B=m(s*(.5+.32*HZ(i,411)),-.02-.42*HZ(i,412)),r=[.5,.62,.74,.86,.95,1.02,.58][i],u=cl(q/r);if(q<.24||!A)continue;if(q<r&&!(e>.98&&r<.66)){const l=(7-5*u)*sm(w(q,.24,.36)),mx=(A[0]+B[0])/2+s*3,my=(A[1]+B[1])/2+9*(1-u),d=Math.hypot(B[0]-A[0],B[1]-A[1])||1,nx=-(B[1]-A[1])/d,ny=(B[0]-A[0])/d,m_=l*(.34-.2*u);for(const[k,col]of[[1.35,'#0c3a42'],[1,'#3aa79f'],[.3,'#9fe6d8']]){c.fillStyle=col;c.beginPath();c.moveTo(A[0]+nx*l*k,A[1]+ny*l*k);c.quadraticCurveTo(mx+nx*m_*k,my+ny*m_*k,B[0]+nx*l*k,B[1]+ny*l*k);c.lineTo(B[0]-nx*l*k,B[1]-ny*l*k);c.quadraticCurveTo(mx-nx*m_*k,my-ny*m_*k,A[0]-nx*l*k,A[1]-ny*l*k);c.fill()}}}
 c.restore();
 /* chaque effort fait sauter des rivets, des tôles, de l'eau de cale */EF.forEach(([a,b],i)=>{{c.save();c.translate(x,y-8);c.scale(.5,.5);CFK.tole(c,[0,0],e-a-.05,4+2*i,430+90*i,i*9+421,-PI/2,2.6,2*(K.G-y));c.restore()}EL.eau.gouttes(c,[x,y],e-a-.04,14+5*i,230,i*7+431,-PI/2,2.1,K.G+10)})};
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
