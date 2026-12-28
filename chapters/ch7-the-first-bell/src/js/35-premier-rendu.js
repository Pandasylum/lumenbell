/* ---------- le Premier : l'image. Tout vient de la planche (11-premier.js) et des pièces communes ; ici, l'ordre des plans et le Veilleur ---------- */
/* ce que le dessin d'un sort sait du joueur (planche, suite) : rate 0, 1 à 4 ; uB le dôme cède, uM le sort le touche ; tient : le dôme est là ; k : 1 il repousse, 0 rien ne l'arrête ; g : temps de notre contre */
function sait(q,i,T){const p=S.p,g=p.G.find(h=>h.i===i&&h.k==='tenir'),d=S.dome,x={F:p.F,t:T,t0:q.t0,tc:q.tc,g:q.tc!=null&&T>=q.tc?T-q.tc:null,rate:0,uB:null,uM:null,tient:true,k:1,court:!q.der,but:q.CT&&q.CT.but,rp:q.rp,part:q.part,manque:q.manque};
  if(q.m&&q.m.tot)x.uM=q.m.t1-q.t0+P3T.colonne;if(S.ph===3&&g&&g.vortex&&g.res==='ok'&&p.rate)x.court=true;
  if(!g)return x;const la=d.t0!=null||g.res==='ok'||gt<g.a,o=p.o+q.t0;q.kv=gt<g.a?1:Math.max(0,Math.min(1,q.kv+(la&&g.casse==null?1:-1)*S.dt/P2T.kv));x.k=q.kv;
  if(g.casse!=null){x.rate=2;x.uB=g.casse-o;x.uM=g.tombe-o;x.tient=false}
  else if(g.res==='rate'||!g.res&&gt>=g.a&&g.pris==null){/* rien ne l'arrête : il se referme sur lui */x.rate=3;x.uM=(g.res?Math.min(g.mal,g.a+LB.TENIR_T.grace):g.a+(g.autour?LB.TENIR_T.grace:LB.TENIR_T.passe))-o;x.tient=false}
  return x}
