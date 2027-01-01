/* ---------- P3 : gestes, trajets, sorts, rages, passages ; un tour = {w, beats, contre} joué par render ---------- */
const K={sign:{tap:.9,saut:.95,tenir:1.05},block:[.12,.4],jump:[.22,.4,84],hold:.9,lag:.12,stop:.09,
  hit:{meche:.75,oiseau:1.25,rature:.85,colonne:.8,couture:1.25,comete:.9,livre:1.15,pages:1.0,hamecon:.8,brasier:1.1,const:1.25,delie:1.6,foudre:1.5,eclat:1.5,fin:3.25},cam:{z:.05,att:.05}};
const GEST={fouet:'saut',plume:'tap',feuillet:'tenir',dard:'tap',fauche:'saut',aileron:'saut',surgit:'tap',croc:'tap',flanc:'tenir',larme:'relache',gicle:'saut',livre:'tap',rase:'saut',
  mirF:'tap',mirB:'tap',retour:'saut',mach:'tap',queue:'saut',tempete:'tenir',etoile:'relache',souv:'rien',souvTap:'tap',lune:'libre',copie:'tenir',chute:'tenir',vague:'tenir',presse:'tenir',arrache:'rien'};
const B1=[620,416];
const B2=[474,416];
const MF=440;
const MB=64;
/* un seul élément à l'écran : LEAD, ce que le coup montre avant de frapper ; TAIL, ce qu'il laisse après. Le coup suivant se prépare pendant que le précédent finit (P3T.serre), jamais plus près que LB.ECART ; un souvenir et les copies se jouent seuls. */
const LEAD={fouet:.95,plume:.9,feuillet:2.2,dard:.95,fauche:.95,aileron:2.25,surgit:.9,croc:.95,flanc:{easy:1.95,normal:2.1,hard:2.1},larme:2.6,gicle:1.35,livre:1,rase:1.1,mirF:1.9,mirB:1.15,retour:.9,mach:.95,queue:1,tempete:{easy:2.05,normal:2.23,hard:2.23},etoile:2.7,souv:2.9,souvTap:2.9,arrache:2.3,lune:1.2,copie:{easy:2.3,normal:2.6,hard:2.6},chute:{easy:2.2,normal:2.5,hard:2.5},vague:{easy:2,normal:2.3,hard:2.3}};
const TAIL={fouet:.6,plume:.5,feuillet:.95,dard:.5,fauche:.6,aileron:1.3,surgit:.95,croc:.5,flanc:.5,larme:.75,gicle:.5,livre:.5,rase:.55,mirF:.55,mirB:.6,retour:1.3,mach:.42,queue:.7,tempete:.8,etoile:.75,souv:1.35,souvTap:2.2,arrache:1.35,lune:1,copie:.5,chute:.8,vague:.8};
const tail=(k,n)=>k==='aileron'&&n==='surgit'?.55:TAIL[k];
const SEUL=/souv|arrache|lune|copie/;
function pose(beats){let e=.7;beats.forEach((b,i)=>{const av=beats[i-1],l=LEAD[b.k][S.dk]||LEAD[b.k],T=+Math.max(b.neuf&&av?av.t+LB.combo.SOUFFLE+l:e+l-(av&&!SEUL.test(av.k+b.k)?P3T.serre:0),av?av.t+LB.ECART:0).toFixed(2);if(b.from!=null)b.from+=T-b.t;if(b.k==='arrache')b.hit=beats[i-1].t;b.t=T;e=T+tail(b.k,(beats[i+1]||{}).k)});return e}
/* ---------- pistes de pose ---------- */
const HOV=()=>({X:W_.adv>0?722:702,Y:W_.adv>0?226:186,a:0,jaw:.32,bite:0,gash:-1,tear:0,fl:1,eyesK:1});
const nx=x=>x+.45*SL*SC();
/* l'instant du choc dans le temps du dessin : le dernier coup ralentit le sien (CF4.finU) */
const vth=sg=>sg.contre.k==='fin'?sg.contre.t+CF4.finU(sg.th-sg.contre.t):sg.th;
function track(sg){const H0=HOV(),L=[[0,H0,1,sg.c0||{}]];
  const add=(t,o,cv,c,base)=>{while(L.length>1&&L[L.length-1][0]>=t-.015)L.pop();L.push([t,Object.assign({},base||H0,o),cv||1,c||{}])},hold=t=>{const p=L[L.length-1];if(t>p[0]+.02)L.push([t,p[1],1,p[3]]);else if(L.length>1&&t<p[0]){while(L.length>1&&L[L.length-1][0]>t)L.pop();const q=L[L.length-1];L.push([t,q[1],1,q[3]])}};
  const emerge=t=>{add(t,{X:820,Y:640,a:1.0,jaw:.6},1,{beh:1,clipY:396});L[L.length-1][4]=1;add(t+1.15,{X:H0.X+10,Y:H0.Y-10,a:.1,jaw:.5},1,{beh:1,clipY:396});add(t+1.2,{X:H0.X+10,Y:H0.Y-10,a:.1,jaw:.5})};
  if(sg.start)L[0]=[0,Object.assign({},H0,sg.start),1,sg.startC||{}];
  for(const b of sg.beats){const T=b.t,k=b.k;
    if(k==='croc'){hold(NV.apres(sg,b,T-.95));add(T-.4,{X:H0.X+56,Y:172,a:.12,jaw:.12});add(T-.24,{X:H0.X+60,Y:170,a:.13,jaw:.2});add(T,{X:nx(326),Y:276,a:-.12,jaw:.95},2);add(T+.07,{X:nx(334),Y:272,a:-.08,jaw:.25});add(T+.22,{X:nx(346),Y:266,a:-.04,jaw:.3});add(T+1.0,{})}
    if(k==='aileron'){hold(T-2.25);add(T-1.75,{X:B1[0]+90,Y:236,a:-.75,jaw:.2});add(T-1.12,{X:B1[0]-40,Y:760,a:-1.35},2,{clipY:B1[1],clipX:B1[0]})}
    if(k==='surgit'){add(T-.42,{X:B2[0]+90,Y:720,a:.95,jaw:.5},1,{clipY:B2[1],clipX:B2[0]});L[L.length-1][4]=1;add(T,{X:nx(330)-34*SC(),Y:322+106*SC(),a:.56,jaw:1},2,{clipY:B2[1],clipX:B2[0]});add(T+.07,{X:nx(336)-34*SC(),Y:318+106*SC(),a:.55,jaw:.25},1,{clipY:B2[1],clipX:B2[0]});add(T+.3,{X:nx(350)-32*SC(),Y:306+100*SC(),a:.54,jaw:.3},1,{clipY:B2[1],clipX:B2[0]});add(T+1.0,{X:556,Y:214,a:.22,jaw:.35},1,{clipY:B2[1]+40})}
    if(k==='flanc'){const o=b.from-P3T.appel.flanc;hold(o-.55);add(o+.1,{X:556,Y:206,a:-.05,gash:1.7,jaw:.7});add(T-.7,{X:566,Y:200,a:-.09,gash:1.95,jaw:.9});add(T-.12,{X:548,Y:212,a:-.02,gash:1.7,jaw:.8});add(T,{X:540,Y:216,a:.02,gash:.04,jaw:.1},2);add(T+.35,{X:548,Y:212,gash:.06});}
    if(k==='larme'){hold(T-2.6);add(T-2.38,{X:586,Y:196,a:.06,tear:1,jaw:.2});add(T-2.34,{X:586,Y:196,a:.05,tear:0,jaw:.2});add(T-1.5,{X:600,Y:188,a:.12,jaw:.15});add(T-1.34,{X:578,Y:202,a:-.07,jaw:.75});add(T-.55,{X:582,Y:200,a:-.05,jaw:.6});add(T-.2,{X:606,Y:196,a:0})}
    if(k==='gicle'){hold(T-1.35);add(T-.85,{X:646,Y:166,a:.16,jaw:.1});add(T-.66,{X:586,Y:226,a:-.26,jaw:1},2);add(T-.3,{X:590,Y:222,a:-.22,jaw:.8});add(T+.4,{})}
    if(k==='livre'||k==='rase'){hold(T-1.15);add(T-.7,{X:H0.X+66,Y:166,a:.16,jaw:.2});add(T-.1,{X:H0.X+30,Y:196,a:-.1,jaw:.8},2);add(T+.35,{X:H0.X+40,Y:192,a:-.03})}
    if(k==='mirF'){hold(T-1.7);add(T-1.4,{X:nx(MF+34),Y:262,a:.02,jaw:.2});add(T-1.38,{X:nx(MF+32),Y:262,a:.02,jaw:.2},1,{clipL:MF});add(T-.62,{X:MF-290*SC(),Y:270,a:0},2,{clipL:MF});add(T-.36,{X:nx(MF+16),Y:284,a:0,jaw:.4},1,{clipR:MF});L[L.length-1][4]=1;add(T,{X:nx(328),Y:286,a:-.04,jaw:1},2,{clipR:MF});add(T+.07,{X:nx(336),Y:284,a:-.02,jaw:.2},1,{clipR:MF});add(T+.2,{X:nx(342),Y:283,a:0,jaw:.25},1,{clipR:MF});add(T+.5,{X:nx(MF+20),Y:278,a:0,jaw:.2},2,{clipR:MF})}
    if(k==='mirB'){add(T-.45,{X:MB-330,Y:280,a:0,fl:-1,jaw:.3},1,{clipL:MB});L[L.length-1][4]=1;add(T,{X:172-.45*SL*SC(),Y:288,a:-.04,fl:-1,jaw:.95},2,{clipL:MB});add(T+.07,{X:164-.45*SL*SC(),Y:286,a:-.02,fl:-1,jaw:.25},1,{clipL:MB});add(T+.25,{X:158-.45*SL*SC(),Y:284,a:0,fl:-1,jaw:.3},1,{clipL:MB});add(T+.6,{X:MB-330,Y:276,a:0,fl:-1},2,{clipL:MB})}
    if(k==='retour'||k==='aileron'&&!(sg.beats[sg.beats.indexOf(b)+1]||{k:''}).k.startsWith('surgit'))emerge(T+.1);
    if(k==='mach'){hold(NV.apres(sg,b,T-.95));add(T-.38,{X:nx(424),Y:226,a:.02,jaw:1.3});add(T-.2,{X:nx(430),Y:224,a:.04,jaw:1.55});add(T,{X:nx(326),Y:278,a:-.1,jaw:.04},2);add(T+.16,{X:nx(334),Y:274,a:-.08,jaw:.04});add(T+.42,{X:nx(396),Y:240,a:0,jaw:.5});add(T+.95,{})}
    if(k==='lune'){const q=BITES[b.i],mx=LM.x+LM.s*q[0],my=LM.y+LM.s*q[1],O=.45*SL*SC();hold(T-1.1);add(T-.42,{X:mx-O-60,Y:my+8,a:-.04,fl:-1,jaw:.6});add(T-.2,{X:mx-O-66,Y:my+8,a:-.06,fl:-1,jaw:1.35});add(T,{X:mx-O+34,Y:my-4,a:.04,fl:-1,jaw:.05},2);add(T+.14,{X:mx-O+30,Y:my-2,a:.1,fl:-1,jaw:.05});add(T+.28,{X:mx-O+14,Y:my-6,a:-.08,fl:-1,jaw:.08});add(T+.44,{X:mx-O-40,Y:my+4,a:-.02,fl:-1,jaw:.35});add(T+.58,{X:mx-O-44,Y:my+6,a:0,fl:-1,jaw:.08});add(T+1.1,{})}
    if(k==='queue'){hold(NV.apres(sg,b,T-1));add(T-.45,{X:600,Y:206,a:-.34,fl:-1,jaw:.2});add(T-.24,{X:604,Y:200,a:-.4,fl:-1,jaw:.2});add(T,{X:498,Y:276,a:.44,fl:-1,jaw:.3},2);add(T+.2,{X:470,Y:270,a:.5,fl:-1,jaw:.3});add(T+.62,{X:560,Y:214,a:.1,fl:-1});add(T+1.05,{})}
    if(k==='tempete'){const o=b.from-P3T.appel.tempete.sort;hold(o-.48);add(o-.03,{X:660,Y:176,a:.2,jaw:.2});add(o+.22,{X:590,Y:214,a:-.18,jaw:1});add(T-.9,{X:596,Y:209,a:-.13,jaw:.95});add(T-.3,{X:600,Y:206,a:-.1,jaw:1});add(T+.3,{})}
    if(k==='etoile'){hold(T-2.7);add(T-2.0,{X:600,Y:196,a:.05,jaw:.5});add(T-1.6,{X:592,Y:204,a:-.04,jaw:1});add(T-.5,{X:606,Y:200,jaw:.4})}
    if(k==='souvTap'){hold(T-.2);add(T+.55,{X:600,Y:214,a:-.05,jaw:1});add(T+.95,{X:592,Y:222,a:-.1,jaw:1});add(T+1.03,{X:596,Y:218,a:-.02,jaw:.04},2);add(T+1.5,{X:620,Y:196,a:.05,jaw:.1,gash:.9});add(T+2.3,{})}
    if(k==='chute'||k==='vague'||k==='presse'){const f=b.from||T-1.2;hold(f-1.1);add(f-.5,{X:660,Y:150,a:.24,jaw:1});add(f+.3,{X:656,Y:158,a:.18,jaw:.9});add(T,{X:650,Y:176,a:.05,jaw:.3})}}
  if(sg.th!=null&&sg.contre.k!=='rate'){const Tc=sg.contre.t,Th=vth(sg),k=sg.contre.k;
    if(k==='colonne'){add(Tc+.35,{X:560,Y:220,a:.16},1,{clipY:B2[1]+40});add(Th,{X:548,Y:224,a:.1,jaw:.4});add(Th+.12,{X:566,Y:120,a:.42,jaw:1,eyesK:.1},2);add(Th+.8,{X:600,Y:140,a:.3,jaw:.9,eyesK:.2});add(Th+1.8,{})}
    else if(k==='couture'){add(Tc,{X:566,Y:210,gash:1.3,jaw:.4});add(Tc+.35,{X:566,Y:208,gash:1.3,jaw:.8});add(Th-.2,{X:572,Y:206,gash:.8,jaw:1,a:.05});add(Th,{X:568,Y:208,gash:.03,jaw:1,a:0},2);add(Th+.8,{X:612,Y:190,gash:.03,jaw:1,a:.2,eyesK:.15});add(Th+1.8,{gash:.05})}
    else if(k==='comete'){hold(Tc+.2);add(Th,{X:620,Y:196,jaw:.4});add(Th+.08,{X:680,Y:186,a:.3,jaw:1,eyesK:.04},2);add(Th+1.1,{X:676,Y:184,a:.22,jaw:.9,eyesK:.04});add(Th+1.9,{})}
    else if(k==='hamecon'){add(Tc,{X:nx(452),Y:226,a:-.02,jaw:.7});add(Tc+.3,{X:nx(440),Y:230,a:0,jaw:1});add(Tc+.5,{X:nx(446),Y:226,a:.05,jaw:1.1});add(Th,{X:nx(392),Y:300,a:-.36,jaw:1.4},2);add(Th+.7,{X:nx(404),Y:286,a:-.28,jaw:1,eyesK:.15});add(Th+1.7,{})}
    else if(k==='fin'){hold(Tc+.2);add(Tc+.8,{X:624,Y:206,a:.04,jaw:.5});add(Th,{X:624,Y:206,a:.02,jaw:.6});add(Th+.1,{X:640,Y:200,a:.2,jaw:1,eyesK:.2},2);add(Th+2.2,{X:624,Y:206,a:0,jaw:.9,eyesK:.4})}
    else{const f=k==='foudre'||k==='eclat';hold(Tc+.2);add(Th,{jaw:.6});add(Th+.08,{X:H0.X+60,Y:186,a:.26,jaw:1,eyesK:.1},2);add(Th+(f?1.4:.9),{X:H0.X+52,Y:182,a:.2,jaw:.9,eyesK:.15});add(Th+(f?2.4:1.8),{})}}
  add(Math.max(sg.len,L[L.length-1][0]+.3),{});return L}
