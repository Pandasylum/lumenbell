/* ===== Planche C4 · P3 · sorts, rages, ultimes, transitions =====
   Toutes les durées (secondes de planche) sont dans K, les figures et les tables LU, ULT3 : à caler au code sur les planchers du C1. */
const K={sign:{tap:.9,saut:.95,tenir:1.05},block:[.12,.4],jump:[.22,.4,84],hold:.9,lag:.12,stop:.09,
  hit:{meche:.75,oiseau:1.25,rature:.85,colonne:.8,couture:1.25,comete:.9,livre:1.15,pages:1.0,hamecon:.8,brasier:1.1,const:1.25,delie:1.6,foudre:1.5,eclat:1.5,fin:1.7},cam:{z:.05,att:.05}};
const GEST={fouet:'saut',plume:'tap',feuillet:'tenir',dard:'tap',fauche:'saut',aileron:'saut',surgit:'tap',croc:'tap',flanc:'tenir',larme:'relache',gicle:'saut',livre:'tap',rase:'saut',
  mirF:'tap',mirB:'tap',retour:'saut',mach:'tap',queue:'saut',tempete:'tenir',etoile:'relache',souv:'rien',souvTap:'tap',lune:'libre',copie:'tenir',chute:'tenir',vague:'tenir',presse:'tenir',arrache:'rien'};
const GLAB={tap:'Bloquer',saut:'Sauter',tenir:'Tenir',relache:'Relâcher',rien:'Ne rien faire'};
const B1=[620,416],B2=[474,416],MF=440,MB=64;
/* un seul élément à l'écran : LEAD, ce que le coup montre avant de frapper ; TAIL, ce qu'il laisse après. Le coup suivant commence quand le précédent a fini. */
const LEAD={fouet:.95,plume:.9,feuillet:1.6,dard:.95,fauche:.95,aileron:2.25,surgit:.9,croc:.95,flanc:1.9,larme:2.6,gicle:1.35,livre:1,rase:1.1,mirF:1.9,mirB:1.15,retour:.9,mach:.95,queue:1,tempete:2,etoile:2.7,souv:2.9,souvTap:2.9,arrache:2.3,lune:1.2,copie:3.2,chute:3.1,vague:2.3};
const TAIL={fouet:.6,plume:.5,feuillet:.95,dard:.5,fauche:.6,aileron:1.3,surgit:.95,croc:.5,flanc:.5,larme:.75,gicle:.5,livre:.5,rase:.55,mirF:.55,mirB:.6,retour:1.3,mach:.42,queue:.7,tempete:.8,etoile:.75,souv:1.35,souvTap:2.2,arrache:1.35,lune:1,copie:.5,chute:.8,vague:.8};
const tail=(k,n)=>k==='aileron'&&n==='surgit'?.55:TAIL[k];
function pose(beats){let e=.7;beats.forEach((b,i)=>{const T=+(e+LEAD[b.k]).toFixed(2);if(b.from!=null)b.from+=T-b.t;if(b.k==='arrache')b.hit=beats[i-1].t;b.t=T;e=T+tail(b.k,(beats[i+1]||{}).k)});return e}

/* ---------- pistes de pose ---------- */
const HOV=()=>({X:W_.adv>0?650:632,Y:W_.adv>0?224:198,a:0,jaw:.32,bite:0,gash:-1,tear:0,fl:1,eyesK:1});
const nx=x=>x+.45*SL*SC();
function track(sg){const H0=HOV(),L=[[0,H0,1,sg.c0||{}]];
  const add=(t,o,cv,c,base)=>{while(L.length>1&&L[L.length-1][0]>=t-.015)L.pop();const p=L[L.length-1];L.push([t,Object.assign({},base||H0,o),cv||1,c||{}])},hold=t=>{const p=L[L.length-1];if(t>p[0]+.02)L.push([t,p[1],1,p[3]]);else if(L.length>1&&t<p[0]){while(L.length>1&&L[L.length-1][0]>t)L.pop();const q=L[L.length-1];L.push([t,q[1],1,q[3]])}};
  const emerge=t=>{add(t,{X:820,Y:640,a:1.0,jaw:.6},1,{beh:1,clipY:396});L[L.length-1][4]=1;add(t+1.15,{X:H0.X+10,Y:H0.Y-10,a:.1,jaw:.5},1,{beh:1,clipY:396});add(t+1.2,{X:H0.X+10,Y:H0.Y-10,a:.1,jaw:.5})};
  if(sg.start)L[0]=[0,Object.assign({},H0,sg.start),1,sg.startC||{}];
  for(const b of sg.beats){const T=b.t,k=b.k;
    if(k==='croc'){hold(T-.95);add(T-.4,{X:H0.X+56,Y:172,a:.12,jaw:.12});add(T-.24,{X:H0.X+60,Y:170,a:.13,jaw:.2});add(T,{X:nx(326),Y:276,a:-.12,jaw:.95},2);add(T+.07,{X:nx(334),Y:272,a:-.08,jaw:.25});add(T+.22,{X:nx(346),Y:266,a:-.04,jaw:.3});add(T+1.0,{})}
    if(k==='aileron'){hold(T-2.25);add(T-1.75,{X:B1[0]+90,Y:236,a:-.75,jaw:.2});add(T-1.12,{X:B1[0]-40,Y:760,a:-1.35},2,{clipY:B1[1],clipX:B1[0]})}
    if(k==='surgit'){add(T-.42,{X:B2[0]+90,Y:720,a:.95,jaw:.5},1,{clipY:B2[1],clipX:B2[0]});L[L.length-1][4]=1;add(T,{X:nx(330)-34*SC(),Y:322+106*SC(),a:.56,jaw:1},2,{clipY:B2[1],clipX:B2[0]});add(T+.07,{X:nx(336)-34*SC(),Y:318+106*SC(),a:.55,jaw:.25},1,{clipY:B2[1],clipX:B2[0]});add(T+.3,{X:nx(350)-32*SC(),Y:306+100*SC(),a:.54,jaw:.3},1,{clipY:B2[1],clipX:B2[0]});add(T+1.0,{X:556,Y:214,a:.22,jaw:.35},1,{clipY:B2[1]+40})}
    if(k==='flanc'){hold(T-1.9);add(T-1.25,{X:556,Y:206,a:-.05,gash:1.7,jaw:.7});add(T-.12,{X:548,Y:212,a:-.02,gash:1.7,jaw:.8});add(T,{X:540,Y:216,a:.02,gash:.04,jaw:.1},2);add(T+.35,{X:548,Y:212,gash:.06});}
    if(k==='larme'){hold(T-2.6);add(T-1.75,{X:586,Y:196,a:.06,tear:1,jaw:.2});add(T-1.7,{X:586,Y:196,a:.05,tear:0,jaw:.2});add(T-.2,{X:606,Y:196,a:0})}
    if(k==='gicle'){hold(T-1.35);add(T-.85,{X:646,Y:166,a:.16,jaw:.1});add(T-.66,{X:586,Y:226,a:-.26,jaw:1},2);add(T-.3,{X:590,Y:222,a:-.22,jaw:.8});add(T+.4,{})}
    if(k==='livre'||k==='rase'){hold(T-1.15);add(T-.7,{X:H0.X+66,Y:166,a:.16,jaw:.2});add(T-.1,{X:H0.X+30,Y:196,a:-.1,jaw:.8},2);add(T+.35,{X:H0.X+40,Y:192,a:-.03})}
    if(k==='mirF'){hold(T-1.7);add(T-1.4,{X:nx(MF+34),Y:262,a:.02,jaw:.2});add(T-1.38,{X:nx(MF+32),Y:262,a:.02,jaw:.2},1,{clipL:MF});add(T-.62,{X:MF-290*SC(),Y:270,a:0},2,{clipL:MF});add(T-.36,{X:nx(MF+16),Y:284,a:0,jaw:.4},1,{clipR:MF});L[L.length-1][4]=1;add(T,{X:nx(328),Y:286,a:-.04,jaw:1},2,{clipR:MF});add(T+.07,{X:nx(336),Y:284,a:-.02,jaw:.2},1,{clipR:MF});add(T+.2,{X:nx(342),Y:283,a:0,jaw:.25},1,{clipR:MF});add(T+.5,{X:nx(MF+20),Y:278,a:0,jaw:.2},2,{clipR:MF})}
    if(k==='mirB'){add(T-.45,{X:MB-330,Y:280,a:0,fl:-1,jaw:.3},1,{clipL:MB});L[L.length-1][4]=1;add(T,{X:172-.45*SL*SC(),Y:288,a:-.04,fl:-1,jaw:.95},2,{clipL:MB});add(T+.07,{X:164-.45*SL*SC(),Y:286,a:-.02,fl:-1,jaw:.25},1,{clipL:MB});add(T+.25,{X:158-.45*SL*SC(),Y:284,a:0,fl:-1,jaw:.3},1,{clipL:MB});add(T+.6,{X:MB-330,Y:276,a:0,fl:-1},2,{clipL:MB})}
    if(k==='retour'||k==='aileron'&&!(sg.beats[sg.beats.indexOf(b)+1]||{k:''}).k.startsWith('surgit'))emerge(T+.1);
    if(k==='mach'){hold(T-.95);add(T-.38,{X:nx(424),Y:226,a:.02,jaw:1.3});add(T-.2,{X:nx(430),Y:224,a:.04,jaw:1.55});add(T,{X:nx(326),Y:278,a:-.1,jaw:.04},2);add(T+.16,{X:nx(334),Y:274,a:-.08,jaw:.04});add(T+.42,{X:nx(396),Y:240,a:0,jaw:.5});add(T+.95,{})}
    if(k==='lune'){const q=BITES[b.i],mx=LM.x+LM.s*q[0],my=LM.y+LM.s*q[1],O=.45*SL*SC();hold(T-1.1);add(T-.42,{X:mx-O-60,Y:my+8,a:-.04,fl:-1,jaw:.6});add(T-.2,{X:mx-O-66,Y:my+8,a:-.06,fl:-1,jaw:1.35});add(T,{X:mx-O+34,Y:my-4,a:.04,fl:-1,jaw:.05},2);add(T+.14,{X:mx-O+30,Y:my-2,a:.1,fl:-1,jaw:.05});add(T+.28,{X:mx-O+14,Y:my-6,a:-.08,fl:-1,jaw:.08});add(T+.44,{X:mx-O-40,Y:my+4,a:-.02,fl:-1,jaw:.35});add(T+.58,{X:mx-O-44,Y:my+6,a:0,fl:-1,jaw:.08});add(T+1.1,{})}
    if(k==='queue'){hold(T-1.0);add(T-.45,{X:600,Y:206,a:-.34,fl:-1,jaw:.2});add(T-.24,{X:604,Y:200,a:-.4,fl:-1,jaw:.2});add(T,{X:498,Y:276,a:.44,fl:-1,jaw:.3},2);add(T+.2,{X:470,Y:270,a:.5,fl:-1,jaw:.3});add(T+.62,{X:560,Y:214,a:.1,fl:-1});add(T+1.05,{})}
    if(k==='tempete'){hold(T-2.0);add(T-1.55,{X:660,Y:176,a:.2,jaw:.2});add(T-1.1,{X:590,Y:214,a:-.18,jaw:1});add(T-.3,{X:600,Y:206,a:-.1,jaw:1});add(T+.3,{})}
    if(k==='etoile'){hold(T-2.7);add(T-2.0,{X:600,Y:196,a:.05,jaw:.5});add(T-1.6,{X:592,Y:204,a:-.04,jaw:1});add(T-.5,{X:606,Y:200,jaw:.4})}
    if(k==='souvTap'){hold(T-.2);add(T+.55,{X:600,Y:214,a:-.05,jaw:1});add(T+.95,{X:592,Y:222,a:-.1,jaw:1});add(T+1.03,{X:596,Y:218,a:-.02,jaw:.04},2);add(T+1.5,{X:620,Y:196,a:.05,jaw:.1,gash:.9});add(T+2.3,{})}
    if(k==='chute'||k==='vague'||k==='presse'){const f=b.from||T-1.2;hold(f-1.1);add(f-.5,{X:660,Y:150,a:.24,jaw:1});add(f+.3,{X:656,Y:158,a:.18,jaw:.9});add(T,{X:650,Y:176,a:.05,jaw:.3})}}
  if(sg.th!=null){const Tc=sg.contre.t,Th=sg.th,k=sg.contre.k,B=L[L.length-1];
    if(k==='colonne'){add(Tc+.35,{X:560,Y:220,a:.16},1,{clipY:B2[1]+40});add(Th,{X:548,Y:224,a:.1,jaw:.4});add(Th+.12,{X:566,Y:120,a:.42,jaw:1,eyesK:.1},2);add(Th+.8,{X:600,Y:140,a:.3,jaw:.9,eyesK:.2});add(Th+1.8,{})}
    else if(k==='couture'){add(Tc,{X:566,Y:210,gash:1.3,jaw:.4});add(Tc+.35,{X:566,Y:208,gash:1.3,jaw:.8});add(Th-.2,{X:572,Y:206,gash:.8,jaw:1,a:.05});add(Th,{X:568,Y:208,gash:.03,jaw:1,a:0},2);add(Th+.8,{X:612,Y:190,gash:.03,jaw:1,a:.2,eyesK:.15});add(Th+1.8,{gash:.05})}
    else if(k==='comete'){hold(Tc+.2);add(Th,{X:620,Y:196,jaw:.4});add(Th+.08,{X:680,Y:186,a:.3,jaw:1,eyesK:.04},2);add(Th+1.1,{X:676,Y:184,a:.22,jaw:.9,eyesK:.04});add(Th+1.9,{})}
    else if(k==='hamecon'){add(Tc,{X:nx(452),Y:226,a:-.02,jaw:.7});add(Tc+.3,{X:nx(440),Y:230,a:0,jaw:1});add(Tc+.5,{X:nx(446),Y:226,a:.05,jaw:1.1});add(Th,{X:nx(392),Y:300,a:-.36,jaw:1.4},2);add(Th+.7,{X:nx(404),Y:286,a:-.28,jaw:1,eyesK:.15});add(Th+1.7,{})}
    else if(k==='fin'){hold(Tc+.2);add(Tc+.8,{X:624,Y:206,a:.04,jaw:.5});add(Th,{X:624,Y:206,a:.02,jaw:.6});add(Th+.1,{X:640,Y:200,a:.2,jaw:1,eyesK:.2},2);add(Th+2.2,{X:624,Y:206,a:0,jaw:.9,eyesK:.4})}
    else{const f=k==='foudre'||k==='eclat';hold(Tc+.2);add(Th,{jaw:.6});add(Th+.08,{X:H0.X+60,Y:186,a:.26,jaw:1,eyesK:.1},2);add(Th+(f?1.4:.9),{X:H0.X+52,Y:182,a:.2,jaw:.9,eyesK:.15});add(Th+(f?2.4:1.8),{})}}
  add(Math.max(sg.len,L[L.length-1][0]+.3),{});return L}
