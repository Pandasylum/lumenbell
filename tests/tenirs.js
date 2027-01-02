// Tenirs : chaque tenir du jeu obéit-il à la grammaire commune (docs/GRAMMAIRE-SORTS.md) ? Joue le vrai combat livré, pas à pas, sans rien dessiner.
//   node tenirs.js ch2 [normal hard …]  -> un chapitre livré (après python3 build/build_site.py), en Normal si rien n'est précisé
//   node tenirs.js modele               -> un chapitre neuf fabriqué par tools/nouveau_chapitre.py : il doit naître conforme
// Un robot réussit tous les coups. Quand un tenir se présente, il le joue de chaque façon, une par passage : il tient, ne fait rien, lâche trop tôt, prend trop tard, appuie d'un coup bref, tient à bout de fatigue ; un vortex, il le garde aussi sans jamais relâcher.
// Attendu partout : tenu, 0 PV ; raté, 1 PV et un seul ; le dôme se brise à l'instant du raté, le coup compte juste après. Et 1 s de calme au moins avant la première attaque de chaque phase.
// Un chapitre neuf ajoute sa ligne dans CHAPITRES : sans elle, ou si un tenir joué n'y est pas déclaré, le test échoue.
const fs=require('fs'),path=require('path');const {horloge,avance}=require('./horloge'),{copie}=require('./squelette-page');
const ROOT=path.resolve(__dirname,'..');
/* avant : garde prise avant le contact ; retard : [ce qui passe dessus, ce qui l'entoure] (0,3 s de marge seulement quand le sort l'entoure sans le toucher) ; casse : le dôme éclate dans ce délai ;
   coup : du dôme brisé au coup, au moins et au plus ; dessus : sans dôme, un sort qui passe dessus touche dans ce délai ; calme : avant la première attaque ; max : combat simulé, par phase */
const T={avant:.3,retard:[.15,.45],bref:[-.06,.02],casse:.06,coup:[.1,.3],dessus:.2,fin:.3,calme:1,max:3000,essais:4};
const CAS=['rien','lache','tard','bref','garde','fatigue','tient'];   // garde : un vortex seulement, la boule n'est jamais relâchée
/* ---------- les chapitres ----------
   tenirs : par phase, chaque tenir et sa lecture à l'image, « dessus » (il passe par-dessus le dôme, sans dôme il touche au contact) ou « autour » (il tourne autour du Veilleur, puis se referme sur lui). Un tenir absent de la ligne = échec, à déclarer.
     exceptions : { 'nom': {lu, choc:1 (le coup arrive avec le choc du boss, pas à la casse du dôme)} }.
   lien : lancé dans le chapitre. neuf(phase) : le combat commence ; pas() : 1/60 s de jeu, sans dessin ; coups() : ce qui arrive, dans l'ordre du chapitre : {q : l'objet du jeu, k : son nom, g : tap, tenir, lacher (tenir puis relâcher : vortex) ou bond (élan, sans dôme),
     s : il est sur lui, e : fin (tenir) ou instant du renvoi (lacher), fini} ; brise() : heure du dernier dôme brisé. Une phase en deux parties : 3 puis 3.2. */