function sampleS0(keys,t,T){let i=1;while(i<keys.length-1&&keys[i][0]<=t)i++;const k0=keys[i-1],k1=keys[i],a=k0[1],b=k1[1],jump=k1[4];let u=cl((t-k0[0])/Math.max(1e-6,k1[0]-k0[0]));u=jump?0:k1[2]===2?u*u:ez(u);
  const auto=W_.adv>0?.86:.4+.3*Math.sin(T*.55),g=v=>v<0?auto:v,m=n=>lp(a[n],b[n],u),fl=m('fl'),c=jump?k0[3]:Object.assign({},k1[3].clipY||k1[3].clipL!=null||k1[3].clipR!=null||k1[3].beh?k1[3]:k0[3]);
  return Object.assign({},c,{X:m('X')+Math.sin(T*.7)*2,Y:m('Y')+Math.sin(T*.9)*5,a:m('a')+Math.sin(T*.5)*.02,jaw:m('jaw')+.05*Math.sin(T*2.3),bite:m('bite'),biteL:128,gash:lp(g(a.gash),g(b.gash),u),tear:m('tear'),eyesK:m('eyesK'),fl:Math.abs(fl)<.12?(fl<0?-.12:.12):fl})}
/* Scribe */
/* ---------- le Veilleur ---------- */
/* le Veilleur, tel que le joueur le mène (S.g3.act) ; pose, k, options du dessin commun, garde, dôme */
function vState(sg,t){const G=S.g3,v={pose:'idle',k:1,opt:{},blockT:-1,blockA:0,dome:0,flip:1},d=x=>gt-x;
  if(sg.walk)return ENT3.heros(t,v);
  if(S.hp<=0){v.pose='chute';return v}
  for(const b of sg.beats){if(b.k==='mirB')v.flip=lp(1,-1,ez(S01(t,b.t-.62,.16))*(1-ez(S01(t,b.t+.62,.16))));if(b.k==='souv'||b.k==='arrache')v.opt.glow=Math.max(v.opt.glow||0,lp(.25,1,ez(S01(t,b.t+.1,.5))*(1-ez(S01(t,b.t+.95,.45)))))}
  for(const a of G.act){const e=d(a.t0),r=a.rel==null?-1:d(a.rel);
    if(a.k==='block'){const f=LB.hero.dur('block').act,A=1-ez(S01(e,Math.max(.28,Math.min(f,.4)),.2));if(A>0){v.pose='block';v.k=S01(e,0,.08);v.blockT=e;v.blockA=A;v.opt.glow=lp(.25,1,Math.min(v.k,A))}}
    if(a.k==='tenir'){const A=LB.domeAlpha(e)*(r<0?1:1-S01(r,0,.22));if(r<.25){v.pose='hold';v.dome=Math.max(v.dome,A)}}
    if(a.k==='charge'){if(r<.1)v.pose='hold';if(r<.22)v.dome=Math.max(v.dome,LB.domeAlpha(e)*(r<0?1:1-S01(r,0,.22)))}
    if(a.k==='cast'&&e<P3T.cast){v.pose='cast';v.k=1}
    if(a.k==='saut'){const s=LB.saut(e,P3T.saut,K.jump[2]);if(s){if(e<P3T.saut){v.pose='idle';v.dome=0;v.opt={}}v.opt.saut=s}}}
  const enAir=v.opt.saut&&v.opt.saut.y>0;if(d(G.touche)<P3T.touche&&!enAir)v.pose='hurt';
  if(sg.contre){const C=sg.contre,Tc=C.t,Th=sg.th,k=C.k,up=(a,b)=>{if(t>Tc&&t<Th+b+.3){v.pose='raise';v.k=ez(S01(t,Tc,a))*(1-ez(S01(t,Th+b,.3)))}};
    if(k==='rate');else if(k==='meche'||k==='rature'||k==='couture'||k==='hamecon'){if(t>Tc&&t<Th+.5){v.pose='counter';v.k=ez(S01(t,Tc,.14))*(1-ez(S01(t,Th+.2,.3)))}}
    else if(k==='comete'||k==='const'){if(t>Tc&&t<Th+.1){v.pose='cast';v.k=1}}
    else{const g=/foudre|delie|fin|eclat/.test(k);up(g?.4:.2,g?.6:.2)}
    const q=P3T.tir[k];if(q!=null&&t>Tc-.2&&v.dome<=0&&!enAir&&!LB.motion.reduced())v.opt.anim=LB.contre.corpsTir(t-Tc+.2,.24+q*(Th-Tc),Th-Tc+.2)}
  if(S.pl.deny>0||S.pl.s==='recover')v.opt.lanternCol=LB.watcherLanternCol(S.pl);
  return v}