/* où il est, comme sur la planche ; les gestes sont ceux du jeu */
function veilleurP(c,t,T){const p=S.pl,q=S.p,C=kit(),X=C.HX,Y=C.GY,w=C.w,sm=C.sm,d=S.dome,k=q.contre,u=k?T-k.tc:-1,h=gt-S.hurtT,vit=S.hp>0,sa=vit&&LB.saut(gt-q.saut,LB.saut.duree(),C.SAUT[2]),tient=d.t0!=null&&gt-d.t0>=LB.HERO_T.release.min;
  const R=q.R,x=q.G.find(g=>g.k==='percer'),tir=!x||gt<x.o||x.res==='rate'?-1:x.res?gt-q.perce+P2R.tir:Math.min(gt-x.o,P2R.vise),image=R?R.r.F.passe.map(h=>T-R.t0-h).find(v=>v>-.05&&v<.95):null;
  /* on martèle : le geste commun, pas à pas */const B=R&&R.r.mart,m=B?T-R.t0:0,bat=B&&vit&&m>=B.t-C.BUTE-.12&&m<(B.perd!=null?B.perd:B.t1+.4);
  /* phase III : la colonne d'ombre bute contre le bouclier */const D=S.ph===3&&vit&&q.F.beats.find(b=>b.k==='mart'&&T>b.t-.3&&T<b.t1+.3);
  /* il pare : le Veilleur a rendu ses éclats, il attend le trait ; sa garde est celle du jeu */const attend=k&&k.par&&u>=1.5&&!(k.par.res==='ok'&&u>=k.CT.taps[0]);
  let pose='idle',o={},dx=0;
  /* plus de PV : il tient encore debout, plié, et tombe sous la hache */const M=P2T.mort;
  if(!vit&&T>=q.mort+(S.ph===3&&jeu3().chute||M.coup))pose='chute';else if(!vit||h<P2T.touche&&p.s!=='act'&&d.t0==null){pose='hurt';dx=-44*(1-Math.exp(-9*h))*(1-sm(w(h,.5,P2T.touche)));o={k:Math.max(vit?0:M.plie,sm(1-w(h,.1,P2T.touche))),rot:-.2*Math.exp(-3.2*h)}}
  else if(sa&&p.s!=='act'||sa&&p.g==='dodge')o={breath:false,saut:sa};
  else if(tir>=0&&tir<P2R.corps[2]){pose='cast';o={anim:LB.contre.corpsTir(tir,P2R.corps[0],P2R.corps[1])}}
  else if(bat){const e=C.MA_.etat(B,m);pose='hold';o={k:1,...e.v.o,rot:(-.035+.075*LB.marteler.bat(B.tc,m))*e.k};dx=e.v.dx}
  else if(D){const v={o:{},dx:0};LB.marteler.pose(v,T,D,D.duel(T),w(T,D.t-.3,D.t-.1)*(1-w(T,D.t1,D.t1+.3)));pose='hold';o={k:1,...v.o};dx=v.dx}
  else if(k&&k.CT&&k.CT.H&&!attend&&u>=0&&u<k.CT.dur){const H=k.CT.H(u);dx=H.dx;o={breath:false,hand:[H.hx,H.hy],sa:H.sa,L:79,glow:H.glow,anim:{q:H.q,iy:H.iy,cape:H.cape,capeUp:H.capeUp,vent:H.vent,pr:H.pr,pv:H.pv,lr:H.lr,lv:H.lv,tete:H.tete}}}
  else if(tient){pose='hold';o={k:1}}else if(p.s==='act'){pose='block';o={k:Math.min(1,p.t/LB.WATCHER_T.raise)}}
  else if(image!=null){/* l'image passe : sa cape et rien d'autre */const f=Math.sin(Math.PI*w(image,-.05,.95));o={breath:true,anim:{iy:1-.03*f,cape:.35*f,capeUp:.3*f,vent:1+2*f}}}
  if(p.deny>0)o.lanternCol=LB.watcherLanternCol(p);
  c.save();c.translate(dx,0);LB.watcherShadow(c,X,Y,sa?.38-.2*sa.y/C.SAUT[2]:.38);const l=LB.drawWatcher(c,X,Y,pose,t,o);c.restore();
  if(pose==='block')LB.drawBlock(c,X,Y,p.t,LB.hero.dur('block').act);
  if(B&&m>=B.t-C.BUTE-.2)C.MA_.bouclier(c,B,m,bat?dx:0);
  const g=q.G.find(g=>g.k==='tenir'&&(!g.res||gt-(g.mal||g.fini||gt)<.4));LB.tenir.dessine(c,X,Y,d,gt,g&&g.vortex&&g.casse!=null?-Math.PI/2:g&&g.ca!=null?g.ca:-.4);return{l:l&&l.lx!=null?[l.lx+dx,l.ly]:null}}
/* ce qui est commun aux deux phases : la vue, le souffle, les secousses, les sorts à montrer ; fait : ce qui s'éteint quand nous tombons */
function cadreP(c,C,glisse){const p=S.p,F=p.F,SL=C.SL,I=C.IMP_,T=heureP(),calme=LB.motion.reduced(),fixe=calme||!LB.access.get('shake');SL.cx=480;SL.zoom=1;
  const L=p.L.map((q,i)=>({q,u:T-q.t0,x:sait(q,i,T),s:q.s})).filter(o=>o.u>=0),vus=L.filter(o=>o.q.der||o.u<o.s.dur+(o.s.suit||2.2)),/* glisse : au départ d'un sort enchaîné, la caméra quitte le cadre du précédent en douceur */cam=L.reduce((m,o,i)=>{if(!o.s.cam)return m;const v=o.s.cam(o.u);if(v[0]===1)return m;const k=glisse&&i?borne(o.u/glisse):1;return k<1?v.map((x,j)=>m[j]+(x-m[j])*k*k*(3-2*k)):v},[1,480,270]),V=calme?[1,480,270]:I.cam(F,T,F.vue?F.vue(T,cam):F.opt&&F.opt.cam?F.opt.cam(T,F):cam);
  /* le souffle, et le chemin qu'il fait faire aux plis */const v=Math.max(L.reduce((m,o)=>m+(o.s.vent?o.s.vent(o.u):0),0),I.vent(F,T));p.vent=(p.vent||0)+v*Math.min(.05,Math.max(0,T-(p.vt||T)));p.vt=T;
  SL.zoom=V[0];SL.cam(c,...V);SL.vent=[v,p.vent];
  if(!fixe){const sx=[...F.sec,...I.secousse(F)].reduce((m,[h,k])=>{const d=T-h;return d>0&&d<.5?m+Math.sin(d*70)*k*Math.pow(1-d/.5,2):m},0);c.translate(sx,Math.abs(sx)*.5)}
  const vie=p.mort==null?1:1-borne((T-p.mort-.25)/P2T.mort.eteint),fait=f=>{if(vie<=0)return;c.save();c.globalAlpha=vie;f();c.restore()};return{L,vus,T,fait}}
