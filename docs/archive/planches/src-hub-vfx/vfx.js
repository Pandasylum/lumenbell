/* ===== Proposition VFX du hub (planche v2) : code glissé dans le vrai hub par build.py. Tout réglage dans VFX_T. =====
   Vocabulaire repris du hub en jeu : point + petit halo (comme le point VII), fil, cloche en ombre, carte Estampe. Seul le feu vient du C1. */
const VFX_T={
  el:{1:'fire'},                                      // élément par tour ; II et suivantes : projet Lore (rien ici = pulsation actuelle)
  fire:{base:.6,grow:.4,growIn:8,flick:[9,5.3],
    /* flammes (x, y du pied, largeur, hauteur, inclinaison, seuil d'intensité), repère du pied de la tour.
       back : derrière la tour (cachées par sa silhouette), elles montent de la chambre de la cloche de part et d'autre du toit ;
       bay : dans la baie, derrière la cloche ; front : petites langues posées sur la galerie et sur l'égout du toit */
    back:[[-16,-123,8,46,-9,0],[17,-123,8.5,50,10,0],[-9,-140,6,34,-5,.6],[9,-142,6,36,6,.75]],
    bay:[[0,-95,8,27,1,0]],
    front:[[19,-92,4.5,17,4,.1],[-19,-92,4,13,-3,.3],[19,-128,4,15,5,.45],[-19,-128,3.5,12,-4,.6]],
    smoke:{n:7,life:4.5,rise:78,drift:34,r:[5,13]},embers:{n:12,life:2.6,rise:70,spread:26},
    glow:75,glowSel:105,foot:60,out:1.6},
  spark:{dur:1.1,first:3,every:5,count:3,lift:60,r:2.6,halo:22,tail:14,bell:.16},   // étincelle de la lanterne : point + halo ; count fois puis elle se tait (Veille : 3 min au calme) ; cloche douce à la première seulement
  react:{dur:.5,duck:.45,swell:.35},
  card:{in:.22,out:.18},
  enter:{zoom:.9,fade:.4,spark:.7},
  wire:{dur:1.2,delay:1.8,r:2.2,halo:16},
  back:{black:.9,fade:.5}                             // planche seule : noir tenu à la place du chapitre, puis retour
};
let vfxOn=true;
const vfxMem={end:{},lit:[]};                         // planche seule : progression en mémoire (ne touche pas à la sauvegarde)
const vfx={react:{},wire:{},wireDone:{},fAt:{},spark:null,idle:0,next:0,enter:null,black:0};
const vcl=v=>v<0?0:v>1?1:v,vsm=u=>{u=vcl(u);return u*u*(3-2*u)};
/* flamme découpée du Colosse (COLFX.flamme, chapters/ch1-ember-bridge/src/js/26-boss-body.js) : en jeu, à sortir vers shared/ */
function vfxFlamme(c,x,y,w,h,l,ph){if(h<2)return;
  [[1,'#8e2418'],[.7,'#d4501f'],[.38,'#ff9a35'],[.16,'#ffe08a']].forEach(([s,col],j)=>{const q=Math.sin(ph+j)*w*.5,hh=h*(s*.75+.25),ww=w*s;
    c.fillStyle=col;c.beginPath();c.moveTo(x-ww,y);c.lineTo(x-ww*.85+q*.2,y-hh*.38);c.lineTo(x-ww*.25,y-hh*.34);c.lineTo(x+l*s+q,y-hh);c.lineTo(x+ww*.3+l*.4*s,y-hh*.55);c.lineTo(x+ww*.95,y-hh*.62);c.lineTo(x+ww*.7,y-hh*.3);c.lineTo(x+ww,y);c.closePath();c.fill()})}