function sampleS(keys,t,T){let i=1;while(i<keys.length-1&&keys[i][0]<=t)i++;const k0=keys[i-1],k1=keys[i],a=k0[1],b=k1[1],jump=k1[4];let u=cl((t-k0[0])/Math.max(1e-6,k1[0]-k0[0]));u=jump?0:k1[2]===2?u*u:ez(u);
  const auto=W_.adv>0?.86:.4+.3*Math.sin(T*.55),g=v=>v<0?auto:v,m=n=>lp(a[n],b[n],u),fl=m('fl'),c=jump?k0[3]:Object.assign({},k1[3].clipY||k1[3].clipL!=null||k1[3].clipR!=null||k1[3].beh?k1[3]:k0[3]);
  return Object.assign({},c,{X:m('X')+Math.sin(T*.7)*2,Y:m('Y')+Math.sin(T*.9)*5,a:m('a')+Math.sin(T*.5)*.02,jaw:m('jaw')+.05*Math.sin(T*2.3),bite:m('bite'),biteL:128,gash:lp(g(a.gash),g(b.gash),u),tear:m('tear'),eyesK:m('eyesK'),fl:Math.abs(fl)<.12?(fl<0?-.12:.12):fl})}
/* Scribe */
const RS={x:600,y:326,qa:-1.9,sl:0,q:1};
function trackR(sg){const L=[[0,RS,1]],add=(t,o,cv)=>{while(L.length>1&&L[L.length-1][0]>=t-.015)L.pop();L.push([t,Object.assign({},RS,o),cv||1])},hold=t=>{while(L.length>1&&L[L.length-1][0]>t)L.pop();L.push([t,L[L.length-1][1],1])};
  for(const b of sg.beats){const T=b.t,k=b.k;
    if(k==='fouet'){hold(T-.95);add(T-.34,{x:654,y:236,qa:-.8,sl:.5});add(T-.2,{x:656,y:234,qa:-.8,sl:.5});add(T+.04,{x:562,y:326,qa:.35,sl:.2},2);add(T+.35,{x:566,y:330,qa:.3});add(T+.95,{})}
    if(k==='plume'){hold(T-.85);add(T-.3,{x:660,y:270,qa:0,sl:.4});add(T-.18,{x:664,y:270,qa:0,sl:.4});add(T,{x:560,y:300,qa:0},2);add(T+.35,{x:566,y:302,qa:0});add(T+.95,{})}
    if(k==='feuillet'){hold(T-1.6);add(T-1.15,{x:588,y:314,qa:-1.2});add(T-.5,{x:640,y:216,qa:-1.5,sl:.6});add(T-.28,{x:642,y:214,qa:-1.5,sl:.6});add(T,{x:568,y:324,qa:-.3},2);add(T+.7,{})}
    if(k==='dard'||k==='fauche'){hold(T-.7);add(T-.3,{x:636,y:250,qa:-1.1,sl:.3});add(T-.02,{x:576,y:306,qa:-.2},2);add(T+.5,{x:612,y:290,qa:-1.4})}
    if(k==='copie'){const f=b.from;hold(f-1);add(f,{x:636,y:220,qa:-1.5,sl:.7});add(T-.2,{x:640,y:214,qa:-1.5,sl:.7});add(T+.3,{x:590,y:310,qa:-1})}}
  if(sg.th!=null){const Th=sg.th;hold(sg.contre.t+.1);add(Th,{x:600,y:312});add(Th+.1,{x:650,y:236,qa:-.4,sl:-1.1},2);add(Th+.8,{x:644,y:250,qa:-.6,sl:-.7});add(Th+1.7,sg.toTr?{x:596,y:327,sl:.16}:{})}
  add(Math.max(sg.len,L[L.length-1][0]+.2),sg.toTr?{x:596,y:327,sl:.16}:{});return L}
function sampleR(keys,t){let i=1;while(i<keys.length-1&&keys[i][0]<=t)i++;const a=keys[i-1],b=keys[i];let u=cl((t-a[0])/Math.max(1e-6,b[0]-a[0]));u=b[2]===2?u*u:ez(u);const m=n=>lp(a[1][n],b[1][n],u);return{x:m('x'),y:m('y'),qa:m('qa'),sl:m('sl'),q:1}}

/* ---------- le Veilleur ---------- */
function vState(sg,t){const v={pose:'idle',k:1,opt:{},blockT:-1,dome:0,flip:1};
  if(sg.walk){if(t<sg.walk[0]){v.pose='walk';v.opt={dx:lp(-330,0,t/sg.walk[0])}}else if(t>sg.walk[1]&&t<sg.walk[1]+1.8){v.pose='raise';v.k=ez(S01(t,sg.walk[1],.35))*(1-ez(S01(t,sg.walk[1]+1.4,.4)))}return v}
  for(const b of sg.beats){const T=b.t,g=GEST[b.k];
    if(b.k==='mirB')v.flip=lp(1,-1,ez(S01(t,T-.62,.16))*(1-ez(S01(t,T+.62,.16))));
    if(g==='tap'&&t>T-K.block[0]&&t<T+K.block[1]){v.pose='block';v.k=S01(t,T-K.block[0],.08);v.blockT=t-(T-K.block[0])-.05;v.blockA=1-ez(S01(t,T+.28,.22));v.opt.glow=lp(.25,1,Math.min(S01(t,T-K.block[0],.08),v.blockA))}
    if(g==='saut'&&t>T-K.jump[0]&&t<T+K.jump[1]){const u=(t-(T-K.jump[0]))/(K.jump[0]+K.jump[1]);v.pose='idle';v.opt={dy:-K.jump[2]*Math.sin(Math.PI*u),rot:-.07*Math.sin(TAU*u)}}
    if(g==='tenir'){const a=b.from!=null?b.from:T-K.hold,e=T+(b.from!=null?0:.35);if(t>a&&t<e+.25){v.pose='hold';v.dome=LB.domeAlpha(t-a)*(1-S01(t,e,.22));v.domeWarn=t>T-.4&&t<T}}
    if(g==='relache'){if(t>T-CH&&t<T)v.pose='hold';else if(t>=T&&t<T+.6)v.pose='cast'}
    if(g==='rien'&&t>T-.3&&t<T+1.4)v.opt.glow=lp(.25,1,ez(S01(t,T+.1,.5))*(1-ez(S01(t,T+.95,.45))))}
  if(sg.contre){const C=sg.contre,Tc=C.t,Th=sg.th,k=C.k,up=(a,b)=>{if(t>Tc&&t<Th+b+.3){v.pose='raise';v.k=ez(S01(t,Tc,a))*(1-ez(S01(t,Th+b,.3)))}};
    if(k==='meche'||k==='rature'||k==='couture'||k==='hamecon'){if(t>Tc&&t<Th+.5){v.pose='counter';v.k=ez(S01(t,Tc,.14))*(1-ez(S01(t,Th+.2,.3)))}}
    else if(k==='comete'||k==='const'){if(t>Tc&&t<Th+.1){v.pose='cast';v.k=1}}
    else up(k==='foudre'||k==='delie'||k==='fin'||k==='eclat'?.4:.2,k==='delie'||k==='foudre'||k==='fin'||k==='eclat'?.6:.2)}
  return v}

/* ---------- lames au ras du sol : crête d'encre gelée le long de l'arc ---------- */
const mir=p=>[2*VX-p[0]+6,p[1]];
function crete(c,s,al,front,o){if(al<=0||s<=0)return;o=o||{};const n=30;for(let i=0;i<n;i++){const u=(i+.5)/n;if(u>s)break;if((u>.5)!==!!front)continue;let q=ARC(u);if(o.mir)q=mir(q);const age=(s-u),h=(o.h||26)*(.75+.5*Math.sin(i*2.7+1)**2)*Math.min(1,age*16+.2)*Math.max(.0,1-age*(o.fade||.9))*(.8+.4*u);if(h<1.5)continue;
    c.save();c.globalAlpha*=al;const w=6+2*u,tx=q[0]+(o.mir?-1:1)*h*.45*(u<.5?-1:1),ty=q[1]-h;quad(c,[[q[0]-w,q[1]+2],[q[0]+w,q[1]+2],[tx,ty]],o.ice?'#8fb3c9':'#070d14');quad(c,[[q[0]-w,q[1]+2],[q[0]-w*.2,q[1]+2],[tx,ty]],o.ice?'#dcecf6':'#24384c');rim(c,[[q[0]-w,q[1]+2],[tx,ty]],FROST(.95),1.3);c.restore()}}

