/* ================= Repousser, et gagner =================
   (Kevin, 25 déc., 11 h 34 : « un peu de puissance dans ses rayons, que ça donne peur de les recevoir. Surtout ceux que l'on repousse […] fin du repousse, une vraie sensation d'avoir réussi […] ça repousse jusque dans la gueule qui se prend le retour de flamme » ; puis : « pareil avec tous les retours (Doyen, Monstre) »)
   Quatre temps, communs à tout ce qui se martèle ; aucun instant de jeu ne change :
   1. la menace : elle aspire, se tait, puis part d'un coup ; ce que la garde ne prend pas file de chaque côté du Veilleur ;
   2. la lutte : sa lumière est un fleuve qui grossit à chaque appui ;
   3. l'entrée : au dernier appui, le fleuve s'engouffre tout entier dans la source ;
   4. le retour : la source gonfle, la lumière sort par les fentes, puis tout éclate de l'intérieur. */
/* gamme d'or, du brun au blanc : mêmes degrés que T('lum', v) */
const GO=[[0,92,42,16],[.14,158,80,26],[.32,214,128,42],[.54,255,196,98],[.8,255,232,170],[1,255,250,236]],TO=(v,a)=>{let i=0;while(i<GO.length-2&&v>GO[i+1][0])i++;const A=GO[i],B=GO[i+1],k=cl((v-A[0])/(B[0]-A[0]));return`rgba(${[1,2,3].map(j=>Math.round(lp(A[j],B[j],k))).join()},${a==null?1:a})`};
const ORL='255,196,104',TL=v=>T('lum',v);
/* la lumière d'un rayon sur le lieu et sur le Veilleur ; à appeler dans dos() */
const eclat6=(c,X,P,k,rgb)=>{if(k<=.02||X.lu&&X.lu.k>k)return;X.lu={P,k,rgb:rgb||'172,112,255'};eclaireD(c,X.lu)};
/* ce que la garde ne prend pas : des lames de souffle s'écartent sur elle et filent derrière lui, au-dessus et au ras du sol ; k force, G point de la garde */
const debord=(c,t,G,k,W,ton)=>{if(k<=.02)return;const g0=c.globalAlpha;W=W||1;c.globalAlpha=g0*Math.min(1,k);const tn=ton||'lum',Gr=[];
  /* ce que la garde détourne : deux coulées de la même matière, qui s'amincissent et se défont en passant derrière lui */[[-1,-100,17],[-1,-132,11],[1,88,12]].forEach(([s,Y,e],j)=>{const P0=[[G[0]+12,G[1]+s*22],[G[0]-14,G[1]+Y*.8],[G[0]-120,G[1]+Y*1.12],[-170,G[1]+Y*(s<0?.86:1.02)-14]],n=20,P=[];for(let i=0;i<=n;i++){const u=i/n,p=bz(P0,u),q=bz(P0,Math.min(1,u+.02)),r=bz(P0,Math.max(0,u-.02)),l=Math.hypot(q[0]-r[0],q[1]-r[1])||1,z=e*W*(.35+.65*S01(u,0,.25))*(1+.35*u)*Math.min(1,(1-u)*4+.1)*(.5+.5*k);P.push([p[0],Math.min(HY+18,p[1]+6*Math.sin(u*9-t*16+j*2)*u),-(q[1]-r[1])/l,(q[0]-r[0])/l,-z,z])}bandeC(c,P,t,[.4,.3,.36][j],880,[9,5,6][j],tn,1.9)});
  for(let i=0;i<8;i++){const h=i%3!==0,v=(t*(2.1+.8*H2(i,601))+H2(i,602))%1,e=H2(i,603),b0=Math.max(0,v*1.45-.45),b1=Math.min(1,v*1.45);if(b1-b0<.05)continue;const Y=h?-108-60*e:80+16*e,P=[[G[0]+16,G[1]+(h?-20:26)],[G[0]-14,G[1]+Y*.8],[G[0]-120,G[1]+Y*1.12],[-140,G[1]+Y*(h?.86:1.02)-20*e]];filet(c,s=>{const p=bz(P,s);return[p[0],Math.min(HY+22,p[1]+4*Math.sin(s*9-t*20+i))]},b0,b1,[[1.5+1.5*H2(i,604),T(tn,.55,.7),1],[.8,T(tn,.8),.5]],.7)}
  for(let i=0;i<30;i++){const v=(t*(1.7+.8*H2(i,605))+H2(i,606))%1,h=i%3!==0,Y=(h?-80-90*H2(i,607):70+34*H2(i,607)),p=bz([[G[0]+10,G[1]],[G[0]-14,G[1]+Y*.8],[G[0]-120,G[1]+Y*1.12],[-140,G[1]+Y]],v);Gr.push([p[0],Math.min(HY+20,p[1]),1.3+2.6*H2(i,608),i+t*8])}grainsM(c,tn,Gr,.82,.9);c.globalAlpha=g0};