const MUET="for(const k of ['unlock','hit','phase','won','lost','perfect','award','spoil','gesture'])LB.feats[k]=()=>{};LB.feats.hits=()=>1;LB.lecon.faite=()=>true;LB.lecon.neuf=()=>false;LB.consigne.neuf=()=>false;";
/* le chapitre tel qu'il naît du modèle : S.serie.coups, table COUPS (tools/modele-chapitre/) */
const LIEN={
  ch1:`(()=>{${MUET}LB.scene.joue=()=>false;const G_=()=>R||Q||G;return{
    neuf(ph,dk){applyDiff(dk);if(ph===1)entrePhase(1);else ph===2?beginP2(true):beginP3(true);el.ov.hidden=true;paused=false},
    pas(){R?rStep(1/60):Q?qStep(1/60):step(1/60)},
    coups(){const b=G_().boss;return b.s==='idle'?[]:[{q:b,k:b.s,g:'rien',s:G_().time,e:G_().time,fini:false}]},
    bas(){},haut(){},brise:()=>null,joue:()=>G_().mode==='play',S:G_,t:()=>G_().time}})()`,
  ch2:`(()=>{${MUET}playCine=(a,b,f)=>f();showCard=()=>{};hideMenu();LB.menu.hide();return{
    neuf(ph,dk){S=fresh(dk);const n=Math.floor(ph);S.phase=n;S.form=1;S.full=false;S.cineDone={};enterPhase(n,{first:true});if(ph>n){S.form=2;S.bossHp=S.bossMax;resetPhaseState();hud()}beginPlay()},
    pas(){gt+=1/60;rt+=1/60;S.hitstop=0;update(1/60);gameUpdate(1/60)},
    coups:()=>S.threats.filter(h=>h.real!==false&&(h.hold||h.ti!=null)).map(h=>({q:h,k:h.k,g:h.hold?'tenir':'tap',s:h.hold?h.ta:h.ti,e:h.hold?h.tb:h.ti,fini:!!(h.res||h.done)})),
    bas:()=>down(),haut:()=>up(),brise:()=>S.brise?S.brise.t:null,joue:()=>S.mode==='play',S:()=>S,t:()=>gt}})()`,
  ch3:`(()=>{${MUET}LB.scene.joue=()=>false;return{
    neuf(ph,dk){LB.lecon.reussie();startRun(dk,true);enterPhase(Math.floor(ph),{first:true});if(ph>3){S.part=2;S.wd={crown:1,armR:1};S.bossMax=S.bossHp=S.d.bd.hp3}beginPlay()},
    pas(){gt+=1/60;update(1/60)},
    coups:()=>S.th.filter(h=>h.g!=='rose').map(h=>{const tenu=h.g==='pass'||h.vtx===1,L=tenu&&h.ser.th.filter(x=>x.sp===h.sp&&x.st===h.st&&(x.g==='pass'||x.vtx===1)).sort((a,b)=>a.ti-b.ti);
      return{q:h,k:tenu?h.sp+(L.length>1?' '+(L.indexOf(h)+1):''):h.k,g:h.g==='tap'?'tap':h.g==='pass'?'tenir':h.vtx===1?'lacher':'bond',s:h.g==='pass'?h.ti-h.w:h.vtx===1?h.hs:h.ti,e:h.ti,fini:!!h.res}}),
    bas:()=>down(),haut:()=>up(),brise:()=>S.crush?S.crush.t0:null,joue:()=>S.mode==='play'||S.mode==='trans',S:()=>S,t:()=>gt}})()`,
  ch4:`(()=>{${MUET}LB.scene.joue=()=>false;const F={larme:VTX4.TV.encre.ferme,etoile:VTX4.TV.etoile.ferme,ombre:VTX4.TV.ombre.ferme},G4_={cote:'tap',bloc:'tap',saut:'tap',relache:'lacher',libre:'rien'},g=x=>G4_[x]||x,fin=r=>!!r&&r!=='tient';return{
    neuf(ph,dk){commence(dk,true);const n=Math.floor(ph);if(n>1)entre(n);if(n===3&&ph>3){reprend3();if(ph>3.25)partie3(3)}const pr=()=>S.f||(S.g?S.g.pret:S.g3.pret);for(let k=0;k<900&&!pr();k++){gt+=1/60;avance(1/60)}combat()},
    pas(){gt+=1/60;avance(1/60)},
    coups(){if(S.f){const L=S.f.q.map(q=>({q,k:q.k+(q.long&&q.k!=='souffle'?' long':''),g:q.g==='lacher'?'bond':g(q.g),s:q.th,e:q.th+(q.long||0),fini:fin(q.res)}));for(const q of S.f.gaps)if(!q.saute&&q.th-gt<.4)L.push({q,k:'breche',g:'tap',s:q.th,e:q.th,fini:false});return L}
      if(S.g){const s=S.g.sc[S.g.sc.length-1];return s&&S.g.etat==='serie'?s.b.map(b=>({q:b,k:b.k,g:g(b.g),s:s.t0+b.t-(b.long||F[b.k]||0),e:s.t0+b.t,fini:fin(b.res)||!!b.tot})):[]}
      const G=S.g3,s=G.sg;return s&&!G.passage?s.beats.map(b=>({q:b,k:b.k,g:g(GEST[b.k]),s:G.t0+(b.from!=null?b.from:b.t-(F[b.k]||0)),e:G.t0+b.t,fini:fin(b.res)||!!b.tot})):[]},
    bas:()=>appuie(),haut:()=>relache(),brise:()=>S.brise?S.brise.t:null,joue:()=>S.mode==='play',S:()=>S,t:()=>gt}})()`,
  /* un robot qui ne frappe jamais ne verrait que les premiers sorts : à chaque tour, la phase I passe à un autre moment du combat (combo, rage 1, rage 2 en Difficile, ultime) */
  ch5:`(()=>{${MUET}LB.scene.joue=()=>false;let av=null,n=0;const J=()=>S.jeu,moment=()=>{const L=seuils(),m=n++%(L.length+3),r=m-2;S.rageHp0=null;S.rageNext=0;S.finalDone=false;S.sortieDe=null;S.jeu.reprise=false;J().suiv=null;const k=m<2?0:Math.min(r,L.length);S.rageN=k;S.etat5=S.ph<3?{rage1:k>0,rage2:k>1}:S.part===1?{rage1a:k>0,rage2a:k>1}:{rage1a:true,ultime1:true,naissance:true,rage2a:L.length>1,rage1b:k>0,rage2b:k>1};S.blesse=k;S.bossHp=m<2?S.bossMax:r<L.length?L[r]:LB.BOSS_RULES.finalHp};return{
    neuf(ph,dk){commence(dk,true);if(ph>1)entre(Math.floor(ph),null,ph===3.2?2:1);finEntree();commenceCombat();n=0;av=null},
    pas(){const T=J().T;if(T&&T!==av&&T.fin!=null){av=T;moment()}gt+=1/60;avance(1/60)},
    coups(){const T=J().T;if(!T)return[];const nom=q=>T.g!=='sort'?T.ids[0]:S.ph===3?((T.p.sorts||[]).filter(s=>s.D<=q.src.t).pop()||{q:T.p}).q.id:S.ph===1?q.vortex?'rassemblee':'vague':q.vortex?'traine':'barre';return T.L.map(q=>({q,k:q.k==='tenir'?nom(q):q.k,g:q.k==='rien'?'rien':q.vortex?'lacher':q.k==='tenir'?'tenir':'tap',d:q.deb,s:q.a,e:q.b,fini:!!q.res}))},
    bas:()=>appuie(),haut:()=>relache(),brise:()=>S.dome.brise,joue:()=>S.mode==='play',S:()=>S,t:()=>gt}})()`,
  /* C6 : les trois phases sont codées (S.f ; 2.2 : armure ouverte ; 3.2 : à terre ; 3.3 : le Monstre). Marteler : la page martèle elle-même, il n'y a rien à tenir */
  ch6:`(()=>{${MUET}LB.scene.joue=()=>false;let mp=0;const saut=v=>{const F=S.f,p=F.p,u=gt-F.t0;let d=0;for(let i=0;i<(p.bond||[]).length;i+=2)if(u<p.bond[i+1]&&v>p.bond[i])d+=Math.max(u,p.bond[i])-p.bond[i+1];return d};return{
    neuf(ph,dk){commence(dk,true);if(ph>1)entre(Math.floor(ph));const f=Math.round(ph%1*10);if(f)partie(f-1);combat()},
    pas(){gt+=1/60;if(S.f)avanceC(1/60);else GRIS.avance(1/60);const F=S.f,m=F&&F.G&&!F.k&&F.G.find(g=>!g.res&&g.k!=='rien');if(m&&m.k==='mart'&&gt-F.t0>=m.from&&gt-mp>.15&&S.mode==='play'){mp=gt;appuie();relache()}},
    coups:()=>S.f?(S.f.k||!S.f.G?[]:S.f.G.filter(g=>g.k!=='mart').map(g=>[g,saut(g.t!=null?g.t:g.from)+S.f.t0]).map(([g,t0])=>({q:g,k:g.k==='tenir'?S.f.id:g.k,g:{tenir:g.rel?'lacher':'tenir',tap:'tap',saut:'tap'}[g.k]||'rien',d:S.f.t0,s:t0+(g.a!=null?g.a:g.t!=null?g.t:g.from),e:t0+(g.t!=null?g.t:g.from),fini:!!g.res})))
      :S.serie?S.serie.coups.map(x=>({q:x,k:x.g==='tap'?'coup':'rang '+S.serie.coups.indexOf(x),g:{hold:'tenir',rel:'lacher'}[x.g]||'tap',s:x.ti,e:x.b||x.ti,fini:!!x.res})):[],
    bas:()=>appuie(),haut:()=>relache(),brise:()=>S.dome.brise,joue:()=>S.mode==='play',S:()=>S,t:()=>gt}})()`,
  /* C7 : la montée (1 : la salle I, 1.2 à 1.6 : les suivantes) ; chaque tour joue le combo d'après. Marteler, percer : la page le fait elle-même. II : le Premier, ses quatre sorts, puis ses rages (2.2 : la première ; 2.3 : l'ultime ; 2.4 : la seconde). III : l'Umbryn, première partie, puis ses rages (3.2, 3.3, 3.4) ; 3.5 : la deuxième partie, puis sa première rage (3.6) et son ultime (3.7) */
  ch7:`(()=>{${MUET}LB.scene.joue=()=>false;IMAGES.pret=()=>true;SOMMET.pret=SOMMET3.pret=SOMMET3D.pret=()=>true;batit7=()=>{};let mp=0,n=0,k=0;const ici=()=>{tirage=[2,2,2,3,3,2].map(l=>(n%l+.5)/l);n++;S.bossHp=6;salle(k)};quitte=ici;return{
    neuf(ph,dk){commence(dk,true);if(ph>=2){entre(Math.floor(ph),null,false,ph>=3.5?2:1);S.p&&(S.p.force={22:'r1',23:'ult',24:'r2',32:'r1',33:'ult',34:'r2',36:'r1',37:'ult'}[Math.round(ph*10)]||null)}else{k=Math.max(0,Math.round(ph%1*10)-1);ici()}combat()},
    pas(){gt+=1/60;if(S.p){S.bossHp=S.bossMax;avanceP(1/60);const g=S.p&&S.p.G.length&&!S.p.G[0].vu&&suivantP();if(g&&(g.k==='percer'&&gt>=g.o+.25||g.k==='mart'&&gt>=g.t)&&gt-mp>.15&&S.mode==='play'){mp=gt;appuie();relache()}return}avanceM(1/60);const M=S.m,g=M.p&&!M.gagne&&suivant7(),s=heureM()-(M.p?M.p.t:0);if(g&&(g.k==='marteler'&&s>=g.a.f||g.k==='percer'&&s>=g.op+.25)&&gt-mp>.15&&S.mode==='play'){mp=gt;appuie();relache()}},
    coups(){const M=S.m;if(S.p){const p=S.p;return p.G.length&&!p.G[0].vu?p.G.filter(g=>g.k!=='percer'&&g.k!=='mart').map(g=>({q:g,k:g.k==='tenir'?g.n:g.k,g:g.k==='tenir'?(g.vortex?'lacher':'tenir'):g.k==='rien'?'rien':'tap',d:g.deb,s:g.a||g.t,e:g.b||g.t,fini:!!g.res})):[]}const p=M.p;if(!p||M.gagne||heureM()<M.Q.leve[0])return[];/* le géant n'est pas levé */const o=M.t0+p.t,T=tenus7();return p.m.g.filter(g=>g.k!=='marteler'&&g.k!=='percer').map(g=>{const h=T.find(h=>h.g===g);return{q:g,k:h?g.k+' '+'ABC'[M.v]:g.k,g:h?(h.vortex?'lacher':'tenir'):g.k==='ne rien faire'?'rien':'tap',d:h?o+g.deb:undefined,s:h?h.a:o+(g.imp||g.pl),e:h?h.b:o+(g.imp||g.pl),fini:!!g.res}})},
    /* une feinte juste avant un tenir : l'appui pris d'avance ne la touche pas, ch7-p1.js les juge */bas(){const g=S.p?S.p.G.length&&suivantP():S.m&&S.m.p&&suivant7();if(g&&(g.k==='ne rien faire'||g.k==='rien'))g.res='ok';appuie()},haut:()=>relache(),brise:()=>S.dome.brise,joue:()=>S.mode==='play',S:()=>S,t:()=>gt}})()`,
  modele:`(()=>{${MUET}LB.scene.joue=()=>false;return{
    neuf(ph,dk){S=neuf(dk,1);LB.menu.hide();LB.card.hide();entre(Math.floor(ph));combat()},
    pas(){gt+=1/60;avance(1/60)},
    coups:()=>S.serie?S.serie.coups.map(x=>({q:x,k:x.g==='tap'?'coup':'rang '+S.serie.coups.indexOf(x),g:{hold:'tenir',rel:'lacher'}[x.g]||'tap',s:x.ti,e:x.b||x.ti,fini:!!x.res})):[],
    bas:()=>appuie(),haut:()=>relache(),brise:()=>S.dome.brise,joue:()=>S.mode==='play',S:()=>S,t:()=>gt}})()`
};
const d='dessus',a='autour',choc={lu:d,choc:1};
const CHAPITRES={
  ch1:{phases:[1,2,3],tenirs:{}},   // aucun tenir : seul le calme du début est contrôlé
  ch2:{phases:[2,1,3,3.2],tenirs:{2:{wail:d},1:{wave:d,lame:d},3:{beam:d,wall:d,giant:d,kwave:d},3.2:{lbeam:d,moon:d,burst:d,reform:d,trap:d,gulf:d,implode:d,wheel:d}}},
  ch3:{phases:[1,2,3,3.2],tenirs:{1:{flammes:a,bougies:a,foret:a},2:{'boule 1':d,'boule 2':a,brume:a,etreinte:a},3:{semis:a,ves:a,ronde:a,seve:a,rage1s:a,rage2s:a,'ults 1':a,'ults 2':a,'ults 3':a},3.2:{brame:d,luc:a,semisC:a,vesC:a,chg:choc,rage2c:a,'rage1c 1':d,'rage1c 2':choc,'ultc 1':d,'ultc 2':choc}}},
  ch4:{phases:[1,2,3,3.2,3.3],tenirs:{1:{'pages long':a,souffle:d},2:{taille:d,ombre:a,ronde:a},3:{feuillet:d,copie:a},3.2:{flanc:a,larme:d,chute:a,vague:a},3.3:{tempete:a,etoile:a,flanc:a}}},
  ch5:{phases:[1,2,3,3.2],tenirs:{1:{vague:d,rassemblee:d,rage1:d,rage2:d,ultime:d},2:{barre:d,traine:d,rage1:d,rage2:d,ultime:d},3:{chainebarre:d,cendre:d,rage1a:d,rage2a:d,ultime1:d},3.2:{chute:d,aspire:d,chaine2:d,cendre2:d,rage1b:d,rage2b:d,ultime2:d}}},
  ch6:{phases:[1,2,2.2,3,3.2,3.3],tenirs:{1:{etole:a,flammes:a,rage1:d},2:{traverse:a,couture:a,rappel:a,rage1B:a},2.2:{rage2:d,rage2B:a},3:{plaques:a},3.2:{boit:a},3.3:{ailes:a,coeur:a,rage3:a}}},   // phase I : l'étole et le cercle de flammes tournent autour du dôme ; phase II : la cape, les fils, la chaîne et l'étreinte l'entourent, le rempart lui passe dessus ; III : en selle, à terre (3.2), le Monstre (3.3), tout l'entoure
  ch7:{phases:[1,1.2,1.3,1.4,1.5,1.6,2,2.2,2.3,2.4,3,3.2,3.3,3.4,3.5,3.6,3.7],tenirs:{3:{chaineU:a,pendusU:a},3.2:{defS:d},3.3:{defS:d},3.4:{cerneS:a},3.5:{ancreN:d,plumeN:a},3.6:{nuit2S:d},3.7:{vag2:d,cer2:a},2:{chaine:a,eclats:a,rayon:d,cloche:a},2.2:{ombre:d},2.3:{ombre:d,cape:a},2.4:{encre:d},1:{'tenir A':d,'relâcher A':a,'tenir B':d},1.2:{'tenir A':d,'relâcher A':a,'tenir B':d},1.3:{'relâcher A':a,'tenir A':d,'tenir B':d,'relâcher B':a},1.4:{'tenir A':d,'relâcher A':a,'relâcher B':a,'tenir B':d,'tenir C':d,'relâcher C':a},1.5:{'relâcher A':a,'tenir A':d,'tenir B':d,'relâcher B':a,'tenir C':d,'relâcher C':a},1.6:{'tenir A':d,'relâcher B':a,'tenir B':d}}},
  modele:{phases:[1,2,3],tenirs:{1:{},2:{'rang 1':d},3:{'rang 0':a,'rang 2':a}}}
};
/* ---------- ce qui est attendu d'un tenir, façon par façon ---------- */
function juge(r,lu,fat){const E=[],R=r.cas,{choc}=lu,autour=(lu.lu||lu)===a,entre=(v,x,y)=>v!=null&&v>=x-1e-6&&v<=y+1e-6,s=v=>v==null?'jamais':v.toFixed(2)+' s';
  const coup=(n,o)=>{if(!choc&&!entre(o.hit-o.br,...T.coup))E.push(n+' : touché '+s(o.hit-o.br)+' après la casse du dôme, attendu '+T.coup.join(' à ')+' s');if(choc&&!(o.hit<=o.e+T.casse))E.push(n+' : le coup n\'arrive pas avec le choc')};
  const sansDome=(n,o)=>{const m=choc?o.e+T.casse:autour?o.e+.1:T.dessus;if(!(o.hit<=m))E.push(n+' : touché '+s(o.hit)+' après le contact, attendu '+s(m)+' au plus');if(autour&&o.hit<T.retard[1]-.2)E.push(n+' : touché '+s(o.hit)+' après le contact, il doit pouvoir encore réagir')};
  for(const k of CAS){const o=R[k];if(!o){if(k!=='fatigue'&&!(k==='garde'&&r.g==='tenir'))E.push(k+' : jamais joué');continue}
    if(o.pv!==(k==='tient'?0:1)){E.push(k+' : '+o.pv+' PV perdu(s), attendu '+(k==='tient'?0:1));continue}
    if(k==='tient'&&o.br!=null)E.push('tient : le dôme se brise');
    if(k==='rien'){sansDome(k,o);if(o.br!=null)E.push('rien : un dôme se brise sans avoir été levé')}
    if(k==='lache'){if(!entre(o.br-o.re,-T.casse,T.casse))E.push('lache : le dôme se brise à '+s(o.br)+', relâché à '+s(o.re));else coup(k,o)}
    if(k==='tard'){if(choc?!(o.br<=o.e+T.casse&&o.br!=null):!entre(o.br-o.ap,-T.casse,T.casse))E.push('tard : le dôme se brise à '+s(o.br)+', bouton pris à '+s(o.ap))}
    if(k==='garde')if(!entre(o.br-o.e,-.1,.1))E.push('garde : le dôme se brise à '+s(o.br)+', la boule devait partir à '+s(o.e));else if(!entre(o.hit-o.br,0,T.coup[1]))E.push('garde : touché '+s(o.hit-o.br)+' après la casse du dôme, attendu '+T.coup[1]+' s au plus');
    if(k==='fatigue')if(o.br==null)sansDome(k,o);else if(!entre(o.br-o.ap-fat,-T.casse,T.casse))E.push('fatigue : le dôme se brise à '+s(o.br)+', attendu '+s(o.ap+fat));else coup(k,o)}
  return E}