/* ======================= dessins des sorts ======================= */
/* c : contexte ; b : coup ; t : heure ; X : {T, S, R (main), wo, back:[], front:[]} */
/* SU : où l'élément reste suspendu pendant que la boule le boit */
const SU=[BALL[0]+104,BALL[1]-66];
const ARMS={
  sign(c,b,t,sg){const g=GEST[b.k],T=b.t,a=1-S01(t,T,.2);if(b.from!=null){const d=1.1;signPool(c,S01(t,b.from-.6,d),1-S01(t,T,.3),1);return}
    if(g==='tap'&&b.k!=='souvTap'){if(b.k==='mirB')signLine(c,MB+14,S01(t,T-.8,.8),a,-1);else signLine(c,b.k==='surgit'?B2[0]-30:b.k==='mirF'?MF+40:sg.w==='arch'?560:540,S01(t,T-(b.d||K.sign.tap),b.d||K.sign.tap),a)}
    if(g==='saut'){const p=S01(t,T-(b.d||K.sign.saut),b.d||K.sign.saut);if(b.k==='retour'){c.save();c.translate(2*VX+6,0);c.scale(-1,1);signArc(c,p,a);c.restore()}else signArc(c,p,a)}
    if(g==='tenir')signPool(c,S01(t,T-K.sign.tenir,K.sign.tenir),a)},
  fouet(c,b,t,X){const T=b.t,s=S01(t,T-.17,.34),al=t>T-.2?1-S01(t,T+.2,.5):0;if(al<=0)return;const E=ARC(s),A=[X.R.x-4,X.R.y+3],w=f=>{const L=[];for(let i=0;i<=22;i++){const u=i/22,v=1-u,m=[(A[0]+E[0])/2+60,lp(A[1],E[1],.5)-70*(1-s)+20];L.push([v*v*A[0]+2*v*u*m[0]+u*u*E[0],v*v*A[1]+2*v*u*m[1]+u*u*E[1]+Math.sin(u*9+t*20)*3*(1-s)])}return L};
    crete(c,s,al,false);const dr=()=>{c.save();c.globalAlpha=al;const L=w();rim(c,L,FROST(.75),7.5);rim(c,L,'#05090f',5.4);rim(c,L.slice(14),'#05090f',9);c.restore()};if(s<.5)dr();X.front.push(()=>{crete(c,s,al,true);if(s>=.5)dr();splash(c,VX-6,HY+4,t-T,10,190,17)})},
  plume(c,b,t,X){const T=b.t,A=[X.R.x-4,X.R.y+3],B=[SH[0]+18,SH[1]-4];const u=t<T?Math.pow(S01(t,T-.18,.18),1.6):1-ez(S01(t,T+.16,.36));if(t>T-.18&&t<T+.52)X.front.push(()=>dart(c,A,B,u,X.T,true));X.front.push(()=>{clash(c,t-T,[SH[0]+16,SH[1]-6]);splash(c,SH[0]+14,SH[1]-6,t-T,14,260,11)})},
  feuillet(c,b,t,X){const T=b.t,t0=T-1.35;if(t<t0||t>T+1.4)return;const k=ez(S01(t,t0,1.0)),f=Math.pow(S01(t,T-.26,.26),1.8),e=t-T;X.front.push(()=>{
      if(e<0)grandePage(c,lp(lp(600,VX+42,k),VX+10,f),lp(322,150,k)-Math.sin(k*Math.PI)*70+f*112,.14+.98*k,lp(-.5,-.06,k)+(1-k)*k*2,lp(1,.42,k)+f*.1,X.T);
      else for(const d of [-1,1]){const r=lp(0,d*1.0,ez(S01(e,0,.5)));c.save();c.globalAlpha=1-S01(e,.8,.5);c.translate(VX+10+d*(60+110*eo(e/.7)),262+Math.min(150,30*e+300*e*e));c.rotate(r*(1-S01(e,.4,.4)*.8));demiPage(c,d);c.restore()}
      clash(c,e,[VX+36,HY-132]);splash(c,VX+10,HY-120,e,26,330,13);for(let i=0;i<14;i++){if(e<0||e>1.2)break;const a=-Math.PI*(i+.5)/14;leaf(c,VX+10+Math.cos(a)*(90+240*e),HY-90+Math.sin(a)*(60+160*e)+330*e*e,i+e*7,1.1,PAPER[i%4],true)}})},
  dard(c,b,t,X){const T=b.t,i=b.i||0,A=b.from2||[566+i*54,118+(i%2)*20],B=[SH[0]+18,SH[1]-6],tb=T-.95;if(t<tb||t>T+.6)return;X.front.push(()=>{const g=ez(S01(t,tb,.5));if(t<T){const u=Math.pow(S01(t,T-.24,.24),1.7),bk=ez(S01(t,T-.55,.3))*(1-u),an=Math.atan2(A[1]-B[1],A[0]-B[0]),P=[A[0]+Math.cos(an)*26*bk,A[1]+Math.sin(an)*26*bk+Math.sin(X.T*3+i)*4*(1-u)],x=lp(P[0],B[0],u),y=lp(P[1],B[1],u);
        if(u>0)for(let j=1;j<5;j++){const q=Math.max(0,u-j*.09);c.save();c.globalAlpha=.3-.06*j;quillG(c,lp(P[0],B[0],q),lp(P[1],B[1],q),an,1,{eye:0});c.restore()}
        c.save();c.globalAlpha=g;quillG(c,x,y,lp(-1.3,an,ez(S01(t,tb+.3,.5))),1,{eye:ez(S01(t,T-.7,.3))});c.restore()}clash(c,t-T,[SH[0]+16,SH[1]-6]);splash(c,SH[0]+16,SH[1]-6,t-T,16,280,11+i);if(t>T)plumeCassee(c,SH[0]+20,SH[1]-8,t-T,i)})},
  fauche(c,b,t,X){const T=b.t,A=b.from2||[566+108,118],s=S01(t,T-.19,.38),al=t<T+.2?1:1-S01(t,T+.2,.4),tb=T-.95;if(t<tb||al<=0)return;const g=ez(S01(t,tb,.5)),dn=Math.pow(S01(t,T-.62,.3),1.6),P0=ARC(0);crete(c,s,al,false);const dr=()=>{let x,y,a;if(t<T-.19){x=lp(A[0],P0[0],dn);y=lp(A[1],P0[1],dn);a=lp(-1.3,-1.05,dn)}else{const E=ARC(s);x=E[0];y=E[1]+2;a=-1.05-.5*Math.sin(s*Math.PI)}c.save();c.globalAlpha=g*al;c.translate(x,y);c.scale(1.3,1.3);quillG(c,0,0,a,1,{eye:1});c.restore()};if(s<.5)dr();X.front.push(()=>{crete(c,s,al,true);if(s>=.5)dr();splash(c,P0[0],P0[1],t-T+.32,12,200,31)})},
  /* copies géantes de la même page, en ronde autour du Veilleur */
  copie(c,b,t,X,sg){const f=b.from,T=b.t,n=9,k=ez(S01(t,f-1.4,.9)),cls=ez(S01(t,f,.7)),op=ez(S01(t,T+.05,.6)),R=lp(360,166,cls)+(cls>=1&&t<T?Math.sin(t*13)*4:0),end=S01(t,sg.th+.15,.9);if(k<=0||end>=1)return;const L=[];
    for(let j=0;j<n;j++){const a=j/n*TAU+Math.min(t,T)*.5,sn=Math.sin(a)*(1-op),P=copieP(j,t);L.push([lp(VX+10+Math.cos(a)*R*1.05,P[0],op),lp(HY-104+Math.sin(a)*R*.2,P[1],op),sn,a,j])}L.sort((p,q)=>p[2]-q[2]);
    const dr=q=>{const kk=ez(cl(k*2-q[4]/n)),s=lp((.4+.1*q[2])*1.2,.31,op)*kk;c.save();c.globalAlpha*=(q[2]>0?.94:.9)*(1-end);grandePage(c,lp(610,q[0],kk),lp(320,q[1]-8-end*70,kk),s,Math.sin(t+q[4])*.07,1.25,X.T,ez(S01(t,sg.contre.t+.25+q[4]*.07,.35)),lp(Math.cos(q[3])*.35+.65,1,op));c.restore()};for(const q of L)if(q[2]<=0)dr(q);X.front.push(()=>{for(const q of L)if(q[2]>0)dr(q)})},
  /* il croque la lune lui-même : la bouchée se détache sous ses dents, les éclats tombent */
  lune(c,b,t,X){const e=t-b.t;if(e<0||e>1.5)return;const q=BITES[b.i],x=LM.x+LM.s*q[0],y=LM.y+LM.s*q[1];chips(c,x,y,e,{n:20,v:230,s:13,seed:91+b.i,a0:-2.6,da:3.6,life:1.4,g:520});X.front.push(()=>{chips(c,x+10,y+10,e,{n:9,v:120,s:20,seed:17+b.i,a0:-2.2,da:2.4,life:1.4,g:480});if(e<.3)hitRing(c,[x,y],e/.3,90,'236,246,252')})},
  aileron(c,b,t,X){const T=b.t,P0=ARC(0),s=S01(t,T-.25,.5),al=1-S01(t,T+.3,.35);X.books.push([B1[0],B1[1],104,ez(S01(t,T-2.1,.45))*(1-ez(S01(t,T+.1,.5)))]);X.front.push(()=>splash(c,B1[0],B1[1]-4,t-(T-1.3),26,330,47));if(t<T-1.0||al<=0)return;
    const u=S01(t,T-1.0,.75),e=u*u*(1.6-.6*u);let x=lp(B1[0]-70,P0[0],e),y=lp(B1[1]-2,P0[1],e);if(t>T-.25){const E=ARC(s);x=E[0];y=E[1]}const sc=(.5+.42*ez(u*2))*(W_.adv?1.12:1)*al,fn=()=>{c.save();finCut(c,x+22,y-4,X.T,sc);c.restore()};
    crete(c,s,al,false,{h:16,ice:1});if(s<.5)fn();X.front.push(()=>{crete(c,s,al,true,{h:18,ice:1});if(s>=.5)fn();if(t>T-.25)spray(c,x,y,(t*3)%.5,7,(t*6|0)+3,120,HY+14)})},
  retour(c,b,t,X){const T=b.t,P0=mir(ARC(0)),s=S01(t,T-.25,.5),al=1-S01(t,T+.3,.35);if(t<T-.8||al<=0)return;const u=S01(t,T-.8,.55),e=u*u*(1.6-.6*u);let x=lp(MB+24,P0[0],e),y=lp(HY+4,P0[1],e);if(t>T-.25){const E=mir(ARC(s));x=E[0];y=E[1]}const fn=()=>{c.save();c.translate(x,0);c.scale(-1,1);c.translate(-x,0);finCut(c,x+22,y-4,X.T,.95*ez(u*2)*al);c.restore()};crete(c,s,al,false,{h:16,ice:1,mir:1});if(s<.5)fn();X.front.push(()=>{crete(c,s,al,true,{h:18,ice:1,mir:1});if(s>=.5)fn()})},
  surgit(c,b,t,X){const T=b.t;X.books.push([B2[0],B2[1],98,ez(S01(t,T-.85,.4))*(1-ez(S01(t,T+(b.keep||1.1),.5)))]);X.front.push(()=>{splash(c,B2[0],B2[1]-6,t-(T-.3),30,380,43);mors(c,t-T)})},
  croc(c,b,t){},
  flanc(c,b,t,X){const T=b.t,p=ez(S01(t,T-1.35,.5))*(1-S01(t,T-.03,.12)),G=sPt(X.S,X.T,.55,.05);if(p>0){X.back.push(()=>{});X.front.push(()=>{/* aspiration : feuillets, lettres et givre entrent vraiment dans la gueule du flanc */
        for(let i=0;i<150;i++){const r=rn(i*31+7),x0=-30+r()*460,y0=70+r()*380,u=((X.T*(.6+.35*r())+r())%1),e=Math.pow(u,1.5),an=(1-e)*1.1*(i%2?1:-1),dx=(x0-G[0])*(1-e),dy=(y0-G[1])*(1-e),x=G[0]+dx*Math.cos(an*.35)-dy*Math.sin(an*.35),y=G[1]+dx*Math.sin(an*.35)+dy*Math.cos(an*.35),a=p*Math.sin(Math.min(1,u*5)*Math.PI/2),s=lp(1.15,.12,e);c.globalAlpha=a;if(i%3===0)glyph(c,x,y,7*s+1,u*6,FROST(.9),i);else if(i%3===1)leaf(c,x,y,u*9+i,s,PAPER[i%4],true);else rim(c,[[x,y],[x-dx*.12,y-dy*.12]],FROST(.6),1.6*s+.4);c.globalAlpha=1}})}
    X.front.push(()=>{const e=t-T;if(e>0&&e<.5){hitRing(c,G,e/.5,130,'214,236,250');splash(c,G[0],G[1],e,20,300,53)}})},
  larme(c,b,t,X){const T=b.t,t0=T-1.72;if(t<t0)return;const ch=T-CH,A=[538,190],u=S01(t,t0,ch+.12-t0),k=ez(u),g=S01(t,ch,CH-ACT),x=lp(A[0],SU[0],k)-14*g,y=lp(A[1],SU[1],k)+8*g+Math.sin(X.T*3)*3,v=aV(t,T);
    X.front.push(()=>{if(v>.03)pearl(c,x,y,17*(.25+.75*v)*Math.min(1,v*6),X.T);vortex(c,t,T,'encre',{src:[x-6*v,y+6],r:15})})},
  gicle(c,b,t,X){const T=b.t,O=[500,HY+6],m=sPt(X.S,X.T,.05,.4);X.front.push(()=>{const u=S01(t,T-.66,.16);if(u>0&&u<1)pearl(c,lp(m[0],O[0],u),lp(m[1],O[1]-8,u),14,X.T);splash(c,O[0],O[1]-4,t-(T-.5),26,320,61)});const u=S01(t,T-.5,.5);ondeEncre(c,t<T?u:1+ (t-T),O,X)},
  livre(c,b,t,X){const T=b.t,i=b.i||0;if(t<T-1||t>T+.55)return;const up=ez(S01(t,T-1,.45)),st=Math.pow(S01(t,T-.22,.22),1.7),e=t-T,bx=lp(lp(560,512+i*10,up),SH[0]+146,st)+(e>0?90*ez(S01(e,.1,.5)):0),by=lp(lp(480,292-i*12,up),SH[1]-8,st)+(e>0?320*e*e:0),op=e<0?lp(.15+.75*ez(S01(t,T-.75,.45)),.05,Math.pow(S01(t,T-.08,.08),2)):.05+.5*e,m=sPt(X.S,X.T,.06,.6);
    X.front.push(()=>{if(e<0){const L=[];for(let j=0;j<=12;j++){const q=j/12;L.push([lp(m[0],bx,q),lp(m[1],by,q)+Math.sin(q*Math.PI)*22+Math.sin(q*12+X.T*9)*2])}c.save();c.globalAlpha=up;rim(c,L,FROST(.5),4);rim(c,L,'#05090f',2.6);c.restore()}
      c.save();c.translate(bx,by);c.rotate(lp(-.25,0,st)+(e>0?e*1.8:0));c.translate(-bx,-by);jawBook(c,bx,by,op,.98,-1,(e<0?up:1-S01(e,.2,.22)),i);c.restore();mors(c,e)})},
  rase(c,b,t,X){const T=b.t,P0=ARC(0),s=S01(t,T-.22,.44),al=1-S01(t,T+.26,.4);if(t<T-1.1||al<=0)return;const u=S01(t,T-.85,.63),e=u*u;let x=lp(640,P0[0],e),y=lp(330,P0[1],ez(u*1.4));if(t>T-.22){const E=ARC(s);x=E[0];y=E[1]}crete(c,s,al,false,{h:17,ice:1});const fn=()=>{c.save();c.globalAlpha=al*S01(t,T-1.1,.3);skimBook(c,x,y-12,t*13,.86);c.restore()};if(s<.5)fn();X.front.push(()=>{crete(c,s,al,true,{h:19,ice:1});if(s>=.5)fn()})},
  mirF(c,b,t,X){const T=b.t,k=ez(S01(t,T-1.9,.4))*(1-ez(S01(t,T+.42,.3)));X.mir=k;X.front.push(()=>mors(c,t-T))},
  mirB(c,b,t,X){const T=b.t,k=ez(S01(t,T-1.1,.45))*(1-ez(S01(t,T+2,.35)));standPage(c,MB,k,X.T);X.front.push(()=>{c.save();c.translate(2*VX,0);c.scale(-1,1);mors(c,t-T);c.restore()})},
  mach(c,b,t,X){X.front.push(()=>mors(c,t-b.t))},
  queue(c,b,t,X){const T=b.t,s=S01(t,T-.14,.34),al=t>T-.14?1-S01(t,T+.25,.45):0;crete(c,s,al,false,{h:30,ice:1});X.front.push(()=>{crete(c,s,al,true,{h:34,ice:1});splash(c,VX+40,HY+4,t-T,16,260,71)})},
  tempete(c,b,t,X){const T=b.t,k=ez(S01(t,T-1.7,.7)),e=t-T;if(k<=0||e>1.2)return;const n=120,dr=fr=>{for(let i=0;i<n;i++){const v=i/n,a=i*2.399+X.T*(5.5-1.5*v),sn=Math.sin(a);if((sn>0)!==fr)continue;const R=(e<0?lp(330,150,k)*(1+.05*Math.sin(X.T*9+i)):150+520*e)*(.62+.6*v),x=VX+8+Math.cos(a)*R,y=HY+4-v*250*k-(e>0?140*e:0)+sn*R*.2;c.globalAlpha=k*(e>0?1-S01(e,.3,.9):1)*(fr?.95:.7);if(i%5===0)rim(c,[[x,y],[x-Math.sin(a)*-34,y-4]],FROST(.7),2);else leaf(c,x,y,a*1.7,1.05+.55*sn*.5+.25,(fr?PAPER:DPAPER)[i%4],true);c.globalAlpha=1}
        for(let j=0;j<4;j++){const v=.12+j*.24,R=(e<0?lp(330,150,k):150+520*e)*(.62+.6*v),a0=X.T*6+j*1.7;c.strokeStyle=FROST((e>0?.5*(1-e):.5)*k);c.lineWidth=3.4;c.lineCap='round';const p0=fr?0:Math.PI,s0=((a0%Math.PI)+Math.PI)%Math.PI;c.beginPath();c.ellipse(VX+8,HY+4-v*250*k,R,R*.2,0,p0+s0*.6,p0+s0*.6+1.1);c.stroke()}};dr(false);X.front.push(()=>dr(true))},
  etoile(c,b,t,X){const T=b.t,t0=T-1.7,f=T-ACT;if(t<t0-.7)return;const m=sPt(X.S,X.T,.06,.5),bl=sPt(X.S,X.T,.5,0);X.front.push(()=>{if(t<t0){const u=S01(t,t0-.7,.7);star8(c,lp(bl[0],m[0],ez(u)),lp(bl[1],m[1],ez(u)),10+14*u,X.T*1.5,.35+.6*u);return}
      const ch=T-CH,k=ez(S01(t,t0,ch+.12-t0)),gl=S01(t,ch,CH-ACT),x=lp(m[0]-10,SU[0],k)-14*gl,y=lp(m[1],SU[1],k)+8*gl,v=aV(t,T);if(v>.03){for(let i=1;i<6;i++)star8(c,x+i*13*(1-k),y-Math.sin(i+X.T*4)*6,(9-i)*v*(1-k),i,.6);star8(c,x,y,(30+3*Math.sin(X.T*8))*(.15+.85*v)*Math.min(1,v*6),X.T*1.6,1)}vortex(c,t,T,'etoile',{src:[x,y],r:12})})},
  /* souvenirs : on ne fait rien, la lanterne les boit. Le trait se dévide en fil d'or jusqu'à la flamme, sans boule ni vortex */
  souv(c,b,t,X){const T=b.t,t0=T-2.2;if(t<t0-.5)return;const k=ez(S01(t,t0,2.1)),g=ez(S01(t,t0-.5,.7)),Q=[VX+142,HY-118],x=lp(600,Q[0],k)+Math.sin(X.T*1.1)*4,y=lp(378,Q[1],k)-Math.sin(k*Math.PI)*46;
    X.books.push([600,412,74,ez(S01(t,t0-.7,.4))*(1-ez(S01(t,t0+.9,.4)))]);X.front.push(()=>bu(c,b.im,x,y,(26+24*k)*g,g,t-T,X))},
  souvTap(c,b,t,X){const T=b.t,t0=T-2.6;if(t<t0-.5)return;const g=ez(S01(t,t0-.5,.7)),k=ez(S01(t,t0,1.7))*.86+.14*S01(t,T-.9,.9),e=t-T;X.books.push([600,412,74,ez(S01(t,t0-.7,.4))*(1-ez(S01(t,t0+.9,.4)))]);X.front.push(()=>{const B=[SH[0]+52,SH[1]-10];
      if(e<0){souvenir(c,b.im,lp(600,B[0],k),lp(378,B[1],k)-Math.sin(k*Math.PI)*60,(26+28*k)*g,Math.sin(X.T*.8)*.08,g,X.T);return}
      const m=sPt(X.S,X.T,.07,.95),u=S01(e,.05,.93),q=u,x=lp(B[0],m[0],q),y=lp(B[1],m[1],q)-Math.sin(q*Math.PI)*46;if(u<1){for(let j=3;j>0;j--){const p=Math.max(0,q-j*.05);souvenir(c,b.im,lp(B[0],m[0],p),lp(B[1],m[1],p)-Math.sin(p*Math.PI)*46,50-20*p,-p*7,.16,X.T,{w:1.2})}souvenir(c,b.im,x,y,54*(1-.42*q),-q*7,1,X.T,{white:1})}
      clash(c,e,[SH[0]+16,SH[1]-6]);hitRing(c,[SH[0]+10,SH[1]],e/.4,70,'214,236,250');const h=e-1.0;if(h>0&&h<1.2){const G=sPt(X.S,X.T,.55,0),mm=[lp(m[0],G[0],ez(h/.7)),lp(m[1],G[1],ez(h/.7))];if(h<.7)star8(c,mm[0],mm[1],13,X.T*5,.9);else for(let j=0;j<2;j++)hitRing(c,G,(h-.7-j*.12)/.4,120,'214,236,250')}})},
  /* souvenir arraché : la page touchée blanchit au dernier coup bloqué, un dessin s'en détache */
  arrache(c,b,t,X){const T=b.t,t0=b.hit,e=t-t0;if(e<0)return;const w=ez(S01(e,.05,.4)),P=[SH[0]+92,SH[1]-34],k=ez(S01(e,.7,T-t0-.8)),x=lp(P[0],VX+142,k)+30*Math.sin(k*Math.PI),y=lp(P[1],HY-118,k)-26*Math.sin(k*Math.PI);
    X.front.push(()=>{const pa=1-S01(e,1.1,.5);if(pa>0){c.save();c.globalAlpha=pa*S01(e,0,.1);c.translate(P[0]+16*e,P[1]+40*S01(e,1,1)*e);c.rotate(.12+.1*Math.sin(X.T*2));const q=PP([[-44,-52],[38,-58],[46,44],[-6,40],[-20,54],[-40,46]]);fill(c,q,mixC('#7d93a3','#ffffff',w));c.fillStyle='rgba(22,32,44,'+(.5*(1-w))+')';for(let i=0;i<7;i++)c.fillRect(-28,-40+i*12,54-((i*5)%3)*9,2);rim(c,[[-44,-52],[38,-58],[46,44]],'#ffffff',1.6);c.restore()}
      if(e>.35)bu(c,b.im,x,y,lp(30,50,k),S01(e,.35,.4),t-T,X)})},
  /* rages : tenues */
  chute(c,b,t,X){const f=b.from,T=b.t;if(t<f-.3||t>T+1)return;X.front.push(()=>{for(let i=0;i<26;i++){const t1=f+.05+i*(T-f-.15)/26,x=VX-130+((i*83)%270),R=136,dx=x-VX,yb=HY-Math.sqrt(Math.max(0,R*R-dx*dx)),d=t-(t1-.4),e=t-t1;if(d<0)continue;if(e<0)gros(c,x+(1-d/.4)*20,lp(-60,yb,Math.pow(d/.4,1.5)),i+d*5,i);else if(e<.8){const s=dx<0?-1:1;gros(c,x+s*150*e,yb-90*e+420*e*e,i+2+e*8*s,i,1-S01(e,.5,.3));if(e<.18)clash(c,e,[x,yb])}}})},
  /* la crête se défait au-dessus de lui : les feuillets s'abattent en nappe et glissent sur le dôme */
  vague(c,b,t,X){const f=b.from,T=b.t;if(t<f-.3||t>T+.9)return;X.front.push(()=>{for(let i=0;i<110;i++){const h=q=>{const v=Math.sin(i*q)*43758.5;return v-Math.floor(v)},t1=f+.1+h(12.99)*(T-f),x=VX-150+h(78.23)*330,R=138,dx=x-VX-6,yb=Math.abs(dx)<R?HY-Math.sqrt(R*R-dx*dx):HY-4,d=t-(t1-.55),e=t-t1;if(d<0||e>.75)continue;c.save();if(e<0){const u=d/.55;c.globalAlpha=Math.min(1,u*4);leaf(c,x+(1-u)*120,lp(70,yb,u*u),i+u*5,1.7,PAPER[i%4],true)}else{const g=dx<0?-1:1;c.globalAlpha=1-S01(e,.35,.4);leaf(c,x+g*190*e,Math.min(HY+6,yb-40*e+420*e*e),i+5+e*7*g,1.6,PAPER[i%4],true)}c.restore()}})},presse(c,b,t,X){}
};
/* le souvenir bu : e depuis le contact */
function bu(c,im,x,y,s,al,e,X){const L=[X.wo.lx,X.wo.ly],p=S01(e,0,.85);if(e<.85)souvenir(c,im,x,y,s,Math.sin(X.T*.8)*.08*(1-p),al,X.T,{pull:p,to:L,gk:e>0?ez(p*1.8):0});
  if(e>.25&&e<1.35){const q=(e-.25)/1.1;star8g(c,L[0],L[1],(26+44*Math.sin(q*Math.PI))*(1-q*q),X.T,1-q*q);hitRing(c,L,(e-.75)/.55,100,'255,226,150');for(let i=0;i<12;i++){const u=cl((e-.7-i*.012)/.6);if(u<=0||u>=1)continue;const a=i*.524+u*1.4,r=16+74*eo(u);glyph(c,L[0]+Math.cos(a)*r,L[1]+Math.sin(a)*r*.9,5*(1-.4*u),a,i%3?'rgba(255,226,150,'+(1-u)+')':'rgba(255,251,234,'+(1-u)+')',i)}}}