/* la dalle sous le rayon : la poussière et des éclats sont arrachés vers le Veilleur ; k force */
const arrache6=(c,t,x0,x1,k,seed)=>{if(k<=.02)return;const g0=c.globalAlpha;for(let i=0;i<20;i++){const v=(t*(1.5+.7*H2(i,seed))+H2(i,seed+1))%1,x=lp(x0,x1,v),h=(16+62*H2(i,seed+2))*Math.sin(PI*Math.min(1,v*1.1)),z=(3+6*H2(i,seed+3))*k;if(x<HX+96)continue;c.globalAlpha=g0*Math.min(1,k*1.4)*Math.sin(PI*v);if(i%3)morceau(c,x,HYm+4-h,0,[z,z*.7,z*.6],[t*9+i,t*7+i*2,t*5],'pierre',.36,seed+i);else filet(c,s=>[x+(x0>x1?1:-1)*(1-s)*70,HYm+6-h*.5+3*Math.sin(s*6+i)],0,1,[[5,T('poudre',.24),.9],[2,T('poudre',.5)]],1)}c.globalAlpha=g0};
/* il recule en labourant la dalle : deux sillons devant ses pieds, la poussière derrière ses talons ; g recul (négatif) */
const recule6=(c,t,g,L)=>{if(g>-2)return;for(const [x,y] of [[-14,3],[24,8]]){ligne(c,[[HX+x+g,HYm+y],[HX+x+4,HYm+y+.6]],'rgba(6,3,14,.72)',3);ligne(c,[[HX+x+g,HYm+y+2],[HX+x+2,HYm+y+2.4]],T('pierre',.62,.5),1)}};
/* ---- 3. l'entrée ---- de z (dernier appui) à b : le fleuve frappe au fond, puis sa queue quitte la garde et disparaît à son tour. À dessiner DANS la source */
const entre=(c,t,jet,z,b,G,P,w)=>{if(t<z||t>=b)return;const n=b-z,q=S01(t,z+.42*n,.58*n),e=q*q,A=[lp(G[0],P[0],e),lp(G[1],P[1],e)],s=S01(t,z,.07);jet(c,t*1.25,A,P,w*(.75+.45*s)*(1-.45*e),{or:1,plein:1,queue:q})};
/* ce que l'entrée arrache au bord : un éclat au choc, la lumière rejaillit autour de la source */
const heurte=(c,P,d,k,seed)=>{if(d<0||d>.6)return;const f=1-d/.6;c.save();c.globalCompositeOperation='screen';lueur(c,P[0],P[1],230*k*f,.9*f,ORL);c.restore();if(d<.3)LB.fx.etoile(c,P[0],P[1],40*k*(1-d/.3),7,seed,'#fffaf0',.2);choc6(c,P,d,.8*k,'or',seed%7);LB.fx.gerbe(c,P[0],P[1],d/.6,20,170*k,'#ffd58a',seed*7|0)};
/* ---- 4. elle déborde ---- q 0 à 1 : la lumière gonfle, bat de plus en plus vite et sort par les fentes ; an : sens de l'ouverture */
const couve=(c,t,P,q,R,an,dessus)=>{if(q<=0||q>=1)return;const bat=.5+.5*Math.sin(q*q*46),k=.35+.65*ez(q);if(dessus)c.globalAlpha*=dessus;c.save();c.globalCompositeOperation='screen';lueur(c,P[0],P[1],R*(1+1.1*k+.3*bat),.55+.4*k,ORL);lueur(c,P[0],P[1],R*(.35+.3*k),.9*k,'255,240,206');for(let i=0;i<11;i++){const a=S01(q,.05+i*.07,.1);if(a>0)rai(c,P,(an==null?0:an)+(i%2?1:-1)*(.16+i*(an==null?.29:.2))+.05*Math.sin(t*23+i),R*(1.3+2.3*k*H2(i,611))*a*(.8+.2*bat),2,5+9*k,.78*a,'255,222,150')}c.restore();
 /* le feu qui bout : la matière commune, en volutes serrées qui roulent ; ses langues tiennent à la masse, montent, et vers la sortie s'étirent */
 const r=R*(.24+.36*k+.05*bat),ou=an==null?0:1,H=(i,j)=>H2(i,600+j),dir=a=>ou?.6+.75*Math.pow(.5+.5*Math.cos(a-an),2):1,
  pt=(a,z)=>[P[0]+Math.cos(a)*r*z*dir(a),P[1]+Math.sin(a)*r*z*.8*dir(a)-r*.12*z],
  rang=(n,j,z0,z1,g)=>Array.from({length:n},(_,i)=>{const p=pt(i*2.4+H(i,j)+t*(i%2?1.6:-1.2),lp(z0,z1,H(i,j+1)));return[p[0],p[1],r*g*(.7+.5*H(i,j+2)+.12*Math.sin(t*15+i*2))]}),
  langues=(n,j,z,l,or)=>{for(let i=0;i<n;i++){const a=(i+.8*H(i,j))/n*TAU+.1*Math.sin(t*7+i),p=pt(a,z),b=a+.55*Math.sin(-PI/2-a);flammeJ(c,p[0],p[1],b,r*l*(.55+.6*H(i,j+2)+.18*Math.sin(t*(13+5*H(i,j+3))+i*2))*dir(a),i+j,t,or)}};
 masse(c,rang(10,1,.55,.95,.34),'lum',.4);langues(9,5,.6,.95,false);masse(c,rang(13,9,.3,.8,.32),'or',.22);langues(11,13,.45,.9,true);masse(c,rang(10,17,.1,.5,.3),'or',.55);masse(c,rang(6,21,0,.24,.28),'or',.92)};