function vfxFire(c,t,f){if(f<=.01)return;const F=VFX_T.fire,R=VFX_T.react,{x,y,s,n}=t,p=spire(n),h=(n%3)*5,re=vfx.react[n]==null?null:T-vfx.react[n];
  const flick=.82+.18*Math.sin(T*F.flick[0])*Math.sin(T*F.flick[1]+1),bump=re==null||re<0?0:Math.max(0,1-re/R.dur),duck=1-R.duck*bump*bump,sel=card===n;
  const fl=(a,i0)=>a.forEach(([fx,fy,w,hh,l,th],i)=>{const k=vcl((f-th)/.25);if(k>0)vfxFlamme(c,fx,fy,w,hh*k*duck*(.85+.15*Math.sin(T*15+i+i0)),l-bump*6,T*13+(i+i0)*1.7)});
  c.save();c.translate(x,y);c.scale(s,s);
  /* derrière la tour : fumée et grandes flammes, coupées par la silhouette */
  c.save();const out=new Path2D();out.rect(-90,-330,180,360);out.addPath(p);c.clip(out,'evenodd');
  const S0=F.smoke;for(let i=0;i<S0.n;i++){const v=((T/S0.life+i/S0.n)%1),r=S0.r[0]+v*(S0.r[1]-S0.r[0]),sx=3+Math.pow(v,1.4)*S0.drift+Math.sin(T*.7+i*2)*3*v,sy=-170-h-v*S0.rise,a=Math.min(1,v*6)*(1-v)*f;
    c.globalAlpha=.75*a;c.fillStyle='#161a2b';c.beginPath();c.arc(sx,sy,r,0,TAU);c.fill();c.globalAlpha=.5*a;c.fillStyle='#39405c';c.beginPath();c.arc(sx-r*.25,sy-r*.3,r*.55,0,TAU);c.fill()}
  c.globalAlpha=1;fl(F.back,0);c.restore();
  /* la pierre prend le feu : deux bandes mates dans la silhouette, liseré chaud */
  c.save();c.clip(p);c.fillStyle='rgba(255,122,43,'+(.17*f*flick)+')';c.fillRect(-30,-185,60,125);c.fillStyle='rgba(255,150,70,'+(.15*f*flick)+')';c.fillRect(-30,-185,60,95);c.restore();
  c.save();c.beginPath();c.rect(-40,-190,80,125);c.clip();c.strokeStyle='rgba(255,196,150,'+(.5*f)+')';c.lineWidth=1.1;c.stroke(p);c.restore();
  /* baie : le feu est dedans, la cloche en ombre devant */
  c.save();c.clip(P2.win);c.globalAlpha=vcl(f*1.4);c.fillStyle='#5a1a14';c.fill(P2.win);c.globalAlpha=1;fl(F.bay,5);c.restore();
  c.globalAlpha=vcl(f*1.4)*flick*.6;c.fillStyle='#ff9a35';c.fill(P2.slit);c.globalAlpha=1;
  const SW=HUB_T.swing,sw=ringAt[n]!=null&&T>=ringAt[n]?Math.sin((T-ringAt[n])*SW.speed)*SW.amp*Math.max(0,1-(T-ringAt[n])/SW.dur):0;
  c.save();c.translate(0,-118);c.rotate(sw);c.fillStyle='#0d101c';c.fill(P.bell);c.restore();
  fl(F.front,9);
  const E=F.embers,r=rnd(31);for(let i=0;i<E.n;i++){const v=((T/E.life+r())%1),ex=(r()-.5)*E.spread+Math.sin(T*1.3+i)*4*v+v*10,ey=-128-v*E.rise-r()*24;
    c.globalAlpha=(1-v)*f;c.fillStyle=i%2?'#ffe08a':'#ff9a35';c.fillRect(ex,ey,2.4/Math.max(.6,s),2.4/Math.max(.6,s))}
  c.restore();c.globalAlpha=1;
  const k=vcl(f/F.base);glow(c,x,y-108*s,(sel?F.glowSel:F.glow)*s*(1+R.swell*bump),'255,122,43',(sel?.85:.6)*k*flick);glow(c,x,y,F.foot*s,'255,122,43',.2*k*flick)}
/* intensité du feu d'une tour : commence, gagne le toit si rien n'est touché, tombe à la victoire */
function vfxF(n,st){const F=VFX_T.fire;if(st==='play'){const g=vfx.next?vsm((T-vfx.idle-VFX_T.spark.first)/F.growIn):0;return vfx.fAt[n]=F.base+F.grow*g}
  if(st==='done'&&lightAt[n]!=null)return(vfx.fAt[n]||F.base)*(T<lightAt[n]?1:1-vsm((T-lightAt[n])/F.out));return 0}
const vfxWireK=n=>vfx.wire[n]==null?null:(T-vfx.wire[n])/VFX_T.wire.dur;
function vfxHold(n){const k=vfxOn?vfxWireK(n):null;return k!=null&&k<1}
function vfxLit(c,t){const n=t.n,st=shown[n];
  if(vfxOn&&n>1&&vfxHold(n-1)){shown[n]='closed';lit(c,t);shown[n]=st;return}   // la tour suivante attend le fil
  if(!vfxOn||VFX_T.el[n]!=='fire'){lit(c,t);return}
  if(st==='play'){vfxFire(c,t,vfxF(n,st));return}
  lit(c,t);if(st==='done')vfxFire(c,t,vfxF(n,st))}
function vfxLantern(){const vp=geo.vp;return{x:vp.x+face*60*vp.s,y:vp.y-140*vp.s}}
/* point + halo, le signe du hub (point VII) */
function vfxDot(c,x,y,r,halo,rgb,a){glow(c,x,y,halo,rgb,.55*a);c.globalAlpha=a;c.fillStyle='rgb('+rgb+')';c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.globalAlpha=1}
function vfxSpark(c){const sp=vfx.spark;if(!sp)return;const K=VFX_T.spark,u=(T-sp.at)/sp.dur,t=geo.towers[sp.n-1];
  if(u>=1){vfx.spark=null;vfx.react[sp.n]=T;ringAt[sp.n]=T;if(!sp.quiet)bell(sp.n,0,K.bell);return}
  const A=vfxLantern(),B={x:t.x,y:t.y-108*t.s},Cx=(A.x+B.x)/2,Cy=Math.min(A.y,B.y)-K.lift*geo.cen.u,e=vsm(u),rgb=rgbOf(LB.BRAND.lantern),U=geo.cen.u,fade=Math.min(1,u*8);
  for(let i=K.tail;i>=0;i--){const v=e-i*.012;if(v<0)continue;const q=1-v,px=q*q*A.x+2*q*v*Cx+v*v*B.x,py=q*q*A.y+2*q*v*Cy+v*v*B.y;
    if(i)vfxDot(c,px,py,K.r*U*(1-i/K.tail)*.8,0,rgb,.5*(1-i/K.tail)*fade);else vfxDot(c,px,py,K.r*U,K.halo*U,rgb,fade)}}