/* place des copies pendues en arc au fond de la salle */
const copieP=(j,t)=>[70+j*56,92+((j*5)%3)*24+Math.sin(j/8*Math.PI)*-26+Math.sin(t*1.3+j)*4];
function gros(c,x,y,r,i,al){c.save();if(al!=null)c.globalAlpha=al;c.translate(x,y);c.rotate(r);const w=19+i%3*4;quad(c,[[-w,-13],[w,-13],[w,13],[-w,13]],['#2b3947','#37383b','#24323f'][i%3]);quad(c,[[-w+3,9],[w,9],[w,13],[-w+3,13]],'#a9bdca');quad(c,[[-w,-13],[-w+6,-13],[-w+6,13],[-w,13]],'#566a7c');rim(c,[[-w,-13],[w,-13]],COLD(.75),1.4);c.restore()}
/* choc d'une morsure sur la garde */
function mors(c,e){clash(c,e,[SH[0]+18,SH[1]-6]);chips(c,SH[0]+20,SH[1]-8,e,{n:14,v:270,s:8,seed:11,a0:-1.9,da:2.6,floor:HY+10});if(e>0&&e<.3)hitRing(c,[SH[0]+16,SH[1]-6],e/.3,64,'214,236,250')}
function plumeCassee(c,x,y,e,i){if(e>.6)return;for(const d of [0,1]){c.save();c.beginPath();c.translate(x+(d?90:30)*e+20*d,y-120*e*(d?1:.6)+460*e*e);c.rotate(-.5+e*(d?7:-6));c.globalAlpha=1-S01(e,.35,.25);c.beginPath();d?c.rect(50,-60,80,120):c.rect(-10,-60,60,120);c.clip();quill(c,0,0,0,1,{eye:0});c.restore()}}
/* grande feuille recopiée, bombée, écrite */
function grandePage(c,x,y,s,r,sy,T,burn,sx){if(s<=0)return;c.save();c.translate(x,y);c.rotate(r);c.scale(s*(sx||1),s*sy);const w=112,h=84,bo=Math.sin(T*2.4)*7,top=[],bot=[];for(let i=0;i<=12;i++){const u=i/12*2-1;top.push([u*w,-h+u*u*-10+bo*u]);bot.push([u*w,h+u*u*-14+bo*Math.sin(u*3)])}
  const P=PP(top.concat(bot.slice().reverse()));c.save();c.translate(5,9);fill(c,P,'rgba(2,5,9,.45)');c.restore();fill(c,P,burn>0?mixC('#8ea4b3','#d9a14a',burn):'#8ea4b3');c.save();c.clip(P);quad(c,[[-w,-h-20],[-w*.2,-h-20],[-w*.5,h+10],[-w,h+10]],burn>0?AMB.b:'#b3c6d2');quad(c,[[w*.62,-h-20],[w,-h-20],[w,h+10],[w*.8,h+10]],'#6c8292');D.brush(c,null,[-w,-h,2*w,2*h],26,'rgba(40,58,74,.25)',12,.1,40,2.2);
  c.strokeStyle='rgba(16,26,38,.75)';c.lineWidth=2.6;c.lineCap='round';c.beginPath();for(let i=0;i<7;i++){const Y=-h+24+i*19,ln=1-((i*37)%5)*.07;for(let q=-w+18;q<w*ln-20;q+=15){c.moveTo(q,Y+Math.sin(q*.03)*3);c.lineTo(q+5,Y-5);c.lineTo(q+9,Y+3)}}c.stroke();c.restore();rim(c,top,COLD(.9),2.2);rim(c,[top[0],bot[0]],COLD(.6),1.6);c.restore()}
function demiPage(c,d){const P=PP(d<0?[[-104,-34],[0,-38],[-10,-20],[8,-6],[-8,12],[4,34],[-100,36]]:[[0,-38],[104,-34],[100,36],[4,34],[-8,12],[8,-6],[-10,-20]]);fill(c,P,'#8ea4b3');c.save();c.clip(P);quad(c,[[-110,-40],[110,-40],[110,-20],[-110,-14]],'#b3c6d2');c.fillStyle='rgba(16,26,38,.6)';for(let i=0;i<4;i++)c.fillRect(d<0?-92:14,-18+i*13,78-i*7,2.4);c.restore();rim(c,d<0?[[-104,-34],[0,-38]]:[[0,-38],[104,-34]],COLD(.9),1.8);rim(c,[[0,-38],[-10,-20],[8,-6],[-8,12],[4,34]],'#e8f2f8',1.6)}
/* onde d'encre gelée au ras des dalles */
function ondeEncre(c,u,O,X){if(u<=0||u>1.5)return;const a=u<1?1:1-S01(u,1,.45),R=O[0]-VX+8,rx=26+(R-26)*Math.min(u,1.25),ry=rx*.15,dr=fr=>{const L=[];for(let i=0;i<=20;i++){const an=fr?Math.PI*lp(.55,1,i/20):Math.PI*lp(1,1.45,i/20);L.push([O[0]+Math.cos(an)*rx,O[1]+Math.sin(an)*ry])}inkBand(c,L,()=>9,a);
    for(let i=0;i<9;i++){const p=L[fr?18-i*2:1+i*2]||L[0],k=1-i/12,h=(46+16*Math.sin(i*2.3+u*9))*k*Math.min(1,u*4),w=11*k+3;c.save();c.globalAlpha=a;const tx=p[0]-h*.42,ty=p[1]-h;quad(c,[[p[0]-w,p[1]+3],[p[0]+w,p[1]+3],[p[0]+w*.3,p[1]-h*.5],[tx,ty],[p[0]-w*.8,p[1]-h*.35]],'#070d14');quad(c,[[p[0]-w,p[1]+3],[p[0]-1,p[1]+3],[tx,ty],[p[0]-w*.8,p[1]-h*.35]],'#2f4860');rim(c,[[p[0]-w,p[1]+3],[p[0]-w*.8,p[1]-h*.35],[tx,ty],[p[0]+w*.3,p[1]-h*.5]],FROST(.95),1.7);c.restore()}};dr(false);X.front.push(()=>dr(true))}