const mir=p=>[2*VX-p[0]+6,p[1]];
const ARMS={
  sign(c,b,t,sg){const g=GEST[b.k],T=b.t,a=1-S01(t,T,.2);if(b.from!=null){const d=1.1;NS3.nappe(c,S01(t,b.from-.6,d),1-S01(t,T,.3),1);return}
    if(g==='tap'&&b.k!=='souvTap'){if(b.k==='mirB')signLine(c,MB+14,S01(t,T-.8,.8),a,-1);else signLine(c,b.k==='surgit'?B2[0]-30:b.k==='mirF'?MF+40:sg.w==='arch'?560:540,S01(t,T-(b.d||K.sign.tap),b.d||K.sign.tap),a)}
    if(g==='saut'){const p=S01(t,T-(b.d||K.sign.saut),b.d||K.sign.saut);if(b.k==='retour'){c.save();c.translate(2*VX+6,0);c.scale(-1,1);signArc(c,p,a);c.restore()}else signArc(c,p,a)}
    if(g==='tenir')NS3.nappe(c,S01(t,T-K.sign.tenir,K.sign.tenir),a)},
  fouet:(c,b,t,X)=>{const T=b.t,s=S01(t,T-.17,.34),al=t>T-.2?1-S01(t,T+.2,.5):0;if(al<=0)return;const Eq=ARC(s),A=[X.R.x-4,X.R.y+3],w=()=>{const L=[];for(let i=0;i<=26;i++){const u=i/26,v=1-u,m=[(A[0]+Eq[0])/2+60,lp(A[1],Eq[1],.5)-70*(1-s)+20];L.push([v*v*A[0]+2*v*u*m[0]+u*u*Eq[0],v*v*A[1]+2*v*u*m[1]+u*u*Eq[1]+Math.sin(u*9+t*20)*4*(1-s)])}return L};
  crete(c,s,al,false);const dr=()=>{c.save();c.globalAlpha*=al;ruban(c,w(),u=>1.6+7*Math.pow(u,1.6)+Math.sin(u*14-t*18)*.9,RUB.encre);c.translate(Eq[0],Eq[1]);morceau(c,'encre',4,-2,15,Math.PI*.9,1,0);c.restore()};if(s<.5)dr();X.front.push(()=>{crete(c,s,al,true);if(s>=.5)dr();NS3.eclabousse(c,VX-6,HY+4,t-T,12,190,17)})},
  plume(c,b,t,X){const T=b.t,A=[X.R.x-4,X.R.y+3],B=[SH[0]+18,SH[1]-4];const u=t<T?Math.pow(S01(t,T-.18,.18),1.6):1-ez(S01(t,T+.16,.36));if(t>T-.18&&t<T+.52)X.front.push(()=>dart(c,A,B,u,X.T,true));X.front.push(()=>{clash(c,t-T,[SH[0]+16,SH[1]-6]);NS3.eclabousse(c,SH[0]+14,SH[1]-6,t-T,14,260,11)})},
  feuillet(c,b,t,X){const T=b.t,Lp=b.from!=null?P3T.pese:0,Tc=T-Lp,t0=Tc-1.35;if(t<t0||t>T+1.4)return;const k=ez(S01(t,t0,1.0)),f=Math.pow(S01(t,Tc-.26,.26),1.8),e=t-T,vole=(x,h)=>grandePage(c,lp(lp(600,VX+42,k),x,f),lp(322,150,k)-Math.sin(k*Math.PI)*70+f*h,.14+.98*k,lp(-.5,-.06,k)+(1-k)*k*2,lp(1,.42,k)+f*.1,X.T);
    /* tenue : la page se pose derrière lui sur le dôme, l'épouse, se tend, puis se fend par le milieu */
    if(Lp&&e<0)X.back.push(()=>{if(t<Tc)return vole(VX+4,84);const u=(t-Tc)/Lp,k1=1-Math.pow(1-Math.min(1,u*2.2),2);TOUR3.drape(c,VX+4,234+9*u,1.12,-.06,.52,.62*k1+.38*u,S01(u,.55,.45),S3.pg[0])});
    X.front.push(()=>{if(e<0){if(!Lp)vole(VX+10,112)}
      else for(const d of [-1,1]){const r=lp(Lp?d*.5:0,d*1.0,ez(S01(e,0,.5)));c.save();c.globalAlpha=1-S01(e,.8,.5);c.translate(VX+10+d*(60+110*eo(e/.7)),(Lp?248:262)+Math.min(150,30*e+300*e*e));c.rotate(r*(1-S01(e,.4,.4)*.8));demiPage(c,d);c.restore()}
      clash(c,e,[VX+36,HY-132]);NS3.eclabousse(c,VX+10,HY-120,e,26,330,13);if(Lp)for(let i=0;i<5;i++){const d=i%2?-1:1;NS3.eclabousse(c,VX+4+d*(70+9*i),HY-108+7*i,t-Tc-i*.11,4,150,14+i)}for(let i=0;i<14;i++){if(e<0||e>1.2)break;const a=-Math.PI*(i+.5)/14;leaf(c,VX+10+Math.cos(a)*(90+240*e),HY-90+Math.sin(a)*(60+160*e)+330*e*e,i+e*7,1.1,PAPER[i%4],true)}})},
  dard(c,b,t,X){const T=b.t,i=b.i||0,A=b.from2||[566+i*54,118+(i%2)*20],B=[SH[0]+18,SH[1]-6],tb=T-.95;if(t<tb||t>T+.6)return;X.front.push(()=>{const g=ez(S01(t,tb,.5));if(t<T){const u=Math.pow(S01(t,T-.24,.24),1.7),bk=ez(S01(t,T-.55,.3))*(1-u),an=Math.atan2(A[1]-B[1],A[0]-B[0]),P=[A[0]+Math.cos(an)*26*bk,A[1]+Math.sin(an)*26*bk+Math.sin(X.T*3+i)*4*(1-u)],x=lp(P[0],B[0],u),y=lp(P[1],B[1],u);
        if(u>0)for(let j=1;j<5;j++){const q=Math.max(0,u-j*.09);c.save();c.globalAlpha=.3-.06*j;NS3.plume(c,lp(P[0],B[0],q),lp(P[1],B[1],q),an,1,{eye:0});c.restore()}
        c.save();c.globalAlpha=g;NS3.plume(c,x,y,lp(-1.3,an,ez(S01(t,tb+.3,.5))),1,{eye:ez(S01(t,T-.7,.3))});c.restore()}clash(c,t-T,[SH[0]+16,SH[1]-6]);NS3.eclabousse(c,SH[0]+16,SH[1]-6,t-T,16,280,11+i);if(t>T)plumeCassee(c,SH[0]+20,SH[1]-8,t-T,i)})},
  fauche(c,b,t,X){const T=b.t,A=b.from2||[566+108,118],s=S01(t,T-.19,.38),al=t<T+.2?1:1-S01(t,T+.2,.4),tb=T-.95;if(t<tb||al<=0)return;const g=ez(S01(t,tb,.5)),dn=Math.pow(S01(t,T-.62,.3),1.6),P0=ARC(0);crete(c,s,al,false);const dr=()=>{let x,y,a;if(t<T-.19){x=lp(A[0],P0[0],dn);y=lp(A[1],P0[1],dn);a=lp(-1.3,-1.05,dn)}else{const E=ARC(s);x=E[0];y=E[1]+2;a=-1.05-.5*Math.sin(s*Math.PI)}c.save();c.globalAlpha=g*al;c.translate(x,y);c.scale(1.3,1.3);NS3.plume(c,0,0,a,1,{eye:1});c.restore()};if(s<.5)dr();X.front.push(()=>{crete(c,s,al,true);if(s>=.5)dr();NS3.eclabousse(c,P0[0],P0[1],t-T+.32,12,200,31)})},
  /* copies géantes de la même page, en ronde autour du Veilleur */
  copie(c,b,t,X,sg){const fin=S01(t,sg.th+.15,.9),Q=TOUR3.copies(t,b).sort((p,q)=>p.z-q.z),bu=p=>sg.contre.k==='rate'?0:ez(S01(t,sg.contre.t+.25+p.j*.07,.35)),peint=dos=>{for(const p of Q)if(p.z<0===dos)TOUR3.copie(c,p,X,fin,bu(p))};
    X.back.push(()=>{ORB.ombre(c,VX+10,HY,150,.34*S01(t,b.from-.6,.6)*(1-S01(t,b.t,.3)));peint(true)});X.front.push(()=>peint(false))},
  /* il croque la lune lui-même : la bouchée se détache sous ses dents, les éclats tombent */
  lune(c,b,t,X){const e=t-b.t;if(e<0||e>1.5)return;const q=BITES[b.i],x=LM.x+LM.s*q[0],y=LM.y+LM.s*q[1];const M=LB.matiere,N=[];/* des morceaux de lune, de la même roche qu'elle, et la poudre claire qu'ils laissent */for(let i=0;i<12;i++){const a=M.H(i,b.i+31)*TAU,k=1-Math.exp(-e*3.2),z=M.H(i,b.i+32);N.push([x+Math.cos(a)*(20+70*z)*k,y+Math.sin(a)*(16+46*z)*k+60*e*e,(10+15*z)*(.4+.9*k)*Math.sin(Math.PI*Math.min(1,.2+e/1.5*.8)),i])}M.paquets(c,ROCLUNE.poudre,N,.78,.75*Math.min(1,(1.5-e)*2),2);LB.pierre.volee(c,x,y,e,{n:22,v:250,s:9,g:520,an:-.8,ouv:3.6,vie:1.4,seed:91+b.i},ROCLUNE);X.front.push(()=>{LB.pierre.volee(c,x+10,y+10,e,{n:7,v:150,s:19,g:480,an:-1,ouv:2.4,vie:1.4,seed:17+b.i},ROCLUNE);if(e<.3)hitRing(c,[x,y],e/.3,90,'236,246,252')})},
  aileron(c,b,t,X){const T=b.t,P0=ARC(0),s=S01(t,T-.25,.5),al=1-S01(t,T+.3,.35);X.books.push([B1[0],B1[1],104,ez(S01(t,T-2.1,.45))*(1-ez(S01(t,T+.1,.5)))]);X.front.push(()=>NS3.eclabousse(c,B1[0],B1[1]-4,t-(T-1.3),26,330,47));if(t<T-1.0||al<=0)return;
    const u=S01(t,T-1.0,.75),e=u*u*(1.6-.6*u);let x=lp(B1[0]-70,P0[0],e),y=lp(B1[1]-2,P0[1],e);if(t>T-.25){const E=ARC(s);x=E[0];y=E[1]}const sc=(.5+.42*ez(u*2))*(W_.adv?1.12:1)*al,fn=()=>{c.save();finCut(c,x+22,y-4,X.T,sc);c.restore()};
    crete(c,s,al,false,{h:16,ice:1});if(s<.5)fn();X.front.push(()=>{crete(c,s,al,true,{h:18,ice:1});if(s>=.5)fn();if(t>T-.25)spray(c,x,y,(t*3)%.5,7,(t*6|0)+3,120,HY+14)})},
  retour(c,b,t,X){const T=b.t,P0=mir(ARC(0)),s=S01(t,T-.25,.5),al=1-S01(t,T+.3,.35);if(t<T-.8||al<=0)return;const u=S01(t,T-.8,.55),e=u*u*(1.6-.6*u);let x=lp(MB+24,P0[0],e),y=lp(HY+4,P0[1],e);if(t>T-.25){const E=mir(ARC(s));x=E[0];y=E[1]}const fn=()=>{c.save();c.translate(x,0);c.scale(-1,1);c.translate(-x,0);finCut(c,x+22,y-4,X.T,.95*ez(u*2)*al);c.restore()};crete(c,s,al,false,{h:16,ice:1,mir:1});if(s<.5)fn();X.front.push(()=>{crete(c,s,al,true,{h:18,ice:1,mir:1});if(s>=.5)fn()})},
  surgit(c,b,t,X){const T=b.t;X.books.push([B2[0],B2[1],98,ez(S01(t,T-.85,.4))*(1-ez(S01(t,T+(b.keep||1.1),.5)))]);X.front.push(()=>{NS3.eclabousse(c,B2[0],B2[1]-6,t-(T-.3),30,380,43);mors(c,t-T)})},
  croc(c,b,t){},
  flanc(c,b,t,X){const T=b.t,p=ez(S01(t,b.from-P3T.appel.flanc,.5))*(1-S01(t,T-.03,.12)),fo=.55*Math.pow(Math.max(0,Math.min(t,T)-b.from),2),G=sPt(X.S,X.T,.55,.05);if(t>b.from-.5&&t<T+.4){const kd=porteC4(b,t>=T);X.front.push(()=>happeFlanc(c,b,t,T,G,kd))}if(p>0){X.front.push(()=>{/* aspiration : feuillets, lettres et givre entrent vraiment dans la gueule du flanc */
        for(let i=0;i<150;i++){const r=rn(i*31+7),x0=-30+r()*460,y0=70+r()*380,u=(((X.T+fo)*(.6+.35*r())+r())%1),e=Math.pow(u,1.5),an=(1-e)*1.1*(i%2?1:-1),dx=(x0-G[0])*(1-e),dy=(y0-G[1])*(1-e),x=G[0]+dx*Math.cos(an*.35)-dy*Math.sin(an*.35),y=G[1]+dx*Math.sin(an*.35)+dy*Math.cos(an*.35),a=p*Math.sin(Math.min(1,u*5)*Math.PI/2),s=lp(1.15,.12,e);c.globalAlpha=a;if(i%3===0)glyph(c,x,y,7*s+1,u*6,FROST(.9),i);else if(i%3===1)leaf(c,x,y,u*9+i,s,PAPER[i%4],true);else rim(c,[[x,y],[x-dx*.12,y-dy*.12]],FROST(.6),1.6*s+.4);c.globalAlpha=1}})}
    X.front.push(()=>{const e=t-T;if(e>0&&e<.5){hitRing(c,G,e/.5,130,'214,236,250');NS3.eclabousse(c,G[0],G[1],e,20,300,53)}})},
  larme(c,b,t,X){VTX4.p3(c,b,t,X,{morceau,star8,pearl,sPt,eclabousse:NS3.eclabousse,m:'encre'})},
  gicle(c,b,t,X){const T=b.t,O=[500,HY+6],m=sPt(X.S,X.T,.05,.4);X.front.push(()=>{const u=S01(t,T-.66,.16);if(u>0&&u<1)pearl(c,lp(m[0],O[0],u),lp(m[1],O[1]-8,u),14,X.T);NS3.eclabousse(c,O[0],O[1]-4,t-(T-.5),26,320,61)});const u=S01(t,T-.5,.5);ondeEncre(c,t<T?u:1+ (t-T),O,X)},
  livre(c,b,t,X){const T=b.t,i=b.i||0;if(t<T-1||t>T+.55)return;const up=ez(S01(t,T-1,.45)),st=Math.pow(S01(t,T-.22,.22),1.7),e=t-T,bx=lp(lp(560,512+i*10,up),SH[0]+146,st)+(e>0?90*ez(S01(e,.1,.5)):0),by=lp(lp(480,292-i*12,up),SH[1]-8,st)+(e>0?320*e*e:0),op=e<0?lp(.15+.75*ez(S01(t,T-.75,.45)),.05,Math.pow(S01(t,T-.08,.08),2)):.05+.5*e,m=sPt(X.S,X.T,.06,.6);
    X.front.push(()=>{if(e<0){const L=[];for(let j=0;j<=12;j++){const q=j/12;L.push([lp(m[0],bx,q),lp(m[1],by,q)+Math.sin(q*Math.PI)*22+Math.sin(q*12+X.T*9)*2])}c.save();c.globalAlpha=up;rim(c,L,FROST(.5),4);rim(c,L,'#071126',2.6);c.restore()}
      c.save();c.translate(bx,by);c.rotate(lp(-.25,0,st)+(e>0?e*1.8:0));c.translate(-bx,-by);jawBook(c,bx,by,op,.98,-1,(e<0?up:1-S01(e,.2,.22)),i);c.restore();mors(c,e)})},
  rase(c,b,t,X){const T=b.t,P0=ARC(0),s=S01(t,T-.22,.44),al=1-S01(t,T+.26,.4);if(t<T-1.1||al<=0)return;const u=S01(t,T-.85,.63),e=u*u;let x=lp(640,P0[0],e),y=lp(330,P0[1],ez(u*1.4));if(t>T-.22){const E=ARC(s);x=E[0];y=E[1]}crete(c,s,al,false,{h:17,ice:1});const fn=()=>{c.save();c.globalAlpha=al*S01(t,T-1.1,.3);skimBook(c,x,y-12,t*13,.86);c.restore()};if(s<.5)fn();X.front.push(()=>{crete(c,s,al,true,{h:19,ice:1});if(s>=.5)fn()})},
  mirF(c,b,t,X){const T=b.t,k=ez(S01(t,T-1.9,.4))*(1-ez(S01(t,T+.42,.3)));X.mir=k;X.front.push(()=>mors(c,t-T))},
  mirB(c,b,t,X){const T=b.t,k=ez(S01(t,T-1.1,.45))*(1-ez(S01(t,T+2,.35)));standPage(c,MB,k,X.T);X.front.push(()=>{c.save();c.translate(2*VX,0);c.scale(-1,1);mors(c,t-T);c.restore()})},
  mach(c,b,t,X){X.front.push(()=>mors(c,t-b.t))},
  queue(c,b,t,X){const T=b.t,s=S01(t,T-.14,.34),al=t>T-.14?1-S01(t,T+.25,.45):0;crete(c,s,al,false,{h:30,ice:1});X.front.push(()=>{crete(c,s,al,true,{h:34,ice:1});NS3.eclabousse(c,VX+40,HY+4,t-T,16,260,71)})},
  tempete(c,b,t,X){TOUR3.tempete(c,b,t,X,gueule2(X.S,X.T))},
  etoile(c,b,t,X){VTX4.p3(c,b,t,X,{morceau,star8,pearl,sPt,eclabousse:NS3.eclabousse,m:'etoile'})},
  /* souvenirs : on ne fait rien, la lanterne les boit. Le trait se dévide en fil d'or jusqu'à la flamme, sans boule ni vortex */
  souv(c,b,t,X){const T=b.t,t0=T-2.2;if(t<t0-.5)return;const k=ez(S01(t,t0,2.1)),g=ez(S01(t,t0-.5,.7)),Q=[VX+142,HY-118],x=lp(600,Q[0],k)+Math.sin(X.T*1.1)*4,y=lp(378,Q[1],k)-Math.sin(k*Math.PI)*46;
    X.books.push([600,412,74,ez(S01(t,t0-.7,.4))*(1-ez(S01(t,t0+.9,.4)))]);X.front.push(()=>bu(c,b.im,x,y,(26+24*k)*g,g,t-T,X))},
  souvTap(c,b,t,X){const T=b.t,t0=T-2.6;if(t<t0-.5)return;const g=ez(S01(t,t0-.5,.7)),k=ez(S01(t,t0,1.7))*.86+.14*S01(t,T-.9,.9),e=t-T;X.books.push([600,412,74,ez(S01(t,t0-.7,.4))*(1-ez(S01(t,t0+.9,.4)))]);X.front.push(()=>{const B=[SH[0]+52,SH[1]-10];
      if(e<0){souvenir(c,b.im,lp(600,B[0],k),lp(378,B[1],k)-Math.sin(k*Math.PI)*60,(26+28*k)*g,Math.sin(X.T*.8)*.08,g,X.T);return}
      const m=X.S?sPt(X.S,X.T,.07,.95):[X.R.x+30,X.R.y-70],u=S01(e,.05,.93),q=u,x=lp(B[0],m[0],q),y=lp(B[1],m[1],q)-Math.sin(q*Math.PI)*46;if(u<1){for(let j=3;j>0;j--){const p=Math.max(0,q-j*.05);souvenir(c,b.im,lp(B[0],m[0],p),lp(B[1],m[1],p)-Math.sin(p*Math.PI)*46,50-20*p,-p*7,.16,X.T,{w:1.2})}souvenir(c,b.im,x,y,54*(1-.42*q),-q*7,1,X.T,{white:1})}
      clash(c,e,[SH[0]+16,SH[1]-6]);hitRing(c,[SH[0]+10,SH[1]],e/.4,70,'214,236,250');const h=e-1.0;if(h>0&&h<1.2){const G=X.S?sPt(X.S,X.T,.55,0):[m[0]+60,m[1]+30],mm=[lp(m[0],G[0],ez(h/.7)),lp(m[1],G[1],ez(h/.7))];if(h<.7)star8(c,mm[0],mm[1],13,X.T*5,.9);else for(let j=0;j<2;j++)hitRing(c,G,(h-.7-j*.12)/.4,120,'214,236,250')}})},
  /* souvenir arraché : la page touchée blanchit au dernier coup bloqué, un dessin s'en détache */
  arrache(c,b,t,X){const T=b.t,t0=b.hit,e=t-t0;if(e<0)return;const w=ez(S01(e,.05,.4)),P=[SH[0]+92,SH[1]-34],k=ez(S01(e,.7,T-t0-.8)),x=lp(P[0],VX+142,k)+30*Math.sin(k*Math.PI),y=lp(P[1],HY-118,k)-26*Math.sin(k*Math.PI);
    X.front.push(()=>{const pa=1-S01(e,1.1,.5);if(pa>0){c.save();c.globalAlpha=pa*S01(e,0,.1);c.translate(P[0]+16*e,P[1]+40*S01(e,1,1)*e);c.rotate(.12+.1*Math.sin(X.T*2));const q=PP([[-44,-52],[38,-58],[46,44],[-6,40],[-20,54],[-40,46]]);c.fillStyle=K4.T('papier',lp(.66,.98,w));c.fill(q);K4.poly(c,[[-44,-52],[-6,-55],[-18,53],[-40,46]],K4.T('papier',lp(.86,1,w)));K4.poly(c,[[46,44],[18,41],[43,14]],K4.T('papier',.5));c.fillStyle='rgba(12,30,64,'+(.7*(1-w))+')';for(let i=0;i<7;i++)c.fillRect(-28,-40+i*12,54-((i*5)%3)*9,2.2);K4.brise(c,[[-44,-52],[38,-58],[46,44]],'#ffffff',2);c.restore()}
      if(e>.35)bu(c,b.im,x,y,lp(30,50,k),S01(e,.35,.4),t-T,X)})},
  /* rages : tenues */
  chute(c,b,t,X){const f=b.from,T=b.t;if(t<f-.3||t>T+1)return;X.front.push(()=>{for(let i=0;i<26;i++){const t1=f+.05+i*(T-f-.15)/26,x=VX-130+((i*83)%270),R=136,dx=x-VX,yb=HY-Math.sqrt(Math.max(0,R*R-dx*dx)),d=t-(t1-.4),e=t-t1;if(d<0)continue;if(e<0)gros(c,x+(1-d/.4)*20,lp(-60,yb,Math.pow(d/.4,1.5)),i+d*5,i);else if(e<.8){const s=dx<0?-1:1;gros(c,x+s*150*e,yb-90*e+420*e*e,i+2+e*8*s,i,1-S01(e,.5,.3));if(e<.18)clash(c,e,[x,yb])}}})},
  /* la crête se défait au-dessus de lui : les feuillets s'abattent en nappe et glissent sur le dôme */
  vague(c,b,t,X){const f=b.from,T=b.t;if(t<f-.3||t>T+.9)return;const kd=porteC4(b,t>=T);X.front.push(()=>{for(let i=0;i<110;i++){const h=q=>{const v=Math.sin(i*q)*43758.5;return v-Math.floor(v)},t1=f+.1+h(12.99)*(T-f),x=VX-150+h(78.23)*330,R=lp(30,138,kd),dx=x-VX-6,yb=Math.abs(dx)<R?HY-Math.sqrt(R*R-dx*dx)*lp(2.7,1,kd):HY-4,d=t-(t1-.55),e=t-t1;if(d<0||e>.75)continue;c.save();if(e<0){const u=d/.55;c.globalAlpha=Math.min(1,u*4);leaf(c,x+(1-u)*120,lp(70,yb,u*u),i+u*5,1.7,PAPER[i%4],true)}else{const g=dx<0?-1:1;c.globalAlpha=1-S01(e,.35,.4);leaf(c,x+g*190*e,Math.min(HY+6,yb-40*e+420*e*e),i+5+e*7*g,1.6,PAPER[i%4],true)}c.restore()}})},presse(c,b,t,X){}
};
/* le courant que le flanc avale : feuillets et filets de givre arrivent de derrière le Veilleur, passent par-dessus le dôme et finissent dans la plaie (LB.flot, pris à rebours). Sans dôme, ils le traversent */
const FLH=LB.flot(VX+6,HY,LB.DOME_FX.r,[.34,.4,.36]),happeFlanc=(c,b,t,T,G,kd)=>{const S0=[G[0],G[1]],D=FLH.fin,at=(i,a,l,ep)=>FLH.chemin(S0,l,ep,D-a,kd),fin=T+.05;
  for(let i=0;i<16;i++){const r=(n=>()=>FEU4.HZ(i,n++))(41),l=r(),ep=66,pe=.62+.3*r(),t0=b.from-.62+pe*r(),n=Math.floor((t-t0)/pe);for(const m of[n-1,n]){if(m<0)continue;const de=t0+m*pe;if(de>fin-.5)continue;const h=t-de,q=.3,P=[];for(let j=0;j<=14;j++){const a=h-q*(1-j/14);if(a<0||a>D)continue;const p=at(i,a,l,ep);P.push([p[0],p[1],(1.2+3.4*r())*Math.sin(Math.PI*j/14)*Math.min(1,(D-a)*4)])}if(P.length>3){c.globalAlpha=.75;FLH.lame(c,P,1.5,FROST(.5));FLH.lame(c,P,.7,FROST(.95));c.globalAlpha=1}}}
  for(let i=0;i<64;i++){const r=(n=>()=>FEU4.HZ(i,n++))(51),l=r(),ep=88,de=b.from-.62+(T-b.from+.2)*(i+r())/64,a=(t-de)*(.9+.2*r());if(a<=0||a>=D)continue;const p=at(i,a,l,ep),s=(1.05+.75*r())*Math.min(1,a*8)*(.2+.8*Math.min(1,(D-a)*3));leaf(c,p[0],p[1],a*8+i,s,PAPER[i%4],true)}};