function vfxWire(c){for(const k0 in vfx.wire){const n=+k0,k=vfxWireK(n);if(k==null||k<=0)continue;
    if(k>=1){if(!vfx.wireDone[n]){vfx.wireDone[n]=1;paintTowers();if(shown[n+1]==='play')chime(n+1,0)}continue}
    const a=geo.towers[n-1],b=geo.towers[n%geo.towers.length],u=geo.cen.u,mx=(a.x+b.x)/2,my=(a.y+b.y)/2+10*u,col=LB.CH_COL[n],e=vsm(k);
    c.strokeStyle='rgba('+rgbOf(col)+',.55)';c.lineWidth=1.8;c.beginPath();let px=a.x,py=a.y;
    for(let i=0;i<=24;i++){const v=i/24*e,q=1-v;px=q*q*a.x+2*q*v*mx+v*v*b.x;py=q*q*a.y+2*q*v*my+v*v*b.y;i?c.lineTo(px,py):c.moveTo(px,py)}c.stroke();
    vfxDot(c,px,py,VFX_T.wire.r*u,VFX_T.wire.halo*u,rgbOf(col),1)}}
/* vue : avancée vers la tour pendant la seconde d'« Entrer » */
function vfxBase(){const E=vfx.enter;if(!vfxOn||!E){cx.setTransform(1,0,0,1,0,0);return}
  const t=geo.towers[E.n-1],z=1+VFX_T.enter.zoom*vsm((T-E.at)/S.leave),bx=t.x*D,by=(t.y-108*t.s)*D;cx.setTransform(z,0,0,z,bx-bx*z,by-by*z)}
/* sans geste : l'étincelle part de la lanterne vers la tour qui souffre */
function vfxIdle(){if(!vfxOn||vfx.spark||leaving||card||setOpen||tutoOpen||featOpen||!$('gate').hidden)return;
  const n=Object.keys(VFX_T.el).map(Number).find(n=>shown[n]==='play');if(!n)return;const K=VFX_T.spark;if(!vfx.idle)vfx.idle=T;{const t=geo.towers[n-1];face=t.x<geo.vp.x?-1:1}
  if(vfx.next>=K.count)return;const due=vfx.idle+K.first+vfx.next*K.every;if(T>=due){vfx.next++;vfx.spark={n,at:T,dur:K.dur,quiet:vfx.next>1}}}
function vfxTop(){if(!geo)return;vfxIdle();if(vfxOn)vfxSpark(cx);
  const E=vfx.enter;let a=vfx.black;if(E&&vfxOn)a=Math.max(a,vcl(((T-E.at)/S.leave-(1-VFX_T.enter.fade))/VFX_T.enter.fade));
  if(a>0){cx.setTransform(1,0,0,1,0,0);cx.globalAlpha=a;cx.fillStyle='#05060b';cx.fillRect(0,0,cv.width,cv.height);cx.globalAlpha=1}}
const vfxPoke=()=>{vfx.idle=performance.now()/1000;vfx.next=0};
addEventListener('pointerdown',vfxPoke,true);addEventListener('keydown',vfxPoke,true);
function vfxCardIn(hc,n){vfx.react[n]=performance.now()/1000;hc.classList.remove('vfx-in','vfx-out');if(!vfxOn)return;void hc.offsetWidth;hc.classList.add('vfx-in')}
function vfxFresh(n,at){if(!vfxOn)return;vfx.wire[n]=at+VFX_T.wire.delay;delete vfx.wireDone[n]}
function vfxEnter(n){if(!vfxOn)return;const now=performance.now()/1000;vfx.enter={n,at:now};vfx.spark={n,at:now,dur:S.leave*VFX_T.enter.spark,quiet:true};
  $('hcard').classList.remove('vfx-in');$('hcard').classList.add('vfx-out');$('hub').classList.add('vfx-leave')}
