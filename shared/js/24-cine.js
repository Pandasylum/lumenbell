/* ---------- LB.cine : intro et outro des chapitres (session engine/cine, 1er novembre 2026) ----------
   Le cadre commun des cinématiques : canvas dédié 960 x 540 en plein écran (#cineC), légende HTML dessous (#cineCap),
   bouton « Passer » (#cineSkip), cartons enchaînés avec un fondu au noir à chaque bout, Échap / Entrée / Espace passent.
   Le chapitre ne donne que ses scènes : LB.cine.create({key, scenes, onStart, onTick, onEnd}) → {play(done), replay(done),
   seen(), playing(), skip()}.
   - scenes : tableau (ou fonction qui le rend au moment de jouer) de cartons {d, en, fr, draw} ; à la place de en/fr, txt()
     peut rendre le texte déjà traduit (le Chapitre II garde ainsi sa fonction de texte, relue par tests/texts.js) ; song = true : paroles chantées, légende en graphie de chanson (italique, ♪ ; Chapitre III) ; col = couleur de la
     légende (annonce du chapitre suivant) ; enter(st) au début du carton ; cue = [[p, fn], …] : fn une seule fois quand
     l'avancement p du carton dépasse le seuil ; sons = [[clé, t, vol], …] avec son(clé, vol) donné à create : bruitages du carton à t s, coupés si on passe le film. draw(p, t, lt, st, cx) : p avancement du carton (0 à 1), t temps depuis le
     début, lt temps dans le carton, st état de la lecture (drapeaux libres), cx contexte du canvas (repère 960 x 540).
   - dit = [[a, b, n], …] : les phrases du carton une à une, chacune dans sa fenêtre (s dans le carton), jamais pendant un coup ; n : phrases dites ensemble (1). Sans dit, tout le texte d'un coup. voix = true : phrase d'un personnage, en italique.
   - appui(st) : le carton attend un geste (choix de la fin du Chapitre VI) : touche, doigt ou manette l'appellent, « Passer » se cache et ne passe plus. st.suite(cartons) : le carton en cours s'arrête là et ces cartons remplacent les suivants, sans noir (net).
   - passe : pendant ce carton, un appui n'importe où ou n'importe quelle touche passe la suite, sans bouton ; le film compte comme vu jusqu'au bout (signature du Chapitre VII).
   - key : drapeau « vue » (LB.key(key), par ex. lb-ch1-intro), écrit à la fin ou au passage ; sans key, aucun drapeau.
     testSeen : la copie de test du Chapitre I le pose pour ne jamais lire le drapeau (intro considérée vue).
   - play ne regarde pas le drapeau : c'est le chapitre qui décide (seen()) ; replay = play (rejeu depuis un menu).
   - Durées : LB.CINE_T (fondu, légende, durée minimale d'un carton) ; la durée de chaque carton est dans la table du chapitre.
   - Horloge : LB.loop (shared/js/10-loop.js). Le temps suit l'horloge réelle (dtMax = 1 s, pour ignorer seulement une pause) : sur un téléphone lent, des images sautent
     mais l'image reste calée sur la musique (avant : dtMax .1 ralentissait l'image, la musique continuait). Un arrêt isolé (LB.CINE_T.arret : plus de min s et de k fois l'image médiane des n dernières) est rattrapé peu à peu, rend = part de temps en plus. Tactile : canvas à LB.CINE_T.kCoarse (1) pixel par pixel logique, au lieu de LB.dpr. LB.cine.manual = true (copies de test) : plus de rAF, le test
     appelle LB.cine.step(dt, dessiner).
   - play(done, lien) : raccord sans noir avec l'arène, au début, à la fin ou aux deux. lien = {place, entre, sort} : place() rend le rectangle 16:9 de l'arène ;
     entre = s de fondu enchaîné au début, l'image d'abord à la place exacte de l'arène ; sort = [a, b, fin] (s dans le dernier carton) : de a à b elle reprend la place de l'arène,
     de b à fin elle s'efface, puis done. L'arène dessine la même image dessous tant que LB.cine.dessous() rend {i, lt} (carton et temps) ; null = le film couvre tout.
   - amorce = [[carton, s], …] : instants dessinés à blanc avant le film (LB.prep), pour que leurs décors soient déjà cuits quand ils paraissent. une fonction (itérateur accepté) = une cuisson. film.prepare(ms) les lance, sous le menu, ou sous la carte de fin pour l'outro ;
     film.pret(fn) : fn (le départ) quand les « debut » premiers instants sont cuits (tous par défaut), la suite se cuit pendant le film ; au plus tard après LB.CINE_T.patience s, l'écran d'avant restant affiché. ecran : le nom LB.mem du film, s'il n'est pas sa clé ;
     cuit() : tout est là ;
     puis : l'écran LB.mem à garder prêt pendant le film (LB.mem.attend). La liste des instants se relève avec tools/amorces.js : rien ne doit rester à cuire pendant un film (tests/froid.js).
   - LB.cine.guette(fn) : fn est appelée quand un film commence ou finit ; ce qui tourne sous le film (il couvre tout l'écran) s'arrête alors avec LB.cine.active().
   - Le cadre (boîte, légende, bouton) est créé ici avec son style (LB.CINE_CSS) ; le bouton prend la classe « btn ghost »
     du chapitre (sa couleur). Le dessin ne doit jamais tirer Math.random hors des scènes qui le faisaient déjà. */
