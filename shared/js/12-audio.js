/* ---------- audio : un seul contexte pour toute la série ----------
   LB.audio.ctx : l'unique AudioContext (créé au premier ensure(), recréé s'il est fermé). Chaîne : sources → bus sfx / mus → master → sortie.
   Niveaux par chapitre : LB.setup({audio:{master,sfx,mus}}), 1 par défaut. LB.audio.dest = sortie brute (musique qui a sa propre chaîne).
   Teinte par chapitre (fonte des bruitages dans l'ambiance, tools/son/fonte/) : LB.setup({audio:{teinte:{grave:[Hz,dB],aigu:[Hz,dB],lp:Hz}}}) ; le bus sfx passe alors par
   étagère basse → étagère haute → passe-bas → compresseur doux (TEINTE_COMP) avant le master. Sans teinte (hub) : sfx → master, comme avant. La musique n'y passe jamais.
   Volume général (0-100, lb-genv) : sur le master, donc sur tout, voix comprises. Réglages Son / Musique (niveaux 0-100, lb-sndv, lb-musv ; lb-snd, lb-mus = 0 ou 1) lus par LB.store (load, appelé par LB.setup), écrits par setSound / setMusic.
   Arrière-plan (fenêtre plus active, onglet caché, écran verrouillé, page quittée) : le contexte est suspendu, relancé au retour ou au premier geste.
   Fichiers son : window.LB_SND = {nom: mp3 en base64}, écrit par build/build_chapter.py (absent des sources et des copies de test) ; LB.audio.add(nom, base64 | ArrayBuffer) en ajoute.
   Décodés une seule fois, au premier geste (ou à l'ajout s'il a déjà eu lieu) ; cache vidé si le contexte est recréé. Voir shared/NOTES.md (LB.audio.play).
   Groupes de sons (LB.audio.group / common / scene / preload) : une scène ne décode que ses groupes + le groupe commun + les sons sans groupe ; les autres sont libérés
   (le fichier brut reste, le tampon décodé part). Sans groupe déclaré : tout est décodé, comme avant. Un son pas encore décodé reste muet (play renvoie null).
   Sons hors de la page : window.LB_PACKS = liste des groupes d'un chapitre (écrite par build/build_chapter.py) ; chaque groupe est un petit fichier sounds/<groupe>.js à côté de la page,
   ajouté par une balise script quand une scène le demande (scene / preload) ; « commun » (racine de sounds/) se charge au départ. Le fichier compressé (base64) reste en mémoire, seul le
   tampon décodé est libéré. Fichier absent ou illisible : le groupe reste muet, rien ne casse. */