/* le souvenir bu : e depuis le contact */
function bu(c,im,x,y,s,al,e,X){const L=[X.wo.lx,X.wo.ly],p=S01(e,0,.85);if(e<.85)souvenir(c,im,x,y,s,Math.sin(X.T*.8)*.08*(1-p),al,X.T,{pull:p,to:L,gk:e>0?ez(p*1.8):0});
  if(e>.25&&e<1.35){const q=(e-.25)/1.1;star8g(c,L[0],L[1],(26+44*Math.sin(q*Math.PI))*(1-q*q),X.T,1-q*q);hitRing(c,L,(e-.75)/.55,100,'255,226,150');for(let i=0;i<12;i++){const u=cl((e-.7-i*.012)/.6);if(u<=0||u>=1)continue;const a=i*.524+u*1.4,r=16+74*eo(u);glyph(c,L[0]+Math.cos(a)*r,L[1]+Math.sin(a)*r*.9,5*(1-.4*u),a,i%3?'rgba(255,226,150,'+(1-u)+')':'rgba(255,251,234,'+(1-u)+')',i)}}}
/* place des copies pendues en arc au fond de la salle */
const copieP=(j,t)=>[70+j*56,92+((j*5)%3)*24+Math.sin(j/8*Math.PI)*-26+Math.sin(t*1.3+j)*4];
/* choc d'une morsure sur la garde */
function mors(c,e){clash(c,e,[SH[0]+18,SH[1]-6]);chips(c,SH[0]+20,SH[1]-8,e,{n:14,v:270,s:8,seed:11,a0:-1.9,da:2.6,floor:HY+10});if(e>0&&e<.3)hitRing(c,[SH[0]+16,SH[1]-6],e/.3,64,'214,236,250')}
function plumeCassee(c,x,y,e,i){if(e>.6)return;for(const d of [0,1]){c.save();c.beginPath();c.translate(x+(d?90:30)*e+20*d,y-120*e*(d?1:.6)+460*e*e);c.rotate(-.5+e*(d?7:-6));c.globalAlpha=1-S01(e,.35,.25);c.beginPath();d?c.rect(50,-60,80,120):c.rect(-10,-60,60,120);c.clip();quill(c,0,0,0,1,{eye:0});c.restore()}}
const SKY=[[150,84,30],[404,60,38],[560,112,24],[880,80,34],[700,66,20],[902,230,22],[276,112,15],[42,150,15]];
const DRESS={
  copie:{back(c,t,T,sg){const k=ez(S01(t,.4,1.2))*(1-S01(t,sg.contre.t-.35,.5));murmur(c,T,k);pal(c,.36*k);
      if(k>0){const r=rn(31);for(let i=0;i<54;i++){const ph=r(),x0=100+r()*760,y0=80+r()*230,u=(T*.22+ph)%1,e=u*u;glyph(c,lp(x0,600,e)+Math.sin(u*8+i)*9*(1-e),lp(y0,320,e),6.5*(1-.5*e),u*3,'rgba(206,231,241,'+(.75*k*Math.sin(u*Math.PI))+')',i)}}}},
  biblio:{dark:.25,back(c,t,T,sg){const k=ez(S01(t,.3,1.1))*(1-ez(S01(t,sg.th+.2,1))),pour=1-S01(t,sg.beats[0].t-.1,.5);if(k<=0)return;/* les rayonnages se renversent au-dessus de lui et versent leurs livres */
      [[60,0,.95],[230,1,1.12],[420,2,1.0],[590,3,1.12],[790,4,1.0]].forEach(([x,i,s])=>{if(CF4.bib())return;const kk=ez(cl(k*1.7-i*.14));c.save();c.translate(x+60,lp(-170,62+((i*29)%34),kk)+Math.sin(T*.8+i)*4);c.rotate(Math.PI+(1-kk)*1.2*(i%2?1:-1)+Math.sin(T*.6+i)*.05);c.scale(s,s);c.translate(-70,-104);c.drawImage(V4.Q.bris[0],-20,-20,190,230);c.restore();
        for(let j=0;j<4&&pour>0;j++){const u=(T*.75+j*.27+i*.13)%1,xx=x+30+((j*37+i*11)%70),yy=130+u*u*330;if(yy<404)gros(c,xx,yy,u*7+j,i+j,k*pour*Math.min(1,u*5))}});}},
  maree:{back(c,t,T,sg){/* la mer de feuillets se dresse en vague ; le requin nage dedans */},wave:1},
  ventre:{dark:.62,back(){}},
  nuit:{dark:.8,back(c,t,T,sg){const e=1-S01(t,sg.th,.18);SKY.forEach((q,i)=>{const ti=i<2?.5+i*.4:(sg.beats[Math.min(sg.beats.length-1,i-2)].t-.7);const bl=((T*.31+i*.37)%1)<.05?.1:1;ciel(c,q[0],q[1]+20,q[2]*1.35,ez(S01(t,ti,.45))*e*bl,T)})}},
  ult2:{dark:.12,back(){}},
  ult3:{dark:.35,back(c,t,T,sg){}}
};
/* aileron brisé (contre final) : la plume casse en vraies pièces : pointe, barbes, hampe, œil */
const FPIECES=[[[[.34,-1.2],[1.1,-1.2],[1.1,-.72],[.62,-.66],[.42,-.74],[.2,-.66]],150,-300,3.2],[[[.2,-.66],[.42,-.74],[.62,-.66],[1.1,-.72],[1.1,-.34],[.58,-.4],[.36,-.3],[.05,-.36]],70,-210,-2.4],[[[.05,-.36],[.36,-.3],[.58,-.4],[1.1,-.34],[1.1,.4],[.5,.4],[.44,-.02]],210,-150,2.2],[[[-.2,-.36],[.05,-.36],[.36,-.3],[.44,-.02],[.5,.4],[-.2,.4]],-90,-190,-2.8]];
function finBreak0(e,glow){return(c,L,H)=>{for(const [P,vx,vy,w] of FPIECES){c.save();if(e>0){c.translate(vx*e,vy*e+520*e*e);c.translate(.5*L,-.4*H);c.rotate(w*e);c.translate(-.5*L,.4*H);c.globalAlpha=1-S01(e,1.5,.5)}const pa=PP(P.map(q=>[q[0]*L,q[1]*H]));c.save();c.clip(pa);if(e>0)c.clip(PP(VANE.map(([u,v])=>[u*L,v*H])));vane(c,L,H,{deep:e>0?0:40,eye:e>0?0:1});if(glow>0){c.globalAlpha*=glow;c.globalCompositeOperation='source-atop';c.restore();c.save();c.clip(pa);const f=PP(VANE.map(([u,v])=>[u*L,v*H]));c.clip(f);c.fillStyle='rgba(255,196,96,'+.42*glow+')';c.fillRect(-L,-2*H,4*L,4*H)}c.restore();if(glow>.3||e>0){const f=PP(VANE.map(([u,v])=>[u*L,v*H]));c.save();c.clip(f);c.strokeStyle='rgba(255,251,234,'+Math.min(1,glow+.4)+')';c.lineWidth=2.6;c.stroke(pa);c.restore()}c.restore()}}}
GC4.lie({W_,sPt,chips,spray,V4});
/* le ponton : entier, bout arraché (dernier contre avant la lune), brisé en deux (sa mort) ; NV.pe : secondes depuis la cassure */
function ponton(sg,t){const G=S.g3,C=sg.contre,K=GC4_T.ponton;NV.pont=0;NV.pe=99;
  if(sg.draw===FIN3.scene){const e=t-K.brise;NV.pont=e<0?1:2;if(e>=0)NV.pe=e}
  else if(sg.draw===SC5.lune){NV.pont=1;NV.pe=t+sg.casse}
  else if(G.part===3)NV.pont=1;
  else if(C&&C.k==='eclat'&&t>=C.t+K.bout){NV.pont=1;NV.pe=t-C.t-K.bout}}