LB.CINE_T={raccord:1.5,   /* s : après un raccord, l'image passe de la taille de l'arène à la sienne */
  fade:.8,dit:.3,phrases:/(?<=[.!?])\s+(?=[A-ZÀÂÉÈÊÎÔ…])/,capIn:.5,capFade:.6,min:6,dtMax:1,patience:8,arret:{min:.1,k:3,n:9,rend:.08},kCoarse:1,keys:['Escape','Enter',' '],
  land:{low:520,max:170,pad:0,capH:96,capPad:10,dim:.55,tol:24}};   /* paysage bas (téléphone) : image pleine hauteur, élargie aux bords de l'écran, légende posée sur le bas de l'image */
LB.CINE_CSS='.cine{position:fixed;inset:0;z-index:120;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:12px}\n'+
 '.cine[hidden]{display:none}\n'+
 '.cbox{width:min(100%,calc((100dvh - 120px)*16/9));aspect-ratio:16/9}\n'+
 '.cbox canvas{display:block;width:100%;height:100%}\n'+
 '.ccap{margin:0;min-height:3.2em;max-width:min(760px,100%);text-align:center;color:var(--fg);font-size:clamp(15px,2.4vw,22px);line-height:1.45;text-wrap:balance;opacity:0}\n'+
 '.ccap.song{font-family:var(--font-body);font-style:italic;font-weight:700;letter-spacing:.04em;color:#eaf5b8;font-size:clamp(17px,2.7vw,26px)}\n'+
 '.ccap.song{position:relative;transform:translateY(calc(-100% - 20px));margin-bottom:-14px;padding:0 14px;text-shadow:0 0 10px #000,0 0 4px #000,0 1px 2px #000}\n'+
 '.ccap.song:before{content:"♪ ";opacity:.7}.ccap.song:after{content:" ♪";opacity:.7}\n'+
 '#cineSkip{position:absolute;right:14px;bottom:14px;padding:8px 18px;font-size:15px;min-height:40px}\n'+
 'html.cine-land .cine{padding:0;gap:0}\n'+
 'html.cine-land .cbox{width:100%;height:100%;aspect-ratio:auto}\n'+
 'html.cine-land .ccap{position:absolute;left:0;right:0;bottom:0;max-width:none;min-height:0;margin:0;padding:calc(var(--cap-pad,10px) + 22px) 124px var(--cap-pad,10px);background:linear-gradient(transparent,rgba(0,0,0,.72) 60%);font-size:clamp(13px,2.6vw,18px);line-height:1.35;pointer-events:none}\n'+
 'html.cine-land .ccap.song{position:absolute;transform:none;margin:0;padding:calc(var(--cap-pad,10px) + 22px) 124px var(--cap-pad,10px)}\n';