/* ======================= décors de rage ======================= */
function ciel(c,x,y,s,o,T){if(o<=0)return;/* œil immense, à l'encre : paupière de papier, iris pâle, pupille en fente */
  const w=s*1.75,h=s*o;const P=new Path2D();P.moveTo(x-w,y);P.quadraticCurveTo(x-w*.1,y-h*1.5,x+w,y-h*.1);P.quadraticCurveTo(x+w*.1,y+h*1.25,x-w,y);fill(c,P,'#0a121a');c.save();c.clip(P);const px=x-w*.12+(VX-x)*.03,py=y+(HY-60-y)*.05;c.fillStyle='#8fa9ba';c.beginPath();c.arc(px,py,s*.72,0,TAU);c.fill();c.fillStyle='#c6d8e3';c.beginPath();c.arc(px-s*.06,py-s*.08,s*.56,0,TAU);c.fill();c.strokeStyle='rgba(30,48,64,.55)';c.lineWidth=1.4;c.beginPath();for(let i=0;i<22;i++){const a=i/22*TAU;c.moveTo(px+Math.cos(a)*s*.24,py+Math.sin(a)*s*.24);c.lineTo(px+Math.cos(a)*s*.64,py+Math.sin(a)*s*.64)}c.stroke();fill(c,PP([[px,py-s*.62],[px+s*.12,py],[px,py+s*.62],[px-s*.12,py]]),'#04070b');quad(c,[[x-w,y-h*2],[x+w,y-h*2],[x+w,y-h*.62],[x-w*.6,y-h*.34]],'rgba(4,8,13,.55)');c.restore();c.strokeStyle='rgba(204,224,236,.7)';c.lineWidth=1.8;c.stroke(P);
  c.strokeStyle='rgba(6,10,15,.8)';c.lineWidth=2.4;for(let i=0;i<3;i++){c.beginPath();c.moveTo(x-w*.3+i*w*.28,y+h*.55);c.lineTo(x-w*.3+i*w*.28,y+h*.6+18+((i*13)%11)+4*Math.sin(T+i));c.stroke()}}
const SKY=[[150,84,30],[404,60,38],[560,112,24],[880,80,34],[700,66,20],[902,230,22],[276,112,15],[42,150,15]];
const DRESS={
  copie:{back(c,t,T,sg){const k=ez(S01(t,.4,1.2))*(1-S01(t,sg.contre.t-.35,.5));murmur(c,T,k);pal(c,.36*k);
      if(k>0){const r=rn(31);for(let i=0;i<54;i++){const ph=r(),x0=100+r()*760,y0=80+r()*230,u=(T*.22+ph)%1,e=u*u;glyph(c,lp(x0,600,e)+Math.sin(u*8+i)*9*(1-e),lp(y0,320,e),6.5*(1-.5*e),u*3,'rgba(196,220,236,'+(.75*k*Math.sin(u*Math.PI))+')',i)}}}},
  biblio:{dark:.25,back(c,t,T,sg){const k=ez(S01(t,.3,1.1))*(1-ez(S01(t,sg.th+.2,1))),pour=1-S01(t,sg.beats[0].t-.1,.5);if(k<=0)return;/* les rayonnages se renversent au-dessus de lui et versent leurs livres */
      [[60,0,.95],[230,1,1.12],[420,2,1.0],[590,3,1.12],[790,4,1.0]].forEach(([x,i,s])=>{const kk=ez(cl(k*1.7-i*.14));c.save();c.translate(x+60,lp(-170,62+((i*29)%34),kk)+Math.sin(T*.8+i)*4);c.rotate(Math.PI+(1-kk)*1.2*(i%2?1:-1)+Math.sin(T*.6+i)*.05);c.scale(s,s);c.translate(-70,-104);put(c,RUIN[0],0,0);c.restore();
        for(let j=0;j<4&&pour>0;j++){const u=(T*.75+j*.27+i*.13)%1,xx=x+30+((j*37+i*11)%70),yy=130+u*u*330;if(yy<404)gros(c,xx,yy,u*7+j,i+j,k*pour*Math.min(1,u*5))}});}},
  maree:{back(c,t,T,sg){/* la mer de feuillets se dresse en vague ; le requin nage dedans */},wave:1},
  ventre:{dark:.62,back(){}},
  nuit:{dark:.8,back(c,t,T,sg){const e=1-S01(t,sg.th,.18);SKY.forEach((q,i)=>{const ti=i<2?.5+i*.4:(sg.beats[Math.min(sg.beats.length-1,i-2)].t-.7);const bl=((T*.31+i*.37)%1)<.05?.1:1;ciel(c,q[0],q[1]+20,q[2]*1.35,ez(S01(t,ti,.45))*e*bl,T)})}},
  ult2:{dark:.12,back(){}},
  ult3:{dark:.35,back(c,t,T,sg){}}
};
function vagueLame(c,t,T,sg,front){const k=ez(S01(t,.3,1.6))*(1-ez(S01(t,sg.th+.15,1.3)));if(k<=0)return;const sw=Math.sin(T*.8)*10,hold=sg.beats.find(b=>b.k==='vague'),fall=hold?ez(S01(t,hold.from-.1,.6))*(1-ez(S01(t,hold.t,.6))):0;
  /* profil : creux à gauche, muraille à droite, crête qui s'enroule au-dessus du Veilleur */
  const Lx=x=>x,cx=lp(560,250,fall)+sw,cy=lp(400,60-20*fall,k),P=new Path2D(),pts=[];const cub=(a,b,d,e,n)=>{for(let i=0;i<=n;i++){const u=i/n,v=1-u;pts.push([v*v*v*a[0]+3*v*v*u*b[0]+3*v*u*u*d[0]+u*u*u*e[0],v*v*v*a[1]+3*v*v*u*b[1]+3*v*u*u*d[1]+u*u*u*e[1]])}};
  cub([430,470],[590,430],[660,260],[lp(700,620,fall),lp(420,150,k)],16);cub([lp(700,620,fall),lp(420,150,k)],[640,lp(420,70,k)],[cx+60,cy-6],[cx,cy+44*k],12);cub([cx,cy+44*k],[cx+50,cy-40*k],[720,lp(400,-30,k)],[980,lp(400,-10,k)],12);pts.push([990,560],[430,560]);
  const poly_=PP(pts);c.save();c.globalAlpha=front?1:.92;fill(c,poly_,'#24394b');c.save();c.clip(poly_);const r=rn(83);for(let i=0;i<520;i++){const ph=r(),lane=r(),u=(ph+T*(.09+.05*lane))%1,i0=Math.min(pts.length-4,Math.floor(u*41)),q=pts[i0],q2=pts[i0+1]||q,f=u*41-i0,x=lp(q[0],q2[0],f)+lane*300*(.35+.65*lane),y=lp(q[1],q2[1],f)+lane*150+8;leaf(c,x,y,u*8+i,(1.7-.5*lane)+.6*(i%7===0),(i%4===0?PAPER:DPAPER)[i%4],i%2);}
  {const g=c.createLinearGradient(0,250,0,480);g.addColorStop(0,'rgba(6,12,19,0)');g.addColorStop(1,'rgba(6,12,19,.6)');c.fillStyle=g;c.fillRect(400,250,600,320)}c.restore();rim(c,pts.slice(0,30),COLD(.75),3);rim(c,pts.slice(0,30).map(p=>[p[0]+7,p[1]+6]),'rgba(120,156,180,.4)',4);
  for(let i=0;i<34;i++){const u=(T*.8+i*.137)%1,b=pts[16+(i%13)];leaf(c,b[0]-u*60+Math.sin(i)*14,b[1]+u*u*150-10,u*7+i,1.2*(1-u*.4),PAPER[i%4],true)}c.restore()}
/* la grande page qui se referme : le ciel est une page ; elle descend d'un cran à chaque coup */
function couvercle(c,p,T,burn){if(p<=0)return;const y=lp(-60,196,p),bo=Math.sin(T*.9)*5,L=[];for(let i=0;i<=24;i++){const u=i/24,s=Math.sin(u*Math.PI);L.push([u*1000-20,y-60*(1-s)*(1-.3*p)+s*18+bo*Math.sin(u*7+T)*.5])}
  const P=PP([[-20,-60],[980,-60]].concat(L.slice().reverse()));c.save();fill(c,P,'#4d6476');c.save();c.clip(P);fill(c,D_=PP([[-20,-60],[980,-60],[980,y-40],[-20,y-40]]),'#3a4e5f');D.brush(c,null,[0,-60,960,y+110],70,'rgba(14,24,34,.3)',14,.04,90,3);
  c.lineCap='round';for(let j=0;j<8;j++){const v=j/8,yy=lp(-40,y+4,Math.pow(v,.7)),s=.5+.75*v;c.strokeStyle='rgba(8,14,22,'+(.35+.4*v)+')';c.lineWidth=1.4+2.4*v;c.beginPath();for(let q=-10;q<980;q+=34*s){const yb=yy-46*Math.pow(Math.abs(q-480)/500,2)*(1-.3*p);if(((q*7+j*13)|0)%11===0)continue;c.moveTo(q,yb);c.lineTo(q+9*s,yb-10*s);c.lineTo(q+18*s,yb+5*s);c.lineTo(q+22*s,yb-3*s)}c.stroke()}c.restore();
  /* tranche roulée et liseré */
  const L2=L.map(q=>[q[0],q[1]+15]);fill(c,PP(L.concat(L2.slice().reverse())),burn?AMB.b:'#a9bdca');rim(c,L,'rgba(8,14,22,.6)',2);rim(c,L2,burn?AMB.l:COLD(.95),2.6);c.restore();
  c.fillStyle='rgba(2,5,9,'+.26*p+')';c.fillRect(-20,y+20,1000,170);
  /* les deux bords se redressent aussi */
  for(const d of [-1,1]){const x0=d<0?-20:980,xx=x0-d*lp(-30,92,p);const Q=PP([[x0,-20],[xx,y-30],[xx-d*8,330],[x0,452]]);fill(c,Q,d<0?'#2c3d4c':'#33475a');rim(c,[[xx,y-30],[xx-d*8,330],[x0,452]],COLD(.8),2.2)}}
let D_;
/* aileron brisé (contre final) : la plume casse en vraies pièces : pointe, barbes, hampe, œil */
const FPIECES=[[[[.34,-1.2],[1.1,-1.2],[1.1,-.72],[.62,-.66],[.42,-.74],[.2,-.66]],150,-300,3.2],[[[.2,-.66],[.42,-.74],[.62,-.66],[1.1,-.72],[1.1,-.34],[.58,-.4],[.36,-.3],[.05,-.36]],70,-210,-2.4],[[[.05,-.36],[.36,-.3],[.58,-.4],[1.1,-.34],[1.1,.4],[.5,.4],[.44,-.02]],210,-150,2.2],[[[-.2,-.36],[.05,-.36],[.36,-.3],[.44,-.02],[.5,.4],[-.2,.4]],-90,-190,-2.8]];
function finBreak(e,glow){return(c,L,H)=>{for(const [P,vx,vy,w] of FPIECES){c.save();if(e>0){c.translate(vx*e,vy*e+520*e*e);c.translate(.5*L,-.4*H);c.rotate(w*e);c.translate(-.5*L,.4*H);c.globalAlpha=1-S01(e,1.5,.5)}const pa=PP(P.map(q=>[q[0]*L,q[1]*H]));c.save();c.clip(pa);if(e>0)c.clip(PP(VANE.map(([u,v])=>[u*L,v*H])));vane(c,L,H,{deep:e>0?0:40,eye:e>0?0:1});if(glow>0){c.globalAlpha*=glow;c.globalCompositeOperation='source-atop';c.restore();c.save();c.clip(pa);const f=PP(VANE.map(([u,v])=>[u*L,v*H]));c.clip(f);c.fillStyle='rgba(255,196,96,'+.42*glow+')';c.fillRect(-L,-2*H,4*L,4*H)}c.restore();if(glow>.3||e>0){const f=PP(VANE.map(([u,v])=>[u*L,v*H]));c.save();c.clip(f);c.strokeStyle='rgba(255,251,234,'+Math.min(1,glow+.4)+')';c.lineWidth=2.6;c.stroke(pa);c.restore()}c.restore()}}}
function sharkDie(c,T,dis){W_.adv=1;c.save();c.globalAlpha=1-dis;drawShark(c,{X:624,Y:206+Math.sin(T*.9)*5+dis*30,a:.12*dis,jaw:.9,bite:0,gash:.86*(1-dis),tear:0,eyesK:.4*(1-dis),fl:1,fin:0},T,1-dis);c.restore();W_.adv=0}

