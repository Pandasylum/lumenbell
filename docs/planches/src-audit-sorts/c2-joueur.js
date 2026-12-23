/* C2 phase III, commun aux planches : le vrai combat (Phare, Sans-Fond), rejoué pas à pas. FI : {titre, NOM, scenes, issue(ok, joueur, apres), sur}. Cinq joueurs :
   tient (dôme levé avant l'arrivée), lache (il relâche pendant que le sort est sur lui), tard (0,15 s après), bref (un appui court), rien. */
const JOUE_C2=FI=>{const RETARD=.15,lp0=h=>h.ta+(h.ts==null?.4:.12)*(h.tb-h.ta);const N=1/60;let g=1,cas='tient',fin=[],tenu=0,TH=[],t0=0;
  LB.lecon.faite=()=>true;LB.consigne.neuf=()=>false;LB.feats.unlock=()=>{};LB.feats.gesture=()=>{};LB.feats.hits=()=>1;LB.feats.phase=()=>{};playCine=(a,b,f)=>f();showCard=()=>{};hideMenu();LB.menu.hide();
  const PL={};const sc=()=>FI.scenes[PL.i||0],graine=s=>{g=s;Math.random=()=>(g=g*16807%2147483647)/2147483647};
  const un=()=>{gt+=N;rt+=N;__tic();ctx=ctxMain;SC=SCm;update(N);gameUpdate(N)};
  const joue=()=>{let v=false;for(const th of TH){if(th.hold){if(cas==='tient'?gt>=th.ta-.3&&gt<=th.tb+.02&&!th.res:cas==='lache'?gt>=th.ta-.3&&gt<lp0(th):cas==='tard'?gt>=th.ta+RETARD&&gt<=th.tb+.02:cas==='bref'?gt>=th.ta-.06&&gt<th.ta+.02&&!th.res:false)v=true}else if(cas!=='rien'&&th.ti!=null&&th.real!==false&&gt>=th.ti-.1&&gt<th.ti-.02)v=true}
    if(v&&!S.held){down();fin.push([gt,null])}else if(!v&&S.held){up();if(fin.length)fin[fin.length-1][1]=gt}};
  const pas=()=>{joue();un()};
  const neuf=(i,m,ap)=>{PL.i=i;cas=m;const Q=sc();window.__AP=ap;graine(Q.g||77);fin=[];S=fresh(Q.dk||'normal');S.phase=3;S.form=1;S.full=false;S.cineDone={};enterPhase(3,{first:true});if(Q.f2){S.form=2;S.bossHp=S.bossMax;resetPhaseState();hud()}beginPlay();S.nextAt=1e9;S.learn=null;S.finalDone=!!Q.fin;S.hp=S.hpMax=9;
    for(let k=0;k<30;k++)un();const f=1/RHY.sp;let T=null;for(let s=1;s<900;s++){graine(s*7919);S.threats=[];T=(Q.f2?P3b:P3)(Q.rage||Q.fin?1:0,f,gt+.25,!!Q.fin,Q.rage||0);if(T.spell===Q.sort&&(!Q.k||T.some(q=>q.k===Q.k&&(!Q.dir||q.dir===Q.dir)))&&(Q.rage||Q.fin||T.length<=(Q.max||9)))break}
    if(Q.garde)T=T.filter(Q.garde);TH=T;const q=sched(T);q.spell=T.spell;q.side=T.side;q.ri=T.ri;q.rage=T.rage;graine(Q.g||77);
    const c0=cas;cas='tient';while(gt<T.find(x=>x.hold).ta-Q.av)pas();cas=c0;if(S.held)up();fin=[];t0=gt;S.hp=S.hpMax};
  const mesure=(i,m,ap)=>{neuf(i,m,ap);const L=sc().len,pv=S.hp,r=x=>x-t0;while(gt-t0<L)pas();const H=TH.filter(q=>q.hold&&r(q.ta)<L),h=H[0],ok=S.hp===pv,A=[];
    for(const q of H){A.push([Math.max(0,r(q.t0)),r(q.ts||q.ta),'Annonce'],[r(q.ts||q.ta),r(q.ta),'Il arrive'],[r(q.ta),r(q.tb),'Sur lui','feu']);if(q.ts!=null)A.push([r(q.tb),r(q.ts+q.D),'Il repart'])}
    for(const q of TH)if(!q.hold&&q.ti!=null&&r(q.ti)<L&&r(q.ti)>0)A.push([Math.max(0,r(q.ti)-.25),r(q.ti),'Coup'],);
    return{contact:r(h.res==='hit'?h.okT:h.ta),bon:ok,issue:FI.issue(ok,m,ap),
      pistes:[{n:'Sort',s:A.filter(s=>s[0]<L&&s[1]>0&&s[1]-s[0]>.02)},{n:'Bouton',s:fin.map(([a,b])=>[r(a),b==null?L:r(b),b!=null&&b-a>.2?ap&&m==='tard'?'Trop tard':'Il tient':'',b!=null&&b-a>.2?'or':'ch']).filter(s=>s[0]<L)}]}};
  return{titre:FI.titre,NOM:FI.NOM,cv:cvm,neuf,pas,peint:()=>{ctx=ctxMain;SC=SCm;draw()},mesure,scenes:FI.scenes}};