/* planche seule : à la place du chapitre, un noir tenu, puis le retour après la victoire (ce que fait back() en jeu) */
function vfxLeave(c){vfx.black=1;vfxMem.end[c.n]=1;$('hub').classList.add('vfx-cut');
  setTimeout(()=>{vfx.enter=null;vfx.spark=null;leaving=false;const hc=$('hcard');hc.classList.remove('vfx-out');close();$('hcGo').disabled=false;$('hub').classList.remove('vfx-leave','vfx-cut');
    try{amb.start()}catch(e){}celebrate();vfxPoke();const t0=performance.now(),f=()=>{vfx.black=1-vcl((performance.now()-t0)/1000/VFX_T.back.fade);if(vfx.black>0)requestAnimationFrame(f)};f()},VFX_T.back.black*1000)}
/* planche seule : bandeau Avant / Après / Recommencer */
function vfxReset(){vfxMem.end={};vfxMem.lit=[];for(const o of [vfx.react,vfx.wire,vfx.wireDone,vfx.fAt,lightAt,ringAt])for(const k in o)delete o[k];vfx.spark=null;vfx.enter=null;close();apply(states());if(geo){paintBg();paintTowers();paintFg()}vfxPoke()}
{const bar=document.createElement('div');bar.id='vfxBar';bar.innerHTML='<button data-v="0">Avant</button><button data-v="1" class="on">Après</button><button data-v="r" title="Recommencer">↺</button><button data-s="1" class="on">Habit proposé</button><button data-l="1" class="on">Décor vivant</button>';
  window.__skin=1;window.__life=1;bar.addEventListener('click',e=>{if(e.target.dataset.l){window.__life=window.__life?0:1;e.target.classList.toggle('on',!!window.__life);e.target.textContent=window.__life?'Décor vivant':'Décor fixe';e.stopPropagation();if(geo)paintBg();return}if(e.target.dataset.s){window.__skin=window.__skin?0:1;e.target.classList.toggle('on',!!window.__skin);e.target.textContent=window.__skin?'Habit proposé':'Habit actuel';e.stopPropagation();return}const v=e.target.dataset.v;if(v==null)return;e.stopPropagation();if(v==='r'){vfxReset();return}vfxOn=v==='1';bar.querySelectorAll('button[data-v]').forEach(b=>b.classList.toggle('on',b.dataset.v===v));vfxReset()});
  bar.addEventListener('pointerdown',e=>e.stopPropagation());document.body.appendChild(bar)}

/* ===== Hub revu : tours et rempart au rendu du C1 (masse mate, assises, touches au pinceau clippées, liseré clair côté lune).
   Même idée qu'avant : six clochers en ellipse, fût effilé, galerie, baie de la cloche, toit en pointe courbe, sur leur rocher. ===== */
const P2={win:new Path2D('M-9 -95V-112Q-9 -122 0 -122Q9 -122 9 -112V-95Z'),slit:new Path2D('M-2.5 -38V-54Q0 -59 2.5 -54V-38Z'),
  base:new Path2D('M-31 5L-14 1L8 6L29 2L41 20L37 27L52 44L62 66H-58L-47 40L-51 33L-40 22Z')};
function spire1(n){const h=(n%3)*5,p=new Path2D();p.moveTo(-27,8);p.lineTo(-26,-4);p.lineTo(-21,-7);p.lineTo(-15,-80);p.lineTo(-22,-86);p.lineTo(-22,-92);p.lineTo(-15,-93);p.lineTo(-15,-122);p.lineTo(-20,-125);p.lineTo(-20,-128);
  p.quadraticCurveTo(-6,-141,-1.5,-170-h);p.lineTo(0,-178-h);p.lineTo(1.5,-170-h);p.quadraticCurveTo(6,-141,20,-128);
  p.lineTo(20,-125);p.lineTo(15,-122);p.lineTo(15,-93);p.lineTo(22,-92);p.lineTo(22,-86);p.lineTo(15,-80);p.lineTo(21,-7);p.lineTo(26,-4);p.lineTo(27,8);p.closePath();return p}
function spire(n){return vfxOn?spire1(n):spire0(n)}
function paintTowers(){return vfxOn?paintTowers1():paintTowers0()}
function paintFg(){return vfxOn?paintFg1():paintFg0()}
function lit(c,t){return vfxOn?lit1(c,t):lit0(c,t)}
/* assises : rangs de pierres arrondies, claires ou sombres, à faible opacité (comme le tablier du pont du C1) */
function vfxCourses(c,r,x0,x1,y0,y1,hh,wmin,wvar,light,dark,k){k=k==null?1:k;for(let y=y0;y>y1;y-=hh){let x=x0-r()*wmin;while(x<x1){const w=wmin+r()*wvar;c.fillStyle='rgba('+(r()<.5?light:dark)+','+((.03+r()*.1)*k).toFixed(3)+')';
    c.beginPath();c.roundRect(x+.5,y-hh+.5,w-1,hh-1,1.4);c.fill();x+=w}}}