function world0(sg){wReset();if(sg.w==='adv'){W_.adv=1;W_.moon=0;W_.dark=.22}}
/* quel contre porté par l'esprit, depuis quand : le tour en cours, sinon celui qui finit de s'effacer (S.g3.cf) ; sa mort continue le dernier coup */
CF4.QUEL.p3=T=>{const G=S.g3,sg=G.sg,t=T-G.t0;if(!sg)return null;if(sg.draw)return sg.draw===FIN3.scene?['fin',CF4.finTH+t]:null;
  const C=sg.contre;if(C&&C.k!=='rate'&&t>C.t){const k=C.k==='eclat'?'lune':C.k==='fin'?'fin':sg.rage&&CF4_T.rage[sg.script];if(k)return[k,t-C.t]}
  return G.cf&&!G.passage&&T-G.cf.t0<CF4_T.fin.blanc+CF4_T.efface?[G.cf.k,T-G.cf.t0]:null};
function render(c,sg,t,T){CF4.maj(T);const C=sg.contre;
  /* le dernier coup : tout ce qui suit lit le temps ralenti */if(C&&C.k==='fin'&&t>C.t){const q=sg.lent||(sg.lent=Object.create(sg));q.th=vth(sg);return peintTour(c,q,C.t+CF4.finU(t-C.t),T)}
  peintTour(c,sg,t,T)}
