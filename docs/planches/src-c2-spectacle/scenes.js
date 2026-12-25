/* les scènes de la planche : un vrai bout de jeu rejoué à graine fixe, le Veilleur pare juste. pre : secondes jouées avant la première image */
const X2S=(()=>{const N=1/60;let hs=1,tc=-1,cur=null,q=0,tenu=0,lache=0;const vrai=Math.random,graine=()=>{hs=(hs*16807)%2147483647;return hs/2147483647};
  const combat=(ph,o)=>{S=fresh('normal');S.phase=ph;S.form=1;S.bossMax=10;S.bossHp=o.hp;resetPhaseState();S.mode='play';S.cine=null;S.cineDone={};S.hp=S.hpMax=99;S.nextAt=gt+(o.at||.2);S.learn={th:null,suite:null,first:true};S.parts=[];S.flashT=-9;S.koFrom=null;S.t0=gt-20;if(o.rageN)S.rageN=o.rageN;if(o.apres)o.apres()};
  const lance=(o)=>{hs=o.seed||77;const F=()=>S.phase===1?P1:S.phase===2?P2:P3;let T;for(let i=0;i<400;i++){S.rust=null;S.lames=[];T=F()(o.stage||0,1,gt+.3,false,o.rage||0);if(T.spell===o.sp)break}const p=sched(T);p.spell=T.spell;p.rage=o.rage||0;S.nextAt=1e9};
  const L=[
   {id:'glas',nom:'Coup final de l’Ancien',pre:3.85,len:15.2,init(){combat(1,{hp:1,rageN:1,apres(){S.finalDone=true;S.angerShown=true;S.ble=[-50];S.murC=2;S.glasN=SP.glas.need.normal-1;S.nextAt=1e9}});},ev:[[.3,()=>{hs=77;const T=P1(1,1,gt+.3,true,0);sched(T).spell=T.spell}]],
     g:[[.45,1.02,'Il frappe',1],[1.02,1.82,'Épaule du fond'],[1.82,2.62,'Épaule proche'],[2.62,3.6,'Torse : il plie'],[3.6,4.07,'La tête',1],[4.07,5.6,'Le pont est arraché'],[5.6,15.2,'Il tombe']],a:[[.45,4.07,'Le fil de lumière',1],[4.07,4.77,'Écran blanc'],[4.77,15.2,'Il tombe']]},
   {id:'rv',nom:'Rage de la Voix',pre:.6,len:3.4,init(){combat(2,{hp:5,at:.9})},ev:[[1.0,()=>{S.nextAt=1e9}]],
     g:[[.3,.72,'Elle se referme'],[.72,1.65,'Elle hurle, les miroirs te visent'],[1.65,2.5,'Elle retombe en garde']],a:[[.3,1.9,'Voile gris, elle bouge à peine']]},
   {id:'ra',nom:'Rage de l’Ancien',pre:.6,len:3.4,init(){combat(1,{hp:5,at:.9})},ev:[[1.0,()=>{S.nextAt=1e9}]],
     g:[[.3,.74,'Il arme son poing'],[.76,1.1,'Premier coup de gong'],[1.1,1.32,'Second coup'],[1.32,1.9,'Il hurle']],a:[[.3,1.9,'Voile gris, il bouge à peine']]},
   {id:'rp',nom:'Rage du Phare',pre:.6,len:3.4,init(){combat(3,{hp:5,at:.9})},ev:[[1.0,()=>{S.nextAt=1e9}]],
     g:[[.4,1.2,'Tout s’éteint, il se tasse'],[1.22,2.1,'Tout se rallume d’un coup']],a:[[.3,1.9,'Voile gris, il bouge à peine']]},
   {id:'miroirs',nom:'Coup final de la Voix',pre:.4,len:13.3,init(){combat(2,{hp:1,rageN:2,apres(){S.finalDone=true;S.angerShown=true;S.ble=[-50,-40];S.nextAt=1e9}})},ev:[[.9,()=>{S.cnt=null;damageBoss(1)}]],
     g:[[1.22,1.58,'La lanterne se charge',1],[1.58,2.36,'De miroir en miroir',1],[2.36,3.3,'Son visage se remplit'],[3.3,3.95,'Tout éclate'],[3.95,13.3,'La scène, miroirs brisés']],a:[[1.5,2.2,'La lanterne se charge',1],[2.2,3.3,'Un seul rayon',1],[3.3,13.3,'La scène']]},
   {id:'rouille',nom:'Contre du nuage de rouille',pre:4.3,len:6.6,init(){combat(1,{hp:5,rageN:1,apres(){S.nextAt=1e9;S.angerShown=true}})},ev:[[.3,()=>lance({sp:'rust',rage:0})]],
     g:[[1.1,1.98,'La lanterne se charge',1],[2,2.3,'Un seul élan',1],[2.3,3.5,'On le découvre qui recule'],[3.95,5.6,'Le nuage revient']],a:[[1.1,2.5,'La lanterne se charge',1],[2.5,3.6,'Le coup'],[3.6,6.6,'Il reste caché']]},
   {id:'intro',nom:'Intro : la côte et le Phare',film:'intro',t0:6,len:7,
     g:[[1.8,3.1,'Une ombre arrive du large'],[3.1,3.95,'L’épave tangue'],[3.95,5.9,'Un bras crève l’eau']],a:[[2.3,4,'Le Phare s’éteint']]},
   {id:'outro',nom:'Outro : la vallée tremble',film:'outro',t0:13,len:6,
     g:[[1.3,2.1,'Première secousse'],[2.1,3.15,'La fissure court vers nous'],[3.15,6,'Le sol s’ouvre à nos pieds']],a:[[1.3,2.1,'Première secousse'],[2.1,3.4,'Seconde secousse']]}];
  const neuf=()=>{hs=4242;Math.random=graine;gt=rt=1000;tc=0;q=0;tenu=lache=0;X2.neuf&&X2.neuf();cur.init();Math.random=vrai};
  const pas=d=>{Math.random=graine;try{while(q<cur.ev.length&&tc>=cur.ev[q][0])cur.ev[q++][1]();
    if(S.mode==='play'){let tap=0,hold=0;const aim=(.333*S.d.m-.05)/2;for(const th of S.threats){if(th.done)continue;if(th.hold){if(gt>=th.ta-.14&&gt<=th.tb+.04)hold=1;continue}if(th.ti==null||th.real===false)continue;if(!th._pr&&gt>=th.ti-aim){th._pr=1;tap=1}}
      if(lache){up();tenu=lache=0}if(tap){if(tenu)up();down();tenu=1;lache=!hold}else if(hold&&!tenu){down();tenu=1}else if(!hold&&tenu){up();tenu=0}S.hp=S.hpMax}
    rt+=N;gt+=N;tc+=N;update(N);gameUpdate(N);if(d){ctx=ctxMain;SC=SCm;draw()}}finally{Math.random=vrai}};
  /* intro et outro : dessinés d'après le temps, rien à rejouer */
  const film=(C,t)=>{cur=C;tc=-1;S=fresh('normal');S.cineDone=new Proxy({},{get:()=>1});S.parts=[];gt=t;rt=20+t;ctx=ctxMain;SC=SCm;ctx.save();const k=ctx.canvas.width/W;ctx.setTransform(k,0,0,k,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';(C.film==='intro'?drawPrologue:drawEpilogue)(C.t0+t);ctx.restore()};
  const va=(id,t)=>{const C=L.find(l=>l.id===id);if(C.film)return film(C,t);if(C!==cur||t+(C.pre||0)<tc-.001||tc<0){cur=C;neuf()}const b=t+C.pre,n=Math.round((b-tc)/N);if(n<=0){Math.random=graine;ctx=ctxMain;SC=SCm;draw();Math.random=vrai;return}
    for(let i=0;i<n;i++)pas(i===n-1||n-i<50&&(n-i)%2===1)};
  return{L,va,raz(){tc=-1;cur=null;CDA.free()},etat:()=>({m:S.mode,gt:gt-1000,tc,cnt:S.cnt&&S.cnt.spell,ct:S.cnt?gt-S.cnt.t:0,cine:S.cine&&S.cine.k,ko:S.koT-1000,roar:S.roarT-1000,th:S.threats.map(h=>h.k)})}})();
