/* ===== gestes de combat du Colosse : le corps libre (COLOSSE.vif) à la place du corps raide, pour les seuls gestes faibles. La logique, les durées, les annonces, la course de la boule et les impacts restent ceux du jeu :
   chaque geste est une piste calée sur les états du jeu, ajoutée à sa pose de repos. on : dessin nouveau ou actuel. Demande 27-fins-kit.js et COLOSSE.vif (PR 532). ===== */
const GST=(()=>{const {ez,cl,lerp,choc,TAU,sin,cos,rouleau,heurt}=DEF,L0=COLOSSE.draw,O0=COLOSSE.ombres,D=DECK;let on=false,geste='',M0=null,sol=null;
 /* pose neutre : ce que chaque piste ajoute se mesure depuis elle */
 const N0={rx:0,ry:0,hx:0,hy:0,b:0,v:0,a:0,te:0,ja:0,F:[0,0,0],P:[0,0,0],H:[0,0],N:[0,0],no:0,ho:0,q:[0,0,0,0,0,0],wL:0,wR:0,pL:0,pR:0,pl:0,pr:0,feu:0,foy:0,ca:0,yeux:0},P_=K=>piste([[0,N0],...K]);
 /* ---- le pont ---- */
 /* coup reçu au torse ou à la tête : le choc plie le tronc, un pas en arrière rattrape le poids, il secoue la tête et revient. a : instant du coup */
 const recul=(a,d,F0)=>[
  [a,{hx:F0.hx,hy:F0.hy,b:F0.b,v:F0.v,a:F0.a,te:F0.te,H:F0.H,N:F0.N,F:F0.F||[0,0,0],P:F0.P||[0,0,0],ja:F0.ja||0}],
  [a+.07,{hx:26,hy:6,b:.05,v:.1,a:.2,te:-.34,ja:18,H:[-34,-74],N:[30,-34],no:.8,yeux:-1,ca:.5,feu:-.5,foy:.4,wL:-.5,wR:-.44,pl:.3,pr:-.3,q:[8,-10,30,-40,46,-90]},'o'],
  [a+.16,{te:.42,hx:40,hy:14,b:.08,v:.12,a:.18,H:[-10,-96],N:[-34,-46],no:.7}],
  [a+.1,{P:F0.P||[0,0,0]}],[a+.18,{P:[24,-22,-.35]}],[a+.27,{P:[46,0,0]},'i'],
  [a+.34,{hx:46,hy:30,b:-.02,v:-.02,a:-.04,te:.2,ja:8,H:[-26,-16],N:[-90,-40],no:.35,wL:.2,wR:.2,feu:-.4,q:[24,0,40,-4,60,10]}],
  [a+.46,{te:-.16,ja:3,hx:40,hy:26,yeux:-.4}],[a+.56,{te:.1,b:.01,a:.02}],[a+.66,{te:-.05,hx:28,hy:20,N:[-76,-30],H:[-8,-10],ca:.2,feu:-.15,wL:.04,wR:.04}],
  [a+.6,{F:F0.F||[0,0,0]}],
  [a+d-.34,{P:[46,0,0]}],[a+d-.22,{P:[22,-18,.2]}],[a+d-.1,{P:[0,0,0]},'i'],[a+d,{...N0}]];
 /* la boule : le poids part en arrière et le ressort se bande jusqu'au dernier instant ; le pied tombe, la hanche part, l'épaule suit, la main en dernier */
 const BOULE=P_([
  [.1,{hx:-5,hy:7,b:-.02,a:-.04,te:.02}],
  [.36,{hx:20,hy:12,b:.06,v:.07,a:.15,te:-.1,ja:4,H:[34,-150],N:[-84,-26],no:.1,pl:.24,wL:-.1,wR:-.1,q:[6,-6,26,-18,34,-46]}],
  [.4,{F:[0,0,0]}],[.58,{F:[-4,-20,.2]}],
  [.74,{hx:34,hy:9,b:.1,v:.11,a:.24,te:-.16,ja:9,H:[52,-160],N:[-108,-34],no:0,pl:.42,pr:-.06,wL:-.24,wR:-.2,F:[-8,-34,.34],q:[10,-20,52,-52,48,-100],foy:.4,yeux:.4}],
  [.84,{hx:6,hy:16,b:.01,v:.05,a:.2,F:[-26,-16,.1]}],[.9,{F:[-34,0,0]},'i'],
  [.9,{H:[-34,-112],a:.06,v:-.02,b:-.08}],[1.0,{hx:-22,hy:30,b:-.15,v:-.13,a:-.2,te:.08,ja:16,H:[-104,-34],N:[36,-18],no:.6,pl:.02,pr:.1,wL:.24,wR:.24},'o'],
  [1.25,{hx:-34,hy:36,b:-.19,v:-.17,a:-.27,te:.14,ja:18,H:[-138,18],N:[58,-30],no:.7,F:[-34,0,0],P:[-2,-7,.32],q:[4,-54,96,-108,60,-176],wL:-.1,wR:-.1}],
  /* bloquée : la chaîne lui revient dans le bras, il se redresse sous la traction et voit la boule arriver */
  [1.31,{H:[-122,8],hx:-32}],[1.48,{hx:-12,hy:24,b:-.1,v:-.08,a:-.1,te:.06,ja:10,H:[-70,-52],N:[24,-14],P:[0,0,0]}],[1.62,{te:-.14,N:[-2,-24],no:.8}],
  ...recul(1.67,.75,{hx:4,hy:18,b:-.02,v:0,a:.04,te:-.2,H:[-26,-72],N:[-6,-26],F:[-34,0,0],ja:12}),
  [1.95,{F:[-34,0,0]}],[2.03,{F:[-18,-16,0]}],[2.12,{F:[0,0,0]},'i']]);
 /* le marteau, à deux mains : il l'empoigne par-dessus l'épaule, le fait glisser jusqu'à l'armé, la masse calée derrière l'épaule. Le coup part du pied : bassin, tronc, épaule, mains, et la masse arrive en dernier.
    Les mains passent sous le menton, jamais devant le visage. m : main proche sur le manche ; ma : angle du manche ; mg : longueur jusqu'à la masse ; gN, gF : prise de la main proche, de la lointaine (en bout de manche) ; mt : 1, le marteau est encore dans son dos ; bh : boule à la hanche ; sw, se : côté du coude proche, lointain ; dF, dN : épaules, el : largeur du tronc, il tourne. Le choc vise le même point que dans le jeu */
 const DG_=Math.PI/180,MA0={m:[94,-256],ma:-62*DG_,mg:50,gN:0,gF:0,mt:1,bh:0,sw:-1,se:-1,dF:0,dN:0,el:0};
 /* l'armé : le poids sur la jambe arrière, le buste tourné, les deux mains à l'épaule */
 const ARM={hx:26,hy:16,b:.05,v:.08,a:.13,te:-.2,ja:6,dF:20,dN:8,el:-.05,m:[86,-196],ma:-38*DG_,mg:158,gN:1,gF:1,mt:0,sw:-1,se:1,pr:-.12,pl:.1,wL:.14,wR:.1,q:[4,-6,20,-20,22,-50]};
 /* un coup : t0 choc, F0 et F1 pied lointain avant et après, y hauteur du coup, k ampleur, av angle du manche au choc */
 const coup=(t0,F0,F1,y,k,av)=>[
  [t0-.36,{F:[F0,0,0]}],[t0-.22,{F:[(F0+F1)/2,-26*k,.28]}],[t0-.1,{F:[F1,0,0]},'i'],
  [t0-.2,{hx:30*k,hy:14,b:.06*k,v:.1*k,a:.16*k,m:[90,-200],ma:-32*DG_,mg:158,dN:12,dF:22,te:-.24}],
  /* du pied à la masse : le bassin est déjà passé quand les mains partent, et tout accélère jusqu'au choc, sans temps mort */
  [t0-.15,{m:[78,-186],ma:-36*DG_,mg:162,dN:4,dF:20}],[t0-.12,{a:.1,v:.05,te:-.18}],[t0-.05,{hx:-20,hy:22,b:-.09}],
  [t0,{hx:-32,hy:25,b:-.12,v:-.09,a:-.12,te:-.1,ja:17,m:[-76,y],ma:av*DG_,mg:176,dN:-50,dF:4,el:.04,pr:.12,pl:-.06,wL:-.16,wR:-.12,P:[-4,-8,.3]},'i'],[t0+.07,{q:[6,-34,84,-76,60,-130]},'o']];
 const MARTEAU=P_([[0,{...MA0}],
  [.02,{bh:0}],[.04,{H:[0,0]}],[.1,{hx:-5,hy:9,b:-.02,a:-.05,te:.04}],[.22,{bh:1,H:[34,-10]}],
  /* la main proche va chercher le manche, l'épaule monte avec elle */
  [.26,{hx:8,hy:10,b:.02,v:.03,a:.05,te:-.04,N:[2,-60],no:.8,sw:0,dN:6}],[.34,{gN:0,mt:1}],[.4,{gN:1,mt:1,sw:1,no:.2,N:[-14,-140],pr:-.22,m:[94,-256],ma:-62*DG_,mg:50}],[.41,{mt:0}],
  /* il le lève de son dos, la main glisse sur le manche, l'autre vient le prendre en bout */
  [.54,{m:[98,-268],ma:-60*DG_,mg:112,sw:1,pr:-.26,hx:18,hy:6,b:.04,v:.06,a:.1,te:-.14,H:[70,-10],ho:.5,gF:0,se:-1}],[.72,{...ARM}],[.9,{...ARM,hx:29,m:[88,-198],ma:-34*DG_}],[.6,{F:[0,0,0]}],
  ...coup(1.2,0,-32,-104,1,-197),
  /* bloqué : le choc remonte dans les bras et le redresse, puis il ramène la masse à l'épaule par le même chemin */
  [1.25,{hx:-28,hy:28,te:-.2,m:[-68,-104],ma:-196*DG_,mg:176,a:-.09}],[1.34,{hx:-14,hy:24,b:-.07,v:-.05,a:-.04,te:-.16,ja:9,m:[-44,-116],ma:-172*DG_,mg:172,dN:-24}],[1.44,{hx:4,hy:20,b:-.02,v:-.01,a:.0,m:[8,-138],ma:-112*DG_,mg:168,dN:-10,dF:10,P:[0,0,0]}],
  [1.56,{hx:16,hy:16,b:.03,v:.05,a:.08,te:-.14,m:[60,-174],ma:-62*DG_,mg:162}],[1.72,{...ARM}],[1.84,{F:[-32,0,0]}],[1.9,{hx:32,a:.15,ma:-32*DG_,m:[90,-200]}],
  ...coup(2.35,-32,-46,-112,1.15,-172),
  /* repoussé : il laisse la masse revenir sur l'épaule et la range, la boule revient au poing */
  [2.4,{hx:-28,hy:27,te:-.2,m:[-68,-112],ma:-170*DG_,mg:174}],[2.5,{hx:-6,hy:22,b:-.05,v:-.05,a:-.06,ja:8,m:[-32,-126],ma:-140*DG_,mg:168,gF:1,dN:-16}],[2.6,{hx:6,hy:14,b:.0,v:.02,a:.03,te:-.1,m:[44,-166],ma:-84*DG_,mg:150,gF:1,P:[0,0,0],dN:0}],
  [2.6,{se:1}],[2.74,{se:-1}],[2.7,{gF:0,H:[60,-6],ho:.4,m:[88,-236],ma:-62*DG_,mg:112,sw:1}],[2.84,{gN:1,mt:0,m:[94,-256],ma:-62*DG_,mg:50,bh:1,sw:1,N:[-14,-140],pr:-.2}],[2.85,{mt:1}],[2.92,{gN:0,no:.6}],[3.0,{N:[8,-60],sw:0}],
  [2.66,{F:[-46,0,0]}],[2.77,{F:[-22,-18,0]}],[2.88,{F:[0,0,0]},'i'],[3.0,{bh:0}],[3.14,{...N0,...MA0}],
  ...recul(3.3,1,{...N0,ja:0,H:[0,0],N:[0,0],F:[0,0,0]})]);
 /* le souffle : il se remplit jusqu'aux épaules, puis tout le corps se vide vers l'avant et tient contre la poussée */
 const SOUFFLE=P_([
  [.12,{hx:-6,hy:12,b:-.03,v:-.05,a:-.08,te:.08}],
  [.42,{hx:20,hy:6,b:.06,v:.09,a:.19,te:-.06,H:[22,-54],N:[54,-8],no:.5,ho:.4,wL:-.3,wR:-.28,pl:.2,pr:-.2,foy:.6,ca:.2,feu:-.25,q:[8,-10,22,-10,30,-40]}],
  [.4,{F:[0,0,0]}],[.52,{F:[-10,-20,.2]}],
  [.58,{hx:28,hy:2,b:.08,v:.12,a:.24,te:-.14,H:[30,-66],N:[66,-8],wL:-.44,wR:-.4,foy:.9}],[.65,{F:[-30,0,0]},'i'],
  [.7,{hx:-18,hy:28,b:-.14,v:-.13,a:-.2,te:.2,ja:6,H:[10,22],N:[44,-6],no:.6,wL:.4,wR:.4,pl:-.06,pr:.1,feu:.7,foy:.7,ca:.5,yeux:.8},'o'],
  [.76,{q:[10,-40,80,-60,66,-120]}],
  [.86,{hx:-28,hy:33,b:-.17,v:-.15,a:-.22,te:.24,H:[16,26],N:[52,-14],wL:.2,wR:.2}],[.96,{hx:-25,hy:31,te:.21,a:-.2}],[1.06,{hx:-30,hy:34,te:.25,a:-.22}],
  /* sa flamme meurt, il reprend son air : les comètes le cueillent là */
  [1.2,{hx:-16,hy:22,b:-.08,v:-.07,a:-.1,te:.06,ja:2,H:[0,0],N:[16,-14],feu:.1,foy:.1,ca:.1,F:[-30,0,0]}],
  ...recul(1.23,1,{hx:-14,hy:20,b:-.06,v:-.05,a:-.08,te:.04,H:[0,0],N:[14,-14],F:[-30,0,0]}),
  [1.62,{F:[-30,0,0]}],[1.72,{F:[-14,-16,0]}],[1.82,{F:[0,0,0]},'i']]);
 /* la rage : cri de tout le corps ; chaque jet lui déchire un endroit différent, il se tord autour, le jet part, le recul le repousse ; pour le rocher il appelle le ciel et l'abat */
 const J=1,RK0=J+.9*3+.75,jet=(i,c,e)=>{const s=J+.9*i;return[[s+.12,{...N0,hy:8}],[s+.36,c],[s+.44,c],[s+.52,e,'o'],[s+.7,{...e,hx:e.hx*.8,hy:e.hy+4}],...(i<3?[[s+.84,{...e,hx:e.hx*.7,hy:e.hy+3}]]:[])]};
 const RAGE_=rk=>P_([
  [0,{ng:0,ns:-1,dN:0,dF:0}],
  [.18,{hx:8,hy:26,b:-.05,v:-.08,a:-.14,te:-.06,H:[36,-20],N:[-28,-24],no:-.1,wL:.24,wR:.24,pL:.34,pR:.34,foy:.6}],[.32,{hx:12,hy:30,b:-.06,v:-.09,a:-.16,te:-.12}],
  [.36,{P:[0,0,0]}],[.46,{hx:-8,hy:12,b:.05,v:.08,a:.14,te:.3,ja:6,H:[-50,-90],N:[74,-104],no:.6,ho:.6,wL:-.66,wR:-.6,pL:0,pR:0,pl:.36,pr:-.34,feu:.24,foy:.6,yeux:1,ca:.3,q:[6,-50,100,-124,66,-200]},'o'],
  [.62,{te:.38,H:[-44,-82],N:[68,-94],wL:-.5,wR:-.46}],[.78,{te:.28,wL:-.6,wR:-.54,hx:-10,hy:14}],[.94,{te:.1,ja:4,a:.06,v:.04,b:.02,H:[-20,-40],N:[30,-50],wL:-.2,wR:-.2,feu:.14}],
  /* chaque jet sort d'un endroit qui peut cracher du feu : le poing lointain, la gueule, le poing proche, puis la poitrine qu'il s'ouvre des deux mains. c : la charge, le feu y monte ; e : le corps entier l'y jette */
  ...jet(0,{hx:22,hy:12,b:.04,v:.07,a:.15,te:-.12,ja:2,H:[74,-40],N:[-30,-20],no:0,ho:0,wL:.1,wR:.1,pl:.26,pr:-.1,dF:16,foy:.3,ca:.3,feu:.07,yeux:.6,ng:0,ns:-1,dN:0,q:[0,0,10,-6,6,6]},{hx:-30,hy:24,b:-.1,v:-.1,a:-.14,te:.12,ja:9,H:[-92,14],N:[44,-40],no:.6,wL:.2,wR:-.3,pl:-.1,pr:.1,dF:-18,foy:.3,ca:.5,feu:.17,q:[6,-20,56,-50,50,-90]}),
  ...jet(1,{hx:26,hy:4,b:.07,v:.1,a:.2,te:-.12,ja:5,H:[30,-44],N:[44,-14],no:.5,ho:.4,wL:-.34,wR:-.3,pl:.2,pr:-.2,dF:0,foy:.8,ca:.4,feu:-.1},{hx:-26,hy:32,b:-.15,v:-.14,a:-.2,te:.21,ja:17,H:[14,24],N:[56,-14],no:.6,wL:.34,wR:.34,pl:-.06,pr:.1,foy:.6,feu:.4,ca:.6,q:[8,-36,80,-60,66,-120]}),
  ...jet(2,{hx:24,hy:14,b:.05,v:.08,a:.16,te:-.12,ja:3,H:[-6,-6],N:[34,-44],no:0,ng:1,ns:-1,dN:14,wL:.1,wR:.16,pl:0,pr:-.24,foy:.3,ca:.5,feu:.07},{hx:-30,hy:20,b:-.1,v:-.07,a:-.07,te:.1,ja:10,H:[60,10],N:[-226,-12],ng:1,dN:-56,dF:8,wL:-.3,wR:.2,pl:.1,pr:.14,foy:.3,ca:.6,feu:.2,q:[8,-30,70,-60,60,-110]}),
  ...jet(3,{hx:10,hy:34,b:-.06,v:-.1,a:-.2,te:-.04,ja:2,H:[92,-34],N:[-92,-52],ng:0,no:.2,ho:.2,dN:0,dF:0,wL:.3,wR:.3,pl:-.1,pr:.1,foy:1,ca:.6,feu:.07},{hx:-14,hy:14,b:.06,v:.1,a:.15,te:.24,ja:16,H:[-16,-86],N:[60,-78],no:.7,ho:.7,wL:-.6,wR:-.56,pl:.36,pr:-.34,foy:1,ca:.8,feu:.4,q:[6,-26,60,-60,50,-120]}),
  [RK0,{ng:0}],
  /* sans rocher : le feu tombe, il reprend appui et voit la lumière venir sous le pont */
  ...(rk?[/* le rocher : ramassé, puis les deux bras au ciel, la faille s'ouvre ; il abat les bras, le bloc tombe */
  [RK0+.12,{hx:4,hy:26,b:-.06,v:-.06,a:-.1,te:-.04,ja:2,H:[16,-10],N:[0,-10],no:0,wL:.2,wR:.2}],[RK0+.34,{hx:14,hy:2,b:.07,v:.1,a:.17,te:.24,ja:16,H:[46,-150],N:[50,-190],no:.6,ho:.6,wL:-.56,wR:-.5,pl:.42,pr:-.4,foy:.6,feu:.24,ca:.5,yeux:1,q:[0,-6,24,-20,30,-60]}],
  [RK0+.58,{hx:18,hy:0,b:.09,v:.12,a:.2,te:.28,H:[54,-156],N:[56,-196],ja:18}],[RK0+.6,{F:[0,0,0]}],[RK0+.74,{F:[-10,-26,.3]}],
  [RK0+.86,{F:[-26,0,0]},'i'],[RK0+.9,{hx:-24,hy:40,b:-.18,v:-.16,a:-.24,te:.12,ja:18,H:[-104,34],N:[-60,34],no:.2,ho:0,wL:.34,wR:.34,pl:-.06,pr:.1,foy:.4,feu:.14,q:[4,-50,90,-100,60,-160]},'i'],
  [RK0+1.1,{hx:-20,hy:42,te:.02,ja:10,F:[-26,0,0]}]]:[[RK0+.18,{hx:-8,hy:18}],[RK0+.5,{...N0,hx:6,hy:16,b:-.02,v:-.03,a:-.05,te:.1,ja:0,H:[14,-6],N:[-16,-8],foy:.3,ca:.3,yeux:.3,feu:.07}],[RK0+.8,{te:-.08}],[RK0+1.05,{hx:10,hy:10,b:.02,v:.03,a:.05,te:-.12,ja:5,H:[4,-26],N:[10,-26],no:.5,ho:.4,wL:-.24,wR:-.2}]])]),RAGE=RAGE_(1),RAGEB=RAGE_(0);
 /* ---- la Fonderie : rien ne le porte que ses ailes ; quand elles s'abattent il monte, quand elles se lèvent il s'enfonce, et ses jambes suivent avec retard ---- */
 const bat=(t,k)=>[[t-.2,{rx:22*k,ry:32*k,b:.09*k,v:.09*k,a:.17*k,te:-.18*k,ja:3,H:[10,-74],N:[30,-84],no:.5,ho:.4,wL:-.72*k,wR:-.68*k,F:[0,-14*k,.1],P:[4,-14*k,.1],q:[4,10,0,20,-10,30],pl:.24*k,pr:-.24*k,foy:.3}],
  [t-.08,{wL:-.8*k,wR:-.74*k,rx:26*k}],[t+.07,{wL:.62*k,wR:.58*k,pl:-.1,pr:.1},'i'],
  [t+.1,{rx:-42*k,ry:-34*k,b:-.17*k,v:-.15*k,a:-.24*k,te:.26*k,ja:16,H:[-14,44],N:[54,-4],no:.4,ho:.2,feu:.3,foy:.1},'o'],[t+.2,{F:[46*k,18*k,-.6],P:[48*k,10*k,-.6],q:[14,-30,56,-50,56,-90]},'o']];
 const AILES=P_([...bat(.45,1),...bat(1.15,1.05),...bat(1.85,1.15),[2.35,{rx:4,ry:8,b:.02,v:.02,a:.03,te:0,ja:2,H:[0,0],N:[4,-4],no:0,ho:0,wL:.1,wR:.1,F:[4,2,0],P:[4,2,0],q:[2,0,6,0,6,-4]}],[2.8,{...N0}]]);
 /* débris : chaque bras arrache, arme derrière la tête, lance avec toute l'épaule ; le corps en vol tourne autour du bassin, les jambes partent à l'opposé. Puis la queue : il se cabre, bassin jeté en avant, et la fait passer sous lui */
 const DEBRIS=P_([
  [.2,{rx:14,ry:10,b:.07,v:.09,a:.17,te:-.12,ja:4,H:[18,-176],N:[4,-6],no:.3,pl:.4,wL:-.3,wR:-.24,F:[-14,-6,.1],P:[8,-12,.2],q:[4,0,10,4,6,0]}],[.46,{rx:20,ry:6,b:.1,v:.11,a:.22,te:-.16,H:[26,-188],F:[-22,-12,.2],P:[14,-18,.3],wL:-.42,wR:-.34,N:[52,2]}],
  [.52,{H:[-40,-170],a:.04}],[.6,{rx:-22,ry:6,b:-.12,v:-.12,a:-.22,te:.16,ja:14,H:[-68,-44],pl:-.04,pr:-.1,N:[58,-34],no:.4,wL:.34,wR:.2,F:[30,8,-.4],P:[26,6,-.4],q:[10,-20,50,-30,50,-60]},'o'],
  [.84,{rx:12,ry:-4,b:.08,v:.1,a:.2,te:-.14,ja:5,H:[-10,-10],N:[14,-176],pr:-.44,pl:.06,wL:-.24,wR:-.4,F:[-14,-6,.1],P:[12,-16,.3],q:[4,0,14,4,10,0]}],[1.06,{rx:20,ry:-8,b:.11,v:.12,a:.24,te:-.18,N:[8,-186],F:[-22,-12,.2],P:[16,-22,.3],wL:-.34,wR:-.5}],
  [1.13,{N:[-70,-176],a:.02}],[1.21,{rx:-26,ry:4,b:-.13,v:-.13,a:-.24,te:.18,ja:15,N:[-158,-66],H:[38,-10],pr:.12,pl:.1,no:.6,wL:.24,wR:.38,F:[34,8,-.4],P:[30,8,-.5],q:[10,-20,50,-34,56,-70]},'o'],
  [1.5,{rx:-4,ry:6,b:-.02,v:-.02,a:-.03,te:0,ja:2,H:[4,0],N:[-10,-10],pr:0,pl:0,no:0,wL:.08,wR:.08,F:[4,2,0],P:[4,2,0],q:[0,0,0,0,0,0]}],
  /* la queue : départ à 2,4 - 0,55 s, impact à 2,4 s */
  [1.86,{rx:0,ry:4}],[2.12,{rx:26,ry:10,b:-.16,v:-.09,a:-.12,te:.12,ja:4,H:[14,-10],N:[-8,-30],no:.2,wL:-.5,wR:-.46,F:[28,-6,-.4],P:[24,-12,-.4],foy:.4}],[2.25,{rx:32,ry:6,b:-.2,v:-.1,a:-.13,wL:-.6,wR:-.56,te:.16}],
  [2.4,{rx:-34,ry:-12,b:.36,v:.05,a:-.02,te:-.3,ja:16,H:[2,-80],N:[56,-60],no:.6,wL:.5,wR:.42,F:[-62,-38,.6],P:[-46,-46,.7],pl:.3,pr:-.2,feu:.3},'i'],[2.5,{rx:-40,ry:-14,b:.4,te:-.34}],
  [2.78,{rx:-10,ry:10,b:.1,v:.02,a:.02,te:-.04,ja:4,H:[4,-20],N:[14,-14],wL:-.2,wR:-.2,F:[-14,-8,.1],P:[-10,-8,.1],pl:0,pr:0,no:0,feu:0}],[2.94,{...N0}]]);
 /* le cri de la Fonderie, mêmes instants : il se replie dans ses ailes, puis tout s'ouvre et les tornades se lèvent sous elles */
 const CRI2=P_([
  [.24,{rx:10,ry:22,b:.04,v:-.04,a:-.12,te:-.1,ja:0,H:[48,-30],N:[-46,-34],no:-.1,wL:.4,wR:.4,pL:.5,pR:.5,F:[4,-22,.2],P:[6,-22,.2],q:[0,20,-10,30,-20,50],foy:.6,pl:-.08,pr:.08}],[.46,{rx:14,ry:30,b:.05,v:-.05,a:-.15,te:-.16,H:[54,-32],N:[-54,-36],wL:.46,wR:.46,pL:.6,pR:.6,F:[2,-28,.3],P:[8,-28,.3]}],
  [.6,{rx:-22,ry:-26,b:.03,v:.07,a:.13,te:.34,ja:7,H:[-58,-94],N:[80,-108],no:.6,wL:-.62,wR:-.58,pL:0,pR:0,F:[-16,16,-.5],P:[24,18,-.5],q:[14,-34,60,-70,50,-130],pl:.36,pr:-.34,feu:.7,foy:.5,yeux:1,ca:.3},'o'],
  [.78,{te:.42,H:[-50,-84],N:[72,-96],wL:-.44,wR:-.4,ry:-14}],[.94,{te:.32,wL:-.56,wR:-.52,ry:-18}],[1.12,{rx:-12,ry:-6,b:.02,v:.03,a:.05,te:.14,ja:5,H:[-24,-40],N:[30,-46],wL:-.24,wR:-.22,F:[-6,6,-.2],P:[10,8,-.2]}],[1.34,{...N0}]]);
 /* coup reçu en vol, dans l'horloge du contre (h : instant du coup) : il part à la renverse, tombe, ses ailes le rattrapent */
 const CHOC2=P_([
  [.07,{rx:44,ry:-4,b:.12,v:.14,a:.2,te:-.3,ja:18,H:[-44,-70],N:[-40,-84],no:.6,F:[-56,-24,.4],P:[-50,-30,.5],wL:-.3,wR:-.26,yeux:-1,ca:.4,feu:-.5,pl:.3,pr:-.3,q:[-6,10,-20,20,-40,50]},'o'],
  [.2,{rx:70,ry:22,b:.2,v:.12,a:.1,te:.36,H:[-20,-100],N:[24,-100],wL:-.72,wR:-.66,F:[-46,-46,.6],P:[-34,-50,.6]}],[.36,{rx:72,ry:54,b:.1,v:.04,a:.0,te:.12,ja:8,H:[-24,-46],N:[36,-60],wL:-.8,wR:-.76,F:[-20,-30,.3],P:[-10,-34,.3],yeux:-.5}],
  [.48,{wL:.56,wR:.52},'i'],[.56,{rx:52,ry:14,b:-.06,v:-.07,a:-.12,te:.02,ja:12,H:[-6,14],N:[30,-4],F:[26,14,-.4],P:[22,14,-.4],feu:0,q:[8,-20,30,-20,30,-50]},'o'],
  [.72,{wL:-.4,wR:-.38,rx:32,ry:20,b:0,v:0,a:-.02,ja:4,yeux:0,ca:.1}],[.86,{wL:.4,wR:.38},'i'],[.94,{rx:14,ry:-4,H:[0,4],N:[8,0],F:[12,8,-.2],P:[10,8,-.2],q:[2,-4,10,-6,10,-10],pl:0,pr:0,no:0},'o'],[1.3,{...N0}]]);
 /* ---- le Clocher ---- */
 const SOUFFLE3=P_([
  [.1,{hx:-6,hy:12,b:-.03,v:-.05,a:-.08,te:.06}],[.36,{hx:22,hy:6,b:.06,v:.1,a:.2,te:-.08,H:[14,-60],N:[50,-8],no:.5,ho:.4,wL:-.34,wR:-.3,pl:.2,pr:-.2,foy:.6,feu:-.25,ca:.2,q:[8,-10,22,-10,30,-40]}],
  [.32,{F:[0,0,0]}],[.44,{F:[-10,-20,.2]}],[.47,{hx:28,hy:2,b:.08,v:.12,a:.25,te:-.14,H:[22,-70],N:[62,-8],wL:-.46,wR:-.42,foy:.9}],[.55,{F:[-30,0,0]},'i'],
  [.62,{hx:-20,hy:30,b:-.14,v:-.13,a:-.2,te:.18,ja:17,H:[14,10],N:[44,-14],no:.6,wL:.42,wR:.42,pl:-.06,pr:.1,feu:.7,foy:.7,ca:.5,yeux:.7},'o'],[.68,{q:[10,-40,80,-60,66,-120]}],
  /* le jet balaie : la poussée le fait reculer, il se rejette dessus */
  [.84,{hx:-30,hy:34,b:-.17,v:-.15,a:-.22,te:.22,H:[20,16],N:[54,-24],wL:.2,wR:.2}],[.98,{hx:-24,hy:30,te:.16,a:-.18,ja:19}],[1.12,{hx:-32,hy:36,te:.24,a:-.23,H:[24,18],N:[58,-28],wL:.26,wR:.26}],[1.26,{hx:-26,hy:31,te:.18,a:-.18,ja:15}],
  [1.42,{hx:-8,hy:16,b:-.05,v:-.04,a:-.05,te:.02,ja:3,H:[2,0],N:[12,-8],feu:0,foy:.1,ca:0,yeux:0,F:[-30,0,0],wL:0,wR:0,pl:0,pr:0,no:0,ho:0,q:[2,0,10,0,8,-6]}],[1.5,{F:[-14,-16,0]}],[1.6,{F:[0,0,0]},'i'],[1.72,{...N0}]]);
 const batS=(t,k)=>[[t-.18,{hx:14*k,hy:0,b:.05*k,v:.08*k,a:.15*k,te:-.06*k,ja:4,H:[6,-60*k],N:[28,-72*k],no:.5,ho:.4,wL:-.78*k,wR:-.72*k,pl:.34*k,pr:-.32*k,foy:.4,q:[2,-4,16,-6,16,-24]}],[t-.06,{wL:-.86*k,wR:-.8*k,hx:16*k,hy:-3}],
  [t+.08,{wL:.6*k,wR:.56*k,pl:-.1,pr:.12},'i'],[t+.11,{hx:-24*k,hy:38*k,b:-.14*k,v:-.13*k,a:-.22*k,te:.18*k,ja:15,H:[-36,22],N:[-14,6],no:.2,ho:.2,feu:.3,foy:.1},'o'],[t+.16,{q:[6,-36,76,-70,60,-120]},'o']];
 const ONDES=P_([[.1,{hy:10}],...batS(.55,1),...batS(1.05,.95),...batS(1.55,1.05),[2.1,{hx:-4,hy:10,b:-.02,v:-.02,a:-.04,te:.02,ja:2,H:[-4,0],N:[6,-4],wL:.04,wR:.04,q:[2,0,8,0,8,-6],pl:0,pr:0,no:0,ho:0,feu:0}],[2.45,{...N0}]]);
 /* ---- l'horloge de chaque geste : celle de l'état en cours, figée comme lui pendant l'arrêt sur image ---- */
 const lit=(m,b)=>m[b.s]==null?null:m[b.s]+b.t;
 const H={
  marteau:()=>[MARTEAU,lit({sw1w:0,sw1:.9,swgap:1.2,sw2w:1.65,sw2:2.05,orb:2.35,swrec:2.35,hurt:3.3},G.boss)],
  boule:()=>[BOULE,lit({windup:0,strike:.75,rebound:1.25,stagger:1.67},G.boss)],
  souffle:()=>[SOUFFLE,lit({fl_in:0,fl_out:.6,fl_stab:.85,hurt:1.23},G.boss)],
  rage:()=>{const b=G.boss,i=G.fy?G.fy.i:0,s=J+.9*i;if(b.s==='fy_cast')return[RAGEB,RK0+b.t];return[RAGE,b.s==='fy_gap'?s-.15+b.t:lit({fy_roar:0,fy_t:s,fy_j:s+.45,rk_t:RK0,rk_j:RK0+.5},b)]},
  ailes:()=>Q.cn||Q.boss.s==='hurt'?choc2():[AILES,Q.atk?Q.atk.t:null],
  debris:()=>Q.cn||Q.boss.s==='hurt'?choc2():[DEBRIS,Q.atk?Q.atk.t:null],
  cri:()=>[CRI2,Q.boss.s==='rage'?Q.boss.t:null],
  souffle3:()=>[SOUFFLE3,R.atk?R.atk.t:R.cn&&R.cn.t<.35?1.4+R.cn.t:null],
  ondes:()=>[ONDES,R.atk?R.atk.t:null]};
 const HIT={stab:[.35,1.15],head:[.55,1.45],beam:[.85,1.65]};let ck='stab';
 function choc2(){const c=Q.cn;if(c)ck=c.k;const [h,e]=HIT[ck];return[CHOC2,Math.max(0,c?c.t-h:e-h+Q.boss.t)]}
 const cours=()=>{if(!on||!H[geste])return null;const [K,t]=H[geste]();return t==null?null:{K,t}};
 /* ---- la pose du jeu, au repos, dans le corps libre ---- */
 function base(o,ph){const L=o.lean,lg=o.legs,p={hx:0,hy:o.drop+(o.plie||0)*26,b:.22*L,v:.38*L,a:.4*L,el:o.sx,te:(o.look||0)+(o.tete||0),ja:o.jaw||0,dF:o.dF,dN:o.dN,F:[-56+lg.f[0]-sin(lg.f[2])*88,-35.5-lg.f[1]*(o.vol?1:.8),lg.f[2]*.55-Math.min(.5,lg.f[1]*.011)],P:[66+lg.n[0]-sin(lg.n[2])*88,-25-lg.n[1]*(o.vol?1:.8),lg.n[2]*.55-Math.min(.5,lg.n[1]*.011)],
   kf:[0,0,0],kn:[92,-33,0],hs:-1,ns:-1,hg:ph===1?1:0,ho:.42,ng:0,no:.36,gr:o.griffe||0};
  const s=COLOSSE.os(p);p.H=[s.far[0]+o.off[0],s.far[1]+o.off[1]];p.N=[s.near[0]+42-L*70+o.nn[0],s.near[1]+113+L*20+o.nn[1]];
  const q=o.qP||[[30,-130],[30+(120-L*40)*.82,-56],[103.8,18],[195.6,-26]];p.q=[q[1][0],q[1][1],q[2][0],q[2][1],q[3][0],q[3][1]];
  const rg=o.rage||0,w=o.warm||1;p.ca=Math.min(1,Math.max(o.fissure||0,rg)*1.5);p.ra=cl((rg-.35)*3);p.rl=cl((rg-.7)*4);p.feu=.8+.2*w;p.foy=.62+.14*w;p.yeux=o.hurt?1:o.eyes||0;p.flash=o.flash||0;p.froid=o.eteint||0;p.t=o.t;p.brise=0;p.dosM=1;p.bl=o.bl;return p}
 const ad=(p,d)=>{for(const k of ['hx','hy','b','v','a','te','ja','no','ho','feu','foy','ca','yeux'])p[k]=(p[k]||0)+(d[k]||0);p.pl=d.pl;p.pr=d.pr;for(const k of ['F','P','H','N','q'])for(let i=0;i<p[k].length;i++)p[k][i]+=d[k][i];p.no=cl(p.no);p.ho=cl(p.ho);p.ja=Math.max(0,p.ja);p.ca=cl(p.ca);p.yeux=cl(p.yeux);p.feu=Math.max(.15,p.feu)};
 /* ailes : posées sur la poitrine, elles traînent derrière le geste. Au pont et au Clocher les ailes au repos du jeu, à la Fonderie les grandes ailes de vol */
 function ailes(c,M,K,t,d,o,ph,bat,env){const e=K(Math.max(0,t-.06)),A=M.A,corps=((d.b+d.v+d.a)-(e.b+e.v+e.a))*1.4,tm=o.t||0;c.save();c.transform(A[0],A[1],A[2],A[3],A[4],A[5]);
  if(ph===2){c.scale(.92/FD_S,.92/FD_S);for(const s of [1,-1]){const n=s<0?'L':'R',v=cl(d['p'+n]);c.save();c.translate(s*46,-262);COLOSSE.aileVol(c,s,bat+d['w'+n],env,1-v);c.restore()}}
  else for(const s of [1,-1]){const n=s<0?'L':'R',w=d['w'+n],vt=Math.max(-1.1,Math.min(1.1,(w-e['w'+n])*1.9))-corps*s,k=(s>0?.66:.68)*Math.max(.8,env)*lerp(1,.62,cl(d['p'+n]))*(1+.22*cl(-w*1.6));
   c.save();c.translate(s*34,-238);c.scale(s,1);c.rotate(.14+bat*.8+w+.012*sin(tm*1.7+(s>0?0:.5)));c.scale(k,k);COLOSSE.aileV(c,s<0,false,{l1:-vt*.42+.02*sin(tm*1.7-.7),l2:-vt*.75+.03*sin(tm*1.7-1.5),pli:Math.max(cl((1-env)*.35),d['p'+n]),creux:.24+Math.max(-.12,Math.min(.16,vt*.25)),t:tm+s});c.restore()}
  c.restore()}
 let AL=[0,1];const L1=COLOSSE.ailes,V1=COLOSSE.aileVol;
 /* origine du corps à l'écran, sans le recul d'un bloc de l'ancien dessin : les pieds restent où ils sont posés */
 const org=()=>geste&&Q&&!R?[QB[0]+17,Q.by+185*FD_S,FD_S,2]:R?[R.bx+C3X,D,C3,3]:[BX+COL_V.ox+Math.max(-34,Math.min(34,(CW.fF+CW.fN)/2)),D,COL_S,1];
 /* le marteau dans ses mains : la main ne quitte jamais le manche, la masse arrive exactement où le jeu la fait arriver */
 const BRAS=130;
 function manche(p,d,t,ex,ey,s,sx,sy){p.dF=(p.dF||0)+d.dF;p.dN=(p.dN||0)+d.dN;p.el=(p.el||1)+d.el;const S=COLOSSE.os(p),A0=S.A(94,-256),nr=S.A(70+p.dN/p.el,-215),fr=S.A(-70+p.dF/p.el,-215);p.bo=1-cl(d.bh);p.hg=p.bo>.5?1:0;p.ns=d.sw;p.hs=d.se;
  const borne=(m,o,r)=>{const u=[m[0]-o[0],m[1]-o[1]],l=Math.hypot(u[0],u[1]);return l>r?[o[0]+u[0]*r/l,o[1]+u[1]*r/l]:m};
  let m=borne(d.m,nr,BRAS),a=d.ma,g=d.mg;const gn=cl(d.gN),gf=cl(d.gF),PR=34;
  /* visée : le point d'impact du jeu, bloqué sur la barrière ou sur le Veilleur */
  for(const [i,t0] of [[0,1.2],[1,2.35]]){const f=t<=t0?Math.pow(cl(1-(t0-t)/.05),3):1-ez((t-t0)/.12);if(f<=0)continue;const blk=(i?G.sw.p2:G.sw.p1)||(t<t0&&G.pl.s==='act'),X=PX+(blk?MK_HIT.bar+MK_HIT.pointe*COL_S:MK_HIT.x),Y=DECK+(i?MK_HIT.haut:MK_HIT.bas),q=[(X-ex)/s-sx,(Y-ey)/s-sy];
   const r=Math.hypot(q[0]-m[0],q[1]-m[1]),w=Math.max(0,r-226)*f/r;m=borne([m[0]+(q[0]-m[0])*w,m[1]+(q[1]-m[1])*w],nr,BRAS);const dx=q[0]-m[0],dy=q[1]-m[1];let b=Math.atan2(dy,dx);while(b>a+Math.PI)b-=TAU;while(b<a-Math.PI)b+=TAU;a=lerp(a,b,f);g=lerp(g,Math.min(232,Math.hypot(dx,dy)),f)}
  const sr=S.ang-62*DG_,w=cl(d.mt)>=.5?1:cl((112-d.mg)/62);m=mix2(m,A0,w);a=lerp(a,sr,w);g=lerp(g,50,w);
  /* la main lointaine tient le bout du manche : si elle ne l'atteint pas, tout le manche se rapproche */
  let D0=[cos(a),sin(a)],B0=[m[0]-D0[0]*PR,m[1]-D0[1]*PR];if(gf>0&&w<1){const q=borne(B0,fr,BRAS);m=[m[0]+(q[0]-B0[0])*gf*(1-w),m[1]+(q[1]-B0[1])*gf*(1-w)];B0=[m[0]-D0[0]*PR,m[1]-D0[1]*PR]}
  p.dosM=0;p.ham={x:m[0]+D0[0]*g,y:m[1]+D0[1]*g,a};p.hamDer=d.mg<111;p.hamAv=a<-66*DG_&&gf>.5;p.main=m;
  p.N=mix2(p.N,m,gn);p.ng=gn;p.H=mix2(p.H,B0,gf);if(gf>.5)p.hg=1}
 const mix2=(a,b,u)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)];
 function dessine(c,o){const g=cours();if(!g)return L0(c,o);
  const T=c.getTransform(),[X0,Y0,s,ph]=org(),ex=((T.e-M0.e)/M0.a),ey=((T.f-M0.f)/M0.d),d=g.K(g.t),sx=(X0-ex)/s+d.rx,sy=(Y0-ey)/s+d.ry,p=base(o,ph);
  /* les ailes du jeu : on en garde le battement de repos, pas le geste */
  AL=[0,1];COLOSSE.ailes=(k,a,w)=>{AL=[w.bat||0,w.env||1]};COLOSSE.aileVol=(k,sd,ang,e)=>{if(sd>0)AL=[ang,e]};if(o.back){c.save();o.back(()=>{});c.restore()}COLOSSE.ailes=L1;COLOSSE.aileVol=V1;
  ad(p,d);if(o.jaw>1&&ph!==2)p.ja=Math.max(d.ja,o.jaw+(d.ja>0?d.ja*.3:0));
  if(p.ja>12&&!reduce){const w=sin(o.t*47)*Math.min(1,(p.ja-12)/5);p.te+=w*.014;p.H[0]+=w*1.6;p.N[1]+=w*2}
  if(ph===2){p.bas=1e9;const f=Q.atk?tailTip().strike:0;if(f>0){for(let i=0;i<6;i++)p.q[i]-=(i%2?sy:sx)*f;p.qk=60*(1-f);p.vieQ=.7*(1-f)}}
  if(o.tip&&!(o.ham&&o.ham.s>=.999)){p.bo=1;p.bk=1;p.bt=[o.tip[0]-sx,o.tip[1]-sy];p.bs=(o.sag||0)*1.3}
  p.nAv=1;if(geste==='marteau')manche(p,d,g.t,ex,ey,s,sx,sy);if(geste==='rage'){p.dN=(p.dN||0)+d.dN;p.dF=(p.dF||0)+d.dF;p.ng=cl(d.ng);p.ns=d.ns;p.fDer=0}
  p.dos=(k,M)=>{ailes(k,M,g.K,g.t,d,o,ph,AL[0],AL[1]);if(geste==='rage')feuDos(k,M,o.t||0)};
  c.save();c.translate(sx,sy);const r=COLOSSE.vif(c,p);
  if(o.breath!=null&&p.ja<6){const N=[r.T(-63.6,-218.9),r.T(-48.8,-219.8),r.T(-49.7,-202.2)],t=o.t;for(let i=0;i<12;i++){const age=((t*.55)+i/12)%1,te=t-age/.55,env=Math.max(0,-sin(te*2.2));if(env<.05)continue;const n=N[i%3],x=n[0]-age*(16+i%4*5)+sin(te*3+i)*3,y=n[1]-age*(34+i%3*8),q=2.5+age*11;c.fillStyle='rgba(72,52,80,'+(.42*(1-age)*env*(o.smoke||1))+')';c.beginPath();c.arc(x,y,q,0,TAU);c.fill()}}
  c.restore();
  const S=q=>[q[0]+sx,q[1]+sy],tq=(x,y)=>S(r.T((x+46)/1.08-46,(y+230)/1.08-230)),rig={far:S(r.far),near:S(r.near),fa:{W:S(r.loin)},na:{W:S(r.proche)},hpt:tq,mouth:S(r.T(-49.6,-200+p.ja*.4)),gueule:S(r.gueule),coeur:S(r.coeur),pt:(x,y)=>S(r.A(x,y)),head:S(p.ham?[p.ham.x,p.ham.y]:r.A(94,-256)),P:S(p.main||r.A(94,-256)),dir:[1,0],applyM:()=>{}};
  sol={p,r,ph,sx,sy};if(ph===1)plaies(r,q=>[ex+(q[0]+sx)*s,ey+(q[1]+sy)*s]);if(geste==='rage'){c.save();c.translate(sx,sy);feuCorps(c,r,p,o.t||0);c.restore()}if(o.front)o.front(rig);return rig}
 /* RAGE_FEU : tout le feu de la rage sort de lui. La bouche de chaque jet est un point du corps et bouge avec lui ; l'impact ne change pas */
 const JO=JET_O.map(q=>q.slice()),FO=[-20,-168],SE=1.1;let BO=null;
 const bout=([E,W],l)=>{const x=W[0]-E[0],y=W[1]-E[1],n=Math.hypot(x,y)||1;return[W[0]+x/n*l,W[1]+y/n*l]};
 function plaies(r,W){const [f,n]=r.plaies.bras,L=[bout(f,20),r.gueule,bout(n,22),r.A(...FO)].map(W);L.forEach((q,i)=>{JET_O[i][0]=q[0];JET_O[i][1]=q[1]});BO={bras:[f.map(W),null,n.map(W)],ang:r.ang}}
 const flE=(c,x,y,w,h,l,ph)=>FXN.flamme(c,x,y,w,h,l,ph),enRage=()=>geste==='rage'&&!!cours();
 /* le cri : l'embrasement part des épaules, du dos, des avant-bras et des pieds */
 const cri=()=>{let k=0;for(const e of RP.ev)if(e.k==='rugi'){const u=RP.clk-e.t0;k=Math.max(k,cl(u/.22)*(1-ez((u-.6)/.5)))}return k},
  EP=[[-100,-236,18,84,-28],[-70,-252,24,124,-24],[-30,-262,20,100,-8],[34,-262,24,120,8],[72,-256,28,150,18],[106,-242,20,108,30]];
 function feuDos(c,M,t){const f=RP.f*.55+.6*cri();if(f<.02)return;const A=M.A,a=Math.atan2(A[1],A[0]);for(const [i,q] of EP.entries()){const x=A[0]*q[0]+A[2]*q[1]+A[4],y=A[1]*q[0]+A[3]*q[1]+A[5];flE(c,x,y+10,q[2],q[3]*f*(.86+.14*sin(t*9+i*2)),q[4]+a*30,t*11+i*1.7)}}
 function feuCorps(c,r,p,t){const f=RP.f,k=cri(),h=f*.5+k;if(h<.03)return;
  for(const [n,[E,W]] of r.plaies.bras.entries())for(let i=0;i<3;i++){const u=.3+.27*i;flE(c,lerp(E[0],W[0],u),lerp(E[1],W[1],u)-9,6,(10+26*h)*Math.min(1,h*1.6)*(.8+.2*sin(t*14+i*2+n)),6,t*13+i*1.9+n)}
  for(const [n,q] of [p.F,p.P].entries()){const y=Math.min(-1,q[1]+(n?25:35));[[-44,12,22],[-30,17,46],[-14,13,28],[16,16,40],[29,11,20]].forEach(([x,w,z],i)=>flE(c,q[0]+x,y+4,w,z*(f*.6+1.7*k)*(.8+.2*sin(t*15+i+n*3)),x<0?-7:7,t*13+i+n*2))}}
 /* la bouche d'un jet, k de 0 à 1 : le feu court le long du bras jusqu'au poing, déborde de la gueule, ou fend la poitrine entre ses mains */
 function charge(o,k,t){const i=JET_O.indexOf(o),x=o[0],y=o[1],e=ez(k),c=ctx;if(i<0||!BO)return;c.save();colGlow(c,x,y,(26+44*e)*SE,'255,150,60',.5*e);
  if(i===0||i===2){const [E,W]=BO.bras[i];for(let j=0;j<5;j++){const u=(t*2.2+j*.2)%1;if(u>e*1.4)continue;flE(c,lerp(E[0],W[0],u),lerp(E[1],W[1],u)-8,5+3*u,(12+20*u)*e,8*(1-u),t*15+j)}
   [[-10,4,9,30],[9,6,9,28],[0,-2,13,46]].forEach(([a,b,w,h],j)=>flE(c,x+a,y+b+6,w*(.4+.6*e),h*e*(.85+.15*sin(t*17+j*2)),a*.5,t*15+j*2))}
  else if(i===1)[[-16,2,7,26],[14,3,7,24],[-2,5,11,34]].forEach(([a,b,w,h],j)=>flE(c,x+a,y+b,w*(.4+.6*e),h*e*(.8+.2*sin(t*19+j*2)),a*.7,t*16+j*2));
  else fente(c,x,y,e*.62,t);
  if(!reduce)for(let j=0;j<9;j++){const an=j*2.4+.3,ph=(t*1.7+j*.137)%1,d=(1-ph)*(46+22*e)+7,s=(1.6+2.4*ph)*e;c.fillStyle=j%3?'#ff9a35':'#ffe08a';c.beginPath();c.ellipse(x+cos(an)*d,y+sin(an)*d*.8,s*1.7,s*.7,an,0,TAU);c.fill()}
  c.restore()}
 /* la poitrine qui s'ouvre : une déchirure de lumière dans la pierre, en aplats, qui suit l'axe du torse */
 const FT=[[0,-34],[7,-20],[4,-10],[13,0],[7,11],[9,20],[1,34],[-6,20],[-3,11],[-13,2],[-6,-9],[-9,-20]];
 function fente(c,x,y,e,t){if(e<.02)return;c.save();c.translate(x,y);c.rotate(BO.ang);['#8e2418','#d4501f','#ff9a35','#fff0b4'].forEach((q,j)=>{const w=(1.5-.36*j)*e*(1+.05*sin(t*21+j)),h=(1.12-.17*j)*(.35+.65*e);c.fillStyle=q;c.beginPath();FT.forEach(([a,b],n)=>n?c.lineTo(a*w,b*h):c.moveTo(a*w,b*h));c.closePath();c.fill()});c.restore();
  [[-8,-10,6,24],[8,-4,6,22]].forEach(([a,b,w,h],j)=>flE(c,x+a*e,y+b,w*e,h*e*(.8+.2*sin(t*18+j*3)),a,t*16+j*2))}
 /* le jet commun (LB.fx.jet), mais né aussi large que sa bouche : il l'emplit avant de s'étirer. lb : demi-largeur au départ */
 const LG=[1,.76,.52,.27],T4=['#8e2418','#d4501f','#ff9a35','#ffe08a'],BT=[-.72,.55,-.42,.2,-.12,.95,.16,.3,.44,.72,.78,.18];
 function jetL(c,o,f,wd,lb,t,al){const dx=f[0]-o[0],dy=f[1]-o[1],L=Math.hypot(dx,dy);if(L<4||al<.01)return;const ux=dx/L,uy=dy/L,nx=-uy,ny=ux,N=12,m=Math.min(1,L/50),b0=lb*(.5+.5*m),b1=Math.max(b0,wd*(.35+.65*Math.min(1,L/130)));c.save();c.globalAlpha=cl(al);
  if(!LB.lowMem)for(let i=0;i<6;i++){const v=.24+i*.13,q=(t*1.6+i*.37)%1,w=b1*v*.7,r=(8+b1*.34*v)*(1-q*.35)*m;c.fillStyle=i%2?'#3b1c36':'#54263a';c.beginPath();c.ellipse(o[0]+dx*v+nx*w-ux*q*14,o[1]+dy*v+ny*w-q*22-b1*.24*v,r*1.35,r,0,0,TAU);c.fill()}
  T4.forEach((col,j)=>{const g=LG[j],l=1-j*.045,B=[[],[]];for(let i=0;i<=N;i++){const v=i/N*l,W=lerp(b0,b1,Math.pow(v,.75))*g,sw=sin(t*17-v*8)*7*v;for(const n of [0,1]){const h=(n?-1:1)*W*(1+.12*v*sin(t*21-i*2.1+j*.6+n*2.4)+.04*sin(t*30+n))+sw;B[n].push([o[0]+dx*v+nx*h,o[1]+dy*v+ny*h])}}
   const fw=b1*g,s=sin(t*17-l*8)*7*l,ex=o[0]+dx*l+nx*s,ey=o[1]+dy*l+ny*s,a=B[0],b=B[1],r0=b0*g,k=.9;
   c.fillStyle=col;c.beginPath();c.moveTo(b[0][0],b[0][1]);c.bezierCurveTo(b[0][0]-ux*r0*k,b[0][1]-uy*r0*k,a[0][0]-ux*r0*k,a[0][1]-uy*r0*k,a[0][0],a[0][1]);
   const bord=(P,i,q,sg)=>{const h=fw*(.1+.18*Math.max(i,q)/N)*Math.max(i,q)/N,x=P[q][0],y=P[q][1],z=P[i];c.quadraticCurveTo((z[0]+x)/2+sg*nx*h+ux*h*.5,(z[1]+y)/2+sg*ny*h+uy*h*.5,x,y)};
   for(let i=1;i<=N;i++)bord(a,i-1,i,1);
   for(let i=BT.length-2;i>=0;i-=2){const z=BT[i+1]*(1+.18*sin(t*24+i+j));c.lineTo(ex+nx*fw*BT[i]+ux*fw*z,ey+ny*fw*BT[i]+uy*fw*z)}
   c.lineTo(b[N][0],b[N][1]);for(let i=N-1;i>=0;i--)bord(b,i+1,i,-1);c.closePath();c.fill()});
  if(!LB.lowMem)for(let i=0;i<8;i++){const q=(t*2.4+i*.29)%1,v=.25+.7*((i*.37+q*.3)%1),w=(i%2?1:-1)*(b1*(.4+.6*v)*(1.05+q*.5)+4),x=o[0]+dx*v+nx*w,y=o[1]+dy*v+ny*w,z=(10-q*8)*(.5+v*.6);c.fillStyle=T4[i%3?1:2];c.beginPath();c.ellipse(x,y,z*1.5,z*.45,Math.atan2(uy,ux)+(i%2?.3:-.3),0,TAU);c.fill()}
  c.restore()}
 function depart(o,f,al,w,t){const i=JET_O.indexOf(o),c=ctx;if(i===3){c.save();c.globalAlpha=cl(al);fente(c,o[0],o[1],1,t);c.restore()}jetL(c,o,f,14+w*30,[13,15,14,17][Math.max(0,i)],t,al)}
 const range=()=>JO.forEach((q,i)=>{JET_O[i][0]=q[0];JET_O[i][1]=q[1]});
 /* une ombre sous chaque pied, là où il est vraiment */
 function ombre(c,o,x0,y0,s,k){const g=cours();if(!g||Q&&!R)return O0(c,o,x0,y0,s,k);const [X0,Y0]=org(),d=g.K(g.t);return O0(c,{fx:(o.fx||0)+d.F[0],fl:(o.fl||0)-d.F[1],fa:o.fa,nx:(o.nx||0)+d.P[0],nl:(o.nl||0)-d.P[1],na:o.na},X0+d.hx*.4*s,Y0,s,1)}
 COLOSSE.draw=dessine;COLOSSE.ombres=ombre;
 /* le jeu calcule toujours sa pose ; pendant un geste redessiné on lui demande sa pose de repos */
 const enRepos=(b,f)=>{const s=b.s;b.s='repos';try{return f()}finally{b.s=s}};
 const cB=colBody,cR=colReact,rU=rugir,fP=fdPose,cP=col3Pose,dB=drawBoss,dB2=drawBoss2,dB3=drawBoss3;
 colBody=t=>cours()?enRepos(G.boss,()=>cB(t)):cB(t);
 colReact=()=>{const o=cR();if(cours()){o.lean=o.dx=o.tete=o.plie=o.dN=0;o.ff=[0,0];o.nn=[0,0]}return o};
 rugir=()=>{const o=rU();if(cours()){o.lean=o.tete=o.plie=o.sx=o.dF=o.dN=0;o.ff=[0,0];o.nn=[0,0]}return o};
 fdPose=()=>{const r=fP();if(!cours())return r;const A=Q.atk,C=Q.cn;Q.atk=Q.cn=null;const i=enRepos(Q.boss,fP);Q.atk=A;Q.cn=C;for(const k of ['held','heldK','tornade','rageF','rage','fissure','flash','eteint'])i[k]=r[k];return i};
 col3Pose=ob=>{const o=cP(ob),g=cours();if(!g||!R.atk)return o;const w=ob.wa,z=ob.ws,j=ob.jaw;ob.wa=0;ob.ws=1;ob.jaw=0;const f=col3Fb(ob);ob.wa=w;ob.ws=z;ob.jaw=j;col3Life(f,R.time);f.yeux=.25;f.lean+=0;COL3.last=null;f.ported=true;return f};
 const cadreM=f=>()=>{M0=ctx.getTransform();if(!cours())range();f()};
 drawBoss=cadreM(dB);drawBoss2=cadreM(dB2);drawBoss3=cadreM(dB3);
 /* la poussière de ses appuis : le pied qui tombe, le recul rattrapé, le vent de ses ailes au ras du sol */
 const PAS={marteau:[[1.02,-94,.9],[2.17,-108,1]],boule:[[.9,-98,.8],[1.94,112,.7]],souffle:[[.65,-92,.8],[1.5,112,.7]],rage:[[RK0+.86,-88,1]],souffle3:[[.55,-92,.8]],ondes:[[.63,-150,.6],[1.13,-150,.6],[1.63,-150,.7]]};
 function poussiere(){const g=cours(),L=PAS[geste];if(!g||!L)return;const [X0,,s]=org();L.forEach(([a,x,k],i)=>{const u=g.t-a;if(u>0&&u<1.3)rouleau(ctx,D,X0+x*s,u,k,500+i*7,0,.8,R?['#6d74a6','#aab2d8']:null)})}
  {const jC=jetCharge,fJ=flameJet,rD=COLFX.rageDerriere,rS=COLFX.rageSol,rG=FXN.rugi;
  jetCharge=(o,k,t)=>enRage()?charge(o,k,t):jC(o,k,t);flameJet=(o,f,al,w)=>enRage()?depart(o,f,al,w,reduce?0:G.time):fJ(o,f,al,w);
  COLFX.rageDerriere=(c,t,f)=>enRage()?0:rD(c,t,f);COLFX.rageSol=(c,t,f)=>enRage()?0:rS(c,t,f);FXN.rugi=(c,e,u,t)=>enRage()?0:rG(c,e,u,t)}
 const dH=drawFlame,dH3=drawHits3;drawFlame=()=>{poussiere();dH()};drawHits3=()=>{poussiere();dH3()};
 return{regle(a,g){on=a;geste=g;M0=null;range()},cours,PISTES:{MARTEAU,BOULE,SOUFFLE,RAGE,AILES,DEBRIS,CRI2,CHOC2,SOUFFLE3,ONDES}}})();