/* ---------- le robot, dans la page ---------- */
function robot({lien,ph,dk,T,CAS,lu,ici,graine,sans}){
  let g=graine;const rates={};Math.random=()=>(g=g*16807%2147483647)/2147483647;
  const A=window.__A=window.__A||__dedans(lien),R={},vus=new Set(),N=1/60;let x=null,main=null,calme=null,t0=0,fois=0;
  const S=()=>A.S(),act=()=>window.__LB.hero.dur('dodge').act,fat=()=>window.__LB.HERO_T.release.fatigue[dk],plein=()=>{S().hp=S().hpMax=9};
  const met=()=>{if(!S().held)A.bas()},ote=()=>{if(S().held)A.haut()};
  const neuf=()=>{A.neuf(ph,dk);x=main=null;t0=A.t();fois++;plein()};
  /* ce que le bouton fait pour chaque façon de jouer un tenir : [appui, relâché] */
  const plan=(cas,c)=>{const {s,e}=c,d=T.retard[c.lu==='autour'||c.choc?1:0],m=s+.5*(e-s),tot=c.g==='lacher'?Math.min(m,e-act()-.08):m,d0=Math.min(Math.max(s-T.avant,c.libre||-1),s+.05);   /* tot : avant la fenêtre du relâcher ; d0 : le coup d'avant est fini */
    return{tient:[d0,c.g==='lacher'?e-.12:e+.04],rien:null,lache:[d0,tot],tard:[s+Math.min(d,(e-s)*.6),e+.04],bref:[s+T.bref[0],s+T.bref[1]],fatigue:[m-fat(),m+.2],garde:c.g==='lacher'?[d0,e+T.fin]:null}[cas]};
  const reussi=(c,t)=>c.g==='tap'?[c.s-.1,c.s-.02]:c.g==='bond'?[c.s-.45,c.s-.13]:plan('tient',c);
  neuf();const dur=T.max/N;let n=0;
  for(;n<dur;n++){
    if(!A.joue())neuf();const t=A.t(),L=A.coups(),act=L.filter(c=>!c.fini&&c.g!=='rien').sort((a,b)=>a.s-b.s);
    if(calme==null&&L.length)calme=t-t0;if(sans&&calme!=null)break;
    for(const c of act)if(c.g==='tenir'||c.g==='lacher'){const r=R[c.k]=R[c.k]||{g:c.g,duree:+(c.e-c.s).toFixed(2),cas:{},essais:{}};c.lu=(lu[c.k]||{}).lu||lu[c.k]||'dessus';c.choc=(lu[c.k]||{}).choc;
      if(x||vus.has(c.q)||c.s-T.avant<=t)continue;const reste=CAS.filter(k=>!(k==='garde'&&c.g==='tenir')&&!r.cas[k]&&(r.essais[k]||0)<T.essais);if(!reste.length)continue;
      const avant=act.filter(o=>o!==c&&o.e<=c.s+.02).pop();   /* le coup d'avant doit être fini quand le bouton s'abaisse, et assez relâché pour que la fatigue reparte de zéro ; après un saut, elle ne compte qu'une fois retombé */
      c.libre=avant?avant.e+.06:0;const cas=reste.find(k=>{const p=plan(k,c);/* le dôme ne se lève pas avant le début visible du sort (d) : pris plus tôt, il ne fatigue pas encore */if(k==='fatigue'&&c.d!=null&&p[0]<c.d){r.essais[k]=T.essais;return false}if(p&&(p[0]<=t+N||avant&&p[0]<avant.e+(k==='fatigue'?avant.k==='saut'?.5:.2:.06))){if(k==='fatigue'||k==='tient')r.essais[k]=(r.essais[k]||0)+1;return false}return true});
      vus.add(c.q);if(!cas)continue;const suite=act.find(o=>o.s>c.s+.02&&o!==c);
      x={c,q:c.q,cas,p:plan(cas,c),r,s0:c.s,s:c.s,e:c.e,W:Math.min(c.e+T.fin,suite?suite.s-.12:1e9),b0:A.brise(),pv:null,hit:null,fois:0,ap:null,re:null,br:null}}
    /* un essai en cours : tant que le sort n'est pas sur lui, ses temps peuvent encore bouger */
    if(x){const c=L.find(o=>o.q===x.q);if(c&&t<x.s-T.avant-.1&&Math.abs(c.s-x.s)>1e-4){c.lu=x.c.lu;c.choc=x.c.choc;c.libre=x.c.libre;x.W+=c.e-x.e;x.s=c.s;x.e=c.e;x.p=plan(x.cas,c)}}
    const pris=x&&t>=Math.min(x.s-T.avant,x.p?x.p[0]:1e9)-.02;
    if(pris){if(x.pv==null){plein();x.pv=9}
      if(main){ote();main=null}
      if(x.p&&t>=x.p[0]&&t<x.p[1]&&!x.fin){if(x.ap==null||x.cas!=='tard'&&!S().held&&A.brise()===x.b0){if(x.ap==null)x.ap=t;A.bas();/* appui refusé (il se relève d'un coup reçu) : la fatigue ne part qu'à celui qui lève le dôme */if(x.cas==='fatigue'&&!S().held&&A.brise()===x.b0)x.ap=null}if(x.cas==='fatigue'&&x.ap!=null&&!S().held&&A.brise()!==x.b0)x.fin=1}
      else if(x.ap!=null&&x.re==null&&t>=x.p[1]){x.re=t;A.haut()}
    }else{   /* les autres coups, tous réussis */
      if(main){const c=L.find(o=>o.q===main.q);if(!c||c.fini&&c.g!=='tap'||t>=reussi(Object.assign(c,{lu:'dessus'}))[1]){ote();main=null}}
      else{const c=act.find(o=>!(x&&o.q===x.q)&&!(o.fait)&&t<reussi(o)[1]);if(c&&t>=reussi(c)[0]&&!(x&&x.p&&reussi(c)[1]>x.p[0])){if(S().held)ote();A.bas();main={q:c.q}}else if(S().held&&!main)ote()}}
    const pv=S().hp;A.pas();
    if(x&&x.pv!=null){const b=A.brise(),t2=A.t();if(b!==x.b0&&x.br==null)x.br=b;if(S().hp<x.pv){x.fois+=x.pv-S().hp;x.pv=S().hp;if(x.hit==null)x.hit=t2}
      if(t2>=x.W||!A.joue()){const k=v=>v==null?null:+(v-x.s).toFixed(3);/* le sort a changé d'heure après l'appui (combo recousu) : l'essai de fatigue ne prouve rien */if(x.cas==='fatigue'&&Math.abs(x.s-x.s0)>.1)x.r.essais[x.cas]=(x.r.essais[x.cas]||0)+1;else x.r.cas[x.cas]={pv:x.fois,hit:k(x.hit),br:k(x.br),ap:k(x.ap),re:k(x.re),e:k(x.e),W:k(x.W)};ote();x=null;plein()}}
    else if(S().hp<9){if(!x){const c=L.filter(o=>o.g!=='rien'&&Math.abs(o.e-t)<.25).sort((a,b)=>Math.abs(a.e-t)-Math.abs(b.e-t))[0],k=c?c.k+' '+c.g:'?';rates[k]=(rates[k]||0)+1}plein()}
    if(n&&n%600===0&&ici.every(k=>R[k])&&Object.values(R).every(r=>CAS.every(k=>r.cas[k]||k==='garde'&&r.g==='tenir'||(r.essais[k]||0)>=T.essais)))break}
  return{R,calme,rates,fat:fat(),duree:Math.round(n*N)}}