/* un raté fait tomber la page tout de suite : ses gestes sont recalculés, sa main sautait à la nouvelle pose. L'écart fond (LB.lie), la page tombe à la même heure */
const LI3={m:{},duree:.14,rep:{x:0,y:0,qa:0,sl:0,l:0,q:0,n:0}},LIE3=(c,sg,p,T)=>c.canvas.isConnected?LB.lie(LI3.m,p,S.g3.t0+'/'+sg.beats.reduce((n,b)=>n+(b.from!=null),0),T,LI3.rep,LI3.duree):p;
function peintTour(c,sg,t,T){TTG=T;BLT=t;
  world(sg);GC4.pose3(sg,t);ponton(sg,t);SCN4.suis(sg.w,sg.walk?'e3':null,t,T);if(sg.draw){sg.draw(c,t,T);return}
  const arch=sg.w==='arch',R=sg.script?DRESS[sg.script]:null,Th=sg.th,C=sg.contre,touche=C&&C.k!=='rate',fixe=LB.motion.reduced(),F4=arch?null:CF4[CF4.k],bl4=F4&&CF4.k.startsWith('blanc'),fin4=F4&&CF4.k==='fin';
  let dk=0;if(R&&R.dark){dk=R.dark*ez(S01(t,.3,1.2))*(1-ez(S01(t,Th+.5,1.2)));W_.dark=Math.max(W_.dark,dk)}
  if(sg.script==='ult2'){W_.bites=sg.beats.reduce((s,b)=>s+(b.k==='lune'?S01(t,b.t-.02,.07):0),0);W_.crack=touche?ez(S01(t,Th,.5)):0;W_.mr=0;if(touche&&t>Th)W_.mx=LM.x+Math.sin(T*50)*2.5*(1-S01(t,Th+1,1))}
  const Rq=arch?null:sampleS(sg.keys,t,T),H=arch?LIE3(c,sg,GE3.pose(sg,t,T),T):null,v=vState(sg,t);W_.vx=v.opt.dx||0;W_.vy=(v.opt.dy||0)-(v.opt.saut?v.opt.saut.y:0);W_.td=null;if(Rq){NV.vie(Rq,sg,t,T);GC4.requin(Rq,sg,t,()=>NV.encaisse(Rq,sg,t));if(F4&&F4.charge)F4.charge(Rq,CF4.u)}VTX4.secoue(Rq,sg,t);
  /* caméra et secousses ; le premier plan suit la caméra, plus vite que le décor (LUX.premier) */
  let sh=0;for(const b of sg.beats){const g=GEST[b.k];if(t>b.t&&g!=='relache'&&g!=='rien')sh=Math.max(sh,(g==='tenir'?7:3.4)*(1-S01(t,b.t,.3)))}if(touche)sh=Math.max(sh,LB.impact.shake(t-Th,/foudre|eclat|fin/.test(C.k)?1.4:1));
  if(fixe)sh=0;else sh=Math.max(sh,NV.sec(sg,t),GC4.on?GC4.sec(GC4.k,GC4.u):0);
  c.save();if(!SCN4.cam(c)){TF.cam(c,430,300,fixe);if(!arch)NV.cam(c,sg,t,T)}if(!fixe)sh+=S.shake*.35;if(sh>0&&LB.access.get('shake'))c.translate(Math.sin(T*91)*sh,Math.cos(T*73)*sh*.6);
  if(arch)roomBack(c,T);else{voidBack(c,T);NV.fond(c,sg,t,T,Rq);if(GC4.on)GC4[GC4.k].astre(c,GC4.u,T)}
  if(R&&R.back)R.back(c,t,T,sg);
  if(sg.script==='ult3'){const p=sg.beats.reduce((s,b)=>s+ez(S01(t,b.t-.1,.35)),0)/sg.beats.length,o=1-ez(S01(t,Th+.05,.7));couvercle(c,(.16*ez(S01(t,.3,1.2))+.84*p)*o,T,touche&&t>Th);/* le ciel de papier se dore avec lui, plaie après plaie */const or=CF4.finOr();if(or>0&&t<=Th){c.save();c.globalAlpha*=or;couvercle(c,(.16*ez(S01(t,.3,1.2))+.84*p)*o,T,true);c.restore()}}
  if(bl4||fin4)F4.derriere(c,CF4.u);
  const X={T,S:Rq,R:H,wo:{lx:VX+60,ly:HY-140},back:[],front:[],books:[],mir:0},wo=X.wo;if(v.flip===1&&!v.opt.dx){const up=v.pose==='idle'?0:v.pose==='raise'?v.k*26:26;wo.ly-=up}
  const wave=R&&R.wave;
  if(Rq&&(Rq.beh||wave)&&!wave){drawShark(c,Rq,T);remous(c,Rq,T)}
  if(wave)vagueLame(c,t,T,sg);if(Rq&&Rq.beh&&wave)drawShark(c,Rq,T);
  if(fin4)F4.mer(c);
  if(!arch){isle4(c,T);snow(c,T,.35)}
  for(const b of sg.beats)ARMS.sign(c,b,t,sg);
  /* sorts : ce qui passe derrière le Veilleur se dessine ici ou, s'il passe devant le boss, s'empile dans back ; le reste dans front */
  if(arch){SCN4.dos(c);if(sg.walk)SCN4.eclaire(c,z=>ENT3.scribe(z,t,T));else{const o3={hand:[H.x,H.y],qa:H.qa,slump:H.sl,warm:1,vein:1,eye:sg.eye?sg.eye(t):1,quill:!sg.beats.some(b=>b.k==='plume'&&t>b.t-.18&&t<b.t+.52)};SCN4.eclaire(c,z=>{pupitre(z,1);GE3.dessine(z,T,H,o3)});GE3.souffle(c,T,H,()=>breath(c,T,true));GE3.effets(c,sg,t)}}
  for(const b of sg.beats)if(ARMS[b.k]){const F=X.front;X.front=[];RATE=b.res==='rate';ARMS[b.k](c,b,t,X,sg);RATE=false;const N=X.front,r=b.res==='rate';X.front=F;if(N.length)F.push(()=>{RATE=r;for(const f of N)f();RATE=false})}
  if(Rq){for(const q of X.books){flatBook(c,q[0],q[1],q[2],q[3],T,false)}
    if(X.mir>0&&!(Rq.clipL===MF))standPage(c,MF,X.mir,T);if(X.mir>0&&Rq.clipL===MF)standPage(c,MF,X.mir,T);
    if(!Rq.beh){if(sg.script==='ventre')rayons(c,Rq,T,ez(S01(t,.6,1))*(1-S01(t,Th,.3)));if(C&&C.k==='fin'){Rq.fin=0;Rq.finFx=finBreak(t-Th,ez(S01(t,C.t+.7,Th-C.t-.75)))}if(touche&&C.k==='couture'&&t>C.t)Rq.cou=NS3.cousu(S01(t,C.t,Th-C.t),t-Th);NV.derriere(c,sg,t);const nu=g=>NV.dessine(g,Rq,T);if(fin4&&GC4.on)F4.eau(c,CF4.u,()=>GC4.fin.corps(c,nu,GC4.u,Rq,T));else if(GC4.on)GC4[GC4.k].corps(c,nu,GC4.u,Rq,T);else if(bl4&&F4.corps_)F4.corps_(c,nu,CF4.u);else nu(c)}
    BLW.scene(c,sg,t,T);
    for(const q of X.books)flatBook(c,q[0],q[1],q[2],q[3],T,true)}
  for(const f of X.back)f();const feu=touche&&C.k==='brasier'&&t>C.t;if(feu)TOUR3.brasier(c,S01(t,C.t,Th-C.t),t-Th,T,sPt(Rq,T,.45,0),true);
  /* ombre et Veilleur */
  c.fillStyle='rgba(4,10,24,.38)';c.beginPath();c.ellipse(VX+(v.opt.dx||0),HY+1,30*(1+(v.opt.dy||0)/200),5,0,0,TAU);c.fill();
  c.save();if(v.flip!==1){const f=Math.abs(v.flip)<.15?.15*Math.sign(v.flip||1):v.flip;c.translate(VX,0);c.scale(f,1);c.translate(-VX,0)}
  if(gt-S.g3.touche<.7)blesse(c,gt-S.g3.touche,true);
  const w2=LB.drawWatcher(c,VX,HY,v.pose,T,Object.assign({id:1,k:v.k},v.opt));if(w2&&w2.lx!=null&&v.flip===1){wo.lx=w2.lx;wo.ly=w2.ly}
  if(v.blockT>0){c.save();c.globalAlpha*=v.blockA;LB.drawBlock(c,VX,HY,v.blockT,.9);c.restore()}c.restore();
  domeC4(c,VX,HY,v.dome,T);
  for(const f of X.front)f();if(sg.walk)ENT3.devant(c,t,T);
  if(Rq)for(const b of sg.beats)if(b.k==='croc'){RATE=b.res==='rate';mors(c,t-b.t);RATE=false}
  if(gt-S.g3.touche<.7)blesse(c,gt-S.g3.touche);
  /* contres */
  if(touche&&t>C.t){const u=S01(t,C.t,Th-C.t),e=t-Th,k=C.k,bd=Rq&&sPt(Rq,T,.45,0);
    if(k==='meche')NS3.meche(c,u,e,T);if(k==='oiseau')NS3.oiseau(c,u,e,T);if(k==='rature')NS3.rature(c,u,e,T,wo);if(k==='delie')NS3.delie(c,u,e,T,wo,[H.x,H.y],t);
    if(k==='colonne')NS3.colonne(c,u,e,T,B2[0],B2[1],e<0?sPt(Rq,T,.42,.7):[540,266]);if(k==='couture')NS3.couture(c,u,e,T,Rq,wo);if(k==='comete')NS3.comete(c,u,e,T,wo,e<0?sPt(Rq,T,.1,-.3):[446,176]);if(k==='livre')cLivre(c,u,e,T,bd);
    if(k==='pages')NS3.pages(c,u,e,T,bd,wo);if(k==='hamecon')NS3.hamecon(c,u,e,T,gueule2(Rq,T),wo);if(feu)TOUR3.brasier(c,u,e,T,bd,false);if(k==='const')NS3.constell(c,u,e,T,bd,wo);
    if(GC4.on)GC4[GC4.k].devant(c,GC4.u,T,[wo.lx,wo.ly],Rq)}
  if(bl4&&Rq){const a=CF4.o.fondu(CF4.u,CF4_T.fin.blanc);if(a>0){c.save();c.globalAlpha*=a;F4.devant(c,CF4.u,[wo.lx,wo.ly],o=>sPt(Rq,T,...o.b),T);c.restore()}}
  LB.parfait.draw(c);SCN4.dev(c);TF.braises(c);const vol=arch?0:NV.devant(c,sg,t,T,Rq);
  c.restore();
  if(arch)roomFront(c,T);else{voidFront(c,T);NV.bas(c,sg);if(vol>0)NV.vol(c,T,Math.min(1,vol),-560,90,16,3)}
  vign4(c,.5+.12*(dk>0?1:0));LB.fx.touche(c,gt-S.g3.touche);
}
/* bout de la mâchoire du bas, où l'hameçon se plante */
function gueule2(S,T){const H=sPt(S,T,.2,0),s=SC(),j=S.jaw*.62,ca=Math.cos(S.a),sa=Math.sin(S.a),x=(-70*Math.cos(j)-5*Math.sin(j))*s,y=(28+70*Math.sin(j)-5*Math.cos(j))*s;return[H[0]+(x*ca-y*sa)*S.fl,H[1]+x*sa+y*ca]}
const LU={dive:[.6,1.9],fall:[1.6,3.1],circle:[3.2,5.4],jaws:[5.5,6.7,7.08],eyes:[8.4,10.0],belly:[9.8,11.0],fill:[10.2,12.2],roar:[11.6,13.2],len:15.5};
const fig=o=>{o.beats=o.beats||[];if(o.contre)o.th=o.contre.t+K.hit[o.contre.k];const m=o.w;W_.adv=m==='adv'?1:0;if(!o.draw&&m!=='arch')o.keys=track(o);W_.adv=0;return o};
const A_='arch';
const seg=(w,beats,ck,o)=>{const e=pose(beats),d=beats[beats.length-1],Tc=(!d||SEUL.test(d.k)?e:Math.max(d.t+.4,e-P3T.serre))+K.lag;return fig(Object.assign({},{w,beats,contre:ck?{k:ck,t:Tc}:null,len:ck?Tc+K.hit[ck]+2.1:e+.9},o||{}))};
const trSeg=()=>({w:A_,beats:[],len:PL_T.tr.d-1.1,draw:(c,t,T)=>{SC5.naissance(c,t,T)}});
/* ---------- ce que la logique demande ---------- */
/* série perdue : plus de contre, la figure va au bout */
function perdu(sg,suite){if(!sg.contre||sg.contre.k==='rate')return;const Tc=sg.contre.t,d=sg.beats[sg.beats.length-1],fin=Math.max(d.t+TAIL[d.k],d.t+suite,d.t+(TAIL[sg.entier]||0));sg.contre={k:'rate',t:Tc};sg.th=Tc+.1;sg.len=fin;sg.gain=null;refait(sg)}
const refait=sg=>{W_.adv=sg.w==='adv'?1:0;if(sg.w!=='arch')sg.keys=track(sg)};
/* souvenir renvoyé : il part de la garde à cet instant, le reste de la figure se décale d'autant */
function renvoie(sg,b,t){const d=t-b.t+TAIL.souvTap-TAIL.souv,L=sg.beats;for(const q of L.slice(L.indexOf(b)+1)){q.t+=d;if(q.from!=null)q.from+=d}b.k='souvTap';b.t=t;if(sg.contre){sg.contre.t+=d;sg.th+=d}sg.len+=d;refait(sg)}
/* pose où le requin se trouve à la fin d'un tour : le suivant en part */
function depart(sg,t,T){if(!sg.keys||sg.w==='arch')return null;W_.adv=sg.w==='adv'?1:0;const q=sampleS(sg.keys,t,T);if(q.beh||q.clipY!=null||q.clipL!=null||q.clipR!=null||q.fl<.99)return null;return{X:q.X-Math.sin(T*.7)*2,Y:q.Y-Math.sin(T*.9)*5,a:q.a-Math.sin(T*.5)*.02,jaw:q.jaw-.05*Math.sin(T*2.3),bite:0,gash:q.gash,tear:0,fl:1,eyesK:q.eyesK}}
const cible=sg=>sg.w==='arch'?[RS.x+90,RS.y-60]:[560,220],oeil=t=>ez(S01(t,0,.5));
const LOTS={salle:[A4.Q,SC4.Q,S5.Q],sorts:[S3],requin:[S3,GB4.Q,V4.Q,TR.Q,PAP]};
/* cuit une pièce du lot et rend vrai, tant qu'il en manque */
const prepare=k=>LOTS[k].some(q=>q.prepare()),vide=k=>LOTS[k].forEach(q=>q.vide());
/* la salle et le Scribe seuls, pour les films : cuire (une pièce par appel, vrai tant qu'il en reste), fond et devant du décor, pupitre, Scribe (options de 43), buée, place de sa lanterne */
const SALLE={prepare:avecScribe=>(avecScribe?[A4.Q,SC4.Q,S5.Q]:[A4.Q,SC4.Q]).some(q=>q.prepare()),fond:(c,T,o)=>{wReset();Object.assign(W_,o);roomBack(c,T);if(NV.mot)SC5.trace(c);if(o){W_.vx=0;W_.lan=null}},devant:roomFront,pupitre,scribe:(c,T,o)=>{if(NV.mot){SC5.nom(c,9,T);o=Object.assign({},o,{hand:SC5.mainNom(9)})}scribe(c,T,o)},buee:breath,lanterne:S5.LAN,vide(){for(const q of [A4.Q,SC4.Q,S5.Q])q.vide()}};