LB.CINE_CSS+='.ccap.voix{font-style:italic}\n#cineSkip[hidden]{display:none}\n';
LB.cine=(()=>{
  const T=LB.CINE_T,c01=v=>v<0?0:v>1?1:v;
  const guets=[],signale=()=>{for(const f of guets)f()};
  let box=null,cvs=null,cx=null,cap=null,sk=null,K=1,cur=null,E=0,wc=null,blanc=false;   /* E : ailes de l'image (unités), 0 hors paysage bas */
  /* raccord : k = 1 à la place de l'arène, 0 à la sienne ; o = opacité du film entier */
  const doux=u=>{u=c01(u);return u*u*(3-2*u)};
  function raccord(st,k,o){const L=st.lien,b=cvs.parentElement;
    if(k!==st.rk){st.rk=k;b.style.transform='';if(k>0){const r=cvs.getBoundingClientRect(),a=L.place(),s=1+(a.height/r.height-1)*k;
      b.style.transform='translate('+(a.x+a.width/2-r.x-r.width/2)*k+'px,'+(a.y+a.height/2-r.y-r.height/2)*k+'px) scale('+s+')'}}
    if(o!==st.ro){st.ro=o;box.style.opacity=o<1?String(o):''}}
  function suit(st,i,n){const L=st.lien,lt=st.lt;if(!L)return true;let k=0,o=1;
    if(i===0&&L.entre){k=1-doux((lt-L.entre)/T.raccord);o=doux(lt/L.entre)}
    if(i===n-1&&L.sort){const [a,b,f]=L.sort;if(lt>=f)return false;k=doux((lt-a)/(b-a));o=1-doux((lt-b)/(f-b))}
    raccord(st,k,o);return true}
  function wings(){const L=T.land,mm=LB.pc||matchMedia('(max-height:'+L.low+'px) and (orientation:landscape)').matches;E=0;
    if(mm){const sw=innerWidth,sh=innerHeight,aw=Math.min(sw,sh*16/9);if(sw>aw+4)E=Math.min(L.max,Math.ceil((sw-aw)/2*960/aw)+2)}
    document.documentElement.classList.toggle('cine-land',!!E);return E}
  function mount(){
    if(box)return{cx,K};
    const st=document.createElement('style');st.textContent=LB.CINE_CSS;document.head.appendChild(st);
    box=document.createElement('div');box.className='cine';box.id='cine';box.hidden=true;
    box.innerHTML='<div class="cbox"><canvas id="cineC" aria-hidden="true"></canvas></div><p class="ccap" id="cineCap" aria-live="polite"></p><button type="button" class="btn ghost" id="cineSkip">Skip ›</button>';
    document.body.appendChild(box);if(LB.hdr)LB.hdr.watch(box);
    cvs=box.querySelector('canvas');cap=box.querySelector('.ccap');sk=box.querySelector('button');cx=cvs.getContext('2d');if(LB.quality)LB.quality.attach(cx);   /* mêmes lueurs réduites sur tactile que le jeu */
    K=LB.coarse?Math.min(LB.dpr,T.kCoarse):LB.dpr;wings();cvs.width=(960+2*E)*K;cvs.height=540*K;
    /* aplat pleine largeur de l'image (teinte, brume, fondu) : il couvre aussi les ailes ; mêmes couleurs, rectangle élargi (comme LB.ailes sur l'arène) */
    const fr=cx.fillRect.bind(cx),tol=T.land.tol;
    cx.fillRect=(x,y,w,h)=>{if(E&&w>0){const m=cx.getTransform();
      if(Math.abs(m.a/K-1)<.01&&Math.abs(m.d/K-1)<.01&&Math.abs(m.b)<1e-6&&Math.abs(m.c)<1e-6){const ox=m.e/K-E;
        if(x+ox<=tol&&x+w+ox>=960-tol){const l=Math.min(x,-E-ox),r=Math.max(x+w,960+E-ox);return fr(l,y,r-l,h)}}}
      return fr(x,y,w,h)};
    /* vignette d'un chapitre (image à centre transparent, posée sur tout le cadre) : étirée jusqu'aux bords, comme sur l'arène (LB.ailes) */
    const di=cx.drawImage.bind(cx),vc=new WeakMap();
    const isVig=img=>{if(!(img.width>200))return false;const k=vc.get(img);if(k&&k.w===img.width)return k.v;let v=false;
      try{const t=document.createElement('canvas');t.width=t.height=1;const g=t.getContext('2d');
        g.drawImage(img,img.width*.5,img.height*.5,1,1,0,0,1,1);const c0=g.getImageData(0,0,1,1).data[3];g.clearRect(0,0,1,1);
        g.drawImage(img,img.width*.02,img.height*.5,1,1,0,0,1,1);const e0=g.getImageData(0,0,1,1).data[3];v=c0<8&&e0>20}catch(e){}
      vc.set(img,{w:img.width,v});return v};
    cx.drawImage=(img,...a)=>{if(E&&img&&a.length===4&&!img.__ax){const m=cx.getTransform();
      if(Math.abs(m.a/K-1)<.01&&Math.abs(m.d/K-1)<.01&&Math.abs(m.e/K-E)<1&&Math.abs(a[0])<=tol&&Math.abs(a[2]-960)<=tol&&Math.abs(a[1])<=tol&&a[3]>540-2*tol&&isVig(img))return di(img,-E,a[1],960+2*E,a[3])}
      return di(img,...a)};
    sk.addEventListener('click',()=>{if(cur)cur.skip()});box.addEventListener('pointerdown',()=>{if(cur)cur.appuie()});box.addEventListener('click',()=>{if(cur)cur.passe()});
    window.addEventListener('keydown',e=>{if(!cur)return;e.stopImmediatePropagation();e.preventDefault();if(cur.attend()){if(!e.repeat&&e.key!=='Escape')cur.appuie()}else if(T.keys.includes(e.key))cur.skip();else if(!e.repeat)cur.passe()},true);
    return{cx,K};
  }
  function create(o){
    mount();
    const key=o.key?LB.key(o.key):null;
    let seen=o.testSeen?true:key?LB.store.get(key,'0')==='1':false,st=null;
    const dur=s=>s.net?s.d:Math.max(T.min,s.d);
    const ecrit=t=>LB.charte.legende(cap,t),texte=s=>s.txt?s.txt():LB._(s.en,s.fr);
    /* la phrase de l'instant : son rang et son opacité */
    function phrase(s,lt,change){const q=s.dit.findIndex(([a,b])=>lt>=a&&lt<b);if(change||q!==st.q){st.q=q;if(q>=0){let k=0;for(let i=0;i<q;i++)k+=s.dit[i][2]||1;ecrit(texte(s).split(T.phrases).slice(k,k+(s.dit[q][2]||1)).join(' '))}else ecrit('')}
      return q<0?0:c01(Math.min(lt-s.dit[q][0]+.05,s.dit[q][1]-lt)/T.dit)}
    function advance(dt){
      st.t+=dt;if(o.onTick)o.onTick(st.t,dt);
      const sc=st.sc;let acc=0,i=0;for(;i<sc.length;i++){if(st.t<acc+dur(sc[i]))break;acc+=dur(sc[i])}
      if(i>=sc.length){finish();return false}
      const s=sc[i],d=dur(s),lt=st.t-acc;st.lt=lt;st.p=lt/d;st.al=Math.min(1,(st.lien&&st.lien.entre&&!i)||s.franc?1:lt/T.fade,st.lien&&st.lien.sort&&i===sc.length-1?1:(d-lt)/T.fade);
      if(!suit(st,i,sc.length)){finish();return false}
      const neuf=st.i!==i;
      if(neuf){st.i=i;if(!s.dit)ecrit(texte(s));cap.style.color=s.col||'';cap.classList.toggle('song',!!s.song);cap.classList.toggle('voix',!!s.voix);sk.hidden=!!(s.appui||s.passe);if(s.enter)s.enter(st)}
      if(s.cue)s.cue.forEach(([at,fn],k)=>{const n='cue'+i+'-'+k;if(!st[n]&&st.p>at){st[n]=1;fn(st)}});
      if(o.son&&s.sons)s.sons.forEach(([k,t,v],j)=>{const n='son'+i+'-'+j;if(!st[n]&&lt>=t){st[n]=1;st.joue.push(o.son(k,v))}});
      cap.style.opacity=String(s.dit?phrase(s,lt,neuf):c01(Math.min(lt-T.capIn,d-T.capIn-lt)/T.capFade));
      return true;
    }
    function render(){
      cx.setTransform(K,0,0,K,0,0);cx.globalAlpha=1;cx.clearRect(0,0,960+2*E,540);
      cx.setTransform(K,0,0,K,E*K,0);st.sc[st.i].draw(st.p,st.t,st.lt,st,cx);
      if(E){const e=Math.round(E*K),w=Math.round(960*K),h=cvs.height,n=Math.max(2,Math.round(2*K));   /* ailes : ce que le décor n'a pas prolongé prend la couleur du bord (colonne étirée, sans reflet), assombri vers l'extérieur */
        if(!wc)wc=document.createElement('canvas');if(wc.width!==e||wc.height!==h){wc.width=e;wc.height=h}const wx=wc.getContext('2d');   /* l'assombrissement ne touche que ce fond étiré, jamais le décor prolongé */
        cx.setTransform(1,0,0,1,0,0);cx.globalCompositeOperation='destination-over';
        for(const side of [0,1]){wx.globalCompositeOperation='source-over';wx.clearRect(0,0,e,h);wx.drawImage(cvs,side?e+w-n:e,0,n,h,0,0,e,h);
          const g=wx.createLinearGradient(0,0,e,0);g.addColorStop(0,'rgba(0,0,0,'+(side?0:T.land.dim)+')');g.addColorStop(1,'rgba(0,0,0,'+(side?T.land.dim:0)+')');wx.fillStyle=g;wx.fillRect(0,0,e,h);
          cx.drawImage(wc,side?e+w:0,0)}
        cx.fillStyle='#000';cx.fillRect(0,0,e*2+w,h);cx.globalCompositeOperation='source-over'}
      cx.setTransform(K,0,0,K,0,0);cx.globalAlpha=1-st.al;cx.fillStyle='#000';cx.fillRect(0,0,960+2*E,540);cx.globalAlpha=1;
    }
    /* un arrêt isolé (image bien plus longue que ses voisines) ne fait pas sauter le film : il reprend où il était, puis rejoint la musique sans que ça se voie. Un appareil lent, lui, a toutes ses images longues : son temps passe entier */
    function horloge(d){const A=T.arret,h=st.pas,m=h.length?h.slice().sort((x,y)=>x-y)[h.length>>1]:1/60;h.push(d);if(h.length>A.n)h.shift();
      if(d>A.min&&d>A.k*m){st.du+=d-m;return m}
      const r=Math.min(st.du,d*A.rend);st.du-=r;return d+r}
    function frame(now){
      if(!st)return;
      const dt=horloge(Math.min(T.dtMax,(now-st.last)/1000));st.last=now;
      if(!advance(dt))return;
      render();
    }
    function finish(){
      if(!st)return;const d=st.done,sk0=st.skipped,vu=!sk0||!!(st.sc[st.i]&&st.sc[st.i].passe);/* sa dernière image s'efface sur ce qui suit, menu, texte ou combat (LB.fx.efface) ; raccordé à l'arène, il l'a déjà fait */if(!(st.lien&&st.lien.sort&&!sk0))LB.fx.efface(cvs,{plein:true,pret:()=>!LB.menuScene.pret||LB.menuScene.pret()});if(sk0)st.joue.forEach(h=>{if(h&&h.stop)h.stop()});LB.loop.remove(st.raf);st=null;cur=null;box.hidden=true;box.style.opacity=cvs.parentElement.style.transform='';document.documentElement.classList.remove('cine-land');cvs.width=cvs.height=1;if(LB.da)LB.da.free();
      if(key){seen=true;LB.store.set(key,'1')}
      if(vu&&LB.feats&&(o.tale||o.key)&&/^(intro|outro)$/.test(o.tale||o.key))LB.feats.tale(o.tale||o.key);   /* vue jusqu'au bout, sans Passer : « Toute l'histoire » (31-feats.js) ; tale : pour une scène sans clé */
      try{o.onEnd&&o.onEnd()}catch(e){LB.journal.note(e)}
      try{d&&d()}catch(e){LB.journal.note(e)}
      signale();
    }
    function play(done,lien){
      if(st||cur)return;LB.audio.ensure();wings();cvs.width=(960+2*E)*K;cvs.height=540*K;
      sk.textContent=LB._('Skip ›','Passer ›');cap.textContent='';cap.style.opacity='0';cap.style.color='';sk.hidden=false;
      box.hidden=false;st={joue:[],pas:[],du:0,t:0,i:-1,last:performance.now(),done,lien:lien&&lien.place?lien:null,lt:0,raf:0,sc:typeof o.scenes==='function'?o.scenes():o.scenes};cur=self;signale();
      st.suite=sc=>{const s=st.sc[st.i];st.sc=[...st.sc.slice(0,st.i),{...s,d:st.lt,net:1},...sc.map((x,k)=>k?x:{...x,franc:1})]};
      if(st.lien&&st.lien.entre)raccord(st,1,0);else if(box.animate&&!LB.motion.reduced()){/* il se lève sur l'image d'avant, au lieu d'un noir d'un coup */LB.fx.tient(box.animate([{opacity:0},{opacity:1}],{duration:LB.fx.SCR.scene*1000,easing:'ease-in-out'}))}
      if(o.onStart)o.onStart(st);
      try{sk.focus({preventScroll:true})}catch(e){}
      if(!LB.cine.manual)st.raf=LB.loop.add(frame);
    }
    /* un instant du film, dessiné à blanc dans son vrai repère */
    function essai(i,lt){const sc=typeof o.scenes==='function'?o.scenes():o.scenes,s=sc[i],land=document.documentElement.classList.contains('cine-land');let t=lt;for(let k=0;k<i;k++)t+=dur(sc[k]);
      wings();const w=(960+2*E)*K;if(cvs.width!==Math.floor(w)){cvs.width=w;cvs.height=540*K}
      blanc=true;try{cx.setTransform(K,0,0,K,E*K,0);LB.prep.sans(cx,()=>s.draw(lt/dur(s),t,lt,{joue:[],va:true},cx))}finally{blanc=false;document.documentElement.classList.toggle('cine-land',land)}}
    let cuit=-1;   /* LB.mem.gen de la préparation finie : elle vaut tant qu'aucun autre écran n'est venu et que rien n'a été réparé */
    const pieces=()=>[...o.amorce.map(a=>typeof a==='function'?a:()=>essai(a[0],a[1])),()=>{cuit=LB.mem.gen}],ecran=o.ecran||o.key||o.tale,prepare=(ms,tout)=>{if(cur||!o.amorce||LB.prep.pour()===ecran||cuit===LB.mem.gen&&LB.mem.attendu()===ecran)return;cuit=-1;
        LB.prep.lance(ecran,pieces(),ms,{reste:tout?0:o.amorce.length+1-(o.debut||o.amorce.length+1),puis:o.puis})},
      /* le film se prépare derrière l'écran « avant », dans le même temps calme, et attend la fin de cet écran : pour un film qui suit un combat sans coupure (l'outro du C1) */
      derriere=(avant,taches,ms)=>{const fait=cuit===LB.mem.gen&&(LB.mem.attendu()===ecran||LB.mem.apres()===ecran);if(!fait)cuit=-1;LB.prep.lance(avant,[...taches,...(fait?[]:pieces())],ms,{reste:0,puis:ecran})},
      pret=fn=>{if(LB.prep.presse())return;prepare(LB.PREP_T.presse);LB.prep.finit(fn,T.patience)};
    const self={play,replay:play,prepare,blanc:essai,derriere,pret,cuit:()=>!o.amorce||cuit===LB.mem.gen&&LB.mem.attendu()===ecran,cartons:()=>(typeof o.scenes==='function'?o.scenes():o.scenes).map(dur),seen:()=>seen,playing:()=>!!st,attend:()=>!!(st&&st.i>=0&&st.sc[st.i].appui),appuie(){if(self.attend())st.sc[st.i].appui(st)},dessous:()=>st&&st.ro<1?{i:Math.max(0,st.i),lt:st.lt}:null,skip:()=>{if(self.attend())return;if(st)st.skipped=true;finish()},
      passe(){const s=st&&st.sc[st.i];if(s&&s.passe)self.skip()},
      step(dt,draw){if(st&&advance(dt)&&draw!==false)render()}};
    if(o.key==='intro'&&o.amorce)LB.seuil.film(self);
    return self;
  }
  return{create,mount,manual:false,wing:()=>cur||blanc?E:0,active:()=>cur,dessous:()=>cur?cur.dessous():null,guette(f){guets.push(f)},skip:()=>{if(cur)cur.skip()},step:(dt,draw)=>{if(cur)cur.step(dt,draw)}};
})();

