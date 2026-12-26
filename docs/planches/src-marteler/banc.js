/* Le banc d'essai, glissé dans le vrai jeu (page du Chapitre VI) : il tient l'horloge, joue un cas au robot et rejoue à l'identique. Posé avant le code du jeu.
   BANC.charge({sort, cas, apres}) ; BANC.va(s) ; BANC.pas(ms) ; BANC.faits : ce qui s'est passé, et quand. */
window.__lbTest={};window.APRES=0;window.SANSDESSIN=0;
(()=>{let now=0,id=0,ordre=0,IMG=1000/60;const q=new Map(),D=Date,vrai=performance.now.bind(performance);
  const met=(fn,ms,rep,a)=>{const n=++id;q.set(n,{t:now+Math.max(1,+ms||0),fn,rep:rep?Math.max(1,+ms||0):0,a,o:++ordre});return n},ote=n=>{q.delete(n)};
  window.setTimeout=(f,ms,...a)=>met(f,ms,false,a);window.setInterval=(f,ms,...a)=>met(f,ms,true,a);window.clearTimeout=window.clearInterval=ote;
  window.requestAnimationFrame=f=>{const n=++id;q.set(n,{t:(Math.floor(now/IMG+1e-6)+1)*IMG,fn:f,img:true,o:++ordre});return n};window.cancelAnimationFrame=ote;
  performance.now=()=>now;window.Date=class extends D{constructor(...a){a.length?super(...a):super(now)}static now(){return now}};
  const avance=ms=>{const fin=now+ms;for(;;){let k=0,p=null;for(const [n,e] of q)if(e.t<=fin&&(!p||e.t<p.t||(e.t===p.t&&e.o<p.o))){p=e;k=n}
    if(!p)break;now=Math.max(now,p.t);if(p.rep){p.t+=p.rep;p.o=++ordre}else q.delete(k);if(p.img)window.SAUTE=voir!=null&&p.t<voir-1;try{typeof p.fn==='function'&&p.fn(...(p.img?[now]:p.a))}catch(e){reportError(e)}}now=fin};
  /* en lecture : le jeu calcule chaque pas, mais ne dessine que le dernier (sinon une machine en retard redessine ses retards et s'enfonce) */
  let voir=null;window.__avance=async ms=>{voir=Math.floor((now+ms)/IMG+1e-6)*IMG;avance(ms);voir=null;window.SAUTE=0};
  /* une graine : le même tirage à chaque fois */let g=7;Math.random=()=>(g=g*16807%2147483647)/2147483647;
  for(const [k,v] of [['lb-lang','fr'],['lb-ch6-intro','1'],['lb-ch6-end','1'],['lb-ch6-unl','3']])try{localStorage.setItem(k,v)}catch(e){}
  const B=window.BANC={faits:[],e:0};let Z,C=null,tenu=false,i=0,faits=[],vu={},main=false;
  /* les cas : appuis en secondes après le contact (d : durée de l'appui), suite : cadence d'un martelé à partir de cet instant */
  const CAS=B.CAS={reflexe:{L:[.12],suite:[.98,.2]},martele:{L:[],suite:[.12,.2]},un:{L:[.12]},tenu:{L:[.12],d:9},rien:{L:[]},arret:{L:[.12,.32,.52,.72]},toi:{main:1,L:[]},lecontoi:{main:1,lecon:1,L:[]},
    /* la leçon, pas à pas : un appui, puis il maintient, puis il martèle */lecon:{lecon:1,L:[.5,2.6],ds:[.08,1.3],suite:[5.6,.2]}};
  /* son : coupé, sauf demande ; muet pendant les passes sans dessin */B.son=false;for(const K of ['AudioBufferSourceNode','OscillatorNode'])if(window[K]){const s0=window[K].prototype.start;window[K].prototype.start=function(...a){if(B.son&&!window.SANSDESSIN)return s0.apply(this,a);const s1=this.stop;this.stop=()=>{};return s1&&undefined}}
  /* dans la planche, on ne touche qu'à la garde, et seulement quand c'est à soi de jouer */for(const e of ['pointerdown','mousedown','touchstart','click','keydown'])addEventListener(e,x=>{const b=x.target.closest&&x.target.closest('button,a');if(!(C&&C.main)||b&&b.id!=='ward'||e==='keydown'&&!/^(Space|Enter|KeyF|KeyJ)$/.test(x.code)){x.stopImmediatePropagation();if(x.cancelable&&e!=='touchstart')x.preventDefault()}},{capture:true,passive:false});
  const S=()=>Z.S(),mart=()=>{const F=S().f;return F&&F.G&&F.G.find(x=>x.k==='mart')};
  B.pret=()=>{Z=window.__lbTest.chap;const LB=Z.LB;LB.lecon.faite=()=>!(C&&C.lecon);LB.lecon.reussie=()=>{};LB.feats.unlock=LB.feats.award=()=>{};Z.commence('normal',true);if(LB.cine.active&&LB.cine.active())LB.cine.skip();Z.entre(1);Z.reessaie();avance(400)};
  const remet=()=>{const s=S();if(s.mode!=='play'){Z.entre(1);Z.reessaie();avance(100)}};
  B.charge=o=>{B.o=o;C=CAS[o.cas];{const n=o.apres?1:0;if(n!==window.APRES){window.APRES=n;document.documentElement.classList.toggle('apres',!!n);Z.PLANS.vide()}}depart();/* une première passe sans dessin : les faits, pour la barre */if(!C.main){B.simule=1;window.SANSDESSIN=1;let n=0;while(n++<60*22&&!vu.fin)avance(IMG);B.duree=B.e;B.passe=faits.slice();window.SANSDESSIN=0;B.simule=0;depart()}else{B.duree=null;B.passe=null}image()};
  let t00=0;const depart=()=>{remet();const s=S(),F=s.f;Z.relache();s.hp=B.pv||(B.pv=s.hpMax||s.hp);s.bossHp=s.bossMax;s.rageN=9;s.finalDone=false;s.hurtT=-9;s.shake=0;Object.assign(s.dome,{t0:null,brise:null,bleu:false});g=7;
    Object.assign(F,{k:null,file:[],rate:false,ok:0,parf:0,vises:0,manque:false,mart:null,grand:0,av:null,dit:null,cast:-9,dos:-9,saut:-9,bl:0,et:[],p:null});F.T.dit=null;s.suite=1e9;
    if(B.o.sort==='ultime'){F.grand=3;F.bl=1;s.bossHp=1;F.id='ultime';Z.plan('ultime',8);for(const x of F.G)if(x.k!=='mart')x.res='ok';F.ok=3;F.vises=3}else{F.n=1;Z.lance('flamme')}
    tenu=false;i=0;faits=B.faits=[];vu={};B.e=0;t00=Z.gt();B.contact=mart().from-(Z.gt()-F.t0);B.plan=F.p.id;window.__vies()};
  const fait=(k,d)=>faits.push({k,t:B.e,d});
  const bas=()=>{Z.appuie();fait('bas');tenu=true},haut=()=>{Z.relache();if(tenu)fait('haut');tenu=false};B.bas=()=>{if(C&&C.main)bas()};B.haut=()=>{if(tenu)haut()};
  /* un pas de temps : le robot, puis le jeu, puis le constat */
  const met1=met;let dernier=0;
  B.pas=ms=>{let n=Math.max(1,Math.round(ms/IMG));while(n--)un()};
  const un=()=>avance(IMG);
  /* branché au début de chaque image du jeu (voir pose.js) */
  window.__image=()=>{if(!C||!S().f)return;const s=S(),F=s.f,g=mart(),gt=Z.gt();B.e=gt-t00;const u=B.e-B.contact;
    if(!C.main&&F.p&&F.p.id!=='repos'){const ap=(C.L||[])[i];if(tenu){const dd=C.ds?C.ds[Math.min(i-1,C.ds.length-1)]:C.d||.08;if(u-vu.bas>=(C.suite&&u>=C.suite[0]?.08:dd)){haut()}}
      else if(ap!=null&&u>=ap){i++;vu.bas=u;bas()}else if(ap==null&&C.suite&&u>=C.suite[0]&&g&&!g.res&&u-(vu.bas==null?-9:vu.bas)>=C.suite[1]-.001){vu.bas=u;bas()}}
    {const m=F.mart;if(C.main&&F.p.vif&&F.p.vif.L.length>(vu.n||0)&&g&&!g.res){vu.n=F.p.vif.L.length;fait('bas')}if(m&&m.echec&&!vu['e'+m.echec]){vu['e'+m.echec]=1;fait('phrase'+m.echec)}}if(g&&g.res==='ok'&&!vu.ok){vu.ok=1;fait('gagne')}if(g&&g.res==='rate'&&!vu.x){vu.x=1;fait('brise')}if(s.hurtT>t00&&!vu.h){vu.h=1;fait('touche')}
    if(F.k&&F.k.fait&&!vu.c){vu.c=1;vu.tc=B.e;fait('contre')}
    if(!vu.fin&&(vu.c&&B.e>vu.tc+2.2||vu.x&&F.p&&F.p.id==='repos'&&(vu.r=vu.r||B.e)&&B.e>vu.r+.6)){vu.fin=1;fait('fin')}
    if(s.mode==='play'&&s.hp<1)s.hp=1};
  const image=()=>avance(IMG);
  B.va=t=>{depart();window.SANSDESSIN=1;while(B.e<t-.12)avance(IMG);window.SANSDESSIN=0;while(B.e<t)avance(IMG)};
  B.rejoue=()=>{depart();image()};
  B.fini=()=>!!vu.fin;B.etat=()=>{const F=S().f,g=mart();return{u:B.e-B.contact,k:F.p.vif&&F.p.vif.k,but:F.mart&&F.mart.but,res:g&&g.res,mode:S().mode,plan:F.p.id}};
})();