/* ======================= scène ======================= */
const FOU=LB.foudre.make('255,232,170');
const INI={};
function world(sg){wReset();if(sg.w==='adv'){W_.adv=1;W_.moon=0;W_.dark=.22}if(sg.moon0){W_.bites=sg.moon0;W_.crack=1}}
function render(c,sg,t,T){
  world(sg);if(sg.draw){sg.draw(c,t,T);return}
  const arch=sg.w==='arch',R=sg.script?DRESS[sg.script]:null,Th=sg.th,C=sg.contre;
  let dk=0;if(R&&R.dark){dk=R.dark*ez(S01(t,.3,1.2))*(1-ez(S01(t,Th+.5,1.2)));W_.dark=Math.max(W_.dark,dk)}
  if(sg.script==='ult2'){W_.bites=sg.beats.reduce((s,b)=>s+(b.k==='lune'?S01(t,b.t-.02,.07):0),0);W_.crack=ez(S01(t,Th,.5));W_.mr=0;if(t>Th)W_.mx=LM.x+Math.sin(T*50)*2.5*(1-S01(t,Th+1,1))}
  const S=arch?null:sampleS(sg.keys,t,T),H=arch?sampleR(sg.keys,t):null,v=vState(sg,t);W_.vx=v.opt.dx||0;W_.vy=v.opt.dy||0;
  /* caméra et secousses ; le premier plan reste fixe */
  let sh=0;for(const b of sg.beats){const g=GEST[b.k];if(t>b.t&&g!=='relache'&&g!=='rien')sh=Math.max(sh,(g==='tenir'?7:3.4)*(1-S01(t,b.t,.3)))}if(Th!=null)sh=Math.max(sh,LB.impact.shake(t-Th,/foudre|eclat|fin/.test(C.k)?1.4:1));
  let z=1;if(Th!=null){const e=t-Th;z+=K.cam.z*(e<0?.35*ez(S01(t,C.t,Th-C.t)):e<K.cam.att?.35+.65*e/K.cam.att:Math.exp(-(e-K.cam.att)*4.6))}if(R)z+=.03*ez(S01(t,.3,1))*(1-ez(S01(t,sg.beats[0].t,.8)));
  c.save();if(z>1.0005){c.translate(430,300);c.scale(z,z);c.translate(-430,-300)}if(sh>0)c.translate(Math.sin(T*91)*sh,Math.cos(T*73)*sh*.6);
  if(arch)roomBack(c,T);else voidBack(c,T);
  if(R&&R.back)R.back(c,t,T,sg);
  if(sg.script==='ult3'){const p=sg.beats.reduce((s,b)=>s+ez(S01(t,b.t-.1,.35)),0)/sg.beats.length,o=1-ez(S01(t,Th+.05,.7));couvercle(c,(.16*ez(S01(t,.3,1.2))+.84*p)*o,T,t>Th)}
  const X={T,S,R:H,wo:{lx:VX+60,ly:HY-140},back:[],front:[],books:[],mir:0},wo=X.wo;if(v.flip===1&&!v.opt.dx){const up=v.pose==='idle'?0:v.pose==='raise'?v.k*26:26;wo.ly-=up}
  const wave=R&&R.wave;
  if(S&&(S.beh||wave)&&!wave)drawShark(c,S,T);
  if(wave)vagueLame(c,t,T,sg);if(S&&S.beh&&wave)drawShark(c,S,T);
  if(!arch){put(c,ISLEL);chains(c,T);snow(c,T,.35)}

  if(v.flip!==0&&!sg.walk){}
  for(const b of sg.beats)ARMS.sign(c,b,t,sg);
  /* sorts : ce qui passe derrière le Veilleur se dessine ici, le reste s'empile dans front */
  if(arch){pupitre(c,1);scribe(c,T,{hand:[H.x,H.y],qa:H.qa,slump:H.sl,warm:1,vein:1,eye:sg.eye?sg.eye(t):1,quill:!sg.beats.some(b=>b.k==='plume'&&t>b.t-.18&&t<b.t+.52)});breath(c,T,true)}
  const pre=[];for(const b of sg.beats)if(ARMS[b.k])ARMS[b.k](c,b,t,X,sg);
  if(S){const seen=new Set();for(const q of X.books){flatBook(c,q[0],q[1],q[2],q[3],T,false)}
    if(X.mir>0&&!(S.clipL===MF))standPage(c,MF,X.mir,T);if(X.mir>0&&S.clipL===MF)standPage(c,MF,X.mir,T);
    if(!S.beh){if(sg.script==='ventre')rayons(c,S,T,ez(S01(t,.6,1))*(1-S01(t,Th,.3)));if(C&&C.k==='fin'){if(t>C.t)phare(c,S,T,t,C,Th,wo);S.fin=0;S.finFx=finBreak(t-Th,ez(S01(t,C.t+.7,Th-C.t-.75)))}drawShark(c,S,T)}
    if(C&&C.k==='hamecon'&&t>Th&&t<Th+.9){}
    for(const q of X.books)flatBook(c,q[0],q[1],q[2],q[3],T,true)}
  /* ombre et Veilleur */
  c.fillStyle='rgba(0,0,0,.38)';c.beginPath();c.ellipse(VX+(v.opt.dx||0),HY+1,30*(1+(v.opt.dy||0)/200),5,0,0,TAU);c.fill();
  c.save();if(v.flip!==1){const f=Math.abs(v.flip)<.15?.15*Math.sign(v.flip||1):v.flip;c.translate(VX,0);c.scale(f,1);c.translate(-VX,0)}
  const w2=LB.drawWatcher(c,VX,HY,v.pose,T,Object.assign({id:1,k:v.k},v.opt));if(w2&&w2.lx!=null&&v.flip===1){wo.lx=w2.lx;wo.ly=w2.ly}
  if(v.blockT>0){c.save();c.globalAlpha*=v.blockA;LB.drawBlock(c,VX,HY,v.blockT,.9);c.restore()}c.restore();
  if(v.dome>0)LB.drawDome(c,VX,HY,{a:v.dome,t:T,warn:v.domeWarn});
  for(const f of X.front)f();
  if(S)for(const b of sg.beats)if(b.k==='croc')mors(c,t-b.t);
  /* contres */
  if(C&&t>C.t){const u=S01(t,C.t,Th-C.t),e=t-Th,k=C.k,hd=S&&sPt(S,T,.13,0),bd=S&&sPt(S,T,.45,0);
    if(k==='meche')cMeche(c,u,e,T);if(k==='oiseau')cOiseau(c,u,e,T);if(k==='rature')cRature(c,u,e,T,wo);if(k==='delie')cDelie(c,u,e,T,wo,[H.x,H.y],t);
    if(k==='colonne')cColonne(c,u,e,T,B2[0],B2[1],e<0?sPt(S,T,.42,.7):[540,266]);if(k==='couture')cCouture(c,u,e,T,S,wo);if(k==='comete')cComete(c,u,e,T,wo,e<0?sPt(S,T,.1,-.3):[446,176]);if(k==='livre')cLivre(c,u,e,T,bd);
    if(k==='pages')cPages(c,u,e,T,bd,wo);if(k==='hamecon')cHamecon(c,u,e,T,gueule2(S,T),wo);if(k==='brasier')cBrasier(c,u,e,T,bd);if(k==='const')cConst(c,u,e,T,bd,wo);
    if(/foudre|eclat|fin/.test(k)){const P=arch?[H.x,H.y]:k==='fin'?sPt(S,T,.42,-1.7):bd,tt=t-C.t,run=k==='fin'?1.1:1.2;if(k==='eclat'&&t<Th+.5){gold(c,[[wo.lx,wo.ly],[lp(wo.lx,W_.mx-60,ez(S01(t,Th-.35,.25))),lp(wo.ly,W_.my+30,ez(S01(t,Th-.35,.25)))]],7,(t>Th-.35?1:0)*(1-S01(t,Th+.1,.4)))}
      if(k==='fin'){star8g(c,wo.lx,wo.ly,46*ez(S01(t,C.t,.4))*(1-S01(t,Th+.3,.5)),T,1);hitFx(c,e,P,.95,12)}
      else if(tt<K.hit[k]+1.5){FOU.charge(c,tt,[wo.lx,wo.ly],run);FOU.foudre(c,tt,K.hit[k],P,k==='eclat',HY+4)}
      if(k==='eclat'&&e>0)chips(c,W_.mx-70,W_.my+40,e,{n:26,v:300,s:15,seed:53,a0:0,da:TAU,life:1.4,g:500})}}
  if(wave&&t<Th+.2){}
  c.restore();
  if(arch)roomFront(c,T);else voidFront(c,T);
  D.vign(c,.5+.12*(dk>0?1:0));
  if(sg.hud)sg.hud(c,t)}
/* le faisceau final passe derrière le corps et ne touche que la plume */
function phare(c,S,T,t,C,Th,wo){const P=sPt(S,T,.42,-1.7);if(t<Th+.3){const q=ez(S01(t,C.t+.5,.4)),a=1-S01(t,Th,.3),L0=[wo.lx,wo.ly],dx=P[0]-L0[0],dy=P[1]-L0[1],l=Math.hypot(dx,dy),E1=[L0[0]+dx*q,L0[1]+dy*q];for(const [w,col,o] of [[54,AMB.d,.3],[34,AMB.b,.5],[13,AMB.l,.85]])fa(c,PP([[L0[0]+dy/l*4,L0[1]-dx/l*4],[E1[0]+dy/l*w*q,E1[1]-dx/l*w*q],[E1[0]-dy/l*w*q,E1[1]+dx/l*w*q],[L0[0]-dy/l*4,L0[1]+dx/l*4]]),col,o*a*(q>0?1:0))}}
/* bout de la mâchoire du bas, où l'hameçon se plante */
function gueule2(S,T){const H=sPt(S,T,.2,0),s=SC(),j=S.jaw*.62,ca=Math.cos(S.a),sa=Math.sin(S.a),x=(-70*Math.cos(j)-5*Math.sin(j))*s,y=(28+70*Math.sin(j)-5*Math.cos(j))*s;return[H[0]+(x*ca-y*sa)*S.fl,H[1]+x*sa+y*ca]}
/* la lune avalée éclaire le combat à travers les côtes : grands rayons froids découpés */
function rayons(c,S,T,k){if(k<=0)return;const G=sPt(S,T,.5,.1);c.save();for(let i=0;i<11;i++){const a=.35+i*.24+Math.sin(T*.5+i)*.05,w=.052+.02*Math.sin(i*2.1);fa(c,PP([[G[0]+Math.cos(a)*30,G[1]+Math.sin(a)*24],[G[0]+Math.cos(a-w)*760,G[1]+Math.sin(a-w)*560],[G[0]+Math.cos(a+w)*760,G[1]+Math.sin(a+w)*560]]),'#b9d3e4',(.17+.05*Math.sin(T*2+i))*k)}c.restore()}

/* ======================= transition : la lune avalée ======================= */
const LU={dive:[.6,1.9],fall:[1.6,3.1],circle:[3.2,5.4],jaws:[5.5,6.7,7.08],eyes:[8.4,10.0],belly:[9.8,11.0],fill:[10.2,12.2],roar:[11.6,13.2],len:15.5};
/* il bondit de la mer de feuillets, immense, et prend la lune dans sa gueule */
const GULP=(()=>{const q=(nxX,Y,a,jaw)=>({X:nxX+.45*SL*2.2*Math.cos(a),Y:Y+.45*SL*2.2*Math.sin(a),a,jaw});return[[5.5,q(900,600,.8,.5)],[6.15,q(800,232,.5,1.35)],[6.5,q(786,214,.44,1.6)],[6.92,q(630,226,.22,1.55),2],[7.08,q(616,240,.14,.04),2],[7.4,q(606,250,.08,.04)],[8.3,q(500,700,-.45,.04),2]]})();
function gulp(c,t,T){if(t<5.5||t>8.3)return;let i=1;while(i<GULP.length-1&&GULP[i][0]<=t)i++;const a=GULP[i-1],b=GULP[i];let u=cl((t-a[0])/(b[0]-a[0]));u=b[2]===2?u*u:ez(u);const m=n=>lp(a[1][n],b[1][n],u);drawShark(c,{X:m('X'),Y:m('Y'),a:m('a'),jaw:m('jaw'),bite:0,gash:.35,tear:0,eyesK:1,fl:1,sc:2.2},T);W_.S=null}
function luneDraw(c,t,T){W_.adv=0;const k=LU;W_.bites=3;W_.crack=1;const f=S01(t,k.fall[0],k.fall[1]-k.fall[0]),snap=k.jaws[2],gone=t>snap,sink=S01(t,snap,.7);
  W_.moon=gone?0:1;W_.ms=lp(LM.s,.45,f*f);W_.mx=lp(LM.x,690,ez(f))+(t<k.fall[0]?Math.sin(T*47)*2.6:0);W_.my=lp(LM.y,304,f*f)+(f>=1?Math.sin(T*1.7)*4:0);W_.mr=-.5*f*f;const dn=ez(S01(t,snap-.25,.3))*(1-.62*ez(S01(t,k.belly[0],1.2)));W_.dark=lp(.05,.9,dn)*(t>snap-.25?1:1)-0;if(t>k.belly[0])W_.dark=Math.max(.22,W_.dark-.5*ez(S01(t,k.belly[0]+.6,1.8)));
  const jw=ez(S01(t,k.jaws[0],k.jaws[1]-k.jaws[0]))*(1-ez(sink));W_.under=(c,T)=>{gulp(c,t,T);if(t>5.5&&t<8.4&&dn>0){c.fillStyle='rgba(2,6,20,'+.62*dn+')';c.fillRect(-60,-60,W+120,H)}
    if(t>k.circle[0]&&t<k.circle[1]){const a=(t-k.circle[0])/(k.circle[1]-k.circle[0])*TAU*1.25+.6;if(Math.sin(a)<0)finCut(c,690+Math.cos(a)*210,352+Math.sin(a)*14,T,.62)}};
  let s=0;s=Math.max(s,9*(t>k.fall[1]?1-S01(t,k.fall[1],.5):0),16*(gone?1-S01(t,snap,.7):0),3*jw*(gone?0:1),7*ez(S01(t,k.roar[0],.3))*(1-S01(t,k.roar[1]-.6,.6)));
  const z=1+.09*ez(S01(t,3.2,3.4))*(1-ez(S01(t,snap+.2,1)))+.07*ez(S01(t,9.6,1.6))*(1-ez(S01(t,13.2,1.6)));
  c.save();if(z>1.0005){const q=ez(S01(t,snap,1.5));c.translate(560,270);c.scale(z,z);c.translate(-560,-270)}c.translate(Math.sin(T*91)*s,Math.cos(T*73)*s*.6);voidBack(c,T);
  if(f>=1&&!gone){c.save();c.beginPath();c.rect(0,356,W,60);c.clip();for(let i=0;i<9;i++){const w=74-i*6+Math.sin(T*2+i)*8;c.fillStyle='rgba(190,214,230,'+(.24-.02*i)+')';c.fillRect(690-w,358+i*5,w*2,2)}c.restore()}
  if(t>k.circle[0]&&t<k.circle[1]){const a=(t-k.circle[0])/(k.circle[1]-k.circle[0])*TAU*1.25+.6;if(Math.sin(a)>=0)finCut(c,690+Math.cos(a)*210,372+Math.sin(a)*10,T,.72)}
  /* il plonge derrière l'île */
  if(t<k.dive[1]+.3){const u=S01(t,k.dive[0],k.dive[1]-k.dive[0]),S={X:lp(690,800,ez(u)),Y:lp(184,760,u*u),a:lp(.2,-1.2,ez(u*1.3)),jaw:.8*(1-u),bite:0,gash:.4,tear:0,eyesK:lp(.15,1,u),fl:1,clipY:400};drawShark(c,S,T)}
  spray(c,790,372,t-k.dive[1]+.35,60,47,420);spray(c,690,366,t-k.fall[1],90,49,470);spray(c,690,366,t-snap,110,51,560);spray(c,800,366,t-5.75,70,57,520);spray(c,640,366,t-7.95,80,59,480);
  put(c,ISLEL);chains(c,T);if(dn>0&&t<k.belly[0]+3){c.fillStyle=D.lg(c,0,286,0,350,[[0,'rgba(2,6,20,0)'],[1,'rgba(2,6,20,'+.5*dn+')']]);c.fillRect(-60,286,W+120,320)}snow(c,T,.35);
  if(gone){const A=ez(S01(t,k.belly[0],1.2));/* dans le noir, les yeux s'ouvrent un à un ; puis la lune s'allume derrière les côtes et le corps apparaît */
    W_.adv=1;const rr=ez(S01(t,k.roar[0],.4))*(1-ez(S01(t,k.roar[1]-.3,.6))),S={X:lp(600,640,ez(S01(t,13,1.5))),Y:200+Math.sin(T*.9)*5,a:.06+.16*rr-.0,jaw:.15+.85*rr,bite:0,gash:.1+.78*ez(S01(t,k.belly[0],.9)),tear:0,eyesK:1,fl:1};
    if(A>0)drawShark(c,S,T,A);
    if(A<1){const N=BOSS_T.shark.eyes.concat(EYES3);N.forEach(([u,dy,s0],i)=>{const o=ez(S01(t,k.eyes[0]+i*.1,.22))*(1-A),q=sPt(S,T,u,0),y=q[1]+dy*SC();if(o<=0)return;c.save();c.globalAlpha=Math.min(1,o*2)*(1-A);c.translate(q[0],y);c.rotate(-.5+(i%7)*.23);c.fillStyle='#c6d8e3';c.beginPath();c.ellipse(0,0,s0*1.25,s0*.85*o+.2,0,0,TAU);c.fill();c.fillStyle='#04070b';c.fillRect(-.8,-s0*.8*o,1.6,s0*1.6*o);c.restore()})}}
  hero(c,T,{pose:t>k.jaws[1]&&t<snap+1.4||t>k.roar[0]&&t<k.roar[1]?'block':'idle',lamp:1,glow:.6});c.restore();voidFront(c,T);D.vign(c,.6);
  const n=8*ez(S01(t,k.fill[0],k.fill[1]-k.fill[0])),i=Math.floor(n);if(t>k.fill[0]-1)pips(c,930,44,t<k.fill[0]?0:n,8,t<k.fill[1]&&i>0?[i-1,1-(n-i)]:null,'Grand Blanc',true)}