/* ---------- LB.title : titre de fin d'intro (décision n° 6 du 28 octobre, rendu 2026-11-28-cadres-polices.md) ----------
   « Lumen » couleur du chapitre + « bell » crème (Alegreya SC 800, 96 px, en aplat sur une ombre de papier), filet et cloche en --lis (LB.TITLE_ART, le même
   dessin que le titre du menu) ; ligne du chapitre en Alegreya SC 26 px crème dessous. LB.title(ctx, t, t0, {col, sub}) : à partir de t0, les lettres montent l'une après l'autre (LB.charte.mots), le filet s'ouvre, la cloche balance, puis la ligne du chapitre. Placement :
   le nom a sa ligne de base à y ; la ligne du chapitre à y + subDy, plus bas si les boîtes mesurées (measureText)
   l'exigent pour garder gap entre les deux (police de repli plus haute) ; nom réduit s'il dépasse maxW. */
/* LB.BRAND : règle de couleur unique du mot « LUMENBELL » (titre d'intro, carton « à suivre », menu des deux chapitres) :
   « LUMEN » = LB.CH_COL du chapitre (couleur du chapitre au menu), « BELL » = bell (crème). Aucune autre couleur en dur pour ce mot ; garde dans tests/cine.js.
   Hub (site/) : « LUMEN » = lantern (jaune de la lanterne du Veilleur au repos, LB.WATCHER_T.lantern.idle, une seule source), « BELL » = bell. */
