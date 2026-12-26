/* ================= Ce qui conclut ses rages =================
   L'ombre tenue puis relâchée (vortex d'encre), sa cape qui se referme sur nous, le marteler, le point faible qui s'ouvre et qu'on perce. Rien de neuf pour le joueur : le vortex, l'étoile d'or et le fleuve de lumière sont ceux du jeu. */
/* un point de son corps, en unités du Premier : (29, -74) l'épaule du dos, (-8, -58) la poitrine */
const ptE=(G,t,x,y)=>{const q=corpsE(G,t),p=q.p,a=p.a;return[q.X+(p.bx+x*Cs(a)-y*Sn(a))*ES,BY+(-112+p.by+x*Sn(a)+y*Cs(a))*ES]};
/* ---- le vortex d'encre ---- O : {t : l'ombre touche, r : on relâche}. Il grossit de ce qu'il avale ; plein, il tremble */
const vPlein=O=>O.r-.3,rayV=(O,t)=>CLR*1.12*sm(w(t,O.t+.3,vPlein(O)));
/* l'encre monte du dôme en spirale jusqu'à la boule. dev : la moitié qui passe devant */
function vortexO(c,t,O,dev){if(t<O.t+.1||t>=O.r)return;const n=26,D=vPlein(O)-O.t-.1;for(let i=0;i<n;i++){const t0=O.t+.08+(D-.6)*i/n,d=t-t0;if(d<=0||d>.8)continue;const s=i%2?1:-1,a0=1.2+HZ(i,601)*1.5,f=v=>{const q=cl(d/.62-.34*(1-v)),z=q*q*(3-2*q),an=a0*s+z*(4.6+HZ(i,602)),R=lp(RD*.98,CLR*.7,Math.pow(z,.75));return[lp(HX,CLB[0],z)+Sn(an)*R,lp(GY-RD*.74-16*HZ(i,603),CLB[1],z)-Cs(an)*R*.3,1]},av=Cs(a0*s+sm(cl(d/.62))*4.6)<0;if(av!==!!dev)continue;bande(c,f,cl((d-.62)/.18),1,15+8*HZ(i,604),i%4?OB.slice(0,3):OB.slice(1),.92,16)}
 if(dev){const r=rayV(O,t),p=w(t,vPlein(O),vPlein(O)+.15);boule(c,CLB[0]+p*2.2*Sn(t*70),CLB[1]+p*1.8*Cs(t*83),r,t,p,OB)}}
/* relâchée, elle fait un tour au-dessus de nous et file sur lui ; P : où elle le frappe, h : combien de temps après */
function boulO(c,t,O,P,h){const g=t-O.r;if(g<0||g>=h)return;const k=.56/h,f=v=>{const p=volB(P,Math.max(0,(g-.13*(1-v))*k));return[p[0],p[1]]};if(g*k>.27)bande(c,f,0,1,46,OB.slice(1),.8,14);const p=volB(P,g*k);boule(c,p[0],p[1],CLR*1.12*p[2],t,1,OB)}
/* elle éclate sur lui */
const crevO=(c,p,d,k)=>{if(d<0||d>1.2)return;lueur(c,p[0],p[1],(150+230*w(d,0,.12))*k,'146,104,255',.85*Math.exp(-d*5));M6.choc(c,p,d*.72,1.05*k,'encre7',14);traits(c,p,d,12,430*k,613,-.5,2.8,OBC)};
/* ---- sa cape se referme sur nous ---- un seul grand drap d'encre : il part de ses épaules, passe au-dessus du Premier, retombe sur le dôme et l'enveloppe. Le vortex l'avale par le bout, puis tout entier.
   O : {t, r, brise} */
const CPN=30,CPM=9;
function drapO(G,t,O){const S=ptE(G,t,-2,-84),k=sm(w(t,O.t-.52,O.t+.16))*(O.brise!=null?/* manqué : il nous a couverts, puis il ramène sa cape à lui */1-sm(w(t,O.brise+.42,O.brise+1.05)):1),v=sm(w(t,O.t+.42,vPlein(O)-.02)),b=O.brise!=null&&t>=O.brise?sm(w(t,O.brise,O.brise+.2)):0,hY=GY-RD-16+b*92,A=t*3;
 /* l'arête du drap : l'arche, le sommet du dôme, puis sa chute de l'autre côté */const pt=u=>{let p;if(u<.58){const q=u/.58;p=bz([S,[S[0]-92,S[1]-150],[HX+230,hY-176],[HX+44,hY+5]],q)}else{const a=lp(.33,-1.62,(u-.58)/.42);p=[HX+Sn(a)*(RD+17),GY-Cs(a)*(RD+17)*(1-b*.6)+(a<-1.5?4:0)]}return p};
 const R=[];for(let i=0;i<=CPN;i++){const u=i/CPN*k,e=lp(v*.02,1,i/CPN);let p=pt(lp(v*.0,k,i/CPN));p=[p[0],p[1]+(5+5*(1-k))*Sn(u*13-A*2.2)*Math.min(1,u*4)*(1-.7*w(u,.55,.7))];/* le bout remonte dans la boule, le reste suit */const z=cl(v*2.1-(1-i/CPN)*1.1);if(z>0){const an=z*3.4+i*.12,r=(1-z)*60;p=mil(p,[CLB[0]+Cs(an)*r*.7,CLB[1]+Sn(an)*r*.4],sm(z))}R.push([p[0],p[1],u,z])}
 return{R,k,v,b,S}}