/* ======================= figures et plans ======================= */
const fig=o=>{o.beats=o.beats||[];if(o.contre)o.th=o.contre.t+K.hit[o.contre.k];const m=o.w;W_.adv=m==='adv'?1:0;if(!o.draw)o.keys=(m==='arch'?trackR:track)(o);W_.adv=0;return o};
const B=(k,t,o)=>Object.assign({k,t},o||{}),A_='arch',V_='void',D3='adv';
const seg=(w,beats,ck,o)=>{const e=pose(beats),Tc=e+K.lag;return fig(Object.assign({},{w,beats,contre:ck?{k:ck,t:Tc}:null,len:ck?Tc+K.hit[ck]+2.1:e+.9},o||{}))};
const trSeg=()=>({w:A_,beats:[],len:PLV[1].d-1.1,draw:(c,t,T)=>{PLV[1].draw(c,t+1.1,T)}});
const finSeg=()=>({w:V_,beats:[],len:PLV[3].d+4.2,draw:finDraw});
/* fin : plan validé, puis la caméra s'approche du pupitre et le nom s'écrit, en lumière (écriture illisible : aucun mot inventé) */
function finDraw(c,t,T){const d=PLV[3].d,z=ez(S01(t,d-.6,1.6));c.save();if(z>0){const q=1+3.1*z;c.translate(lp(0,480,z),lp(0,270,z));c.scale(q,q);c.translate(lp(0,-604,z),lp(0,-326,z))}
  const lm=ez(S01(t,.2,2.4)),lv=1-ez(S01(t,3,2));W_.moon=1;W_.bel=1-S01(t,.2,.6);W_.dark=.22*(1-ez(S01(t,0,1.6)));W_.ml=ez(S01(t,.3,2.6));W_.ms=lp(.28,LM.s,lm);W_.mx=lp(618,LM.x,lm);W_.my=lp(206,LM.y,lm)-Math.sin(lm*Math.PI)*30;PLV[3].draw(c,t,T);W_.bel=1;W_.ml=1;W_.dark=0;
  if(z>0){const N=[];for(let i=0;i<=70;i++){const u=i/70,x=lp(590,628,u),y=lp(331.6,318,u)+Math.sin(u*34)*2.3*(1-.35*u)+Math.sin(u*13)*1.3-(i<6?5-i:0)*.6;N.push([x,y])}const w=S01(t,d+.6,2.2);if(w>0){const Q=part(N,0,w);rim(c,Q,'rgba(232,151,58,.4)',2.2);rim(c,Q,'#5b2d0c',1);rim(c,Q,'#ffd27a',.55);if(w<1){const p=Q[Q.length-1];star8g(c,p[0],p[1],5,T*5,1)}}}c.restore();if(z>0)D.vign(c,.45*z)}
const design=()=>({w:D3,beats:[],len:12,draw:(c,t,T)=>{W_.dark=.3;voidBack(c,T);put(c,ISLEL);chains(c,T);snow(c,T,.35);const k=ez(S01(t,3.2,1.6)),rr=ez(S01(t,6.2,.4))*(1-ez(S01(t,8,.6)));
    if(k<1){W_.adv=0;drawShark(c,{X:640,Y:200+Math.sin(T*.9)*5,a:0,jaw:.4,bite:0,gash:.5,tear:0,eyesK:1,fl:1},T,1-k)}W_.adv=1;if(k>0)drawShark(c,{X:640,Y:200+Math.sin(T*.9)*5,a:.02+.12*rr,jaw:.35+.6*rr,bite:0,gash:lp(.5,.9,k),tear:0,eyesK:1,fl:1},T,k);hero(c,T,{});voidFront(c,T);D.vign(c,.5)}});