LB.BRAND={bell:'#f1e8dc',lantern:LB.WATCHER_T.lantern.idle};
/* Filet et cloche du titre (viewBox 200 × 26) : une seule source pour le titre HTML du menu (LB.TITLE_SVG) et le titre dessiné (Path2D) */
LB.TITLE_ART={w:200,h:26,paths:['M0 5 60 3 94 4.5V6L60 6.5 0 5ZM200 5 140 3 106 4.5V6L140 6.5 200 5Z','M99 2h2v6q5 1 5 8l3 5H91l3-5q0-7 5-8Z'],dot:[100,23,2.3]};
{const A=LB.TITLE_ART,svg=(b,x,k)=>"<svg"+k+" viewBox='"+b+"' aria-hidden='true'>"+x+"</svg>",p=d=>"<path d='"+d+"'/>";
 LB.TITLE_SVG=svg('0 0 '+A.w+' '+A.h,p(A.paths[0]),'');   /* le filet ; la cloche est un second dessin posé dessus, parce qu'elle balance */
 LB.CLOCHE={svg:svg('87 0 26 '+A.h,p(A.paths[1])+"<circle cx='"+A.dot[0]+"' cy='"+A.dot[1]+"' r='"+A.dot[2]+"'/>"," class='clo'"),left:87/A.w*100+'%',width:26/A.w*100+'%'}}