function paintTowers1(){const [L,c]=layer(),tw=geo.towers,u=geo.cen.u,B=LB.da.brush;paths();
  for(let i=0;i<tw.length;i++){const a=tw[i],b=tw[(i+1)%tw.length],on=shown[a.n]==='done'&&LB.CH_COL[a.n]&&!vfxHold(a.n);c.strokeStyle=on?'rgba('+rgbOf(LB.CH_COL[a.n])+',.55)':'rgba(220,228,250,.1)';c.lineWidth=on?1.8:1.2;
    c.beginPath();c.moveTo(a.x,a.y);c.quadraticCurveTo((a.x+b.x)/2,(a.y+b.y)/2+10*u,b.x,b.y);c.stroke()}
  for(const t of [...tw].sort((a,b)=>a.y-b.y)){const {x,y,s,depth,n}=t,body=mix('#46506f','#0f1322',.45+.5*depth),hi=mix(body,'#7f8bb0',.22),side=x<W/2?1:-1,p=spire1(n),r=rnd(40+n*7),h=(n%3)*5;
    c.save();c.translate(x,y);c.scale(s,s);
    /* rocher : masse qui se perd dans la brume, touches claires côté lune, sombres de l'autre */
    const gr=c.createLinearGradient(0,0,0,66);gr.addColorStop(0,body);gr.addColorStop(.55,mix(body,'#181e32',.5));gr.addColorStop(1,'rgba(24,30,50,0)');c.fillStyle=gr;c.fill(P2.base);
    c.save();c.clip(P2.base);
    B(c,null,[side>0?0:-60,0,60,20],6,'rgba(200,212,245,'+(.05+.07*depth)+')',n*11,1.1,22,4);B(c,null,[side>0?-60:0,0,60,22],6,'rgba(4,6,16,.28)',n*13,2,24,5);
    c.strokeStyle='rgba(222,230,250,'+(.18+.25*depth)+')';c.lineWidth=1;c.beginPath();c.moveTo(-31,5);c.lineTo(-14,1);c.lineTo(8,6);c.lineTo(29,2);c.stroke();c.restore();
    /* liseré clair tourné vers la lune, puis la masse */
    c.save();c.translate(side*2.2,-.6);c.fillStyle='rgba(222,230,250,'+(.35+.4*depth)+')';c.fill(p);c.restore();
    const bg=c.createLinearGradient(0,-178,0,8);bg.addColorStop(0,hi);bg.addColorStop(.5,body);bg.addColorStop(1,mix(body,'#090c16',.35));c.fillStyle=bg;c.fill(p);
    c.save();c.clip(p);
    c.fillStyle='rgba(2,4,14,.34)';c.fillRect(side>0?-30:2,-190,28,200);                       // versant à l'ombre
    vfxCourses(c,r,-28,28,8,-128,10.5,9,10,'170,184,222','4,6,18',.6+.6*depth);                               // assises
    B(c,null,[side>0?-2:-26,-128,28,136],12,'rgba(205,216,246,'+(.06+.08*depth)+')',n*17,1.5,16,2.6);   // touches claires
    B(c,null,[side>0?-26:-2,-128,28,136],10,'rgba(4,6,16,.3)',n*19,1.7,18,3.2);                        // touches sombres
    c.fillStyle='rgba(4,6,16,.42)';c.beginPath();c.rect(-30,-190,60,62);c.fill();                // toit plus sombre que la pierre
    c.strokeStyle='rgba(200,212,245,'+(.1+.12*depth)+')';c.lineWidth=.8;for(let i=0;i<4;i++){const yy=-133-i*9,w=17-i*4.6;c.beginPath();c.moveTo(-w,yy);c.quadraticCurveTo(0,yy+3,w,yy);c.stroke()}
    c.fillStyle='rgba(2,4,14,.4)';c.fillRect(-24,-86,48,3);c.fillRect(-22,-125,44,2.4);         // ombre sous la galerie et sous l'égout
    c.fillStyle='rgba(226,234,252,'+(.3+.3*depth)+')';c.fillRect(-24,-92.6,48,1.1);c.fillRect(-22,-128.4,44,1);c.fillRect(-28,-4.6,56,1);   // arêtes éclairées
    c.restore();
    /* baie de la cloche et meurtrière : creux sombres, jambage éclairé */
    c.fillStyle='#060811';c.fill(P2.win);c.fill(P2.slit);
    c.save();c.clip(P2.win);c.strokeStyle='rgba(200,212,245,'+(.2+.25*depth)+')';c.lineWidth=1.6;c.translate(-side*1.2,0);c.stroke(P2.win);c.restore();
    if(shown[n]==='soon'&&LB.CH_COL[n]){c.strokeStyle=LB.CH_COL[n];c.lineWidth=1.6;c.stroke(P2.win)}
    c.restore()}
  twL=L}
function lit1(c,t){const {x,y,s,n}=t,st=shown[n],col=LB.CH_COL[n]||'#8a8a9a',a=lightOf(n,st),sel=card===n,SW=HUB_T.swing;
  c.save();c.translate(x,y);c.scale(s,s);
  if(a>0){c.save();c.globalAlpha=a;c.fillStyle=col;c.fill(P2.win);c.fill(P2.slit);c.restore()}
  const sw=!rm()&&ringAt[n]!=null?Math.sin((T-ringAt[n])*SW.speed)*SW.amp*Math.max(0,1-(T-ringAt[n])/SW.dur):0;
  c.translate(0,-118);c.rotate(sw);c.fillStyle=a>0?'#141a2c':'#2c3450';c.fill(P.bell);c.restore();
  if(a>0)glow(c,x,y-108*s,(sel?105:75)*s,rgbOf(col),(sel?.85:.6)*a);
  if(st==='done')glow(c,x,y,60*s,rgbOf(col),.25*a)}