LB.audio=(()=>{
  let ctx=null,master=null,sfx=null,mus=null,bg=false,held=false,reprise=false;
  const raw=new Map(),bufs=new Map(); /* fichiers son : nom -> données brutes ; nom -> AudioBuffer, false (illisible) ou null (décodage en cours), pour le contexte actuel */
  let gest=false; /* un vrai geste a eu lieu : le décodage peut commencer */
  /* groupes : nom -> liste de motifs (« nom » exact ou « préfixe* ») ; commun = motifs toujours gardés ; scène courante et scènes en avance = noms de groupes */
  const grp=new Map();let com=[],cur=[],ahead=[],sceneK=null;
  /* fichiers de groupes (window.LB_PACKS) : nom -> 'loading' | 'ok' | 'fail' ; les sons du groupe « commun » sont toujours gardés (pcom) ; le dossier est relatif à la page */
  const COMMON='commun',PACK_DIR='sounds/',PK=new Map(),pcom=new Set();
  const arr=x=>x==null?[]:Array.isArray(x)?x:[x];
  const hit=(pats,n)=>pats.some(p=>p.slice(-1)==='*'?n.startsWith(p.slice(0,-1)):p===n);
  /* un son est voulu s'il n'y a aucun groupe déclaré, s'il est hors de tout groupe, s'il est commun, ou s'il est dans un groupe de la scène courante ou en avance */
  function wanted(n){
    if(!grp.size&&!com.length&&!pcom.size)return true;
    if(pcom.has(n)||hit(com,n))return true;
    let any=false;
    for(const [g,pats] of grp)if(hit(pats,n)){any=true;if(cur.includes(g)||ahead.includes(g))return true}
    return !any;
  }
  /* compresseur doux commun à toutes les teintes : les couches qui s'empilent restent fondues, sans pompage audible (seuil dBFS, rapport, attaque et relâche en s) */
  const TEINTE_COMP={threshold:-20,knee:10,ratio:3,attack:.004,release:.2};
  let tei=null,tch=[]; /* teinte du chapitre ; nœuds de la chaîne en place */
  /* relie sfx au master, à travers la teinte s'il y en a une ; un échec (navigateur sans ces nœuds) revient au lien direct */
  function wire(){
    if(!ctx)return;
    try{sfx.disconnect()}catch(e){}
    tch.forEach(n=>{try{n.disconnect()}catch(e){}});tch=[];
    if(tei)try{
      let last=sfx;const add=n=>{last.connect(n);last=n;tch.push(n)};
      const bq=(type,f,g)=>{const b=ctx.createBiquadFilter();b.type=type;b.frequency.value=f;if(g!=null)b.gain.value=g;else b.Q.value=.707;add(b)};
      if(tei.grave)bq('lowshelf',tei.grave[0],tei.grave[1]);
      if(tei.aigu)bq('highshelf',tei.aigu[0],tei.aigu[1]);
      if(tei.lp)bq('lowpass',tei.lp);
      const c=ctx.createDynamicsCompressor();for(const k in TEINTE_COMP)c[k].value=TEINTE_COMP[k];add(c);
      last.connect(master);return;
    }catch(e){try{sfx.disconnect()}catch(e2){}tch.forEach(n=>{try{n.disconnect()}catch(e2){}});tch=[]}
    sfx.connect(master);
  }
  /* plafond de sortie : sous le genou (-2,5 dBFS) le signal passe tel quel, la musique seule n'y touche jamais ; au-dessus, l'arrondi remplace l'écrêtage quand un coup fort tombe
     sur un sommet de la musique. max : entrée couverte (2 = +6 dB) ; pts : points de la courbe */
  const PLAFOND={genou:.75,max:2,pts:4097};let courbe=null;
  function sortie(){
    if(!ctx.createWaveShaper){master.connect(ctx.destination);return}
    if(!courbe){const {genou:k,max,pts}=PLAFOND;courbe=new Float32Array(pts);
      for(let i=0;i<pts;i++){const x=(i/(pts-1)*2-1)*max,a=Math.abs(x);courbe[i]=a<=k?x:Math.sign(x)*(k+(1-k)*Math.tanh((a-k)/(1-k)))}}
    const g=ctx.createGain(),w=ctx.createWaveShaper();g.gain.value=1/PLAFOND.max;w.curve=courbe;master.connect(g);g.connect(w);w.connect(ctx.destination);
  }
  const lv={master:1,sfx:1,mus:1},A={sound:true,music:true,genV:100,musV:100,sndV:100,stat:{made:0,file:0,dec:0,free:0,pack:0}};
  /* smooth : le bus musique suit en fondu (constante de temps 0,12 s, celle de l'arrêt de la musique du Chapitre I) ; sinon il prend sa valeur d'un coup (création du contexte) */
  const apply=smooth=>{if(!ctx)return;master.gain.value=lv.master*A.genV/100;sfx.gain.value=A.sound?lv.sfx*A.sndV/100:0;
    const m=A.music?lv.mus*A.musV/100:0;mus.gain.cancelScheduledValues(0);if(smooth)mus.gain.setTargetAtTime(m,ctx.currentTime,.12);else mus.gain.value=m};
  function ensure(){
    try{
      if(bg&&!document.hidden&&document.hasFocus())bg=false; /* garde-fou : l'arrière-plan ne peut pas durer quand la page est visible et active (un événement de retour perdu bloquerait le son) */
      if(ctx&&ctx.state==='closed'){ctx=null;bufs.clear()}
      if(!ctx){
        const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;
        try{ctx=new C({latencyHint:'playback'})}catch(e){ctx=new C()}
        try{master=ctx.createGain();sortie();sfx=ctx.createGain();mus=ctx.createGain();mus.connect(master);wire();apply();A.stat.made++}
        catch(e){ctx=null;return null}
      }
      if(!bg&&!held&&ctx.state!=='running'&&ctx.resume)ctx.resume().catch(()=>{}); /* suspended, ou « interrupted » sur Safari */
    }catch(e){}
    return ctx;
  }
  /* off=true : le contexte est suspendu et reste coupé tant qu'on n'est pas revenu */
  function background(off){bg=off;try{if(ctx){if(off){if(ctx.state==='running')ctx.suspend().catch(()=>{})}else ensure()}}catch(e){}}
  /* on=true : la carte de pause est à l'écran (LB.pause, 28-ui.js). Règle commune à tous les chapitres : le contexte est suspendu, musique, ambiance et bruitages
     reprennent à l'endroit exact où ils se sont arrêtés ; rien de neuf ne part tant qu'elle est là (docs/decisions/2026-12-28-sons-controle.md) */
  function hold(on){reprise=held&&!on;/* le contexte met un instant à repartir : la piste reste « tenue » jusque-là, sinon la musique la croit coupée et repart */held=on;try{if(ctx){if(on){if(ctx.state==='running')ctx.suspend().catch(()=>{})}else ensure()}}catch(e){}}
  /* fichiers son : base64 -> ArrayBuffer (une copie neuve à chaque décodage : decodeAudioData consomme son tampon) */
  function bytes(d){
    if(typeof d!=='string')return d.slice(0);
    if(Uint8Array.fromBase64)return Uint8Array.fromBase64(d).buffer;   /* navigateurs récents : bien plus rapide que la boucle */
    const b=atob(d),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer;
  }
  /* bruitages décodés à 24 kHz (musiques : à la fréquence de l'appareil) : ils n'ont rien au-dessus de 8 kHz (tools/son/fonte/), la mémoire est divisée par deux ; le navigateur
     les relit à la bonne vitesse. Navigateur sans décodage hors ligne : fréquence de l'appareil, comme avant */
  const BRUIT_HZ=24000;let off=null;
  function decoder(n){if(n.startsWith('musique'))return ctx;if(off==null)try{off=new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,BRUIT_HZ)}catch(e){off=false}return off||ctx}
  /* décode un fichier une fois pour le contexte actuel ; échec (absent, illisible, navigateur sans mp3) : false, sans erreur */
  function decode(n){
    if(!ctx||!gest||bufs.has(n)||!raw.has(n)||!wanted(n))return;
    const c=ctx;bufs.set(n,null);
    /* la scène a pu changer pendant le décodage : le tampon n'est alors pas gardé */
    const done=b=>{if(c===ctx){if(b&&!wanted(n)){bufs.delete(n);A.stat.free++;return}bufs.set(n,b||false);if(b)A.stat.dec++}},fail=()=>done(false);
    try{const r=decoder(n).decodeAudioData(bytes(raw.get(n)),done,fail);if(r&&r.catch)r.catch(fail)}catch(e){fail()}
  }
  /* déballer les fichiers d'un groupe bloque l'image : PART ms au plus d'affilée, la suite au tour d'après */
  const PART=4;let suite=0;
  function decodeAll(){
    if(suite){clearTimeout(suite);suite=0}
    if(!ctx||!gest)return;
    const t=performance.now();
    for(const n of raw.keys()){if(bufs.has(n)||!wanted(n))continue;if(performance.now()-t>PART){suite=setTimeout(decodeAll,0);return}decode(n)}
  }
  /* libère les tampons décodés qui ne sont plus voulus (un décodage en cours se jette à son arrivée), puis décode ce qui manque */
  function sync(){
    for(const n of [...bufs.keys()])if(!wanted(n)){if(bufs.get(n))A.stat.free++;bufs.delete(n)}
    decodeAll();
  }
  /* une voix de récit parle (voix-c<n>-*, pas les cris des boss) : la musique baisse le temps de la phrase, dans tous les chapitres. k : niveau pendant la voix ; in, out : constantes de temps de la baisse et de la remontée (s) */
  /* voix du joueur : son joué quand le joueur est la Veilleuse (LB.heroine) ; un autre personnage n'a pas ce nom, il garde sa voix */
  const FEMME={'encaisser':'encaisser-f'};
  const VOIX={nom:/^voix-c\d/,k:.5,in:.12,out:.25};
  function sourdine(t,d){const g=mus.gain,v=A.music?lv.mus*A.musV/100:0;g.cancelScheduledValues(t);g.setTargetAtTime(v*VOIX.k,t,VOIX.in);g.setTargetAtTime(v,t+d,VOIX.out)}
  /* joue le fichier n ; o={vol (1), bus ('sfx' par défaut, 'mus', ou un nœud audio), when (instant du contexte), rate (vitesse : 2 = une octave plus haut), loop,
     loopStart, loopEnd (bornes de la boucle, s ; loopEnd négatif = compté depuis la fin du fichier ; absentes : le fichier entier)}
     renvoie {stop(when, fondu)} (fondu : constante de temps de l'extinction, s ; 0,015 par défaut) ou null (fichier absent, pas encore décodé ou illisible, réglage coupé, arrière-plan) */
  function play(n,o){
    o=o||{};
    if(!ctx||bg||held)return null;
    const bus=o.bus||'sfx';
    if(bus==='sfx'&&!A.sound||bus==='mus'&&!A.music)return null;
    const b=bufs.get(LB.heroine&&LB.heroine()&&FEMME[n]&&bufs.get(FEMME[n])?FEMME[n]:n);if(!b)return null;   /* la Veilleuse a sa voix : un seul endroit, les chapitres jouent le même nom */
    if(ctx.state!=='running')ensure();
    try{
      const t=Math.max(o.when||0,ctx.currentTime),s=ctx.createBufferSource(),g=ctx.createGain();
      s.buffer=b;s.loop=!!o.loop;if(o.loop){if(o.loopStart!=null)s.loopStart=o.loopStart;if(o.loopEnd!=null)s.loopEnd=o.loopEnd<0?Math.max(0,b.duration+o.loopEnd):o.loopEnd}if(o.rate)s.playbackRate.setValueAtTime(o.rate,t);
      g.gain.value=o.vol!=null?o.vol:1;
      s.connect(g);g.connect(bus==='sfx'?sfx:bus==='mus'?mus:bus);s.start(t,Math.max(0,o.from||0));A.stat.file++;
      if(VOIX.nom.test(n))try{sourdine(t,b.duration/(o.rate||1))}catch(e){}
      let end=false;s.onended=()=>{end=true};
      return {get ended(){return end},stop(w,f){if(end||!ctx)return;end=true;try{const u=Math.max(w||0,ctx.currentTime),k=f||.015;g.gain.setTargetAtTime(0,u,k);s.stop(u+Math.max(.1,k*7))}catch(e){}}};
    }catch(e){return null}
  }
  /* fichiers de groupes : le groupe g existe-t-il dans cette page ? (liste écrite par le build ; absente des sources, des copies de test et du hub : rien à charger) */
  const packed=g=>{try{return Array.isArray(window.LB_PACKS)&&window.LB_PACKS.includes(g)}catch(e){return false}};
  /* ajoute la balise script de sounds/<g>.js ; retry : relance un fichier qui avait échoué (appel explicite d'une scène) */
  function loadPack(g,retry){
    if(!packed(g))return;
    const st=PK.get(g);if(st==='loading'||st==='ok'||(st==='fail'&&!retry))return;
    PK.set(g,'loading');
    try{
      const s=document.createElement('script');
      s.onload=()=>{s.remove();takePack(g)};
      s.onerror=()=>{s.remove();PK.set(g,'fail')};
      s.src=PACK_DIR+g+'.js';(document.head||document.documentElement).appendChild(s);
    }catch(e){PK.set(g,'fail')}
  }
  /* le fichier du groupe a posé ses sons sur window.LB_SNDG[g] : on les garde (base64) et on les retire de la page, puis décodage de ce qui est voulu */
  function takePack(g){
    let P=null;try{const O=window.LB_SNDG;if(O){P=O[g];delete O[g]}}catch(e){}
    if(!P||typeof P!=='object'){PK.set(g,'fail');return}
    const names=Object.keys(P);
    for(const n of names){raw.set(n,P[n]);bufs.delete(n)}
    if(g===COMMON)names.forEach(n=>pcom.add(n));else grp.set(g,[...new Set([...(grp.get(g)||[]),...names])]);
    PK.set(g,'ok');A.stat.pack++;sync();
  }
  /* charge les fichiers du commun, de la scène et de l'avance (ce qui est déjà là ou en route est laissé) */
  const wantPacks=retry=>{[COMMON,...cur,...ahead].forEach(g=>loadPack(g,retry))};
  /* décode sans attendre de geste dans la page : page ouverte depuis un geste fait sur le même site (retour au hub depuis un chapitre) */
  function prime(){if(ensure()){gest=true;decodeAll()}}
  function add(n,d){if(!d)return;raw.set(n,d);bufs.delete(n);decode(n)}
  try{const L=window.LB_SND;if(L)for(const n in L)raw.set(n,L[n])}catch(e){}
  /* le navigateur n'autorise le son qu'après un vrai geste : on crée / relance le contexte à chacun d'eux tant qu'il ne tourne pas, et on joue un son muet pour l'amorcer */
  function unlock(){
    if(!document.hidden)bg=false; /* un vrai geste : la page est bien active */
    ensure();gest=true;decodeAll();
    try{if(ctx&&ctx.state==='running'&&!ctx.__u){ctx.__u=1;const b=ctx.createBuffer(1,1,22050),n=ctx.createBufferSource();n.buffer=b;n.connect(ctx.destination);n.start(0)}}catch(e){}
  }
  ['click','pointerup','mousedown','touchend','keydown'].forEach(ev=>window.addEventListener(ev,()=>{if(!ctx||ctx.state!=='running'||!ctx.__u)unlock()},true));
  document.addEventListener('visibilitychange',()=>background(document.hidden));
  window.addEventListener('pagehide',()=>background(true));window.addEventListener('pageshow',()=>background(document.hidden));
  window.addEventListener('blur',()=>{if(document.hidden||!LB.access.get('bg'))background(true)});window.addEventListener('focus',()=>background(document.hidden)); /* fenêtre plus active : son coupé (Kevin, 22 déc. 2026) */
  Object.assign(A,{
    ensure,background,hold,play,add,prime,
    has(n){return !!bufs.get(n)},names(){return [...raw.keys()]},loaded(){return [...bufs.keys()].filter(n=>bufs.get(n))},
    /* groupes : group(nom, motifs) déclare ; common(motifs) garde ; scene(courante, enAvance) charge ces groupes et libère les autres ; preload(groupes) charge en avance sans libérer ;
       groups() liste les groupes ; ungroup() revient au comportement d'avant (tout décodé) */
    group(g,pats){grp.set(g,arr(pats).map(String));sync()},
    common(pats){com=arr(pats).map(String);sync()},
    scene(now,next){cur=arr(now);ahead=arr(next);wantPacks(true);sync()},
    preload(next){ahead=[...new Set([...ahead,...arr(next)])];wantPacks(true);sync()},
    groups(){return [...grp.keys()]},
    ungroup(){grp.clear();com=[];pcom.clear();cur=[];ahead=[];sync()},
    /* fichiers de groupes : pack(g) en demande un (même sans scène) ; packs() = {groupe: 'loading' | 'ok' | 'fail'} */
    pack(g){arr(g).forEach(x=>loadPack(String(x),true))},
    packs(){const o={};for(const [g,st] of PK)o[g]=st;return o},
    /* outils communs aux chapitres (fichiers son, comme le Chapitre I) :
       limiter() -> fire(clé, écart) : vrai si un départ est permis (écart minimal par clé, au plus 6 départs en 0,1 s : jamais d'empilement saturé) ;
       tours(tr, nom, P, avance) : musique en fichier, un tour par période P (s), programmé à l'avance sur tr = {g (nœud), hs, t (prochain départ), n} ; faux si rien n'est parti (pas encore décodé) ;
       sceneIf(scène, enAvance) : scene() seulement quand la scène ou l'avance change ;
       paliers(n, max, {scene, fin}) : musique en paliers (groupes palier1 à paliermax) -> [groupes en cours, groupes en avance] pour sceneIf : le palier n et le suivant, `fin` après le dernier. */
    limiter(){const last={},recent=[];return (k,g)=>{const t=A.now();if(t-(last[k]==null?-9:last[k])<g)return false;
      while(recent.length&&t-recent[0]>.1)recent.shift();if(recent.length>=6)return false;last[k]=t;recent.push(t);return true}},
    tours(tr,n,P,ahead){if(!ctx)return false;const now=ctx.currentTime;let ok=false;
      while(tr.t<now+ahead){const h=play(n,{bus:tr.g,when:tr.t});if(!h)break;ok=true;tr.hs.push(h);if(tr.hs.length>3)tr.hs.shift();tr.n++;tr.t+=P}
      return ok||tr.t>=now+ahead},
    paliers(n,max,o){return[[o.scene,'palier'+n],[n<max?'palier'+(n+1):o.fin]]},
    sceneIf(now,next){const k=arr(now).join()+'>'+arr(next).join();if(k===sceneK)return;sceneK=k;A.scene(now,next)},
    config(o){o=Object.assign({},o||{});if('teinte' in o){tei=o.teinte||null;delete o.teinte;wire()}Object.assign(lv,o);apply()},
    /* niveaux Musique et Bruitages, 0 à 100 % au pour cent près (réglage commun du hub et des chapitres : une seule valeur, lb-musv / lb-sndv ;
       lb-mus / lb-snd gardent 0 / 1 = coupé ou non, lus aussi par les anciennes sauvegardes) */
    load(){const lvl=(k,old)=>{const v=parseInt(LB.store.get(LB.key(k+'v'),''),10);return v>=0&&v<=100?v:LB.store.get(LB.key(old),'1')==='1'?100:0};
      const g=parseInt(LB.store.get(LB.key('genv'),''),10);A.genV=g>=0&&g<=100?g:100;A.musV=lvl('mus','mus');A.sndV=lvl('snd','snd');A.music=A.musV>0;A.sound=A.sndV>0;apply()},
    setMasterLevel(v){A.genV=Math.min(100,Math.max(0,Math.round(+v)||0));LB.store.set(LB.key('genv'),String(A.genV));apply(true);if(A.genV)ensure()},
    setSoundLevel(v){A.sndV=Math.min(100,Math.max(0,Math.round(+v)||0));A.sound=A.sndV>0;LB.store.set(LB.key('sndv'),String(A.sndV));LB.store.set(LB.key('snd'),A.sound?'1':'0');apply();if(A.sound)ensure()},
    setMusicLevel(v){A.musV=Math.min(100,Math.max(0,Math.round(+v)||0));A.music=A.musV>0;LB.store.set(LB.key('musv'),String(A.musV));LB.store.set(LB.key('mus'),A.music?'1':'0');apply(true);if(A.music)ensure()},
    setSound(on){A.setSoundLevel(on?(A.sndV||100):0)},
    setMusic(on){A.setMusicLevel(on?(A.musV||100):0)},
    now(){return ctx?ctx.currentTime:0}
  });
  /* défini à part : Object.assign recopierait la valeur des accesseurs au lieu de les garder */
  loadPack(COMMON); /* sons communs du chapitre (s'il en a) : dès le départ */
  Object.defineProperties(A,{ctx:{get:()=>ctx},teinte:{get:()=>tei},dest:{get:()=>ctx&&ctx.destination},sfx:{get:()=>sfx},mus:{get:()=>mus},master:{get:()=>master},
    state:{get:()=>ctx?ctx.state:'none'},bg:{get:()=>bg},held:{get:()=>{if(reprise&&(!ctx||ctx.state==='running'))reprise=false;return held||reprise&&!bg}}});
  return A;
})();