LB.TITLE_T={size:96,sub:26,y:118,subDy:42,gap:8,maxW:840,ls:4,subLs:3,subCol:'rgba(241,232,220,.88)',subAt:.8,subIn:.7,art:{w:5.4,dy:.26,at:.55}};   /* art : largeur du filet (em du titre), distance sous la ligne de base (em), départ (s) ; subAt, subIn : départ et durée de la ligne du chapitre (s) */
LB.rgba=(hex,a)=>'rgba('+[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)).join(',')+','+a+')';
LB.title=(c,t,t0,o)=>{
  const T=LB.TITLE_T,u=t-t0;if(!(u>0))return;
  const M=LB.charte.mots(c,'titre'+o.col,[['Lumen',o.col],['Bell',LB.BRAND.bell]],T.size,480,T.y,u,{ls:T.ls,maxW:T.maxW});
  /* filet et cloche (--lis du chapitre : LB.CH_LIS), centrés sous le nom */
  const k=T.art.w*M.size/LB.TITLE_ART.w,ay=T.y+Math.max(M.desc,T.art.dy*M.size);LB.charte.filet(c,480,ay,k,LB.lis(o.col),u-T.art.at);
  c.save();c.font='700 '+T.sub+'px '+LB.FONT.display;const asc=c.measureText(o.sub).actualBoundingBoxAscent||T.sub*.72;c.restore();
  LB.charte.ligne(c,[[o.sub,T.subCol]],480,Math.max(T.y+T.subDy,ay+LB.TITLE_ART.h*k+T.gap+asc),T.sub,T.subLs,(u-T.subAt)/T.subIn);
};
/* avance : le nom se prépare pendant ces secondes avant de paraître, un calque par image (sinon l'image où il paraît est longue).
   nom du boss à l'entrée d'une phase : ligne de la phase, nom au corps size (réduit à maxW), filet et cloche. u = secondes depuis le début */