/* rempart : le Veilleur est sur le chemin de ronde (dalles à arête éclairée), le parapet crénelé passe derrière lui, pierres ébréchées */
function paintFg1(){const [L,c]=layer(),vp=geo.vp,top=vp.y,m=Math.max(46*vp.s,40),r=rnd(57),B=LB.da.brush,wh=m*.46,mh=m*.36,bk=top-m*.2,fr=Math.min(H-6,top+m*.24),wt=bk-wh,lis='rgba(206,218,248,';
  /* parapet : mur bas et merlons d'un seul tenant */
  const pa=new Path2D();pa.moveTo(-20,bk+2);pa.lineTo(-20,wt);let x=-m*(.3+r()*.5);const tops=[];
  while(x<W+m){const w=m*(.85+r()*.35),g=m*(.55+r()*.25),hh=mh*(r()<.18?.35+r()*.3:.92+r()*.16),c1=r()<.45?m*(.08+r()*.14):0,c2=r()<.35?m*(.08+r()*.12):0;
    pa.lineTo(x,wt);pa.lineTo(x,wt-hh+c1);pa.lineTo(x+c1,wt-hh);pa.lineTo(x+w-c2,wt-hh);pa.lineTo(x+w,wt-hh+c2*1.3);pa.lineTo(x+w,wt);tops.push([x+c1,x+w-c2,wt-hh],[x+w,x+w+g,wt]);x+=w+g}
  pa.lineTo(W+20,wt);pa.lineTo(W+20,bk+2);pa.closePath();
  const g1=c.createLinearGradient(0,wt-mh,0,top);g1.addColorStop(0,'#1d2338');g1.addColorStop(1,'#0b0e19');c.fillStyle=g1;c.fill(pa);
  c.save();c.clip(pa);vfxCourses(c,r,-10,W+10,bk+2,wt-mh-2,m*.28,m*.5,m*.5,'150,165,210','2,4,14',.7);
  B(c,null,[0,wt-mh,W,wh+mh],Math.round(W/24),lis+'.07)',71,.3,m*.4,3.5);B(c,null,[0,wt-mh,W,wh+mh],Math.round(W/22),'rgba(2,4,12,.35)',73,1.2,m*.4,5);c.restore();
  c.fillStyle=lis+'.42)';for(const [a,b,y] of tops)c.fillRect(a,y,b-a,1.5);
  /* chemin de ronde : le dessus des dalles (du pied du parapet bk au bord fr, le Veilleur est posé dessus), puis la face avant */
  const g2=c.createLinearGradient(0,bk,0,fr);g2.addColorStop(0,'#1a2036');g2.addColorStop(1,'#272e49');c.fillStyle=g2;c.fillRect(0,bk,W,fr-bk);
  c.fillStyle='rgba(2,4,12,.5)';c.fillRect(0,bk,W,2.2);                                            // ombre au pied du parapet
  {let x=-r()*m;const sl=(fr-bk)*.9;while(x<W+m){const w=m*(1.1+r()*.9),dx=(x-W/2)/W*sl*2.2;c.strokeStyle='rgba(2,4,12,.5)';c.lineWidth=1.2;c.beginPath();c.moveTo(x,bk+2);c.lineTo(x+dx,fr);c.stroke();
      c.strokeStyle=lis+'.1)';c.lineWidth=1;c.beginPath();c.moveTo(x+1.4,bk+2);c.lineTo(x+dx+1.4,fr);c.stroke();x+=w}}
  c.fillStyle='rgba(2,4,12,.42)';c.beginPath();c.ellipse(vp.x-6*vp.s,top+1,46*vp.s,Math.max(2.5,(fr-bk)*.2),0,0,TAU);c.fill();   // ombre du Veilleur sur les dalles
  const g3=c.createLinearGradient(0,fr,0,H);g3.addColorStop(0,'#10141f');g3.addColorStop(1,'#06080f');c.fillStyle=g3;c.fillRect(0,fr,W,H-fr);
  if(H-fr>m*.3){c.save();c.beginPath();c.rect(0,fr,W,H-fr);c.clip();vfxCourses(c,r,-10,W+10,H+4,fr+2,m*.3,m*.6,m*.7,'120,135,180','2,4,14',.5);c.restore()}
  c.fillStyle=lis+'.5)';c.fillRect(0,fr,W,1.6);c.fillStyle='rgba(2,4,12,.55)';c.fillRect(0,fr+1.6,W,2);
  fgL=L}