/* un lambeau de flamme, arraché : la flamme commune ; le pied à l'origine, vers le haut */
const lambeF=(c,w,h,ph,G)=>LB.matiere.foyer(c,0,h*.08,w*2.2,h*1.2,ph/11,Math.round(w*7)%23,0,G===TL?K6.R.lum:'feu');
/* la boule de feu d'un seul tenant : son propre violet au dehors, brûlé par l'or ; ses langues tiennent au corps, se courbent, puis tout se déchire en montant. v ouverture, f ce qui reste, R rayon */
const boule6=(c,t,P,an,v,f,R,seed)=>{const m=1-f,mo=64*m*m,H=(i,j)=>H2(i,seed+j),di=e=>an==null?1:.62+.62*Math.pow(.5+.5*Math.cos(e-an),1.4),f2=Math.pow(f,.55),
   /* un point du feu : angle, distance (1 au bord) ; il roule en s'ouvrant et monte en s'éteignant */pt=(a,q)=>[P[0]+Math.cos(a)*R*v*q*di(a),P[1]+Math.sin(a)*R*v*q*di(a)*.86-mo*(.4+q)-R*.1*v*q],
   rang=(n,j,q0,q1,z)=>Array.from({length:n},(_,i)=>{const a=i*2.4+H(i,j)*.9+(i%2?1:-1)*m*.7,q=lp(q0,q1,H(i,j+1))+.03*Math.sin(t*17+i*2),p=pt(a,q);return[p[0],p[1],R*z*(.7+.6*H(i,j+2))*Math.min(1,.08+v*1.1)*f2]});
  /* dehors, la fumée du boss et la suie ; dedans, le feu, du roux au blanc, qui se refroidit */masse(c,rang(18,1,.6,1.05,.24),'lum',.14+.06*m);masse(c,rang(14,5,.75,1.18,.17),'lum',.34);
  const fl=(n,j,q0,q1,l,or)=>{for(let i=0;i<n;i++){const a=(i+.9*H(i,j))/n*TAU,q=lp(q0,q1,H(i,j+1)),p=pt(a,q),b=a+(.15+.7*m)*Math.sin(-PI/2-a)*(.5+.9*H(i,j+2));flammeJ(c,p[0],p[1],b,R*l*(.5+.9*Math.pow(H(i,j+3),1.3))*di(a)*f2*Math.min(1,v*1.5),i+j,t,or)}};
  fl(15,21,.55,.95,.72,false);masse(c,rang(24,9,.3,.86,.19),'or',lp(.15,.05,m));fl(24,31,.35,.8,.74,true);
  masse(c,rang(18,13,.12,.58,.17),'or',lp(.42,.2,m));fl(15,41,.1,.42,.66,true);masse(c,rang(12,17,.02,.3,.15),'or',lp(.78,.36,m));if(f>.35)masse(c,rang(6,25,0,.13,.17*(f-.2)),'or',.97);
  const G=[];for(let i=0;i<46;i++){const a=i*2.4+H(i,51),p=pt(a,.3+1.25*H(i,52));G.push([p[0],p[1]+30*m*m,(1.4+3*H(i,53))*f2,i+t*9])}grainsM(c,'or',G,.86,.95)};