LB.NOM_T={avance:.5,y:226.8,size:80,maxW:820,eye:24,eyeLs:1.9,eyeDy:76,eyeIn:.5,at:.15,art:{w:380,dy:20,at:.6}};
LB.nomPhase=(c,u,eye,nom,col)=>{const T=LB.NOM_T,lis=LB.lis(col);if(!(u>0)){if(u>-T.avance)LB.charte.prepare('nom'+nom,[[nom,lis]],T.size,{maxW:T.maxW});return}
  if(u>T.at&&c.globalAlpha>.15)LB.nomPhase.vu=performance.now();   /* dernier instant où le nom a été vu : LB.scene.fin l'efface en fondu */
  LB.charte.ligne(c,[[eye,lis]],480,T.y-T.eyeDy,T.eye,T.eyeLs,u/T.eyeIn);LB.charte.mots(c,'nom'+nom,[[nom,lis]],T.size,480,T.y,u-T.at,{maxW:T.maxW});
  LB.charte.filet(c,480,T.y+T.art.dy,T.art.w/LB.TITLE_ART.w,lis,u-T.art.at)};
LB.nomPhase.vu=-1e9;

/* ---------- LB.nextCard : carton « à suivre » de fin d'outro, SEULE implémentation (décision du 2 novembre, 2026-11-02-cine-style-chapitres.md) ----------
   Même rendu pour toute la série : une ligne centrée en y1, « Lumen » couleur du chapitre suivant puis « Bell · chapitre N » crème (Alegreya SC)
   (LB.BRAND.bell) ; le nom du chapitre en grand dessous, couleur du chapitre suivant, centré en y2. Seuls changent le numéro, le nom,
   la couleur et le décor. Aucun chapitre ne redessine ce carton : un seul appel LB.nextCard par chapitre (garde dans tests/cine.js).
   LB.nextCard(ctx, s, {n, name, col, decor}) : s = secondes depuis le début du carton ; n = numéro du chapitre suivant ;
   col = couleur du chapitre suivant (LB.CH_COL[n]) ; decor(ctx) = plan de fond dessiné avant le texte (facultatif).
   Légende HTML (LB.cine, même forme pour tous) : « Chapitre N · Nom. À suivre. » / « Chapter N · Name. To be continued. », teintée LB.CH_COL[n].
   Toutes les valeurs sont dans LB.NEXT_T. */