/* ===== Décor vivant (essai, bouton « Décor vivant ») : fond repeint au pinceau et vie à bas coût (sprites recopiés, aucun dégradé ni canvas par image). ===== */
const LIFE_T={
  stars:{n:16,f:[.6,1.6]},                               // étoiles qui scintillent
  clouds:[[.30,.42,5,.6],[.58,.5,8,.7],[.8,.36,3.5,.5]], // nuages mats devant la lune : hauteur (part de l'horizon), largeur (part de l'écran), vitesse (px/s), opacité
  mist:[[.07,.07,5,.11,0],[.27,.09,9,.1,0],[.385,.1,14,.12,1]],   // brume qui dérive : y (part de la hauteur sous l'horizon), épaisseur, vitesse, opacité, devant les tours (1)
  birds:{n:5,every:17,dur:10,size:5,flap:8},             // un vol d'oiseaux au loin, de temps en temps
  flag:{len:15,h:5.5,f:5,amp:2.2}                        // fanion au sommet de chaque tour
};
const lifeOn=()=>vfxOn&&window.__life;
let lifeCloud=null;
function lifeSprites(){if(lifeCloud)return;const e=LB.da.mk(320,96),q=e.getContext('2d'),r=rnd(5),sh=new Path2D();
  for(let i=0;i<9;i++){const x=30+i*32+r()*14,rx=30+r()*26,ry=12+r()*16*Math.sin((i+.5)/9*Math.PI);sh.ellipse(x,62,rx,ry,0,0,TAU)}
  q.save();q.beginPath();q.rect(0,0,320,66);q.clip();q.fillStyle='#262d4a';q.fill(sh);q.clip(sh);
  LB.da.brush(q,null,[0,30,320,20],26,'rgba(214,224,250,.3)',3,.05,40,3);LB.da.brush(q,null,[0,50,320,18],20,'rgba(6,8,22,.4)',4,.05,46,5);q.restore();
  q.globalCompositeOperation='destination-out';const g=q.createLinearGradient(0,0,320,0);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.18,'rgba(0,0,0,0)');g.addColorStop(.82,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,1)');q.fillStyle=g;q.fillRect(0,0,320,96);
  lifeCloud=e}
function paintBg(){return lifeOn()?paintBg1():paintBg0()}
/* fond repeint : même ciel, même lune, mêmes crêtes ; en plus, touches au pinceau dans chaque masse, liseré de lune sur les crêtes, lune peinte */
function paintBg1(){const [L,c]=layer(),hz=geo.hz,cen=geo.cen,g=c.createLinearGradient(0,0,0,H),B=LB.da.brush;
  g.addColorStop(0,'#070a16');g.addColorStop(hz/H*.55,'#232b4a');g.addColorStop(hz/H,'#4a5576');g.addColorStop(Math.min(.9,hz/H+.2),'#2a3150');g.addColorStop(1,'#0e1120');c.fillStyle=g;c.fillRect(0,0,W,H);
  B(c,null,[0,hz*.4,W,hz*.55],Math.round(W/60),'rgba(150,165,210,.045)',41,.03,W*.22,7);          // ciel : longues touches horizontales
  const r=rnd(7);c.fillStyle='#f0e8df';for(let i=0;i<110;i++){c.globalAlpha=.1+r()*.42;const z=r()<.9?1.2:2;c.fillRect(r()*W,r()*r()*hz*.95,z,z)}c.globalAlpha=1;
  const mr=Math.min(W,H)*.21,my=hz-mr*.15;glow(c,W/2,my,mr*3.4,'200,212,240',.5);
  const mg=c.createLinearGradient(0,my-mr,0,my+mr);mg.addColorStop(0,'#fbfaf4');mg.addColorStop(1,'#c3cbe0');c.fillStyle=mg;const mp=new Path2D();mp.arc(W/2,my,mr,0,TAU);c.fill(mp);
  c.save();c.clip(mp);c.fillStyle='rgba(120,134,172,.22)';[[-.35,-.2,.28],[.3,.1,.2],[-.05,.35,.16],[.15,-.45,.1]].forEach(([x,y,s])=>{c.beginPath();c.ellipse(W/2+x*mr,my+y*mr,s*mr,s*mr*.7,.4,0,TAU);c.fill()});
  B(c,null,[W/2-mr,my-mr*.2,mr*2,mr*1.2],Math.round(mr*.12),'rgba(110,124,170,.09)',9,.2,mr*.5,mr*.09);c.restore();
  const R=(base,amp,seed,col,k)=>{ridge(c,base,amp,seed,col);c.save();c.clip();
    B(c,null,[0,base-amp*1.2,W,amp*2.2],Math.round(W/46),'rgba(206,218,248,'+(.055*k)+')',seed*3,.16,amp*2.6,4);B(c,null,[0,base,W,amp*4],Math.round(W/40),'rgba(6,8,22,'+(.13*k)+')',seed*5,.12,amp*3.2,8);c.restore();
    c.strokeStyle='rgba(214,224,250,'+(.26*k)+')';c.lineWidth=1.2;c.stroke()};
  R(hz+H*.02,H*.045,11,'#444e6e',.7);mist(c,hz+H*.05,H*.07,.14,3);
  R(hz+H*.09,H*.04,23,'#323a58',.85);mist(c,hz+H*.12,H*.08,.1,5);
  R(hz+H*.17,H*.025,31,'#222942',1);mist(c,cen.y-H*.05,H*.1,.09,9);
  R(cen.y+H*.17,H*.03,47,'#161b2e',1);mist(c,cen.y+H*.16,H*.1,.07,13);bgL=L}
