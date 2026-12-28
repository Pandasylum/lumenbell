/* ---------- phase III, troisième partie : l'image ---------- la scène vient entière de la planche ; ici, notre Veilleur en direct, la jauge qui se brise, le choix */
/* le bras de fer tel que le joueur le mène : la planche lit le même, sur ses appuis à elle (duelV) */
function duelF(b){const B=LB.marteler;b.vif=t=>{const V=B.arme({}),M=S.p.fx.mar,L=M?M.L.filter((_,i)=>b.tc[i]<=t+1e-6):[],n=L.length;L.forEach((h,i)=>B.bras(V,i,i/b.but,h-(i?L[i-1]:M.t0)));
    B.bras(V,n,n/b.but,M?Math.max(0,gt-(n?L[n-1]:M.t0)):0);V.L=b.tc.slice(0,n);V.k*=.42+.58*Math.pow(C7F.w(t,b.t,b.t1),1.3);return V}}
/* sa lanterne : dorée, puis blanche dès que le septième contre lui a donné la dernière couleur (fiche, 9) ; les trois films la reprennent blanche */
const LAN_F=()=>{const x=S.p.fx,k=x.k>6?1:x.k===6&&x.rend?doux((x.u-x.h-.2)/1.2):0,I=LB.WATCHER_T.lantern.idle;if(k<=0)return I;const n=a=>[1,3,5].map(i=>parseInt(a.slice(i,i+2),16)),A=n(I),B=[244,248,255];return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('')};
/* notre Veilleur : les poses communes, à l'heure de nos gestes ; pendant le contre, celles de la planche (F.H) */
function vivF(c,t,a,F){const p=S.p,x=p.fx,C=C7F,X=C.HX,Y=C.GY,w=C.w,pl=S.pl,d=S.dome,G=p.G,B=LB.marteler;let pose='idle',o={},dx=0,sh=.38,mart=null;
  if(p.mort!=null){LB.watcherShadow(c,X,Y,.38);const l=LB.drawWatcher(c,X,Y,'chute',a,{id:'p',lanternCol:LAN_F()});return{l:l&&l.lx!=null?[l.lx,l.ly]:null}}
  const H=F.H&&F.H.find(h=>t>=h.t&&t<h.t+h.d),sg=G.find(g=>g.k==='saut'&&g.app!=null&&gt-g.app<P3F.fen[S.dk]+1),R=C.SAUT;
  /* sauté tôt, il reste en l'air jusqu'à ce que le coup soit passé */const ds=sg?Math.max(LB.saut.duree(),sg.b.t-(t-(gt-sg.app))+R[1]):0,sa=sg&&LB.saut(gt-sg.app,ds,R[2]);
  const pc=G.find(g=>g.k==='percer'),m=G.find(g=>g.k==='mart');
  if(H){const q=H.f(t-H.t);dx=q.dx;o={breath:false,hand:[q.hx,q.hy],sa:q.sa,L:79,glow:q.glow,anim:{q:q.q,iy:q.iy,cape:q.cape,capeUp:q.capeUp,vent:q.vent,pr:q.pr,pv:q.pv,lr:q.lr,lv:q.lv,tete:q.tete}}}
  else if(sa){o={breath:false,saut:sa};sh=.38-.2*sa.y/R[2]}
  else if(pc&&t>pc.b.t-.42&&t<pc.b.t+.75){pose='cast';o={anim:LB.contre.corpsTir(t-pc.b.t+.42,.42,.62)}}
  else if(m&&t>m.b.t-.3&&t<m.b.t1+.3){mart=m.b;const v={o:{},dx:0},V=mart.duel(t);/* ses pas suivent nos vrais appuis */if(x.mar)V.L=x.mar.L;B.pose(v,gt,mart,V,w(t,mart.t-.3,mart.t-.1)*(1-w(t,mart.t1,mart.t1+.3)));pose='hold';o={k:1,...v.o};dx=v.dx}
  else if(d.t0!=null&&gt-d.t0>=LB.HERO_T.release.min){pose='hold';o={k:1}}
  else if(pl.s==='act'&&pl.g==='block'||d.t0!=null){pose='block';o={k:Math.min(1,pl.t/LB.WATCHER_T.raise)}}
  if(pl.deny>0)o.lanternCol=LB.watcherLanternCol(pl);
  c.save();c.translate(dx,0);LB.watcherShadow(c,X,Y,sh);const l=LB.drawWatcher(c,X,Y,pose,a,{id:'p',lanternCol:LAN_F(),...o});c.restore();
  if(pose==='block'&&d.t0==null)LB.drawBlock(c,X,Y,pl.t,LB.hero.dur('block').act);
  if(mart){const z=t-mart.t1,rep=x.mar?(gt-x.mar.vu)*B.BRAS.brise/P3F.brise[S.dk]:0;c.save();c.globalAlpha*=1-w(z,.05,.25);B.bouclier(c,X,Y,gt,{u:t-mart.t+.2,rep:z<0?rep:null});c.restore()}
  const g=G.find(g=>g.k==='tenir'&&(!g.res||gt-(g.fini||g.mal||gt)<.4));LB.tenir.dessine(c,X,Y,d,gt,g&&g.b.ca!=null?g.b.ca:-.4);
  return{l:l&&l.lx!=null?[l.lx+dx,l.ly]:null,dx,dome:null,garde:null}}