/* devant le Veilleur : les sorts, notre contre, les ratés, les coups reçus */
function devantP(c,C,vus,T,v_){const p=S.p,F=p.F,SO=C.SORTS;
  for(const o of vus){const r=p.G.find(g=>g.i===p.L.indexOf(o.q)&&g.k==='tenir'&&g.vortex),x=o.x;
      if(S.ph===2&&r&&r.res==='ok'&&x.g==null){/* relâchée sans contre, la boule se dénoue et s'envole */const d=gt-r.fini;if(o.q.n!=='eclats')o.s.dev(c,o.u,Object.assign({},x,{tient:false}));if(d<P2T.denoue)SO.eclats.dev(c,C.EC.rel+d,Object.assign({},x,{court:true,tient:true}));continue}
      if(o.s.dev)o.s.dev(c,o.u,x);if(x.g!=null){x.l=v_.l;(o.q.CT||o.s.contre).dev(c,x.g,x)};if(x.uM!=null)o.s.rate.dev(c,o.u-x.uM,x)}
  for(const h of p.coups){const d=T-h;if(d<1.5)C.choc(c,[C.HX+8,C.GY-40],d,.8,-2,17,C.BLC)}}
/* une image du combat, dans l'ordre des plans de la planche */
function sceneP(c,t){const p=S.p,F=p.F,C=C7P,SL=C.SL,I=C.IMP_,SO=C.SORTS,{L,vus,T,fait}=cadreP(c,C);
  const a=t,pose=F.P(T),ba=L.reduce((m,o)=>m+(o.s.ba?o.s.ba(o.u):0)+(o.x.g!=null&&o.s.contre.ba?o.s.contre.ba(o.x.g):0),p.R?p.R.r.F.ba(T-p.R.t0):.012*Math.sin(T*.7));F.sansQ=()=>L.some(o=>o.s.sansQ&&o.s.sansQ(o.x.g!=null?Math.min(o.u,1.4):o.u)&&(o.x.g==null||o.x.g<1.7));
  /* la rage en cours : ses plans (planche, rage) ; quand nous tombons, elle s'éteint avec le reste */let D=null;if(p.R)p.R.r.f(c,T-p.R.t0,a,(c_,F_,t_,a_,d)=>{D=d});
  SL.decor(c,a,{sc:.5,tir:pose.tir,ba});C.sol(c,D?Math.max(D.n1*(p.us||!p.R.v.nc?1:0),p.us?1:0):p.us?1:0,D?D.n2:0);I.dos(c,F,T);const ombre=p.so?C.versFond(c,T-p.so.o,a,C.w(T-p.so.o,P2E.prise,P2E.prise+1)):null;if(D)fait(()=>D.fond(c));if(ombre)ombre();I.dev(c,F,T,1);
  const ch=L.find(o=>o.q.n==='chaine');if(ch)ch.s.reste(c,ch.u,F,ch.x);else if(F.deja||p.L.some(q=>q.n==='chaine')&&F.deja)SO.chaine.reste(c,-1,F,null);
  fait(()=>{for(const o of vus)if(o.s.marque)o.s.marque(c,o.u,o.x)});
  const corps=C.premier(c,F,T,a),essai=p.sc&&p.sc.E;for(const q of p.R&&!p.R.v.nc?[...p.restes,p.R]:p.restes)q.r.restes(c,T-q.t0);if(D)fait(()=>D.mil(c));if(p.so)C.versMil(c,F,T,p.so.o,a,corps);if(essai)essai.dos(c,F,T);fait(()=>{for(const o of vus){if(o.s.dos)o.s.dos(c,o.u,o.x);/* l'esprit du contre : devant le Premier, derrière le Veilleur */const CT=o.q.CT;if(o.x.g!=null&&CT&&CT.dos)CT.dos(c,o.x.g,o.x)}});
  const v_=veilleurP(c,t,T);I.dev(c,F,T);if(D)fait(()=>D.dev(c,null,v_));if(essai)essai.dev(c,F,T);
  fait(()=>devantP(c,C,vus,T,v_));p.coups=p.coups.filter(h=>T-h<2);if(p.mort!=null)C.acheve(c,F,T,p.mort+P2T.mort.coup);
  SL.avant(c,a)}