function lifePuffs(c,[yk,hk,sp,a],seed){const r=rnd(seed),y=geo.hz+H*yk,h=H*hk,sprt=sprite('176,190,222'),span=W*1.6;c.globalAlpha=a;
  for(let i=0;i<7;i++){const w=W*(.2+r()*.24),x=((r()*span+T*sp*(.7+r()*.6))%span)-W*.3,hh=h*(.7+r()*.8);c.drawImage(sprt,x-w/2,y+(r()-.5)*h-hh/2,w,hh)}c.globalAlpha=1}
/* derrière les tours : étoiles, nuages devant la lune, oiseaux, brumes lointaines (appelé en pixels d'écran, d'où le scale) */
function vfxLife0(){if(!lifeOn()||!geo)return;const c=cx,L=LIFE_T,hz=geo.hz,u=geo.cen.u;lifeSprites();c.save();c.scale(D,D);
  {const r=rnd(77);c.fillStyle='#f4eee2';for(let i=0;i<L.stars.n;i++){const x=r()*W,y=r()*r()*hz*.9,f=L.stars.f[0]+r()*L.stars.f[1];c.globalAlpha=.25+.55*(.5+.5*Math.sin(T*f+i*2.1));c.fillRect(x,y,2,2)}c.globalAlpha=1}
  L.clouds.forEach(([yk,wk,sp,a],i)=>{const w=W*wk,h=w*.3,span=W+w*1.4,x=((i*span*.37+T*sp)%span)-w*1.2;c.globalAlpha=a;c.drawImage(lifeCloud,x,hz*yk-h*.6,w,h)});c.globalAlpha=1;
  {const K=L.birds,tt=T%K.every;if(tt<K.dur){const k=tt/K.dur,dir=Math.floor(T/K.every)%2?-1:1,bx=dir>0?-40+k*(W+80):W+40-k*(W+80),by=hz*(.5-.16*Math.sin(k*Math.PI));
      c.strokeStyle='rgba(12,15,30,.85)';c.lineWidth=Math.max(1.2,1.4*u);c.lineCap='round';
      for(let i=0;i<K.n;i++){const x=bx-dir*(i*13+(i%2)*5)*u,y=by+((i*7)%11-5)*u*1.6+Math.sin(T*1.3+i)*2,z=K.size*u*(.8+(i%3)*.15),a=.25+.5*Math.sin(T*K.flap+i*1.7);
        c.beginPath();c.moveTo(x-z,y-z*a);c.quadraticCurveTo(x-z*.4,y-z*.1,x,y);c.quadraticCurveTo(x+z*.4,y-z*.1,x+z,y-z*a);c.stroke()}}}
  L.mist.forEach((m,i)=>{if(!m[4])lifePuffs(c,m,20+i*9)});c.restore()}
/* devant les tours : fanions au vent, brume basse qui passe sur les rochers */
function vfxLife1(c){if(!lifeOn())return;const F=LIFE_T.flag;
  for(const t of geo.towers){const {x,y,s,n}=t,h=(n%3)*5,col=shown[n]!=='closed'&&LB.CH_COL[n]?LB.CH_COL[n]:'#4a5478',w1=Math.sin(T*F.f+n*1.9)*F.amp,w2=Math.sin(T*F.f*1.3+n*1.9+1.4)*F.amp;
    c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle='#0d101c';c.lineWidth=1.1;c.beginPath();c.moveTo(0,-176-h);c.lineTo(0,-192-h);c.stroke();
    c.globalAlpha=shown[n]==='closed'?.7:.9;c.fillStyle=col;c.beginPath();c.moveTo(.5,-192-h);c.quadraticCurveTo(F.len*.5,-192-h+w1,F.len,-189-h+w2);c.quadraticCurveTo(F.len*.5,-189-h+w1*.8+F.h*.5,.5,-192-h+F.h);c.closePath();c.fill();
    c.fillStyle='rgba(4,6,18,.35)';c.beginPath();c.moveTo(.5,-190-h+F.h*.6);c.quadraticCurveTo(F.len*.5,-189-h+w1*.8+F.h*.5,F.len,-189-h+w2);c.quadraticCurveTo(F.len*.5,-188-h+w1+F.h*.5,.5,-192-h+F.h);c.closePath();c.fill();c.restore();c.globalAlpha=1}
  LIFE_T.mist.forEach((m,i)=>{if(m[4])lifePuffs(c,m,20+i*9)})}