/* sa jauge : pleine et immobile sept fois. À la huitième, elle se fend au centre et ses morceaux tombent (planche, jauge) : les vrais morceaux de la barre du jeu */
let jaugeV=false;
function jaugeF(neuve){const B=$('hpB'),b=B.parentNode,L=B.children,x=S.p&&S.p.fx,T=P3F.jauge;if(neuve||!x||x.jauge==null){if(!jaugeV)return;jaugeV=false;b.style.opacity='';for(const e of L)e.style.transform=e.style.opacity=e.style.transition='';return}
  jaugeV=true;const n=L.length,d=gt-x.jauge,h=(i,s)=>{const q=Math.sin(i*127.1+s*311.7)*43758.5453;return q-Math.floor(q)-.5},r=LB.motion.reduced();
  for(let i=0;i<n;i++){const z=Math.abs(i-(n-1)/2),v=Math.max(0,d-T.t-T.ec*z),e=doux((d-.02*z)/.1),s=L[i].style;s.transition='none';s.opacity=1-doux((v-T.vie*.5)/(T.vie*.5));if(!r)s.transform=`translate(${(i-(n-1)/2)*e*.8+h(i,4)*90*v}px,${T.g/2*v*v}px) rotate(${h(i,5)*5*v+h(i,6)*.16*e}rad)`}
  b.style.opacity=1-doux((d-T.t-T.vie)/.6)}
/* ---------- le choix ---------- la dernière image de la huitième attaque reste vivante, la lumière passe (planche, A9) */
function choixF(c,t){const x=S.p.fx,C=x.choix,F=C7F.FINAL,X=TXT[3];X.choix().forEach(([a,b],i)=>{F.CHOIX[i][0]=a;F.CHOIX[i][1]=b});F.DIRECT.tient=C.k>0?[C.i,doux(C.k)]:null;F.A9.f(c,C.t);
  const [d,a,b]=P3C.texte,u=gt-C.o,al=doux((u-.3)/a)*doux((d-P3C.T0-u)/b)*(C.vu?0:1);if(al>0)X.avant().forEach((l,i)=>C7P.dire(c,l,al,470+34*i,23))}
/* ---------- une image ---------- */
const poseF=(c,e)=>{const E=LB.ailes.E||0;c.drawImage(e,-E,0,W+2*E,H)};
function peintF(c,t){const p=S.p,x=p.fx,k=c.canvas.width/W,sh=LB.motion.reduced()||!LB.access.get('shake')?0:S.shake;c.setTransform(k,0,0,k,0,0);LB.mem.use('final');
  if(!x||!x.sc||x.n!==SOMMETF.n()){c.fillStyle='#04050f';c.fillRect(0,0,W,H);return}
  c.save();c.translate(Math.sin(t*71)*sh*.5,Math.cos(t*57)*sh*.35);if(LB.ailes.E){const e=x.large||(x.large=document.createElement('canvas'));if(!TOILES_F.includes(e)){e.__g=1;TOILES_F.push(e)}largeF(e).f(g=>{x.sc.f(g,x.u,t);if(x.choix)choixF(g,t)});poseF(c,e)}else{x.sc.f(c,x.u,t);if(x.choix)choixF(c,t)}LB.parfait.draw(c);c.restore();LB.fx.touche(c,gt-S.hurtT);
  if(x.im){const q=(gt-x.im.t)/P3F.fondu;if(q>=1){LB.mem.zero(x.im.e);x.im=null}else{c.save();c.globalAlpha=1-q;poseF(c,x.im.e);c.restore()}}
  jaugeF();const C=x.choix;C7M.noir(c,Math.max(1-(gt-p.noir)/P2T.fondu,C&&C.fait!=null?borne((gt-C.fait-.25)/(P3F.noirS-.3)):0));
  if(x.dit){const [d,a,b]=[P3F.voix.d,P3F.voix.a,P3F.voix.b],v=x.u-x.h-P3F.voix.t;if(v<d)C7P.dire(c,TXT[3].tenir(),doux(v/a)*doux((d-v)/b),508)}
  if(S.mode==='play'&&!x.rate)friseF(c)}
/* aide visuelle : la frise commune */
function friseF(c){const p=S.p;if(!LB.help.on())return;const G=p.G.filter(g=>!g.res);if(!G.length)return;
  LB.cue.track(c,C7F.HX,C7F.GY-LB.CUE_T.y,G.flatMap(g=>g.k==='mart'?g.b.tc.slice(p.fx.mar?p.fx.mar.L.length:0).map(h=>{const a=Math.max(0,h-p.fx.u);return{a,b:a,g:'tap'}}):g.k==='tenir'?{a:g.a-gt,b:g.b1-gt,g:g.vortex?'rel':'hold'}:{a:g.t-gt,b:g.t-gt,g:g.k==='saut'?'dodge':'tap',w:g.k==='percer'?9:undefined}),LB.hero.dur('block').act,S.held)}