/* des crocs arrachés, qui tournent et retombent */
const crocs6=(c,P,d,n,seed,k)=>{if(d<0||d>2.6)return;for(let i=0;i<n;i++){const v=[-60-250*H2(i,seed),-190-260*H2(i,seed+1)],tf=(-v[1]+Math.sqrt(v[1]*v[1]+2000*Math.max(1,HYm+6-P[1])))/1000,u=Math.min(d,tf),x=P[0]+v[0]*u*.8+60*H2(i,seed+2),y=P[1]+v[1]*u+500*u*u,l=(17+16*H2(i,seed+3))*k,a=u*(9+7*H2(i,seed+4))+i;if(x<HX+110)continue;c.save();c.globalAlpha*=1-S01(d,2,.6);c.translate(x,y);c.scale(1,d>=tf?.45:1);c.rotate(a);poly(c,[[-l*.2,-l*.5],[l*.2,-l*.5],[l*.06,l*.6]],T('obs',.82));poly(c,[[0,-l*.5],[l*.2,-l*.5],[l*.06,l*.6]],T('obs',.44));c.restore()}};
/* ---- le retour de flamme ---- d secondes après ; an sens de l'ouverture (null : tout autour), k taille, r matière qui vole */
const deflagre=(c,t,P,an,d,k,seed,r,o)=>{o=o||{};if(d<0)return;const l=o.dur||.95;if(d<l){const v=.25+.75*(1-Math.pow(1-cl(d/l*1.5),3)),f=1-d/l;c.save();c.globalCompositeOperation='screen';lueur(c,P[0],P[1],(210+260*v)*k,f,ORL);lueur(c,P[0],P[1],120*k*(1+v),f*f,'255,244,214');c.restore();
   boule6(c,t,P,an,v,f,150*k,seed);
   /* la gerbe du premier instant */if(d<.34){const e=d/.34;for(let i=0;i<17;i++){const a=(i+.8*H2(i,seed+61))/17*TAU,q=.5+.9*H2(i,seed+62),r1=(70+250*ez(Math.min(1,e*1.5)))*q*k,r0=r1*lp(.35,.9,e);filet(c,u=>[P[0]+Math.cos(a)*lp(r0,r1,u),P[1]+Math.sin(a)*lp(r0,r1,u)*.92],0,1,[[(1.2+2.1*q)*(1-e),TO(.5)],[(.7+.9*q)*(1-e),TO(.97),.7]],1)}}LB.fx.gerbe(c,P[0],P[1],d/l,30,230*k,'#ffd58a',seed)}
  if(!o.sansG){gerbe3(c,P,d,seed+20,{r:r||'obs',n:Math.round(15*k),z:8.5*k,f:1.05,av:.3,dir:an==null?null:[Math.cos(an)*150,Math.sin(an)*90]});versNous(c,P,d,seed+31,r||'obs',.6*k)}
  /* la fumée monte après la flamme */for(let i=0;i<7;i++){const a=d-.12-.05*i;if(a>0)CD.bouffee(c,P[0]+(H2(i,seed+5)-.5)*90*k,P[1]-10+30*H2(i,seed+6),a,(70+40*H2(i,seed+7))*k,52*k,seed+40+i,{dur:1.5,v:.2,g:-50})}};
/* la source fume, un temps */
const fume6=(c,P,t,h,b,k,seed)=>{if(t<h||t>b)return;const f=S01(t,h,.2)*(1-S01(t,b-.5,.5));for(let i=0;i<5;i++)CD.bouffee(c,P[0]+8*Math.sin(i*2),P[1]-6*i,((t-h)*.8+i*.24)%1.2,34*k*f,48*k,seed+i,{dur:1.2,v:.2,g:-46})};
