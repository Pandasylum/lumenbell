/* ---------- les gestes de la Sentinelle (suite de SE4 ; planche docs/planches/c4-gestes.html, décision docs/decisions/2026-12-23-c4-combat-p2.md) ----------
   Ses pieds restent soudés au sol ; au-dessus, tout joue : genoux, bassin, buste, heaume. Elle arme à l'inverse du coup, frappe de tout son poids, puis encaisse.
   À l'impact de chaque coup, la main et la lame sont là où le jeu les met : les sorts en partent.
   Une pose : H main, A lame, c heaume (comme PO), r bascule du buste (- vers le Veilleur), X et Y bassin ; L : la main avant lâche l'épée et va là, f de 0 à 1 ; M, g : pareil pour la main du fond.
   Le bassin et la jupe tournent moins que le buste (TAILLE), une hanche avance quand l'autre recule ; la jambe qui porte plie dans l'axe de son pied, l'autre se tend. */
const GE2=(()=>{const S1=avancee,am=secousse,PEL=[-10,-160],HA=[-44,-158],HB=[22,-158],TAI=[-10,-186],AN=PIED[0],AL=PIED[1],JB=144.4,TAILLE=.4;   /* bassin, hanches, taille, chevilles (avant, arrière), jambe tendue ; part de la bascule que prend le bassin */
const V=(p,r,X,Y,o)=>({...PO[p],r,X,Y,...o}),B={rest:V('rest',0,0,1),
 thW:V('thW',-.06,-12,18,{H:[30,-134],A:2.8,c:-.03}),thC:V('thW',-.03,-6,22,{H:[36,-132],A:2.82,c:-.05}),thE:V('thE',-.13,-36,12,{H:[-63,-143],A:2.93,c:.02}),
 lowB:V('lowB',.11,20,17,{H:[30,-140],A:2.98,c:-.16}),lowC:V('lowB',.15,25,23,{H:[42,-138],A:3.04,c:-.18}),low:V('low',-.2,-34,27,{H:[-76,-98],A:2.75,c:.05}),
 over:V('over',.05,-4,12,{H:[55,-240],A:-.36,c:-.1,m:1}),overC:V('over',.06,-6,20,{H:[59,-234],A:-.3,c:-.13,m:1}),slam:V('slam',-.24,-38,25,{H:[-92,-190],A:2.71,c:.1}),perce:V('perce',-.44,-84,30,{c:.12}),
 pese:V('pese',-.17,-32,14,{H:[-82,-178],A:2.71,c:.06}),pese2:V('pese2',-.27,-42,28,{H:[-100,-194],A:2.71,c:.12}),cede:V('cede',.1,12,7,{H:[-40,-184],A:2.42,c:.16,M:[122,-206],g:1}),retombe:V('retombe',-.15,-26,21,{H:[-84,-148],A:2.63,c:.04}),
 lift:V('lift',.05,8,0,{H:[-24,-182],c:.06}),liftC:V('lift',.08,11,0,{H:[-22,-188],c:.08}),stab:V('stab',-.13,-14,24,{H:[-26,-150],c:.05}),
 aim:V('aim',-.04,-16,6,{H:[-14,-158],A:2.5}),aimE:V('aim',-.13,-30,12,{H:[-22,-150],A:2.54,c:.02}),salute:V('salute',.04,3,2,{H:[-30,-184]}),press:V('salute',-.09,-20,9,{H:[-44,-196],c:.04}),
 cmdW:V('salute',.12,18,7,{H:[6,-200],A:-1.02,c:-.06,M:[132,-196],g:1}),cmd:V('cmd',-.13,-34,12,{H:[-176,-206],A:-2.36,c:.05,M:[104,-176],g:1})};
const mel=(a,b,u,dir)=>{const o={H:[lp(a.H[0],b.H[0],u),lp(a.H[1],b.H[1],u)],A:lerpA(a.A,b.A,u,dir)};for(const k of ['c','r','X','Y'])o[k]=lp(a[k],b[k],u);if(a.m||b.m)o.m=lp(a.m||0,b.m||0,u);/* m : 1, la main du fond passe sous la garde et celle de devant au talon ; lame vers la droite, les bras ne se croisent pas */if(a.q||b.q)o.q=lp(a.q||0,b.q||0,u);/* q : estoc d'une main, le coude reste bas, l'avant-bras dans l'axe de la lame *//* une main libre : elle quitte la poignée, elle y revient */for(const [m,k] of [['L','f'],['M','g']]){const f=lp(a[k]||0,b[k]||0,u),p=a[m]||b[m],q=b[m]||a[m];if(f>0){o[k]=f;o[m]=[lp(p[0],q[0],u),lp(p[1],q[1],u)]}}return o};
/* les clés d'une scène : chaque coup arme puis frappe pile à son impact (b.t) ; de : la pose d'où l'on part ; allure : a accélère, d freine, rien doux */
function cles(s,de){const L=[[s.d0||0,de||B.rest]],der=()=>L[L.length-1],add=(t,p,m,dir)=>{if(t>der()[0]+1e-4)L.push([t,typeof p==='string'?B[p]:p,m,dir])},tient=t=>add(t,der()[1]);
  if(s.k==='entree')return L;   /* l'entrée a son dessin : ENT2 */
  if(s.k==='rage1')add((s.d0||0)+.45,mel(B.rest,B.stab,.35)),add((s.d0||0)+1.2,'salute','d');else if(s.b[0]&&s.b[0].t-P2S[s.b[0].k].arme>.8)add(.8,'rest');
  for(const b of s.b){const t=b.t,k=b.k,ar=t-P2S[k].arme;if(k==='ronde'){tient(t-b.long-.3);add(t-b.long+.15,'press');tient(t-.1);add(t+.25,'salute','d');continue}if(!P2S[k].arme||k==='retour')continue;
    if(k==='taille'&&b.long){/* elle s'abat, pèse de tout son corps sur le dôme, puis sa glace cède */
      const c0=t-b.long;tient(ar-b.long);add(c0-.42,'over','d');add(c0-.16,'overC');add(c0,'pese','a',-1);add(t-.02,'pese2');add(t+.14,'cede','d');add(t+.42,'retombe','a');continue}
    tient(ar);
    if(k==='estoc'){add(t-.36,'thW');add(t-.15,'thC');add(t,'thE','a');add(t+.12,{...B.thE,Y:16,r:-.16,X:-40},'d');add(t+.3,'thE')}
    else if(k==='ras'){add(t-.32,'lowB');add(t-.15,'lowC');add(t,'low','a');add(t+.12,{...B.low,r:-.23,X:-38,Y:31},'d');add(t+.3,'low')}
    else if(k==='leurre'){let w=B.lowB,q=B.lowC,e=B.low;if(b.v!=null){const p=versVitre(P2D.PANES[b.v].c);e={...p.e,r:-.05,X:-26,Y:7,c:.02,q:1};w={...p.w,H:[30,-172],r:.13,X:20,Y:14,c:-.12};q={...w,H:[w.H[0]+8,w.H[1]+5],r:.16,X:24,Y:18}}add(t-.36,w);add(t-.15,q);add(t,e,'a');add(t+.12,{...e,r:e.r-.02,X:e.X-3},'d');add(t+.3,e)}
    else if(k==='taille'&&b.perce){/* rien ne l'arrête : la lame le traverse et finit dans les dalles, derrière lui */add(t-.42,'over','d');add(t-.16,'overC');add(t-.02,'slam','a',-1);add(t+.06,'perce','d');add(t+.5,'perce');continue}
    else if(k==='taille'){add(t-.42,'over','d');add(t-.16,'overC');add(t,'slam','a',-1);add(t+.1,{...B.slam,Y:30,r:-.27},'d');add(t+.38,'slam')}
    else if(k==='onde'){const u=t-P2T.onde;add(u-.26,'lift');add(u-.13,'liftC','d');add(u,'stab','a');add(u+.12,{...B.stab,Y:29,r:-.15},'d');add(u+.4,'stab');add(t+.25,mel(B.stab,B.rest,.35))}
    else if(k==='ombre'){add(t-.75,'aim');add(t-.12,mel(B.aim,B.aimE,.35));add(t+.08,'aimE','a');add(t+.35,'aim')}
    else if(k==='renvoi'){add(t-.14,'aim');add(t+.05,'aimE','a');add(t+.3,'aim')}
    else{add(t-.13,'cmdW');add(t,'cmd','a');add(t+.1,{...B.cmd,r:-.16,X:-38},'d');add(t+.36,'salute')}}
  if(s.th!=null)encaisse(s,add,der);else{tient(der()[0]+.2);add(der()[0]+.8,'rest')}
  return L}
/* ce que le contre lui fait ; g : plus fort dans une rage */
function encaisse(s,add,der){const c=s.c?s.c.k:'lance',h=s.th,g=s.k==='serie'?1:1.25;if(h-der()[0]>.12)add(h,mel(der()[1],s.k==='rage1'?der()[1]:B.rest,.55));if(c==='fin'){add(h+P2T.fin.brise,'rest');return}
  if(c==='talon'){/* le feu lui prend les pieds : les genoux lâchent, elle se retient à l'épée */
    add(h+.08,{H:[-34,-184],A:1.66,c:.2,r:.1,X:9,Y:20},'d');add(h+.26,{H:[-36,-170],A:1.6,c:.3,r:-.2,X:-9,Y:34},'a');add(h+.4,{H:[-34,-172],A:1.6,c:.24,r:-.17,X:-8,Y:30});add(h+.8,{H:[-32,-176],A:1.6,c:.12,r:-.14,X:-5,Y:26})}
  else if(Math.cos(der()[1].A+1.57)>.8){/* l'épée est levée : elle part en arrière avec elle, puis s'abat devant et la retient */
    add(h+.07,{H:[-40,-214],A:-1.2,c:.4,r:.2,X:24,Y:8,M:[128,-230],g:1},'d');add(h+.24,{H:[-34,-208],A:-1.02,c:.3,r:.24,X:32,Y:16,M:[142,-214],g:1});
    add(h+.62,{H:[-34,-176],A:1.6,c:0,r:-.2,X:-14,Y:24},'a',-1);add(h+.74,{H:[-34,-172],A:1.6,c:.28,r:-.23,X:-15,Y:29},'d');add(h+1,{H:[-30,-178],A:1.59,c:.16,r:-.13,X:-9,Y:19})}
  else{const tete=c!=='lance';
    add(h+.07,{H:tete?[-48,-184]:[-54,-178],A:tete?1.84:2.02,c:tete?.42*g:-.16,r:(tete?.17:.25)*g,X:(tete?20:28)*g,Y:8,M:tete?[126,-238]:[132,-222],g:1},'d');
    add(h+.2,{H:[-50,-186],A:1.86,c:tete?.3:.36,r:.2*g,X:27*g,Y:14,M:[142,-206],g:1});
    /* elle bascule en avant et rattrape son poids sur l'épée, qui se replante */
    add(h+.56,{H:[-34,-176],A:1.6,c:-.02,r:-.18,X:-13,Y:22},'a');add(h+.68,{H:[-34,-172],A:1.6,c:.26,r:-.21,X:-14,Y:27},'d');add(h+.95,{H:[-30,-178],A:1.59,c:.16,r:-.13,X:-9,Y:19})}
  add(h+1.25,{H:[-23,-187],A:1.57,c:-.07,r:.03,X:2,Y:3});add(h+1.6,'rest')}
function val(L,t){if(t<=L[0][0])return mel(L[0][1],L[0][1],0);let i=1;while(i<L.length-1&&L[i][0]<t)i++;const a=L[i-1],b=L[i]||a;let u=cl((t-a[0])/Math.max(1e-6,b[0]-a[0]));u=b[2]==='a'?u*u*u*.4+u*u*.6:b[2]==='d'?1-(1-u)*(1-u):u*u*(3-2*u);return mel(a[1],b[1],u,b[3])}
/* la pose à l'instant t de la scène s ; vif : elle respire, la garde vibre à chaque choc, l'acier tremble pendant l'effort, ses blessures la plient */
function pose(s,t,vif){const p=s?val(s.K,t):mel(B.rest,B.rest,0);if(!vif)return p;
  if(s)for(const b of s.b){const d=t-b.t+(b.k==='taille'?b.long||0:0),e=b.long||0;if(d<-1.2||d>1+e||b.res==='rien'&&b.k!=='leurre')continue;const u=d+P2T.onde;
    if(b.k==='estoc'||b.k==='leurre'){p.A+=am(d,0,.03,46,9);p.c+=am(d,.03,.05,22,6)}
    else if(b.k==='ras'){p.A+=am(d,0,.04,34,8);p.c+=am(d,.03,.05,20,6)}
    else if(b.k==='taille'){p.A+=am(d,0,.035,50,8);p.c+=am(d,.02,.08,20,6);p.X+=am(d,0,2.2,44,9);const q=S1(d,-.5,.15)*(1-S1(d,-.17,.03))+S1(d,.05,.2)*(1-S1(d,e-.04,.06))*(e?1:0);p.H[0]+=1.5*q*Math.sin(t*63);p.H[1]+=1.1*q*Math.sin(t*51)}
    else if(b.k==='onde'){p.X+=am(u,0,1.8,46,9);p.c+=am(u,.02,.07,20,6)}
    else if(b.k==='ronde'){const q=S1(d,-e,.2)*(1-S1(d,-.08,.1));p.X+=1.2*q*Math.sin(t*57);p.H[1]+=1.3*q*Math.sin(t*49)}}
  if(s&&s.th!=null){const d=t-s.th;p.X+=am(d,0,3.4,52,7);p.r+=am(d,0,.012,41,6);p.c+=am(d,.1,.05,19,4);p.A+=am(d,.56,.035,40,8)}
  p.H[0]+=Math.sin(gt*.9)*1.4;p.H[1]+=Math.sin(gt*1.3)*2;p.Y+=1.2*(1+Math.sin(gt*1.3));p.r+=.008*Math.sin(gt*1.3+.6);p.c+=.02*Math.sin(gt*.6);p.A+=Math.sin(gt*.8)*.008;
  PL4.plie(S.g.bl);const W=PL4.R();p.X-=26*Math.sin(W[0]);p.Y+=W[1];p.r+=W[0];p.c+=W[2]+.4*W[0];p.n=[W[3],W[4]];return cale(p)}
/* la place d'un point du buste. Les jambes ne s'étirent pas : le bassin descend juste ce qu'il faut pour que les deux pieds restent pris */
const tour=(O,D,r)=>{const ca=Math.cos(r),sa=Math.sin(r);return q=>{const x=q[0]-O[0],y=q[1]-O[1];return[D[0]+x*ca-y*sa,D[1]+x*sa+y*ca]}},bas=p=>tour(PEL,[PEL[0]+p.X,PEL[1]+p.Y],p.r*TAILLE),place=p=>tour(TAI,bas(p)(TAI),p.r);
/* les hanches : le bassin tourne avec le coup, celle du côté qui frappe passe devant */
const hanches=p=>{const R=bas(p),v=Math.max(-1,Math.min(1,p.r*4));return[R([HA[0]+5*v,HA[1]]),R([HB[0]+11*v,HB[1]])]};
function cale(p){const Z=hanches(p);let m=0;for(const [q,a] of [[Z[0],AN],[Z[1],AL]]){const dx=q[0]-a[0];m=Math.max(m,a[1]-Math.sqrt(JB*JB-dx*dx)-q[1])}p.Y+=m;return p}
/* le drap tient aux épaules, où qu'aille le buste ; son bas traîne derrière */
function drape(c,st,T,bl){const R=place(st),k=-st.r*.9,sy=1-st.Y/300;c.save();c.translate(SX+st.X*.8,GY);c.transform(1,0,k,sy,0,0);c.translate(-SX,-GY);cape(c,T+st.r*10,bl,q=>{const p=R(q),y=p[1]/sy;return[p[0]-st.X*.8-k*y,y]});c.restore()}
/* le buste cuit d'un seul tenant se plie à la taille : bas 1, la jupe et le bassin ; bas 0, le torse, qui passe dessus et s'arrête sous la ceinture */
const COUPE=-177,moitie=(c,i,bas)=>{const b=i.cadre,k=i.height/b[3],y0=bas?COUPE-14:b[1],y1=bas?b[1]+b[3]:COUPE;c.drawImage(i,0,(y0-b[1])*k,i.width,(y1-y0)*k,b[0],y0,b[2],y1-y0)};
/* les coudes s'écartent du corps ; la main du fond à hauteur d'épaule : son coude part vers le dehors, presque à l'horizontale */
const cote=(s,k)=>s<0?[-.9,.3]:[1,lp(.3,-.1,k)],leve=(S,H)=>ez(cl((S[1]-H[1]-4)/20))*cl((H[0]-S[0]+30)/40);
/* main trop loin : l'épaule avance un peu, le bras ne s'allonge jamais */
const porte=(S,H)=>{const d=Math.hypot(H[0]-S[0],H[1]-S[1]),u=Math.max(0,Math.min(14,d-UA-FA+2))/(d||1);return[S[0]+(H[0]-S[0])*u,S[1]+(H[1]-S[1])*u]};
/* l'armure en pièces : jambes, buste, bras ; bl : ses blessures (PL4) ; froid : le sillage de la lame */
const COT4=Array.from({length:8},()=>({}));
function armure(c,st,bl,froid){c.save();c.translate(SX,GY);const R=place(st),RB=bas(st),{A,H}=st,ca=Math.cos(A),sa=Math.sin(A),[hn,hl]=hanches(st),autourT=(O,D,r,f)=>{c.save();c.translate(...D);c.rotate(r);c.translate(-O[0],-O[1]);f();c.restore()},dans=f=>autourT(TAI,RB(TAI),st.r,f),jupe=f=>autourT(PEL,[PEL[0]+st.X,PEL[1]+st.Y],st.r*TAILLE,f),
  va=(a,b,k)=>k?[lp(a[0],b[0],k),lp(a[1],b[1],k)]:a,/* la main de devant juste sous la garde, celle du fond au talon : chacune garde sa place sur la fusée, seule ou à deux */fN=cl(((st.f||0)-.12)/.3),au=l=>[H[0]-ca*l,H[1]-sa*l],m=cl((st.m||0)/.85),/* l'échange : la main de devant glisse sur la fusée, celle du fond la lâche, passe derrière et reprend */ec=Math.sin(Math.PI*m),a2=au(lp(PRISE[1],PRISE[0],m)),Hn=va(au(lp(PRISE[0],PRISE[1],m)),st.L,st.f),Hf=va([a2[0]+sa*30*ec,a2[1]-ca*30*ec],st.M,st.g),fF=cl(((st.g||0)-.12)/.3),serre=(E,P,k)=>k?lerpA(A,Math.atan2(P[1]-E[1],P[0]-E[0])-Math.PI/2,k):A;
  P1D.scelle(c,[160,2]);P1D.entrave(c,[160,-9],RB([40,-104]),6,1);FIN2.cuisse(c,hl,AL,'l');FIN2.cuisse(c,hn,AN,'n',bl>1?{...Q.jambes,...Q.jambes2}:null);const corps=CF4.tole.image()||Q[bl?'buste'+bl:'buste'];jupe(()=>{cotte(c,st.X,st.r);moitie(c,corps,1)});dans(()=>moitie(c,corps,0));
  /* une épaule et son bras, dans l'ordre où ils se cachent : l'épaulière coiffe le haut du bras, qui sort par son bord ; replié, l'avant-bras revient devant elle */
  const cou=(s,p,P0,far,kS)=>{const S0=R(p),E0=plie(S0,P0,UA,FA,cote(s,far?leve(S0,P0):0),froid?COT4[2+!!far]:null).E,P=poignet(E0,P0,serre(E0,P0,kS),froid?COT4[4+!!far]:null),k=far?leve(S0,P):0,S1_=porte(S0,P),z=far?ez(cl((62-Math.hypot(P[0]-S1_[0],P[1]-S1_[1]))/24)):0,S=[S1_[0]+28*z,S1_[1]],L=far?Q.loin:PL4.proche(bl),V=!far&&st.q?[lp(-.9,.35,st.q),lp(.3,.95,st.q)]:far?cote(s,k):(o=>[lp(-.9,.35,o),lp(.3,.95,o)])(Math.max(ez(cl((S1_[0]-P[0]+14)/28)),ez(cl((S1_[1]-P[1]+18)/24)))),/* main de devant portée loin à gauche, ou à hauteur d'épaule : le coude reste sous le bras */{E:E1,M,k:kc}=plie(S,P,UA,FA,V,froid?COT4[+far]:null),/* poing à l'épaule : le pli n'a plus de sens à lui, le coude pend dessous, un peu dehors */E=z?[lp(E1[0],(S1_[0]+P[0])/2+61,z),lp(E1[1],(S1_[1]+P[1])/2+64,z)]:E1,a=suitBras(E,S,st.r,far),nu=a<-.5;
    /* l'aisselle : la maille passe sous la tôle du bras */c.save();c.translate(S[0]+s*3,S[1]+6);c.drawImage(L.mail,-22,-30,44,60);c.restore();os(c,L.upper,UA,UA+28,S,E);const av=()=>{os(c,L.fore,FA,FA+30,E,M);cubitiere(c,L.cou,S,E,M,kc)};if(!nu)av();
    if(far||bl<2){c.save();c.translate(S[0]-S0[0],S[1]-S0[1]);dans(()=>coiffe(c,p,a,s,()=>c.drawImage(Q[(far?'epl':'ep')+(nu?'n':'')],far?PB.xl:PB.x,PB.y,PB.w,PB.h)));c.restore()}
    if(nu){if(far||bl<2)pendent(c,S,a+st.r,s);av()}else if(z>.5)av();/* poing à l'épaule : tout l'avant-bras passe devant elle */E.av=()=>{os(c,L.fore,FA,FA+30,E,M);cubitiere(c,L.cou,S,E,M,kc)};return E};
  const el=cou(1,SHF,Hf,1,fF);
  const n=R(st.n?[COU[0]+st.n[0],COU[1]+st.n[1]]:COU);c.save();c.translate(n[0],n[1]);c.rotate(st.c+st.r*.6);PL4.tetiere(c,bl);c.restore();
  if(bl>1)dans(()=>PL4.epaule(c));
  /* la chaîne tient au ceinturon : le bras, l'épée et les poings passent devant elle */P1D.scelle(c,[-150,2]);platine2(c,RB([-62,-170]));P1D.entrave(c,[-150,-9],RB([-62,-170]),14);
  const ep=cou(-1,SHN,Hn,0,fN);
  if(froid)sillages(c);
  /* L'épée passe devant les épaulières, les poings se referment dessus ; plantée, sa pointe disparaît dans la glace */
  const lf=(st.g||0)>.06||ec>.3,ln=(st.f||0)>.06,pf=()=>(st.g||0)>.12||ec>.3?ouverte(c,Q.loin,1,poignet(el,Hf,serre(el,Hf,fF)),el,ec>.3||st.g<.4):poing(c,Q.loin,Hf,serre(el,Hf,fF),el,froid?COT4[7]:null),pn=()=>(st.f||0)>.12?ouverte(c,Q.pres,0,poignet(ep,Hn,serre(ep,Hn,fN)),ep,st.f<.4):poing(c,Q.pres,Hn,serre(ep,Hn,fN),ep,froid?COT4[6]:null);/* une main qui a lâché passe derrière la lame, jamais posée dessus */if(lf)pf();if(ln)pn();c.save();c.beginPath();c.rect(-600,-700,1200,697);c.clip();c.translate(H[0],H[1]);c.rotate(A);/* jamais de raccourci : l'épée a la même taille dans toutes les poses */poseEpee(c,A);if(st.gl)glaceLame(c,A,st.gl);c.restore();/* l'estoc d'une main : le talon de l'épée passe derrière l'avant-bras */if(fN>.5&&Math.abs(ca)>.75)el.av();/* l'avant-bras qui revient du côté de la lame passe devant elle, avec sa manchette */if(!ln&&(ep[0]-Hn[0])*ca+(ep[1]-Hn[1])*sa>18)ep.av();if(!lf)pf();if(!ln)pn();
  calque(c,bl>1?'gel2':'gel');
  if(sa>.2){const k=(-3-H[1])/sa;if(k>0&&k<SW_L){c.save();c.translate(H[0]+ca*k,0);calque(c,'tas');c.restore()}}
  c.restore()}
/* sillage de la lame : croissants de givre entre deux instants, tirés du vrai geste, fondus vers l'arrière */
const FAUCHE=['ras','taille','rtap','rsaut','leurre','estoc'];
function sillages(c){const s=scene();if(!s||s.k==='entree')return;const t=heureP2(s);for(const b of s.b){const h=b.t-(b.k==='taille'?b.long||0:0),d=t-h;if(d<-.17||d>.1||!FAUCHE.includes(b.k))continue;const N=9,D=.013;let p=null;
  for(let k=0;k<=N;k++){const e=val(s.K,Math.min(h,Math.max(h-.16,t-D*k)));if(p){const m=lerpA(e.A,p.A,.5),da=Math.abs(Math.atan2(Math.sin(e.A-p.A),Math.cos(e.A-p.A))),dl=Math.hypot(e.H[0]-p.H[0],e.H[1]-p.H[1]);
    if(da>.004||dl>.5){const z=(s,l)=>[s.H[0]+Math.cos(s.A)*l,s.H[1]+Math.sin(s.A)*l],w=1-k/(N+1),l0=236-90*w,A=z(p,236),B=z(e,236),C=z(e,l0+8),E=z(p,l0),h=[(p.H[0]+e.H[0])/2+Math.cos(m)*236/Math.cos(da/2),(p.H[1]+e.H[1])/2+Math.sin(m)*236/Math.cos(da/2)];c.fillStyle='rgba(206,238,246,'+.42*w*w+')';c.beginPath();c.moveTo(...A);c.quadraticCurveTo(...h,...B);c.lineTo(...C);c.lineTo(...E);c.closePath();c.fill()}}p=e}}}
/* ce que l'effort arrache : neige des épaules, glace des pieds qui craque, poudre sous la pointe replantée */
function effets(c){for(const s of S.g.sc){if(s.k==='entree')continue;const t=heureP2(s),bris=(d,x,n,v,g)=>{if(d>=0&&d<1)SO4.eclats(c,SX+x,GY-8,d,{n,v,s:9,seed:g,sol:VY+8,vie:1})},nei=(d,w,g)=>{for(const x of [-74,46])G4.paquets(c,SX+x,GY-282,d-(x>0?.04:0),w,g+x)};
  for(const b of s.b){const d=t-b.t+(b.k==='taille'?b.long||0:0);if(['estoc','ras','leurre','rtap','rsaut'].includes(b.k))nei(d-.02,40,300+b.n*3);if(b.k==='taille'){nei(d-.02,58,340);bris(d-.02,-60,9,180,341);bris(d-.02,40,7,150,342)}if(b.k==='onde')nei(d+P2T.onde-.02,54,350);
    /* la glace de la lame casse au coup : ses morceaux tombent de tout son long */const f=t-b.t;if((b.k==='taille'||b.k==='estoc')&&f>=0&&f<1){const e=val(s.K,b.t);for(const x of b.k==='taille'?[96,150,204]:[170,214])SO4.eclats(c,SX+e.H[0]+Math.cos(e.A)*x,GY+e.H[1]+Math.sin(e.A)*x,f,{n:7,v:110,s:6,seed:370+x%80,sol:VY+8,vie:.9})}}
  if(s.th!=null){const d=t-s.th;nei(d-.03,64,360);bris(d-.03,-58,14,260,361);bris(d-.06,46,10,220,362);if(s.c.k!=='talon'){G4.poudre(c,SX-38,GY-4,d-.56,40,16,363,1);bris(d-.56,-38,9,170,364)}}}}
return{pose,cles,drape,armure,effets,REPOS:B.rest}})(),{armure,REPOS,drape}=GE2;
