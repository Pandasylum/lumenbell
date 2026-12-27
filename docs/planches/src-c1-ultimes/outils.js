/* ===== C1 plus spectaculaire : outils communs aux scènes. Tout est une fonction du temps ; SP.S[nom] = {len, av(v), ap(v)} dessine l'instant v dans ctx ===== */
const SP=(()=>{const {X,ez,cl,lerp,choc,TAU,sin,cos,mix,cadre}=DEF,rn=k3rnd,S={};
 try{LB.feats.unlock=LB.feats.award=LB.feats.won=LB.feats.lost=LB.feats.phase=()=>{}}catch(e){}LB.scene.touche=()=>false;
 const net=()=>{LB.menu.hide&&LB.menu.hide();menuEl.hidden=true;el.ov.hidden=true};
 /* hasard rejouable : la même scène à chaque passage */
 const vrai=Math.random;let gr=7;const seme=n=>{gr=n;Math.random=()=>{gr=(gr+0x6D2B79F5)>>>0;let t=gr;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}};
 /* le jeu rejoué : init prépare le combat, puis il avance par pas de 1/60 jusqu'à l'instant demandé */
 let jeu=null;
 function rejoue(k,v,init,o={}){const pas=o.pas||1/60;if(!jeu||jeu.k!==k||v<jeu.t-1e-6){seme(o.g||7);window.__t+=1e4;jeu={k,t:0};if(o.suit)o.suit(0);init();net();if(!o.sansImage)image()}
  let n=0;while(jeu.t+pas<=v+1e-6){if(o.garde)o.garde();avance(pas);jeu.t+=pas;if(o.suit)o.suit(jeu.t);if(++n%6===0&&!o.sansImage)image()}if(o.suit)o.suit(v);if(!o.sansImage)image()}
 const avance=dt=>{window.__t+=dt*1000;if(R)rStep(dt);else if(Q)qStep(dt);else step(dt)},image=()=>{if(R)renderR();else if(Q)renderQ();else render()};
 const oublie=()=>{jeu=null};
 /* pare tout seul : mêmes gestes que le joueur parfait */
 const pare=()=>{const s=R||Q||G;if(!s||s.mode!=='play')return;s.php=4;const a=s.atk,p=s.pl;if(s===G){const b=s.boss;if(b.s==='fy_t'?b.t>T.fyt-.05:!['idle','fy_roar','fy_gap','rk_t','orb','fl_stab','hurt','stagger','rebound'].includes(b.s)&&(p.s==='ready'||p.s==='act')){p.s='act';p.t=.04}}else if(a&&a.hits){const h=a.hits.find(h=>!h.done);if(h&&h.at-a.t<.12&&(p.s==='ready'||p.s==='act'||p.s==='recover')){p.s='act';p.t=.05}}};
 /* phase III prête au combat */
 const p3=()=>{Q=null;R=rNew();LB.mem.enter('p3');BEL3.build();setPhaseUI(3);combat3();net();for(const k of ['cs','foudre1','atk','last','k','rf','hp','ep'])COL3[k]=null;COL3.ko=0;R.mode='play'};
 const p2=()=>{R=null;Q=qNew();LB.mem.enter('p2');setPhaseUI(2);net();Q.mode='play'};
 const p1=()=>{R=null;Q=null;LB.mem.enter('p1');newGame();setPhaseUI(1);net();G.mode='play'};
 /* calque de travail à la taille de l'écran */
 const CAL={};const calque=n=>{const o=CAL[n]||(CAL[n]=document.createElement('canvas'));if(o.width!==W*dpr||o.height!==H*dpr){o.width=W*dpr;o.height=H*dpr}const x=o.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,o.width,o.height);return x};
 const colle=(c,x,a,op)=>{c.save();c.setTransform(1,0,0,1,0,0);if(a!=null)c.globalAlpha=a;if(op)c.globalCompositeOperation=op;c.drawImage(x.canvas,0,0);c.restore()};
 /* caméra libre : z, centre x, y ; bornée au décor (marge d'ailes comprise) sauf lib */
 const cam=(c,k,sec,t)=>{const s=sec?Math.max(0,...sec.map(([a,f,d])=>f*choc(t,a,d,0))):0;c.translate(480+sin(t*83)*s*.55,270+cos(t*71)*s);c.rotate(k.r||0);c.scale(k.z,k.z);c.translate(-k.x,-k.y)};
 const voile=(c,col,a)=>{if(a<=0)return;c.save();c.setTransform(dpr,0,0,dpr,0,0);c.globalAlpha=Math.min(1,a);c.fillStyle=col;c.fillRect(0,0,W,H);c.restore()};
 return{S,X,ez,cl,lerp,choc,TAU,sin,cos,mix,cadre,rn,rejoue,oublie,pare,p1,p2,p3,net,calque,colle,cam,voile,seme,avance,image}})();