/* rassis sur son trône, derrière la carte de défaite ; la caméra va le chercher à droite, aussi loin que la largeur de l'écran le permet sans montrer le bord du décor (planche, sur et vise) */
function troneP(c,t,d){const C=C7P;if(!S.p.assis){S.p.assis=1;C.EA.neuf()}const SL=C.SL,M=P2T.mort.assis,z=M[0]+(M[1]-M[0])*doux(d/M[2]),hw=480+LB.ailes.E,X=(1274-hw/z)/1.3-3,h=270/z;SL.cx=X;SL.zoom=z;SL.vent=[0,0];c.translate(480,270);c.scale(z,z);c.translate(-X,-Math.max(-140+h,Math.min(540-h,262)));SL.decor(c,t,{sc:0});C.EA.peint(c,Math.min(M[4],d*M[3]),t);SL.avant(c,t)}
function peintP(c,t){const X=jeu3();if(X&&X.peint)return X.peint(c,t);const p=S.p,k=c.canvas.width/W,calme=LB.motion.reduced(),sh=calme||!LB.access.get('shake')?0:S.shake;c.setTransform(k,0,0,k,0,0);LB.mem.use(S.ph===3?jeu3().mem:'premier');
  if(!lieuP().pret()||!p.F&&!p.sc){c.fillStyle='#04050f';c.fillRect(0,0,W,H);return}
  if(p.sc&&!p.sc.E&&!p.sc.calme)return peintEntree(c,t);
  const d=p.mort==null?-1:heureP()-p.mort,N=P2T.mort.noir;
  c.save();c.translate(Math.sin(t*71)*sh*.5,Math.cos(t*57)*sh*.35);
  if(d>=N[1]&&S.ph===2)troneP(c,t,d-N[1]);else{TF.cam(c,480,300,calme);(S.ph===3?jeu3().scene:sceneP)(c,t);TF.braises(c);LB.parfait.draw(c)}c.restore();LB.fx.touche(c,gt-S.hurtT);
  C7M.noir(c,Math.max(1-(gt-p.noir)/P2T.fondu,d<0||S.ph===3?0:borne((d-N[0])/(N[1]-N[0]))*(1-borne((d-N[2])/(N[3]-N[2]))),noirSortie()));if(p.sc&&!p.sc.E)ditP(c);
  if(S.ph===3&&S.part===1&&S.mode==='intro'){const X=TXT[3];if(p.nom!=null)LB.scene.nom(c,gt-p.o-p.nom,X.eye(),X.boss(),CHAPTER.color,p.fin+P3T.entree-(gt-p.o))}
  if(S.mode==='play'){friseP(c);if(LB.help.on())LB.drawRecoveryBar(c,kit().HX,kit().GY,S.pl)}}
/* aide visuelle : la frise commune */
function friseP(c){const p=S.p;if(!LB.help.on()||!p.G.length||p.G[0].vu)return;
  LB.cue.track(c,kit().HX,kit().GY-LB.CUE_T.y,p.G.filter(g=>!g.res).flatMap(g=>g.k==='mart'?Array.from({length:Math.max(1,Math.ceil(g.m?g.m.n*(1-g.m.but):P2M.nb*(1-p.R.v.m.but)))},(_,i)=>{const a=Math.max(0,g.t-gt)+i/M7M.cad;return{a,b:a,g:'tap'}}):g.k==='tenir'?{a:g.a-gt,b:(g.vortex?g.b-C7M.NIV[C7M.ET.n].fen:g.b)-gt,g:g.vortex?'rel':'hold'}:{a:g.t+(g.k==='percer'?.12:0)-gt,b:g.t+(g.k==='percer'?.12:0)-gt,g:{saut:'dodge',rien:'still'}[g.k]||'tap',w:g.k==='percer'?g.fin-g.o:undefined}),LB.hero.dur('block').act,S.held)}