const hudS=(b0,b1,v0,v1,tb,tv)=>(c,t)=>{pips(c,930,44,t<tb?b0:b1,8,t>tb&&t<tb+1?[b1-1,1-(t-tb)]:null,'Grand Blanc',true);pips(c,28,44,t<tv?v0:v1,4,t>tv&&t<tv+1?[v0-1,1-(t-tv)]:null,'Veilleur')};
const PLANS=[
 {id:'entree',g:'Le Scribe',label:'Entrée',note:"<b>Entrée, sans arrêt du jeu.</b> Le Veilleur s'avance dans les archives. L'homme recopie sa page et ne lève pas les yeux (carton n° 28). C'est la plume qui le voit : son œil s'ouvre, elle se dresse, la main suit. Le Veilleur lève sa lanterne.",segs:()=>[fig({w:A_,walk:[3.4,6.2],beats:[],len:8.6,eye:t=>ez(S01(t,3.8,.5)),keysX:1})]},
 {id:'fouet',g:'Le Scribe',label:'Fouet et plume',note:"<b>Fouet et plume.</b> L'encre écrit un arc au ras des dalles : le fouet fauche, on <b>saute</b>. Puis elle file droit jusqu'aux pieds du Veilleur : la plume pique au bout de son fil, on <b>bloque</b>. <b>Contre, la mèche</b> : l'encre restée au sol prend feu, la flamme remonte le trait, le bras, jusqu'à la plume.",segs:()=>[seg(A_,[B('fouet',2.1),B('plume',3.5)],'meche')]},
 {id:'feuillet',g:'Le Scribe',label:'Feuillet et fouet',note:"<b>Feuillet et fouet.</b> L'encre s'étale en flaque autour du Veilleur : la page du pupitre se soulève, grandit et s'abat, on <b>tient</b>. Elle se déchire en deux sur le dôme. Puis le fouet, on <b>saute</b>. <b>Contre, l'oiseau</b> : la page se plie en oiseau de lumière et fond sur le Scribe.",segs:()=>[seg(A_,[B('feuillet',2.4),B('fouet',4.0)],'oiseau')]},
 {id:'plumes',g:'Le Scribe',label:'Trois plumes',note:"<b>Trois plumes.</b> Trois plumes d'encre se dressent. La première part : <b>bloquer</b>. La deuxième : <b>bloquer</b>. La troisième se plante et fauche : <b>sauter</b>. Chaque plume bloquée se casse en deux. <b>Contre, la rature</b> : la lanterne écrit à son tour, deux grands traits d'or barrent le Scribe comme une page fausse.",segs:()=>[seg(A_,[B('dard',2.3,{i:0}),B('dard',3.4,{i:1}),B('fauche',4.7,{i:2})],'rature')]},
 {id:'rage0',g:'Le Scribe',label:'Rage et transformation',note:"<b>Rage · La page recopiée.</b> Les lettres quittent les murs, neuf copies de la même page se dressent et serrent le dôme, puis reculent et restent pendues au fond. Cinq actions : <b>tenir, bloquer, bloquer, sauter, bloquer</b> (Facile : tenir et deux blocages). <b>Le contre est la transformation</b>, sans foudre : la lanterne allume les neuf copies une à une, leurs lettres d'or se décrochent et reviennent toutes dans la plume, qui déborde de lumière ; la main s'arrête, la plume quitte ses doigts, nage, s'enfonce dans son dessin ; l'aileron fend la neige, la salle s'arrache comme une page (plan validé le 19 décembre, premier plan désormais fixe).",segs:()=>[seg(A_,[B('copie',4.3,{from:2.5}),B('dard',5.6,{i:0}),B('dard',6.7,{i:1}),B('fouet',8.0),B('plume',9.3)],'delie',{script:'copie',toTr:1}),trSeg()]},

 {id:'plongee',g:'Le Grand Blanc',label:'Plongée',note:"<b>Plongée.</b> Un livre s'ouvre à plat, le requin y plonge tout entier. L'aileron fend les dalles en suivant l'arc d'encre : on <b>saute</b>. Un second livre s'ouvre, il en jaillit gueule ouverte : on <b>bloque</b>. <b>Contre, la colonne</b> : la page d'où il est sorti s'allume, les lettres montent en colonne d'or et le soulèvent.",segs:()=>[seg(V_,[B('aileron',3.0),B('surgit',4.5,{keep:2.8})],'colonne')]},
 {id:'flanc',g:'Le Grand Blanc',label:'Flanc ouvert',note:"<b>Flanc ouvert.</b> Son flanc se fend en grand : pages, lettres et givre y sont happés, on <b>tient</b> sous l'aspiration jusqu'à ce que les côtes claquent. Puis il mord : on <b>bloque</b>. <b>Contre, la couture</b> : une aiguille de lumière recoud le flanc comme un cahier et serre le fil.",segs:()=>[seg(V_,[B('flanc',2.6),B('croc',4.1)],'couture')]},
 {id:'larme',g:'Le Grand Blanc',label:'Larme d\'encre',note:"<b>Larme d'encre.</b> L'orbite vide gonfle une perle, qui tombe et dérive vers le Veilleur. On <b>tient</b> : le vortex du jeu la happe tout entière ; quand la boule, pleine, se fend et tremble, on <b>relâche</b>. Puis il crache une seconde larme : elle éclate au sol et court au ras des dalles, on <b>saute</b>. <b>Contre, la comète</b> : la larme, devenue d'or, retourne dans l'orbite ; tous les yeux se ferment.",segs:()=>[seg(V_,[B('larme',3.0),B('gicle',4.7)],'comete')]},
 {id:'livre',g:'Le Grand Blanc',label:'Livre claqué',note:"<b>Livre claqué.</b> Au bout de fils d'encre, un livre s'ouvre en gueule, dents de pages déchirées, et claque : <b>bloquer</b>. Un deuxième : <b>bloquer</b>. Une fois sur trois, un troisième part à plat au ras des dalles : <b>sauter</b>. <b>Contre, le livre animé</b> : le livre se rouvre, un Veilleur de papier doré s'en dresse et frappe de sa lanterne.",segs:()=>[seg(V_,[B('livre',2.3,{i:0}),B('livre',3.45,{i:1}),B('rase',4.8)],'livre')]},
 {id:'rage1',g:'Le Grand Blanc',label:'Rage · La bibliothèque renversée',note:"<b>Rage · La bibliothèque renversée</b> (à 4 PV en Normal, 6 en Difficile). Les rayonnages se retournent au-dessus du Veilleur et versent leurs livres, le temps du premier coup ; ensuite ils restent suspendus. Cinq actions : <b>tenir</b> sous l'averse de livres, <b>bloquer, bloquer</b> (livres), <b>sauter</b> (aileron), <b>bloquer</b> (il jaillit). Facile : tenir et deux blocages. <b>Contre</b> : la foudre ; les étagères retombent.",segs:()=>[seg(V_,[B('chute',4.4,{from:2.4}),B('livre',5.7,{i:0}),B('livre',6.85,{i:1}),B('aileron',9.1),B('surgit',10.6)],'foudre',{script:'biblio'})]},
 {id:'ult1',g:'Le Grand Blanc',label:'Ultime · La lune dévorée',note:"<b>Ultime · La lune dévorée</b> (dernier PV). Entre les coups, il se retourne et <b>croque la lune</b> : trois bouchées, à pleines dents, les éclats tombent. Six actions : <b>tenir</b> (flanc), <b>sauter</b> (aileron), <b>relâcher</b> (larme), <b>bloquer</b> (livre), un <b>souvenir</b> (ne rien faire), <b>bloquer</b> (morsure). Facile : tenir, relâcher, bloquer. <b>Contre</b> : la foudre le frappe et la lanterne arrache un éclat à la lune, qui se fend.",segs:()=>[seg(V_,[B('flanc',2.8),B('lune',0,{i:0}),B('aileron',5.2),B('lune',0,{i:1}),B('larme',8.2),B('livre',9.7,{i:0}),B('souv',13.0,{im:'cloche'}),B('lune',0,{i:2}),B('croc',14.5)],'eclat',{script:'ult2'})]},

 {id:'absorbe',g:'Les souvenirs',label:'Ne rien faire (réussite)',note:"<b>Un souvenir</b> est un dessin au trait, pâle, givré, sans masse, tiré d'un livre : visage, main, cloche, maison, oiseau, enfant. Un vrai coup est une masse sombre. Il vient lentement, sans aucun signe au sol. <b>On ne fait rien</b> : la lanterne l'avale, le trait se dévide en fil d'or jusqu'à la flamme et repart en lettres. Pas de vortex : le vortex, c'est tenir. Aucun PV rendu.",segs:()=>['visage','oiseau','enfant'].map((im,i)=>seg(V_,[B('souv',4.0,{im})],null,{hud:hudS(5,5,3,3,99,99)}))},
 {id:'renvoye',g:'Les souvenirs',label:'Bloqué (rendu au requin)',note:"<b>Bloquer par réflexe</b> : le dessin rebondit sur la garde, tournoie, le requin l'avale. Sa lueur descend jusqu'au flanc : <b>+1 PV</b> pour lui (un par sort au plus, jamais au-dessus du départ de la partie).",segs:()=>[seg(V_,[B('souvTap',3.4,{im:'main'})],null,{hud:hudS(5,6,3,3,5.35,99)})]},
 {id:'arrache',g:'Les souvenirs',label:'Arraché (Difficile)',note:"<b>Souvenir arraché, Difficile seulement.</b> Après le dernier coup bloqué d'une figure, la page touchée blanchit et un dessin s'en détache : <b>on ne fait rien</b>, il ne faut pas bloquer une fois de trop. Jamais en rage ni en ultime, jamais dans une figure qui a déjà un souvenir.",segs:()=>[seg(V_,[B('livre',2.3,{i:0}),B('livre',3.45,{i:1}),B('arrache',6.3,{hit:3.45,im:'enfant'})],null)]},

 {id:'lune',g:'La lune avalée',label:'Transition',note:"<b>Transition, sans arrêt ni carton.</b> Il plonge. La lune mordue se décroche et tombe dans la mer de feuillets. L'aileron tourne autour d'elle ; <b>il bondit de la mer, gueule ouverte, la prend tout entière et referme les dents</b> : plus de lumière que la lanterne. Dans le noir, les yeux s'ouvrent un à un ; la lune se rallume derrière ses côtes, le corps paraît, sa vie <b>repart à pleine</b>. Il hurle.",segs:()=>[{w:V_,beats:[],len:LU.len,draw:luneDraw}]},
 {id:'design',g:'La lune avalée',label:'Avant / après',note:"<b>Le Grand Blanc avancé.</b> Même bête, même dessin : la lune luit dans son ventre, derrière les côtes ouvertes ; quinze yeux au lieu de sept ; crête de givre ; aileron-plume et queue allongés ; peau plus sombre, corps plus grand. Le ciel n'a plus de lune : la lumière du combat vient de lui.",segs:()=>[design()]},

 {id:'miroir',g:'Le Grand Blanc avancé',label:'Page-miroir',note:"<b>Page-miroir.</b> Une page se dresse, il s'y enfonce tout entier, puis en ressort et mord : <b>bloquer</b>. La page se replie ; une autre se dresse derrière, le trait d'encre part de là, le Veilleur se retourne : <b>bloquer</b>. L'aileron repasse sous lui : <b>sauter</b>. <b>Contre, de page en page</b> : le rayon entre dans les pages, saute de l'une à l'autre et ressort de toutes à la fois.",segs:()=>[seg(D3,[B('mirF',2.3),B('mirB',4.1),B('retour',5.6)],'pages')]},
 {id:'machoire',g:'Le Grand Blanc avancé',label:'Double claquement',note:"<b>Double claquement</b> (à la place de la seconde mâchoire). Sa mâchoire se déboîte, grande ouverte, et claque : <b>bloquer</b>. Elle se rouvre et claque encore : <b>bloquer</b>. Puis il se retourne et fauche de la queue : <b>sauter</b> (Facile : les deux claques seulement). <b>Contre, l'hameçon</b> : la lanterne lance un hameçon de lumière, ferre la mâchoire du bas et la tire jusqu'au sol.",segs:()=>[seg(D3,[B('mach',2.2),B('mach',3.4),B('queue',4.9)],'hamecon')]},
 {id:'tempete',g:'Le Grand Blanc avancé',label:'Tempête de pages',note:"<b>Tempête de pages.</b> Il souffle, les feuillets tournent autour du Veilleur et se resserrent : <b>tenir</b>. Il mord à travers : <b>bloquer</b>. L'aileron : <b>sauter</b>. <b>Contre, le brasier</b> : les pages qui tournent encore prennent feu et la spirale repart sur lui.",segs:()=>[seg(D3,[B('tempete',2.7),B('croc',4.1),B('aileron',6.4)],'brasier')]},
 {id:'etoile',g:'Le Grand Blanc avancé',label:'Étoile avalée',note:"<b>Étoile avalée.</b> Une étoile remonte du ventre à la gueule et dérive : <b>tenir, relâcher</b> quand la boule tremble. Puis deux morsures : <b>bloquer, bloquer</b>. <b>Contre, la constellation</b> : la lumière gardée s'ouvre en dix étoiles, elles dessinent une lanterne autour du requin et se referment sur lui.",segs:()=>[seg(D3,[B('etoile',3.3),B('croc',4.8),B('croc',6.0)],'const')]},
 {id:'rage3',g:'Le Grand Blanc avancé',label:'Rage · La lune dans le ventre',note:"<b>Rage · La lune dans le ventre</b> (à 4 PV en Normal, 6 en Difficile). Tout s'éteint sauf son ventre : la lumière passe entre les côtes et balaie la scène. Six actions : <b>tenir</b> (flanc), <b>bloquer, bloquer</b> (double claquement), <b>sauter</b> (queue), <b>relâcher</b> (étoile), <b>bloquer</b> (morsure). Facile : tenir et deux blocages. <b>Contre</b> : la foudre.",segs:()=>[seg(D3,[B('flanc',3.2),B('mach',4.8),B('mach',6.0),B('queue',7.5),B('etoile',10.6),B('croc',12.1)],'foudre',{script:'ventre'})]},
 {id:'ult2',g:'Le Grand Blanc avancé',label:'Ultime · La page se referme',note:"<b>Ultime · La page se referme</b> (dernier PV). Le ciel était une page : elle descend d'un cran à chaque coup. Six actions : <b>tenir</b> (tempête), <b>sauter</b> (aileron), <b>relâcher</b> (étoile), <b>bloquer</b> (livre), un <b>souvenir</b> (ne rien faire), <b>bloquer</b> (morsure). Facile : tenir, relâcher, bloquer. <b>Contre final</b> : la lanterne éclaire la plume-aileron, qui se brise en morceaux. La lune remonte au ciel, il se défait en feuillets, la salle et le Scribe reviennent (plan validé) ; <b>au bas de la page, un nom s'écrit</b> (texte n° 32 ; écriture illisible, aucun nom inventé).",segs:()=>[seg(D3,[B('tempete',2.9),B('aileron',5.4),B('etoile',8.5),B('livre',10.0,{i:0}),B('souv',13.4,{im:'visage'}),B('croc',14.9)],'fin',{script:'ult3'}),finSeg()]},

 {id:'maree',g:'Difficile',label:'Rage · Marée de feuillets',note:"<b>Rage du Difficile · Marée de feuillets</b> (partie 2, à 3 PV). La mer de pages se dresse en vague. Six actions : <b>sauter</b> (aileron), <b>bloquer</b> (il jaillit), <b>tenir</b> (la vague s'abat), <b>bloquer</b> (livre), <b>sauter</b> (livre au ras), <b>bloquer</b> (morsure). <b>Contre</b> : la foudre la fend, elle retombe en neige.",segs:()=>[seg(V_,[B('aileron',3.4),B('surgit',4.9),B('vague',7.6,{from:6.4}),B('livre',8.9,{i:0}),B('rase',10.3),B('croc',11.7)],'foudre',{script:'maree'})]},
 {id:'nuit',g:'Difficile',label:'Rage · Les yeux de la nuit',note:"<b>Rage du Difficile · Les yeux de la nuit</b> (partie 3, à 2 PV ; <b>proposition, la décision laissait cette rage à dessiner</b>). La nuit d'encre monte, un œil immense s'ouvre dans le ciel à chaque coup. Six actions : <b>bloquer</b> (page-miroir devant), <b>bloquer</b> (derrière), <b>sauter</b> (l'aileron repasse), <b>tenir</b> (tempête), <b>bloquer, bloquer</b> (double claquement). <b>Contre</b> : la foudre, tous les yeux se ferment d'un coup.",segs:()=>[seg(D3,[B('mirF',2.9),B('mirB',4.7),B('retour',6.2),B('tempete',8.9),B('mach',10.4),B('mach',11.6)],'foudre',{script:'nuit'})]}
];

/* ======================= page ======================= */
const cv=document.getElementById('cv'),CX=cv.getContext('2d');let dpr=1;function fit(){dpr=Math.min(2,window.devicePixelRatio||1);cv.width=960*dpr;cv.height=540*dpr}fit();addEventListener('resize',fit);
let plan=null,segs=[],total=0,clock=0,last=0,speed=1,paused=false,FZ=null,curSeg=-1;const $=id=>document.getElementById(id);
function setPlan(id){plan=PLANS.find(p=>p.id===id)||PLANS[0];segs=plan.segs();total=segs.reduce((s,g)=>s+g.len,0);clock=0;curSeg=-1;document.querySelectorAll('#plans button').forEach(b=>b.classList.toggle('on',b.dataset.id===plan.id));$('note').innerHTML=plan.note;
  const tl=$('tl');tl.querySelectorAll('b').forEach(e=>e.remove());let off=0;for(const g of segs){for(const b of g.beats){if(GEST[b.k]==='libre')continue;const m=document.createElement('b');m.style.left=((off+b.t)/total*100)+'%';tl.appendChild(m)}if(g.th!=null){const m=document.createElement('b');m.className='c';m.style.left=((off+g.th)/total*100)+'%';tl.appendChild(m)}off+=g.len}}
function gestes(g){const L=[];for(const b of g.beats){const k=GEST[b.k],T=b.t;if(k==='libre')continue;if(k==='tap')L.push([T-.12,T+.25,GLAB.tap]);else if(k==='saut')L.push([T-.22,T+.3,GLAB.saut]);else if(k==='rien')L.push([T-1.2,T+.9,GLAB.rien]);else if(k==='tenir')L.push([b.from!=null?b.from:T-K.hold,T+(b.from!=null?0:.35),GLAB.tenir]);else{L.push([T-CH,T,GLAB.tenir]);L.push([T,T+.35,GLAB.relache])}}if(g.th!=null)L.push([g.contre.t,g.th+.4,'Contre',1]);return L}
function bar(si){const g=segs[si],el=$('bar');el.innerHTML='';g._g=gestes(g);g._g.forEach(x=>{const s=document.createElement('span');s.textContent=x[2];if(x[3])s.className='c';el.appendChild(s);x.el=s});const sp=document.createElement('span');sp.className='sp';el.appendChild(sp);
  if(g._g.length){const sm=document.createElement('small');sm.textContent=(segs.length>1?(si+1)+'/'+segs.length+' · ':'')+'frise de planche seulement';el.appendChild(sm)}
  for(const [lab,fn] of [['Pause',b=>{paused=!paused;b.classList.toggle('on',paused)}],['Lent',b=>{speed=speed===1?.35:1;b.classList.toggle('on',speed!==1)}]]){const b=document.createElement('button');b.textContent=lab;if(lab==='Pause'&&paused||lab==='Lent'&&speed!==1)b.className='on';b.onclick=()=>fn(b);el.appendChild(b)}}
function locate(T_){let u=((T_%total)+total)%total,i=0;while(i<segs.length-1&&u>=segs[i].len){u-=segs[i].len;i++}const g=segs[i];if(g.th!=null&&u>g.th)u=Math.max(g.th,u-K.stop);return[g,u,i]}
function step(T_,now){const [g,t,si]=locate(T_);if(si!==curSeg){curSeg=si;bar(si)}for(const x of g._g)x.el.classList.toggle('on',t>=x[0]&&t<=x[1]);$('tl').firstElementChild.style.width=((((T_%total)+total)%total)/total*100).toFixed(1)+'%';CX.setTransform(dpr,0,0,dpr,0,0);CX.globalAlpha=1;CX.clearRect(0,0,W,H);render(CX,g,t,now)}
/* l'horloge du décor suit celle du plan : Pause fige tout, Lent ralentit tout */
let amb=0;function frame(now){const dt=Math.min(.1,(now-last)/1000);last=now;if(FZ==null){if(!paused){clock+=dt*speed;amb+=dt*speed}step(clock,amb)}requestAnimationFrame(frame)}
(function ui(){const el=$('plans');for(const gn of [...new Set(PLANS.map(p=>p.g))]){const l=document.createElement('div');l.className='g';l.textContent=gn;el.appendChild(l);const r=document.createElement('div');r.className='r';el.appendChild(r);for(const p of PLANS.filter(p=>p.g===gn)){const b=document.createElement('button');b.textContent=p.label;b.dataset.id=p.id;b.onclick=()=>{FZ=null;setPlan(p.id)};r.appendChild(b)}}})();
$('tl').onclick=e=>{const r=$('tl').getBoundingClientRect();clock=(e.clientX-r.left)/r.width*total};
window.__seek=(id,s)=>{if(!plan||plan.id!==id)setPlan(id);FZ=s;step(s,s+2)};window.__plans=()=>PLANS.map(p=>{const g=p.segs();return[p.id,g.reduce((s,x)=>s+x.len,0),g[0].beats.map(b=>b.t),g[0].th]});
(document.fonts&&document.fonts.ready||Promise.resolve()).then(()=>{setPlan(new URLSearchParams(location.search).get('m')||PLANS[0].id);last=performance.now();requestAnimationFrame(frame)});