module.exports={CHAPITRES,LIEN};
if(require.main===module)(async()=>{const [quoi,...dks]=process.argv.slice(2).filter(x=>!x.startsWith('--')),detail=process.argv.includes('--detail'),b=await require('./launch')(),errs=[],C=CHAPITRES[quoi],vus={};
  if(!C){console.log('errs',JSON.stringify([(quoi||'?')+' : pas de ligne dans CHAPITRES (tests/tenirs.js) ; y déclarer chaque tenir et sa lecture, « dessus » ou « autour »']));process.exitCode=1;return b.close()}
  if(quoi==='modele')require('child_process').execFileSync('python3',[path.join(ROOT,'tools/nouveau_chapitre.py'),'ch9-modele','Modele','--essai'],{stdio:'inherit'});
  const html=quoi==='modele'?copie(path.join(ROOT,'build/out/modele/page/index.html'),'ch9'):copie(path.join(ROOT,'site',quoi,'index.html'),quoi);
  /* huit pages à la fois : les 51 du C7 ouvertes d'un coup se partagent deux cœurs, et les dernières dépassaient les 30 s de chargement */
  const file=(dks.length?dks:['easy','normal','hard']).flatMap(dk=>C.phases.map(ph=>async()=>{const ctx=await b.newContext({viewport:{width:915,height:412}}),ou=quoi+' '+dk+' phase '+ph;await ctx.addInitScript(()=>{window.__mkLB=()=>window.__LB={}});await horloge(ctx,30);
    const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(ou+' : '+e.message));
    try{await pg.goto('file://'+html);await avance(pg,400);const lu=Object.assign({},...Object.values(C.tenirs)),o=await pg.evaluate(robot,{lien:LIEN[quoi]||LIEN.modele,ph,dk,T,CAS,lu,ici:Object.keys(C.tenirs[ph]||{}),graine:77,sans:!Object.keys(lu).length});
      console.log(ou,': calme',o.calme.toFixed(2),'s ·',o.duree,'s jouées ·',Object.keys(o.R).join(', '));
      if(o.calme<T.calme)errs.push(ou+' : '+o.calme.toFixed(2)+' s de calme avant la première attaque, attendu '+T.calme);if(Object.keys(o.rates).length)errs.push(ou+' : le robot rate des coups ordinaires '+JSON.stringify(o.rates));
      for(const [k,r] of Object.entries(o.R)){if(!lu[k]){errs.push(ou+' : tenir « '+k+' » non déclaré (CHAPITRES, tests/tenirs.js)');continue}(vus[k]=vus[k]||new Set()).add(dk);
        const E=juge(r,lu[k],o.fat);if(detail||E.length)for(const [c,v] of Object.entries(r.cas))console.log('     ',k.padEnd(12),c.padEnd(8),JSON.stringify(v));for(const e of E)errs.push(ou+' · '+k+' · '+e)}}
    catch(e){errs.push(ou+' : '+e.message.split('\n').slice(0,2).join(' '))}await ctx.close()}));
  await Promise.all(Array.from({length:8},async()=>{while(file.length)await file.shift()()}));
  for(const k of Object.keys(Object.assign({},...Object.values(C.tenirs))))if(!vus[k])errs.push(quoi+' : tenir « '+k+' » déclaré, jamais vu');
  await b.close();console.log('errs',JSON.stringify(errs,null,1));process.exitCode=errs.length?1:0})();
