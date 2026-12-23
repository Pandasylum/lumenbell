/* ---------- les gestes du Scribe, et ce que les contres font au Grand Blanc ----------
   Le Scribe est assis dans sa robe : elle reste au sol, tout le reste s'arme en arrière, s'abat avec la plume, encaisse. Entre deux sorts, il écrit.
   À l'impact, la plume est là où le jeu la met : les sorts partent d'elle, rien ne bouge pour le joueur.
   Une pose : x, y, qa, sl comme dans trackR ; l bascule du buste (- vers le Veilleur), q il se tasse, n la tête, en plus. */
const RS={x:600,y:326,qa:-1.9,sl:0,q:1};
const GE3=(()=>{const S1=avancee,am=secousse,e3=v=>v*v*(3-2*v),SOL=456,N=['x','y','qa','sl','l','q','n'],R0={...RS,l:0,q:0,n:0};
const FR={fouet:.95,plume:.85,feuillet:1.6,dard:.7,fauche:.7};
function cles3(sg){const L=[[0,R0]],der=()=>L[L.length-1],add=(t,o,m)=>{while(L.length>1&&der()[0]>=t-.012)L.pop();L.push([t,{...R0,...o},m])},tient=t=>{while(L.length>1&&der()[0]>t)L.pop();if(t>der()[0])L.push([t,der()[1]])},B=sg.beats;
  B.forEach((b,i)=>{const T=b.t,k=b.k;
    if(k==='fouet'){tient(T-.95);add(T-.42,{x:655,y:235,qa:-.8,sl:.45,l:.075,q:-.012,n:.05},'d');add(T-.2,{x:663,y:229,qa:-.95,sl:.4,l:.1,q:-.01,n:.09});add(T+.04,{x:562,y:326,qa:.35,sl:.2,l:-.1,q:.03,n:-.1},'a');add(T+.14,{x:554,y:333,qa:.5,sl:.35,l:-.12,q:.042,n:-.13},'d');add(T+.38,{x:567,y:329,qa:.3,l:-.085,q:.025,n:-.05});add(T+.95,{})}
    if(k==='plume'){tient(T-.85);add(T-.36,{x:659,y:270,qa:0,sl:.35,l:.06,q:.01,n:.05},'d');add(T-.18,{x:669,y:268,qa:-.08,sl:.3,l:.085,q:.012,n:.08});add(T,{x:560,y:300,qa:0,l:-.09,q:.02,n:-.08},'a');add(T+.1,{x:552,y:299,qa:.05,l:-.105,q:.024,n:-.1},'d');add(T+.36,{x:565,y:302,qa:0,l:-.07,q:.015,n:-.03});add(T+.95,{})}
    if(k==='feuillet'){/* la page touche en C, puis il pèse dessus de tout son corps jusqu'en T */const C=T-(b.from!=null?P3T.pese:0);tient(C-1.6);add(C-1.12,{x:586,y:316,qa:-1.2,sl:.6,l:-.05,q:.03,n:-.05});add(C-.98,{x:584,y:318,qa:-1.1,sl:.6,l:-.055,q:.034});add(C-.52,{x:641,y:215,qa:-1.5,sl:.35,l:.085,q:-.02,n:.08},'d');add(C-.26,{x:649,y:208,qa:-1.6,sl:.3,l:.105,q:-.02,n:.11});add(C,{x:572,y:306,qa:-.45,l:-.08,q:.02,n:-.08},'a');add(T-.02,{x:561,y:328,qa:-.2,sl:.35,l:-.135,q:.05,n:-.13});add(T+.12,{x:558,y:333,qa:-.1,sl:.35,l:-.14,q:.055,n:-.15},'d');add(T+.36,{x:572,y:324,qa:-.5,l:-.08,q:.02,n:-.04});add(T+.85,{})}
    if(k==='dard'||k==='fauche'){const g=k==='fauche'?1.35:1;tient(T-.7);add(T-.34,{x:638,y:248,qa:-1.15,sl:.2,l:.055*g,q:0,n:.05},'d');add(T-.2,{x:644,y:243,qa:-1.25,sl:.18,l:.07*g,n:.07});add(T-.02,{x:576,y:306,qa:-.2,l:-.065*g,q:.02,n:-.07},'a');add(T+.09,{x:566,y:310,qa:0,l:-.08*g,q:.026,n:-.09},'d');add(T+.5,{x:612,y:290,qa:-1.4,l:0})}
    if(k==='copie'){const f=b.from;tient(f-1);add(f-.3,{x:630,y:226,qa:-1.4,sl:.4,l:.05,q:-.01,n:.03});add(f,{x:636,y:220,qa:-1.5,sl:.3,l:.075,q:-.02,n:.07},'d');add(T-.2,{x:640,y:214,qa:-1.5,sl:.3,l:.09,q:-.02,n:.09});add(T+.05,{x:596,y:300,qa:-1,l:-.05,q:.02,n:-.08},'a');add(T+.35,{x:590,y:310,qa:-1,l:-.06,q:.02})}});
  if(sg.th!=null&&sg.contre.k!=='rate'){const h=sg.th,g=sg.contre.k==='delie'?1.2:1,F=sg.toTr?{x:596,y:327,sl:.16}:{};tient(sg.contre.t+.1);
    add(h,{x:600,y:312,l:-.02});add(h+.08,{x:656,y:232,qa:-.4,sl:-1.1,l:.15*g,q:-.01,n:.12},'d');add(h+.24,{x:668,y:246,qa:-.1,sl:-.8,l:.17*g,q:.01,n:.16});
    /* il bascule en avant et se rattrape au pupitre */
    add(h+.6,{x:592,y:320,qa:-.5,sl:.7,l:-.09,q:.05,n:-.1},'a');add(h+.74,{x:588,y:324,qa:-.4,sl:1.1,l:-.115,q:.06,n:-.16},'d');add(h+1.05,{x:592,y:322,qa:-.8,sl:.8,l:-.07,q:.04,n:-.06});add(h+1.7,F)}
  const fin=sg.toTr?{x:596,y:327,sl:.16}:{};if((sg.len||0)>der()[0]+.05)add(Math.max(sg.len,der()[0]+.2),fin);return L}
function pose3b(sg,t,T){const L=cles3(sg);let p;if(t<=0)p={...L[0][1]};else{let i=1;while(i<L.length-1&&L[i][0]<t)i++;const a=L[i-1],b=L[i]||a;let u=cl((t-a[0])/Math.max(1e-6,b[0]-a[0]));u=b[2]==='a'?u*u*u*.4+u*u*.6:b[2]==='d'?1-(1-u)*(1-u):e3(u);p={};for(const n of N)p[n]=lp(a[1][n],b[1][n],u)}
  /* il écrit : la main court sur la ligne, revient, trempe ; elle s'arrête net quand il lève la plume */
  let w=1;for(const b of sg.beats){const f=FR[b.k]||(b.k==='copie'?T:0),d=b.k==='feuillet'&&b.from!=null?b.t-P3T.pese-1.72:b.from!=null?b.from-1.1:b.t-(FR[b.k]||.7)-.12;w*=1-e3(S1(t,d,.12))*(1-e3(S1(t,b.t+.9,.35)))}if(sg.th!=null)w*=1-e3(S1(t,sg.contre.t-.25,.2));
  if(w>0){const c=(T*.62)%1,v=c<.82?c/.82:1-e3((c-.82)/.18);p.x+=w*(9-20*v+1.6*Math.sin(T*23));p.y+=w*(1.5*Math.sin(T*31)-(c>.82?7*Math.sin((c-.82)/.18*Math.PI):0));p.qa+=w*.09*Math.sin(T*23+1);p.n+=w*(.02-.035*v);p.sl+=.12*w}
  for(const b of sg.beats){const pe=b.k==='feuillet'&&b.from!=null?P3T.pese:0,d=t-b.t+pe;if(pe&&d>0&&d<pe){p.x+=1.1*Math.sin(t*57);p.y+=1*Math.sin(t*45)}if(d>0&&d<1&&FR[b.k]){p.l+=am(d,0,.008,34,7);p.n+=am(d,.03,.04,21,6)}if(b.k==='copie'&&t>b.from&&t<b.t){p.x+=.9*Math.sin(t*61);p.y+=.9*Math.sin(t*47)}}
  if(sg.th!=null&&sg.contre.k!=='rate'){const d=t-sg.th;p.l+=am(d,0,.02,43,6);p.n+=am(d,.1,.06,19,4)}
  p.l+=.006*Math.sin(T*1.1);p.q+=.004*Math.sin(T*1.1+.8);return{...p,q3:1}}
const inv=(p,l,q)=>{const y=(p[1]-q*SOL)/(1-q);return[p[0]-l*(SOL-y),y]};
/* le dessin : la robe se couche depuis le sol ; la main lointaine, elle, reste sur le pupitre */
let P=null;
function dessine3(c,T,p,o){const h=inv([p.x,p.y],p.l,p.q);c.save();c.transform(1,0,-p.l,1-p.q,p.l*SOL,p.q*SOL);P=p;try{scribe(c,T,{...o,hand:h,qa:p.qa,slump:p.sl,tete:p.n})}finally{P=null}c.restore()}
function loin(c){if(!P)return false;const I=q=>inv(q,P.l,P.q),T=K4.T,a=I([622,300]),b=I([630,326]);K4.poly(c,[a,[672,290],[678,331],b],T('gel',.16));K4.poly(c,[a,[672,290],[672,298],I([624,308])],T('gel',.5));K4.brise(c,[a,I([629,326])],T('or',.6),2.2);SC4.os4(c,I([628,310]),I([618,307]),4,3.6,.4);
  c.save();const k=1/(1-P.q);c.transform(1,0,P.l*k,k,-P.l*k*SOL,-P.q*k*SOL);for(let i=3;i>=0;i--){const x=600+i*5.4,y=308-i*1.9;SC4.griffe(c,[x+13,y-3],[x+4,y-4],[x-1,y+6],.5+.06*i)}c.restore();return true}
const souffle=(c,T,p,f)=>{c.save();c.translate(p.l*(SOL-250),p.q*(SOL-250));f();c.restore()};
/* poudre de ses ailes et feuilles du pupitre : ce que le geste secoue */
function effets3(c,sg,t){const nei=(d,w,g)=>{G4.paquets(c,716,150,d,w,g);G4.paquets(c,846,196,d-.05,w*1.3,g+1)};for(const b of sg.beats)if(FR[b.k])nei(t-b.t-.03,46,400+Math.round(b.t*7));if(sg.th!=null&&sg.contre.k!=='rate'){nei(t-sg.th-.02,90,420);nei(t-sg.th-.1,70,430);G4.paquets(c,612,326,t-sg.th-.62,50,440)}}
/* le Grand Blanc touché : le choc lui court du museau à la queue ; il se tord, la nageoire fouette, la mâchoire claque dans le vide */
function requin(S,sg,t){W_.td=null;if(!S||sg.th==null||sg.contre.k==='rate')return;const e=t-sg.th;if(e<0||e>2.2)return;const f=/foudre|eclat|fin/.test(sg.contre.k)?1.3:1,A=f*Math.exp(-e*1.75)*S1(e,.04,.16)*(1-e3(S1(e,1.7,.5)));
  W_.td={e,A,C:f*Math.sin(Math.PI*S1(e,0,.42))};S.a+=am(e,0,.15*f,11,2.4)*(S.fl<0?-1:1);S.Y+=am(e,.03,9*f,11,2.6);S.X+=am(e,0,4*f,47,6);S.jaw=Math.max(0,(S.jaw||0)+am(e,.05,.22,15,2.6));W_.fouet=(W_.fouet||0)+.55*A*Math.sin(e*11.5)}
const tord=u=>{const d=W_.td;return d?d.A*118*Math.sin(TAU*(u*.8-d.e*1.3)+.5)*(.07+.93*Math.pow(u,1.25))-d.C*150*(u-.12)*(u-.12)*Math.sign(u-.12):0};
return{pose:pose3b,dessine:dessine3,loin,souffle,effets:effets3,requin,tord}})();