function capeO(c,G,t,O,dev){/* dev : 0 l'intérieur derrière le dôme, 1 devant nous, 2 tout le drap, derrière le Premier */if(t<O.t-.52||t>=(O.brise!=null?O.brise+1.05:vPlein(O)+.02))return;const D=drapO(G,t,O),{R,k,b}=D,n=R.length-1,A=t*3;if(k<.02)return;c.save();if(dev===1){c.beginPath();c.rect(-200,-60,HX+214+200,700);c.clip()}else if(dev===2&&O.brise!=null){c.beginPath();c.rect(HX+212,-60,1200,700);c.clip()}
 /* la largeur du drap : le bord du fond, l'arête, puis le pan qui pend vers nous et ondule */const haut=(i,m)=>{const [x,y,u,z]=R[i],q=(1-z),s=m/CPM,pend=(lp(lp(52,168,sm(w(u,0,.24))),74,sm(w(u,.34,.6)))+10*Sn(u*31+A)+7*Sn(u*17-A*1.4))*lp(.4,1,k)*(1+b*.2)*Math.min(1,.35+(n-i)/5);/* de l'autre côté, le pan s'écarte du dôme */const c_=u>.58?lp(.33,-1.62,(u-.58)/.42):.33;return[x+(s-.18)*q*pend*-Sn(c_)*.9*(u>.58?1:0),y+(s-.18)*q*pend*(u>.58?Math.max(.28,Cs(c_)):1)+3*Sn(m*1.9+u*22-A)*s*q]};
 if(!dev){/* l'intérieur, derrière le dôme : la nuit de la cape */const i0=R.findIndex(p=>p[2]>.56);if(i0>0&&R[n][3]<.9){const f=k>.6?w(k,.6,1)*(1-R[n][3]):0;c.save();c.globalAlpha*=.82*f;poly(c,[...R.slice(i0).map(p=>[p[0],p[1]]),[R[n][0],GY+4],[HX+RD*.7,GY+4]],OB[0]);for(let j=0;j<7;j++){const a=lp(-1.2,.6,j/6);meche(c,[0,1,2,3,4,5].map(q=>[HX+Sn(a)*RD*(.98-.16*q)*1.0,GY-Cs(a)*RD*(1-.17*q)]),9,OB[1],.8)}c.restore()}c.restore();return}
 /* son ombre sur la dalle */if(dev===2&&k>.3){c.save();c.globalAlpha*=.4*(1-D.v);c.fillStyle='#04030e';c.beginPath();c.ellipse(lp(D.S[0],HX+60,.55),GY+7,250*k,9,0,0,TAU);c.fill();c.restore()}
 const V=[.1,.34,.16,.5,.2,.08,.42,.24,.12];for(let m=0;m<CPM;m++){const P=[],Q=[];for(let i=0;i<=n;i++){P.push(haut(i,m));Q.push(haut(i,m+1.06))}poly(c,[...P,...Q.reverse()],V[m]>.4?'#2a1c5a':V[m]>.3?OB[1]:V[m]>.15?'#110a2c':OB[0])}
 /* l'arête accroche la lune, l'ourlet aussi ; les plis filent sur toute sa longueur */const L=m=>R.map((p,i)=>haut(i,m));const li=(m,e,col,a)=>{const P=L(m);bande(c,v=>surP(P,v),0,1,e,[col,col,col],a,34)};li(.3,5,OB[2],.9);li(.2,2.2,OB[3],.9);li(3.4,3.2,OB[2],.75);li(6.3,2.8,OB[2],.7);li(CPM+.1,3,OB[3],.85);
 /* le bord s'effiloche */for(let i=4;i<n;i+=2){const p=haut(i,CPM),q=1-R[i][3];if(q<.2)continue;const l=(12+20*HZ(i,621))*q;meche(c,[0,1,2,3,4].map(j=>[p[0]+j*(R[i][2]>.58?-1.5:2.4)+3*Sn(j+i+A*2),p[1]+l*j/4]),8*q,OB[i%4?0:1],.95)}c.restore()}
