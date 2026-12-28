/* ---------- les gestes de la Sentinelle (suite de SE4 ; planche docs/planches/c4-gestes.html, décision docs/decisions/2026-12-23-c4-combat-p2.md) ----------
   Ses pieds restent soudés au sol ; au-dessus, tout joue : genoux, bassin, buste, heaume. Elle arme à l'inverse du coup, frappe de tout son poids, puis encaisse.
   À l'impact de chaque coup, la main et la lame sont là où le jeu les met : les sorts en partent.
   Une pose : H main, A lame, c heaume (comme PO), r bascule du buste (- vers le Veilleur), X et Y bassin. */
const GE2=(()=>{const S1=avancee,am=secousse,PEL=[-10,-160],HA=[-44,-158],HB=[22,-158],AN=[-42,-14],AL=[25,-14],JB=144.4;   /* bassin, hanches, chevilles (avant, arrière), jambe tendue */
const V=(p,r,X,Y,o)=>({...PO[p],r,X,Y,...o}),B={rest:V('rest',0,0,1),
 thW:V('thW',.15,12,5,{H:[22,-234],c:-.12}),thC:V('thW',.18,15,8,{H:[29,-236],A:2.6,c:-.15}),thE:V('thE',-.19,-19,9,{c:.02}),
 lowB:V('lowB',.1,11,14,{H:[-50,-150],A:2.86,c:-.16}),lowC:V('lowB',.12,13,18,{H:[-42,-150],A:2.95,c:-.18}),low:V('low',-.22,-18,20,{c:.05}),
 over:V('over',.13,8,2,{c:-.02}),overC:V('over',.18,12,6,{H:[-20,-262],A:-.46,c:-.06}),slam:V('slam',-.27,-21,23,{c:.1}),perce:V('perce',-.44,-84,30,{c:.12}),
 pese:V('pese',-.2,-16,13,{c:.06}),pese2:V('pese2',-.29,-23,25,{c:.12}),cede:V('cede',.09,5,5,{c:.16}),retombe:V('retombe',-.17,-12,19,{c:.04}),
 lift:V('lift',.07,3,1,{c:.1}),liftC:V('lift',.1,4,1,{H:[-25,-247],c:.13}),stab:V('stab',-.13,-6,21,{c:.05}),
 aim:V('aim',-.06,-7,4),aimE:V('aim',-.13,-14,8,{c:.02}),salute:V('salute',.04,0,1),press:V('salute',-.09,-9,7,{H:[-46,-226],c:.04}),
 cmdW:V('salute',.12,9,4,{H:[-14,-244],A:-1.22,c:-.06}),cmd:V('cmd',-.15,-13,8,{c:.05})};
const mel=(a,b,u,dir)=>{const o={H:[lp(a.H[0],b.H[0],u),lp(a.H[1],b.H[1],u)],A:lerpA(a.A,b.A,u,dir)};for(const k of ['c','r','X','Y'])o[k]=lp(a[k],b[k],u);return o};
/* les clés d'une scène : chaque coup arme puis frappe pile à son impact (b.t) ; de : la pose d'où l'on part ; allure : a accélère, d freine, rien doux */
function cles(s,de){const L=[[s.d0||0,de||B.rest]],der=()=>L[L.length-1],add=(t,p,m,dir)=>{if(t>der()[0]+1e-4)L.push([t,typeof p==='string'?B[p]:p,m,dir])},tient=t=>add(t,der()[1]);
  if(s.k==='entree')return L;   /* l'entrée a son dessin : ENT2 */
  if(s.k==='rage1')add((s.d0||0)+.45,mel(B.rest,B.stab,.35)),add((s.d0||0)+1.2,'salute','d');else if(s.b[0]&&s.b[0].t-P2S[s.b[0].k].arme>.8)add(.8,'rest');
  for(const b of s.b){const t=b.t,k=b.k,ar=t-P2S[k].arme;if(k==='ronde'){tient(t-b.long-.3);add(t-b.long+.15,'press');tient(t-.1);add(t+.25,'salute','d');continue}if(!P2S[k].arme||k==='retour')continue;
    if(k==='taille'&&b.long){/* elle s'abat, pèse de tout son corps sur le dôme, puis sa glace cède */
      const c0=t-b.long;tient(ar-b.long);add(c0-.42,'over','d');add(c0-.16,'overC');add(c0,'pese','a',-1);add(t-.02,'pese2');add(t+.14,'cede','d');add(t+.42,'retombe','a');continue}
    tient(ar);
    if(k==='estoc'){add(t-.36,'thW');add(t-.15,'thC');add(t,'thE','a');add(t+.12,{...B.thE,Y:12,r:-.21,X:-21},'d');add(t+.3,'thE')}
    else if(k==='ras'){add(t-.32,'lowB');add(t-.15,'lowC');add(t,'low','a');add(t+.12,{...B.low,r:-.25,X:-21,Y:23},'d');add(t+.3,'low')}
    else if(k==='leurre'){let w=B.lowB,q=B.lowC,e=B.low;if(b.v!=null){const p=versVitre(P2D.PANES[b.v].c);e={...p.e,r:-.15,X:-17,Y:4,c:.02};w={...p.w,r:.12,X:9,Y:12,c:-.12};q={...w,H:[w.H[0]+8,w.H[1]+5],r:.15,X:12,Y:16}}add(t-.36,w);add(t-.15,q);add(t,e,'a');add(t+.12,{...e,r:e.r-.02,X:e.X-3},'d');add(t+.3,e)}
    else if(k==='taille'&&b.perce){/* rien ne l'arrête : la lame le traverse et finit dans les dalles, derrière lui */add(t-.42,'over','d');add(t-.16,'overC');add(t-.02,'slam','a',-1);add(t+.06,'perce','d',-1);add(t+.5,'perce');continue}
    else if(k==='taille'){add(t-.42,'over','d');add(t-.16,'overC');add(t,'slam','a',-1);add(t+.1,{...B.slam,Y:27,r:-.3},'d');add(t+.38,'slam')}
    else if(k==='onde'){const u=t-P2T.onde;add(u-.26,'lift');add(u-.13,'liftC','d');add(u,'stab','a');add(u+.12,{...B.stab,Y:25,r:-.15},'d');add(u+.4,'stab');add(t+.25,mel(B.stab,B.rest,.35))}
    else if(k==='ombre'){add(t-.75,'aim');add(t-.12,mel(B.aim,B.aimE,.35));add(t+.08,'aimE','a');add(t+.35,'aim')}
    else if(k==='renvoi'){add(t-.14,'aim');add(t+.05,'aimE','a');add(t+.3,'aim')}
    else{add(t-.13,'cmdW');add(t,'cmd','a');add(t+.1,{...B.cmd,r:-.18,X:-16},'d');add(t+.36,'salute')}}
  if(s.th!=null)encaisse(s,add,der);else{tient(der()[0]+.2);add(der()[0]+.8,'rest')}
  return L}
/* ce que le contre lui fait ; g : plus fort dans une rage */
function encaisse(s,add,der){const c=s.c?s.c.k:'lance',h=s.th,g=s.k==='serie'?1:1.25;if(h-der()[0]>.12)add(h,mel(der()[1],s.k==='rage1'?der()[1]:B.rest,.55));if(c==='fin'){add(h+P2T.fin.brise,'rest');return}
  if(c==='talon'){/* le feu lui prend les pieds : les genoux lâchent, elle se retient à l'épée */
    add(h+.08,{H:[-34,-184],A:1.66,c:.2,r:.1,X:9,Y:20},'d');add(h+.26,{H:[-36,-170],A:1.6,c:.3,r:-.2,X:-9,Y:34},'a');add(h+.4,{H:[-34,-172],A:1.6,c:.24,r:-.17,X:-8,Y:30});add(h+.8,{H:[-32,-176],A:1.6,c:.12,r:-.14,X:-5,Y:26})}
  else if(Math.cos(der()[1].A+1.57)>.8){/* l'épée est levée : elle part en arrière avec elle, puis s'abat devant et la retient */
    add(h+.07,{H:[-26,-238],A:-1.2,c:.4,r:.2,X:17,Y:7},'d');add(h+.24,{H:[-20,-232],A:-1.02,c:.3,r:.24,X:21,Y:13});
    add(h+.62,{H:[-34,-176],A:1.6,c:0,r:-.2,X:-14,Y:24},'a',-1);add(h+.74,{H:[-34,-172],A:1.6,c:.28,r:-.23,X:-15,Y:29},'d');add(h+1,{H:[-30,-178],A:1.59,c:.16,r:-.13,X:-9,Y:19})}
  else{const tete=c!=='lance';
    add(h+.07,{H:tete?[-38,-214]:[-54,-208],A:tete?1.84:2.02,c:tete?.42*g:-.16,r:(tete?.17:.25)*g,X:(tete?14:21)*g,Y:7},'d');
    add(h+.2,{H:[-44,-216],A:1.86,c:tete?.3:.36,r:.2*g,X:18*g,Y:12});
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
const place=p=>{const ca=Math.cos(p.r),sa=Math.sin(p.r);return q=>{const x=q[0]-PEL[0],y=q[1]-PEL[1];return[PEL[0]+p.X+x*ca-y*sa,PEL[1]+p.Y+x*sa+y*ca]}};
function cale(p){const R=place(p);let m=0;for(const [h,a] of [[HA,AN],[HB,AL]]){const q=R(h),dx=q[0]-a[0];m=Math.max(m,a[1]-Math.sqrt(JB*JB-dx*dx)-q[1])}p.Y+=m;return p}
function drape(c,st,T,bl){c.save();c.translate(SX+st.X*.8,GY);c.transform(1,0,-st.r*.9,1-st.Y/300,0,0);c.translate(-SX,-GY);cape(c,T+st.r*10,bl);c.restore()}
/* l'armure en pièces : jambes, buste, bras ; bl : ses blessures (PL4) ; froid : le souffle qui coule du heaume, et le sillage de la lame */
function armure(c,st,bl,froid){c.save();c.translate(SX,GY);const R=place(st),{A,H}=st,ca=Math.cos(A),sa=Math.sin(A),Hl=[H[0]-ca*PRISE,H[1]-sa*PRISE],hn=R(HA),hl=R(HB),dans=f=>{c.save();c.translate(PEL[0]+st.X,PEL[1]+st.Y);c.rotate(st.r);c.translate(-PEL[0],-PEL[1]);f();c.restore()};
  P1D.scelle(c,[160,2]);P1D.chaine(c,[160,-9],R([42,-156]),10,1);FIN2.cuisse(c,hl,AL,'l');FIN2.cuisse(c,hn,AN,'n',bl>1?{...Q.jambes,...Q.jambes2}:null);dans(()=>{if(!CF4.tole.buste(c))calque(c,bl?'buste'+bl:'buste')});
  const sF=R(SHF),sN=R(SHN),el=brasA(c,Q.loin,sF,Hl);dans(()=>autour(c,SHF,Math.max(-.35,Math.min(.2,(Math.atan2(el[1]-sF[1],el[0]-sF[0])-st.r-1.57)*.3)),()=>c.drawImage(Q.epl,PB.xl,PB.y,PB.w,PB.h)));
  const n=R(st.n?[COU[0]+st.n[0],COU[1]+st.n[1]]:COU);c.save();c.translate(n[0],n[1]);c.rotate(st.c+st.r*.6);PL4.tetiere(c,bl);c.restore();
  if(bl>1)dans(()=>PL4.epaule(c));
  const ep=brasA(c,PL4.proche(bl),sN,H);let ua=Math.atan2(ep[1]-sN[1],ep[0]-sN[0]);if(ua<0)ua+=TAU;if(bl<2)dans(()=>autour(c,SHN,Math.max(-.15,Math.min(.45,(ua-st.r-1.75)*.35)),()=>c.drawImage(Q.ep,PB.x,PB.y,PB.w,PB.h)));
  P1D.scelle(c,[-150,2]);P1D.platine(c,R([-62,-170]));P1D.chaine(c,[-150,-9],R([-62,-170]),14,1);if(froid)sillages(c);
  /* la chaîne tient au ceinturon : l'épée et les poings passent devant elle. L'épée passe devant les épaulières, les poings se referment dessus ; plantée, sa pointe disparaît dans la glace */
  c.save();c.beginPath();c.rect(-600,-700,1200,697);c.clip();c.translate(H[0],H[1]);c.rotate(A);c.drawImage(Q.epee,-SW.ox,-SW.oy,SW.w,SW.h);c.restore();poing(c,Q.loin,Hl,A,el);poing(c,Q.pres,H,A,ep);
  if(bl>1)PL4.souffle(c,R([-44,-206]));calque(c,bl>1?'gel2':'gel');
  if(sa>.2){const k=(-3-H[1])/sa;if(k>0&&k<SW_L)neige(c,H[0]+ca*k-18,H[0]+ca*k+18,3,9,7,-1)}
  if(froid)for(let k=0;k<4;k++){const u=(gt*.28*(bl?1.6:1)+k/4)%1,g=c.globalAlpha;c.globalAlpha=g*.5*Math.sin(u*Math.PI);LB.fx.virgule(c,n[0]-32-u*26,n[1]-18+u*u*76,8+u*16,6+u*10,2+k,4.9+k,4,k%2?'#dff6f4':'#86cfe0');c.globalAlpha=g}
  c.restore()}
/* sillage de la lame : croissants de givre entre deux instants, tirés du vrai geste, fondus vers l'arrière */
const FAUCHE=['ras','taille','rtap','rsaut','leurre','estoc'];
function sillages(c){const s=scene();if(!s||s.k==='entree')return;const t=heureP2(s);for(const b of s.b){const h=b.t-(b.k==='taille'?b.long||0:0),d=t-h;if(d<-.17||d>.1||!FAUCHE.includes(b.k))continue;const N=9,D=.013;let p=null;
  for(let k=0;k<=N;k++){const e=val(s.K,Math.min(h,Math.max(h-.16,t-D*k)));if(p){const m=lerpA(e.A,p.A,.5),da=Math.abs(Math.atan2(Math.sin(e.A-p.A),Math.cos(e.A-p.A))),dl=Math.hypot(e.H[0]-p.H[0],e.H[1]-p.H[1]);
    if(da>.004||dl>.5){const z=(s,l)=>[s.H[0]+Math.cos(s.A)*l,s.H[1]+Math.sin(s.A)*l],w=1-k/(N+1),l0=236-90*w,A=z(p,236),B=z(e,236),C=z(e,l0+8),E=z(p,l0),h=[(p.H[0]+e.H[0])/2+Math.cos(m)*236/Math.cos(da/2),(p.H[1]+e.H[1])/2+Math.sin(m)*236/Math.cos(da/2)];c.fillStyle='rgba(206,238,246,'+.42*w*w+')';c.beginPath();c.moveTo(...A);c.quadraticCurveTo(...h,...B);c.lineTo(...C);c.lineTo(...E);c.closePath();c.fill()}}p=e}}}
/* ce que l'effort arrache : neige des épaules, glace des pieds qui craque, poudre sous la pointe replantée */
function effets(c){for(const s of S.g.sc){if(s.k==='entree')continue;const t=heureP2(s),bris=(d,x,n,v,g)=>{if(d>=0&&d<1)SO4.eclats(c,SX+x,GY-8,d,{n,v,s:9,seed:g,sol:VY+8,vie:1})},nei=(d,w,g)=>{for(const x of [-74,46])G4.paquets(c,SX+x,GY-282,d-(x>0?.04:0),w,g+x)};
  for(const b of s.b){const d=t-b.t+(b.k==='taille'?b.long||0:0);if(['estoc','ras','leurre','rtap','rsaut'].includes(b.k))nei(d-.02,40,300+b.n*3);if(b.k==='taille'){nei(d-.02,58,340);bris(d-.02,-60,9,180,341);bris(d-.02,40,7,150,342)}if(b.k==='onde')nei(d+P2T.onde-.02,54,350)}
  if(s.th!=null){const d=t-s.th;nei(d-.03,64,360);bris(d-.03,-58,14,260,361);bris(d-.06,46,10,220,362);if(s.c.k!=='talon'){G4.poudre(c,SX-38,GY-4,d-.56,40,16,363,1);bris(d-.56,-38,9,170,364)}}}}
return{pose,cles,drape,armure,effets,REPOS:B.rest}})(),{armure,REPOS}=GE2;
