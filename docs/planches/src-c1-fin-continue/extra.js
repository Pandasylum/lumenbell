/* PLANCHE : la fin du C1 avant / après, fonctions pures du temps T (0 = la foudre) */
const PFIN=(()=>{
const {PLANS,SC,statue}=window.__O,cl=u=>u<0?0:u>1?1:u,ez=u=>{u=cl(u);return u*u*(3-2*u)},lp=(a,b,u)=>a+(b-a)*u,D0=FIN.debut,W_=960,H_=540;
const DEBUT=SC.map((_,i)=>SC.slice(0,i).reduce((a,s)=>a+s.d,0)),TO=46.5;
const MORT=FIN.large-D0;                 /* 14,28 s : la mort, inchangée */
const A={large:MORT,tableau:FIN.fin-D0,outro:FIN.fin+FIN.carte-D0};A.carte=A.outro+TO;A.fin=A.carte+7;
const ORDRE=[0,1,2,3,4,5];const DEP=16.4;let q=DEP-D0;const B={d:ORDRE.map(i=>{const x=q;q+=SC[i].d;return x})};B.carte=B.d[5]+6.2;B.fin=B.carte+7;
/* la montée : le Clocher descend hors du cadre, la caméra va vers une tour du lointain, qui devient la première Flèche */
const G={t0:14.35,t1:16.3,fondu:[16,17.25],a:[421,303],z:2.97};   /* la caméra s'approche de l'anneau dans la main ; le jour se lève dessus, à la même place et à la même taille */
const toile={};const HAUT=300;const tl=(n,h=0)=>{const o=toile[n]||(toile[n]=document.createElement('canvas'));if(o.width!==W_*dpr||o.height!==(H_+h)*dpr){o.width=W_*dpr;o.height=(H_+h)*dpr}const x=o.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.clearRect(0,0,o.width,o.height);x.setTransform(dpr,0,0,dpr,0,h*dpr);return x};
const pret=t=>{BEL3.kz=t>=FIN.pierre[1]?2.2:1.06;R.fin={t};R.time=100+t;const b=t>=FIN.glas?[FIN.glas,.36]:t>=FIN.choc?[FIN.choc,.2]:[1.35,.32];R.bellAt=100+b[0];R.bellA=b[1]};
const noir=(c,a)=>{if(a>0){c.setTransform(dpr,0,0,dpr,0,0);c.globalAlpha=1;c.fillStyle='rgba(0,0,0,'+Math.min(1,a)+')';c.fillRect(0,0,W_,H_)}};
const init=c=>{c.setTransform(dpr,0,0,dpr,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over'};
function plan(c,i,lt,ent,sor){init(c);c.clearRect(0,0,W_,H_);const d=SC[i].d;c.save();PLANS[i](c,Math.min(1,lt/d),DEBUT[i]+lt,lt);c.restore();noir(c,Math.max(ent?1-lt/.8:0,sor?1-(d-lt)/.8:0))}
function avant(c,T){const t=T+D0;pret(t);window.__titre=1;
 if(t<FIN.large)FINV.render(c,t,0);else if(T<A.outro)FINCINE.render(c,t);
 else if(T<A.carte){const u=T-A.outro;let i=5;while(u<DEBUT[i])i--;plan(c,i,u-DEBUT[i],1,1)}else FINCINE.render(c,T+D0)}
function approche(c,t){const v=ez((t-G.t0)/(G.t1-G.t0)),z=Math.pow(G.z,v),[mx,my]=BEL3.main,k=(z-1)/(G.z-1),fx=mx-4,fy=my+4,x=lp(fx,G.a[0],k),y=lp(fy,G.a[1],k);
 init(c);c.save();c.translate(x,y);c.scale(z,z);c.translate(-fx,-fy);BEL3.sansAir=BEL3.sansCache=true;try{FINV.scene(c,t)}finally{BEL3.sansAir=BEL3.sansCache=false}c.restore();init(c);BEL3.neige(c,R.time);BEL3.vig(c)}
function apres(c,T,mode){const t=T+D0;pret(t);window.__titre=1;
 if(t<G.t0){init(c);c.save();BEL3.sansCache=true;try{FINV.scene(c,t)}finally{BEL3.sansCache=false}c.restore();RACCORD.pose(c,t-D0);return}
 if(t<G.fondu[1]){approche(c,t);const a=ez((t-G.fondu[0])/(G.fondu[1]-G.fondu[0]));if(a>0){plan(tl('fl'),0,Math.max(0,t-DEP),0,1);init(c);c.globalAlpha=a;c.drawImage(toile.fl,0,0,W_,H_);c.globalAlpha=1}return}
 let k=5;while(T<B.d[k])k--;if(k===5&&mode==='entiere')window.__titre=1-ez((T-B.carte+.5)/.5);
 plan(c,ORDRE[k],T-B.d[k],k>0,k<5)}
/* le carton « à suivre » s'efface quand la carte entière arrive */
const nc=LB.nextCard;LB.nextCard=(c,s,o)=>{const a=window.__titre;if(a==null||a>=1)return nc(c,s,o);if(a<=0)return;const x=tl('ti');nc(x,s,o);c.save();init(c);c.globalAlpha=a;c.drawImage(toile.ti,0,0,W_,H_);c.restore()};
const pose=()=>{applyDiff('normal');RUN.on=false;hideMenu();document.documentElement.classList.add('cine-land');Q=null;R=rNew();R.apercu=true;R.healed=true;R.wdAt=0;R.hornAt=0;R.u5=R.u55=R.u1=true;R.bhp=0;R.mode='finale';R.boss.s='final';BEL3.build();statue();FINCINE.bake();pret(14.5);FINV.scene(tl('av'),14.5)};
/* légende : quel texte à l'instant T */
const texte=(v,T)=>{let i=-1,lt=0;if(v==='a'){if(T>=A.outro&&T<A.carte){i=5;while(T-A.outro<DEBUT[i])i--;lt=T-A.outro-DEBUT[i]}}else if(T>=B.d[0]&&T<B.carte-.3){let k=5;while(T<B.d[k])k--;i=ORDRE[k];lt=T-B.d[k]}
 return i<0?null:{i,txt:LB._(SC[i].en,SC[i].fr),col:SC[i].col||'',a:cl(Math.min(lt-.5,SC[i].d-.5-lt)/.6)}};
const carte=(entiere)=>({eye:_('End of Chapter I · Next: Silent Bells','Fin du chapitre I · À suivre : Silent Bells'),title:_(`The fire has gone out.`,`Le feu s'est éteint.`),stats:_('Blocks ','Blocages ')+'24'+_(' · Perfects ',' · Parfaits ')+'9'+_(' · Hits taken ',' · Coups subis ')+'1',clear:true,go:_('Back to menu','Retour au menu'),
 desc:entiere?_(`The Colossus is frozen in black stone, facing the bell. In his open hand lies a chain ring engraved with an erased name. In the beacon's light, the Watcher gazes at him for a long while.`,`Le Colosse est figé dans la pierre noire, face à la cloche. Dans sa main ouverte, un anneau de chaîne gravé d'un nom effacé. Sous la lumière du fanal, le Veilleur le contemple longtemps.`):''});
return{A,B,SC,ORDRE,DEBUT,G,avant,apres,pose,texte,carte,dpr}})();
window.__PF=PFIN;window.__LB=LB;