LB.CH_LIS={1:'#f3b072',2:'#a6e3cc',4:'#cfe6f5',5:'#eef1f3',6:'#e2cbff'};   /* « --lis » par chapitre (filet, cloche, contours des cadres) : même valeur que --lis du style du chapitre ; sans entrée : la couleur du chapitre */
LB.lis=col=>{for(const n in LB.CH_COL)if(LB.CH_COL[n]===col)return LB.CH_LIS[n]||col;return col};
LB.CH_COL={1:'#ff7a2b',2:'#4fe0cc',3:'#b9cf5a',4:'#9fd2f0',5:'#c9ced3',6:'#bb8bff',7:'#ffffff'};   /* code couleur par chapitre (docs/GLOSSAIRE.md, CH_COL) ; les suivants s'ajoutent ici */
LB.NEXT_T={delay:1,in:.6,at:.35,y1:112,y2:190,size1:26,size2:78,maxW:820,x:480,ls1:2,ls2:3,
  head:'Lumen',tail:['Bell · chapter ','Bell · chapitre '],roman:['','I','II','III','IV','V','VI','VII']};
LB.nextCard=(c,s,o)=>{
  const T=LB.NEXT_T,u=s-T.delay;if(o.decor)o.decor(c);if(!(u>0))return;
  LB.charte.ligne(c,[[T.head,o.col],[LB._(T.tail[0],T.tail[1])+T.roman[o.n],LB.BRAND.bell]],T.x,T.y1,T.size1,T.ls1,u/T.in);
  LB.charte.mots(c,'suivre'+o.n,[[o.name,o.col]],T.size2,T.x,T.y2,u-T.at,{ls:T.ls2,maxW:T.maxW});
};