/* ---- on martèle ---- il a rattrapé la boule et la repousse ; à chaque coup notre lumière la lui rend. B : {t, t1, tc} ; M ses mains */
const avance=(B,t)=>{let u=lp(.5,.3,sm(w(t,B.t-.3,B.t+.1)));B.tc.forEach((h,i)=>{u+=.62/B.tc.length*ez(w(t,h+.02,h+.14))-.035*w(t,h+.14,h+.3)*(i<B.tc.length-1?1:0)});/* le dernier coup la lui rend tout entière */return lp(Math.min(.93,u),1,Math.pow(w(t,B.tc[B.tc.length-1]+.06,B.t1),1.6))};
/* le chemin du duel passe au-dessus du Premier */const duel=(M,v)=>bz([[GARDE[0]+12,GARDE[1]-10],[GARDE[0]+70,GARDE[1]-190],[M[0]-130,GARDE[1]-300],M],v),frontM=(B,t,M)=>duel(M,avance(B,t));
/* l'encre qui file le long du chemin, de ses mains au front : le flot du C6 (bandeC) */
function fleuve(c,M,a,b,t,e){const n=20,P=[];if(Math.abs(b-a)<.04)return;for(let i=0;i<=n;i++){const v=i/n,u=lp(a,b,v),p=duel(M,u),q=duel(M,u-.01),h=Math.hypot(q[0]-p[0],q[1]-p[1])||1,l=e*(.5+.6*v);P.push([p[0],p[1],(q[1]-p[1])/h,-(q[0]-p[0])/h,-l,l])}M6.bande(c,P,t,.3,560,8,'encre7');M6.bande(c,P.map(p=>[p[0],p[1],p[2],p[3],p[4]*.45,p[5]*.45]),t,.62,760,6,'encre7')}
function pousseM(c,t,B,M){if(t<B.t-.35||t>=B.t1)return;const uF=avance(B,t),F=duel(M,uF),k=sm(w(t,B.t-.3,B.t-.05)),q=B.tc.reduce((m,h)=>t>=h?Math.max(m,Math.exp(-(t-h)*9)):m,0),n=B.tc.filter(h=>t>=h).length/B.tc.length;
 fleuve(c,M,1,uF+.02,t,(21-6*n)*k);if(t>B.t-.12)/* notre lumière : le fleuve d'or du C6, il grossit à chaque coup */M6.jet(c,t,[GARDE[0]+8,GARDE[1]-14],F,(15+17*n+8*q)*w(t,B.t-.12,B.t+.04),'or');
 lueur(c,F[0],F[1],120+90*q,'255,206,120',.55+.4*q);boule(c,F[0]+2.4*Sn(t*71),F[1]+2*Cs(t*83),CLR*1.12*(1+.07*q),t,1,OB);
 for(const h of B.tc){const d=t-h;if(d<0||d>.34)continue;const P=duel(M,uF-.06);M6.choc(c,P,d,.42+.3*n,'or',(h*31)|0)}}
/* ---- le point faible ---- l'encre se retire d'un seul endroit, l'étoile d'or du jeu y brille. op : il s'ouvre, tp : on frappe, fe : notre esprit s'en saisit */
function ouvertO(c,t,p,op,tp,fe){const k=sm(w(t,op,op+.22))*(1-sm(w(t,fe,fe+.14)));if(k<=.01)return;const q=.86+.14*Sn((t-op)*15),h=t>=tp+.07?1.35:1;lueur(c,p[0],p[1],(74+66*k)*h,'255,196,104',.95*k*q);lueur(c,p[0],p[1],36*q*h,'255,240,200',k);
 LB.fx.etoile(c,p[0],p[1],(13+21*k)*q*h,8,t*1.4,'#ffd98c',.42);LB.fx.etoile(c,p[0],p[1],(8+14*k)*q*h,8,t*1.4+.39,'#fffaf0',.5)}
/* la riposte : le rayon de la lanterne, celui du jeu */
const LANT=[HX+66,GY-96];
function perceO(c,t,tp,p,a){const d=t-tp;if(d<0||d>1)return;if(d<.34){const q=w(d,0,.07);K.rayon(c,LANT,mil(LANT,p,q),5.4,d<.2?1:1-w(d,.2,.34),a)}if(d>.06){choc(c,p,d-.06,.9,0,5)}}
