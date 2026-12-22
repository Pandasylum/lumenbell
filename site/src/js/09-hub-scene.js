/* ---------- Dessin du hub (planche docs/planches/hub-menus.html, décision docs/decisions/2026-12-21-hub-menus.md) ----------
   Figure (measure), états, étincelle, fil et ronce : 10-hub.js. Ici : ciel, mer de nuages, six tours en volume, rempart en perspective, lumière de la lanterne.
   Une lumière froide (la lune, derrière) et une chaude (la lanterne). Fenêtre du clocher : grise si la tour est éteinte, colorée si elle est allumée ; jamais de lueur à la pointe.
   Fixe cuit en calques par build (nouvelle mise en page) et tours (état changé) ; draw : une image. Collé avant 10-hub.js : ses noms ne servent qu'à l'exécution. */
const HB=(()=>{
const {TAU,cl,ez,lp,rn,mk,lg,poly,B,mx,css,ramp,teinte,revol,arete,piton,crete,lune,nuee}=LB.vol;
const T_={sway:{f:.13,a:5,back:.35,mid:.62,front:1,ciel:.12,fg:1.7},        /* respiration de la caméra : fréquence (rad/s), px (× u), part de chaque plan */
  houle:{f:[.05,.11],a:[.35,.9]},                                          /* mer de nuages : balancement (rad/s) et ampleur (× taille des bouffées) */
  nuages:[[.2,.4,4.2,0],[.62,.52,3,1],[.43,.27,6.5,0]],                       /* nuages du ciel : hauteur (part de l'horizon), largeur (part de W), vitesse, dessin */
  oiseaux:{n:5,every:17,dur:10,size:5,flap:8},                              /* un vol d'oiseaux au loin, de temps en temps */
  voile:[[.1,.5,7,.32],[.3,.6,10,.28],[.52,.75,15,.24]]};                    /* brume qui file sur la mer de nuages : y (part sous l'horizon), largeur, vitesse, opacité */
const PIERRE=['#0a0e1d','#161d33','#2a3452','#4c5a82','#8d9bc4','#dbe3f8'],ARDOISE=['#080b18','#11172b','#212a48','#3d4a73','#7885b2','#c9d3f0'],ROC=['#0b1020','#161d34','#28324f','#46547a','#7685ae','#c3cdeb'];
const MER=['#161e38','#212b4b','#35426a','#5a6a94','#93a2ca','#e3eafb'],LOIN=['#232c4b','#2f3a5d','#445174','#6b789d','#a0abcb','#e4e9f7'];
const ETEINT=['#2c3244','#4e566b','#7b8396'];                               /* fenêtre du clocher éteinte : grise */
let VT=null;                                                              /* demi-tour du Veilleur (LB.watcherTour, shared/js/20-watcher.js) */
let G=null,key='',sky=null,rows=null,twr=null,fg=null,nu=null,vo=null,lan={};
const can=(w,h,draw,k)=>{k=k||D;const e=mk(Math.max(1,Math.round(w*k)),Math.max(1,Math.round(h*k))),c=e.getContext('2d');c.scale(k,k);draw(c);e.w=w;e.h=h;return veille(e)};
/* calque dont le navigateur reprend les pixels : tout est refait à l'image suivante */
const veille=e=>{for(const v of ['contextlost','contextrestored'])e.addEventListener(v,()=>{if(e.width)stale=true});return e};
const M=()=>{const mr=Math.min(W,H)*.21;return{x:W/2,y:geo.hz-mr*.15,r:mr}};
/* ---- ciel, lune, montagnes ---- */
function ciel(){const hz=geo.hz,m=M(),mg=24;sky=can(W+mg*2,hz+H*.12,c=>{c.translate(mg,0);const h2=hz+H*.12;
  c.fillStyle=lg(c,0,0,0,hz,[[0,'#0a1024'],[.38,'#1b2647'],[.74,'#3f4e78'],[1,'#7685ab']]);c.fillRect(-mg,0,W+mg*2,h2);
  /* ciel brossé, plus clair autour de la lune : touches en arc, pas de halo */
  B(c,null,[-mg,0,W+mg*2,hz*.5],Math.round(W/26),'rgba(92,112,176,.075)',41,-.05,W*.2,13);B(c,null,[-mg,hz*.4,W+mg*2,hz*.55],Math.round(W/24),'rgba(160,176,218,.08)',43,.03,W*.17,10);
  for(let j=0;j<4;j++)B(c,null,[m.x-m.r*(2.7-j*.4),m.y-m.r*(1.25-j*.12),m.r*(5.4-j*.8),m.r*(2.2-j*.2)],Math.round(26),'rgba(178,194,234,.07)',151+j*7,.01,m.r*(1.5-j*.2),m.r*.1);
  const r=rn(7);for(let i=0;i<190;i++){const x=-mg+r()*(W+mg*2),y=r()*r()*hz*.95,z=r()<.88?1.1:1.9;if(Math.hypot(x-m.x,y-m.y)<m.r*1.1)continue;c.fillStyle=i%7?'#eef0fb':'#ffe9c4';c.globalAlpha=.18+r()*.6;c.beginPath();c.arc(x,y,z*.6,0,TAU);c.fill()}c.globalAlpha=1;
  lune(c,m.x,m.y,m.r,['#fdfbf3','#dfe3ef','#aab4d2','#6f7ca6'],9);
  /* bancs lointains éclairés par-dessous la lune */
  const L=[m.x,m.y];[[.12,.74,.3,.05,11],[.86,.7,.34,.055,23],[.34,.9,.26,.035,31],[.7,.93,.3,.035,37]].forEach(([x,y,w,h,s])=>LB.da.banc(c,W*x,hz*y,W*w,Math.max(H*h,W*h*.72),s,'#46547c','#a3b1d6','rgba(38,48,84,.55)',L));
  crete(c,-mg,W+mg,hz+H*.012,H*.075,11,teinte(LOIN,'#7f8db4',.5),W/2,h2);
  c.fillStyle=lg(c,0,hz-H*.06,0,hz+H*.03,[[0,'rgba(150,164,204,0)'],[1,'rgba(150,164,204,.55)']]);c.fillRect(-mg,hz-H*.06,W+mg*2,H*.18);
  crete(c,-mg,W+mg,hz+H*.05,H*.05,29,teinte(LOIN,'#5c6a92',.36),W/2,h2);
  c.fillStyle=lg(c,0,hz,0,hz+H*.08,[[0,'rgba(128,143,186,0)'],[1,'rgba(128,143,186,.6)']]);c.fillRect(-mg,hz,W+mg*2,H*.12)});sky.mg=mg}
/* ---- mer de nuages : une bande par rang, de l'horizon au rempart ; chaque tour sort entre deux bandes ---- */
function mer(){const hz=geo.hz,t=geo.towers,Y=[hz+H*.045],yb=t[2].y+32*t[2].s,ym=t[1].y+50*t[1].s,yf=t[0].y+62*t[0].s;Y.push(yb,lp(yb,ym,.52),ym,lp(ym,yf,.5),yf,yf+(H-yf)*.34,yf+(H-yf)*.7);
  rows=Y.map((y,j)=>{const z=Math.max(6,(y-hz)*.2),mg=z*1.6+12,next=Y[j+1]||H,h=next-y+z*4.6,w=W+mg*2,f=cl((y-hz)/(H-hz));
    const e=can(w,h,c=>nuee(c,{w,h,z,seed:13+j*17,R:teinte(MER,'#101628',.08+.3*f),lx:w/2,larg:W*(.62-.12*f),dos:j<2?1:2,b:.4-.12*f,fond:ramp(teinte(MER,'#101628',.08+.3*f),.16)}),D*(j>4?.75:1));
    return{e,x:-mg,y:y-z*1.05,w,h,z,at:y,j}});}
/* ---- tours ---- */
const prof=n=>{const h=(n%3)*5;return{h,roof:y=>{const u=cl((-128-y)/(50+h));return 20.5*Math.pow(1-u,1.55)+.7*(1-u)},tip:-178-h}};
const PORTE='M-7.4 -95V-111.5Q-7.4 -120.5 0 -120.5Q7.4 -120.5 7.4 -111.5V-95Z';
const THEME={1:['#b4482a',.34],2:['#2f9a8e',.36],3:['#5f7f33',.4]};      /* matière du toit d'une tour découverte ; les autres gardent la forme et la pierre communes */
function fenetre(c,n,st,eye){const on=st==='play'||st==='done',col=LB.vol.rgb(LB.CH_COL[n]||'#8a8a9a'),C=on?[mx(col,'#1a0d18',.62),mx(col,'#2a1420',.2),mx(col,'#fff6dc',.45)]:ETEINT;
  const p=new Path2D(PORTE);c.fillStyle='#05070f';c.save();c.translate(0,0);c.lineWidth=2.6;c.strokeStyle='#070a15';c.stroke(p);c.restore();
  c.save();c.clip(p);c.fillStyle=css(C[0]);c.fillRect(-9,-123,18,30);c.fillStyle=css(C[1]);c.beginPath();c.ellipse(0,-99,9,13,0,0,TAU);c.fill();c.fillStyle=css(C[2]);c.beginPath();c.ellipse(0,-95,6,6.5,0,0,TAU);c.fill();
  c.restore();
  /* deux baies de côté, vues de biais */
  for(const s of[-1,1]){const x=s*11.9;c.fillStyle=css(C[1]);c.beginPath();c.moveTo(x-1.5,-96);c.lineTo(x-1.5,-110);c.quadraticCurveTo(x,-119,x+1.5,-110);c.lineTo(x+1.5,-96);c.closePath();c.fill();c.strokeStyle='#070a15';c.lineWidth=.9;c.stroke()}
  return on?col:null}
function tour(t){const {n,s,depth}=t,st=shown[n],side=t.x<W/2?1:-1,eye=(geo.hz-t.y)/s,D_=430,P=prof(n),brume=(1-depth)*.42,f=a=>teinte(a,'#5d6b93',brume),RP=f(PIERRE),RR=f(ROC),on=st==='play'||st==='done'||st==='soon',th=THEME[n]&&on?THEME[n]:null,RT=f(th?ARDOISE.map((a,i)=>mx(a,mx(th[0],a,.25+.1*i),th[1]*1.6)):ARDOISE);
  const w=130,h=300,e=can(w*s,h*s,c=>{c.scale(s,s);c.translate(w/2,205);
    const ru=ramp(teinte(MER,'#101628',.08+.25*depth),.42);
    piton(c,{seed:50+n*7,w:33,h:88,y:4,n:9,side,R:RR,fond:ru});
    /* socle, fût, ombre portée du chapiteau */
        const o={eye,D:D_,side,R:RP};
    revol(c,{...o,prof:y=>27.5-(8-y)*.08,y0:8,y1:-5,hh:6.5,sw:11,seed:n*3+1});let v=revol(c,{...o,prof:y=>26,y0:-5,y1:-7.5,hh:3,sw:14,seed:n*3+2,lum:th2=>.45+.5*Math.max(0,Math.sin(th2)*side)});arete(c,v,-7.4,RP,side,1.05,.9);
    v=revol(c,{...o,prof:y=>21+(y+7)/73*6,y0:-7,y1:-81,hh:8.2,sw:11,seed:n*5+3,lum:(a,y)=>{const m=Math.sin(a)*side;return(.15+.12*Math.cos(a)+.82*Math.pow(Math.max(0,(m-.16)/.84),1.45))*(y<-70?.5:1)}});
    /* bandeau de pierre à mi-hauteur */
    v=revol(c,{...o,prof:y=>18.9,y0:-42,y1:-45,hh:3,sw:9,seed:n+61,lum:a=>.32+.62*Math.max(0,Math.sin(a)*side)});
    /* meurtrière */
    c.fillStyle='#05070f';c.fill(new Path2D('M-2.6 -20V-32Q0 -37 2.6 -32V-20Z'));c.strokeStyle=css(ramp(RP,.6),.7);c.lineWidth=.8;c.beginPath();c.moveTo(-side*3.1,-20);c.lineTo(-side*3.1,-32);c.stroke();
    /* corbeaux sous la galerie */
    for(let i=0;i<9;i++){const a=-1.35+i*.3375,x=Math.sin(a),k=Math.sin(a)*side;poly(c,[[x*15.6-1.5*Math.cos(a)-.5,-79],[x*22-1.7*Math.cos(a)-.5,-86],[x*22+1.7*Math.cos(a)+.5,-86],[x*15.6+1.5*Math.cos(a)+.5,-79]],css(ramp(RP,.2+.55*Math.max(0,k))))}
    v=revol(c,{...o,prof:y=>23.4,y0:-85,y1:-93,hh:4.2,sw:8,seed:n*7+5});
    /* plancher de la galerie, vu d'en haut quand l'œil est au-dessus */
    const fl=Math.abs(23.4*(-93-eye)/D_);if(-93>eye){c.fillStyle=css(ramp(RP,.5));c.beginPath();c.ellipse(0,-93,23.4,fl,0,0,TAU);c.fill();c.fillStyle='rgba(5,7,17,.45)';c.beginPath();c.ellipse(-side*3,-93,18,fl*.8,0,0,TAU);c.fill()}
    /* beffroi */
    revol(c,{...o,prof:y=>15,y0:-92,y1:-123,hh:5.4,sw:7,seed:n*11+7});const lum=fenetre(c,n,st,eye);
    if(lum){const l=mx(lum,'#fff0cc',.25);c.strokeStyle=css(l,.85);c.lineWidth=.9;c.stroke(new Path2D('M-8.2 -95V-111.5Q-8.2 -121.4 0 -121.4Q8.2 -121.4 8.2 -111.5V-95'));
      /* la lumière sort de la baie et se pose sur la galerie et le fût, en aplats */
      c.fillStyle=css(l,.42);c.beginPath();c.ellipse(0,-92.4,11,Math.max(1.4,fl*.7),0,0,TAU);c.fill();c.fillStyle=css(lum,.2);poly(c,[[-9,-85],[9,-85],[12,-62],[-12,-62]],css(lum,.12));poly(c,[[-6,-85],[6,-85],[7,-72],[-7,-72]],css(lum,.16))}
    v={pt:(a,y)=>[Math.sin(a)*23.4,y+Math.cos(a)*23.4*(y-eye)/D_]};arete(c,v,-93,RP,side,1.15,1);
    /* toit d'ardoises */
    revol(c,{...o,R:RT,prof:y=>20.5,y0:-124,y1:-128,hh:4,sw:6,seed:n+71,lum:a=>.08+.5*Math.max(0,Math.sin(a)*side)});
    v=revol(c,{...o,R:RT,prof:P.roof,y0:-127,y1:P.tip,hh:4.1,sw:4.6,j:.35,bruit:.2,ecaille:1,seed:n*13+9});
    v={pt:(a,y)=>[Math.sin(a)*20.6,y+Math.cos(a)*20.6*(y-eye)/D_]};arete(c,v,-127,RT,side,1.1,1);
    /* liseré de lune : le profil tourné vers elle */
    c.strokeStyle=css(mx('#eef3ff','#7e8cb4',brume),.62+.3*depth);c.lineWidth=1.25;c.lineCap='round';c.lineJoin='round';c.beginPath();for(let i=0;i<=16;i++){const y=lp(P.tip,-127.5,i/16);c[i?'lineTo':'moveTo'](side*P.roof(y),y)}c.stroke();
    c.beginPath();c.moveTo(side*15,-122);c.lineTo(side*15,-93.5);c.moveTo(side*23.4,-92.5);c.lineTo(side*23.4,-85.5);c.moveTo(side*15.2,-80);c.lineTo(side*20.8,-9);c.moveTo(side*27.2,-3);c.lineTo(side*27.6,7);c.stroke();
    c.strokeStyle='#0d1120';c.lineWidth=1.1;c.beginPath();c.moveTo(0,P.tip+3);c.lineTo(0,P.tip-15);c.stroke();c.fillStyle='#c9a45e';c.beginPath();c.arc(0,P.tip-15.5,1.3,0,TAU);c.fill();
    if(st==='soon'){c.strokeStyle=LB.CH_COL[n];c.lineWidth=1.2;c.stroke(new Path2D(PORTE))}
  });return{e,ox:-w/2*s,oy:-205*s,w:w*s,h:h*s,n,side}}
function tours(){twr=geo.towers.map(tour)}
/* ---- rempart : boîte en perspective, point de fuite sous la lune ---- */
let RP=null;
function rempart(){const vp=geo.vp,hz=geo.hz,top=vp.y,m=Math.max(46*vp.s,40),f=y=>(y-hz)/(top-hz),P3=(X,y,h)=>[W/2+(X-W/2)*f(y),y-h*f(y)],bk=top-m*.62,bb=bk-m*.34,hw=m*.52,hm=m*1.02,r=rn(57),mg=26;
  const DAL=['#141a30','#222b48','#38446a','#5d6c95','#8d9bc3','#cdd7f2'],MUR=['#0a0d1b','#121830','#1e2744','#313d61','#5f6e98','#dfe7fb'];
  /* créneaux : [X0, X1] en repère du bord des pieds */
  const E=[];{const p=m*1.95,l=m*1.18;let X=W/2-Math.ceil((W/2/f(bb)+p)/p)*p-l/2+p*.5;for(;X<W/2+W/2/f(bb)+p;X+=p){const q=(r()-.5)*m*.1;E.push([X+q,X+l+q,hm*(r()<.16?.72:.96+r()*.08),r()<.35])}}
  RP={f,P3,bk,m,top,E,hw,rang:[bk,bk+(top-bk)*.42,top-m*.02,top+(H-top)*.62,H+m*.5]};
  const dalles=cb=>{const Y=RP.rang;for(let j=0;j<Y.length-1;j++){const pas=m*1.42,x0=W/2-Math.ceil(W/2/f(bk)/pas+1)*pas+(j%2)*pas*.5;for(let X=x0;X<W/2+W/2/f(bk)+pas;X+=pas){const a=P3(X+1,Y[j],0),b=P3(X+pas-1,Y[j],0),c=P3(X+pas-1,Y[j+1]-1,0),d=P3(X+1,Y[j+1]-1,0);if(b[0]<-60||a[0]>W+60)continue;cb([a,b,c,d],(a[0]+b[0]+c[0]+d[0])/4,(a[1]+c[1])/2,j,X+pas/2)}}};RP.dalles=dalles;
  const y0=Math.floor(bb-hm*1.1);RP.y0=y0;
  fg=can(W+mg*2,H-y0+4,c=>{c.translate(mg,-y0);const q=rn(91);
    /* chemin de ronde */
    c.fillStyle=css(DAL[0]);c.fillRect(-mg,bk-1,W+mg*2,H-bk+8);
    const s1=bk+(H-bk)*.2,s2=bk+(H-bk)*.42;                                    /* fin de l'ombre du mur, fin de l'ombre des merlons */
    dalles((p,x,y,j)=>{const k=1-Math.min(1,Math.abs(x-W/2)/(W*.62)),v=.3+.42*k+(q()-.5)*.16;poly(c,p,css(ramp(DAL,v)));c.strokeStyle=css(ramp(DAL,v+.26),.8);c.lineWidth=1.1;c.beginPath();c.moveTo(p[0][0]+1,p[0][1]+.6);c.lineTo(p[1][0]-1,p[1][1]+.6);c.stroke();c.strokeStyle='rgba(8,11,24,.5)';c.beginPath();c.moveTo(...p[1]);c.lineTo(...p[2]);c.stroke();
      if(q()<.3){const u=q();c.strokeStyle='rgba(8,11,24,.42)';c.lineWidth=1;c.beginPath();const a=[lp(p[0][0],p[1][0],.2+u*.5),p[0][1]+2];c.moveTo(...a);c.lineTo(a[0]+9,lp(p[0][1],p[2][1],.4));c.lineTo(a[0]+5,lp(p[0][1],p[2][1],.85));c.stroke()}});
    B(c,null,[-mg,bk,W+mg*2,H-bk],Math.round(W/9),'rgba(196,210,246,.07)',61,.02,m*.5,3);B(c,null,[-mg,bk,W+mg*2,H-bk],Math.round(W/11),'rgba(6,9,22,.15)',67,.02,m*.55,4);
    /* ombre crénelée du parapet, vers nous, le long des fuyantes */
    c.fillStyle='rgba(9,13,32,.62)';c.fillRect(-mg,bk-1,W+mg*2,s1-bk+1);for(const [a,b,h] of E){const e2=lp(s1,s2,h/hm);poly(c,[P3(a,s1-.5,0),P3(b,s1-.5,0),P3(b+m*.03,e2,0),P3(a+m*.03,e2,0)],'rgba(9,13,32,.62)')}
    /* mur : dessus, puis face intérieure en assises */
    const A=W/2/f(bb)+m*2;poly(c,[P3(W/2-A,bb,hw),P3(W/2+A,bb,hw),P3(W/2+A,bk,hw),P3(W/2-A,bk,hw)],css(ramp(MUR,.74)));
    for(let X=W/2-A;X<W/2+A;X+=m*(.5+q()*.5)){const a=P3(X,bb,hw),b=P3(X,bk,hw);c.strokeStyle='rgba(16,22,44,.5)';c.lineWidth=1;c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke()}
    const face=(X0,X1,h0,h1,ch)=>{const F=f(bk),x0=P3(X0,bk,0)[0],x1=P3(X1,bk,0)[0],ya=bk-h0*F,yb=bk-h1*F;c.save();c.beginPath();if(ch){c.moveTo(x0,ya);c.lineTo(x0,yb+4);c.lineTo(x0+5,yb);c.lineTo(x1-9,yb);c.lineTo(x1,yb+8);c.lineTo(x1,ya)}else c.rect(x0,yb,x1-x0,ya-yb);c.clip();c.fillStyle=css(MUR[0]);c.fillRect(x0,yb,x1-x0,ya-yb);
      const hh=m*.255*F;let i=0;for(let y=ya;y>yb-1;y-=hh,i++){let x=x0-(i%2)*m*.3-q()*m*.2;while(x<x1){const w=m*(.42+q()*.36),k=1-Math.min(1,Math.abs(x-W/2)/(W*.7)),v=.2+.16*k+(q()-.5)*.13;c.fillStyle=css(ramp(MUR,v));c.beginPath();c.roundRect(x+.8,y-hh+.8,w-1.6,hh-1.6,1.6);c.fill();c.fillStyle=css(ramp(MUR,v+.2),.6);c.fillRect(x+2,y-hh+.9,w-4,1);x+=w}}c.restore()};
    face(W/2-A,W/2+A,0,hw);c.fillStyle='rgba(5,7,18,.5)';c.fillRect(-mg,bk-3,W+mg*2,3.4);
    /* arête du mur, éclairée */
    c.fillStyle=css(ramp(MUR,.93),.85);{const y=P3(0,bk,hw)[1];c.fillRect(-mg,y-.6,W+mg*2,1.5)}
    /* merlons : flanc vers l'axe (pris par la lune), face, dessus */
    const ord=[...E].sort((a,b)=>Math.abs((b[0]+b[1])/2-W/2)-Math.abs((a[0]+a[1])/2-W/2));
    for(const [a,b,h,ch] of ord){const g=(a+b)/2<W/2,X=g?b:a,k=1-Math.min(1,Math.abs(X-W/2)/(W*.8));
      const vis=g?b<W/2:a>W/2;if(vis){const S=[P3(X,bk,hw),P3(X,bk,h-(ch&&g?m*.12:0)),P3(X,bb,h),P3(X,bb,hw)];poly(c,S,css(ramp(MUR,.6+.2*k)));c.strokeStyle='rgba(16,22,44,.45)';c.lineWidth=1;for(let i=1;i<3;i++){c.beginPath();c.moveTo(lp(S[0][0],S[1][0],i/3),lp(S[0][1],S[1][1],i/3));c.lineTo(lp(S[3][0],S[2][0],i/3),lp(S[3][1],S[2][1],i/3));c.stroke()}}
      face(a,b,hw,h,ch);
      const T0=[P3(a,bb,h),P3(b,bb,h),P3(b-(ch?m*.15:0),bk,h),P3(a+(ch?m*.08:0),bk,h)];poly(c,T0,css(ramp(MUR,.78+.12*k)));c.strokeStyle='#eef3ff';c.globalAlpha=.55+.35*k;c.lineWidth=1.3;c.beginPath();c.moveTo(...T0[3]);c.lineTo(...T0[2]);c.stroke();c.globalAlpha=1;
      B(c,(()=>{const p=new Path2D();T0.forEach((u,i)=>i?p.lineTo(...u):p.moveTo(...u));p.closePath();return p})(),[T0[0][0],T0[0][1],T0[1][0]-T0[0][0],T0[2][1]-T0[0][1]],3,'rgba(60,74,116,.35)',Math.round(a)%997+3,.02,m*.5,2)}
    /* bord proche du chemin de ronde */
    c.fillStyle=lg(c,0,H-m*.16,0,H,[[0,'rgba(6,8,20,0)'],[1,'rgba(6,8,20,.7)']]);c.fillRect(-mg,H-m*.2,W+mg*2,m*.3);
    /* ombre du Veilleur : la lune est derrière lui, elle vient vers nous */
    const S=vp.s;c.fillStyle='rgba(7,10,26,.6)';c.beginPath();c.moveTo(vp.x-26*S,top-1);c.quadraticCurveTo(vp.x-6*S,top-6*S,vp.x+20*S,top-1);c.lineTo(vp.x+34*S,H+4);c.lineTo(vp.x-48*S,H+4);c.closePath();c.fill();c.beginPath();c.ellipse(vp.x-3*S,top+1,34*S,5*S,0,0,TAU);c.fill()});fg.mg=mg;lan={}}
/* lumière de la lanterne : dalles du sol et pierres du mur, en trois tons chauds, selon le côté où il se tourne */
function chaude(fc){if(lan[fc])return lan[fc];const vp=geo.vp,S=vp.s,x=vp.x+fc*60*S,R=RP.m*3.1,y0=RP.y0,q=rn(17),C=['rgba(255,206,122,','rgba(246,170,98,','rgba(214,130,88,'];
  return lan[fc]=Object.assign(can(R*2,H-y0,c=>{c.translate(R-x,-y0);RP.dalles((p,cx,cy)=>{for(let i=0;i<3;i++){const g=(a,b,k)=>[lp(a[0],b[0],k),lp(a[1],b[1],k)],u=[g(p[0],p[1],i/3),g(p[0],p[1],(i+1)/3),g(p[3],p[2],(i+1)/3),g(p[3],p[2],i/3)],mxx=(u[0][0]+u[2][0])/2,d=Math.hypot((mxx-x)/R,(cy-RP.top)/(R*.42));if(d<.95)poly(c,u,d<.36?C[0]+'.5)':d<.64?C[1]+'.32)':C[2]+'.17)')}});
    /* mur et merlons : pierres touchées */
    const F=RP.f(RP.bk),hh=RP.m*.255*F;c.save();c.beginPath();const w0=RP.P3(0,RP.bk,RP.hw)[1];c.rect(x-R,w0,R*2,RP.bk-w0);for(const [a,b,h] of RP.E){const p=RP.P3(a,RP.bk,h),z=RP.P3(b,RP.bk,RP.hw);c.rect(p[0],p[1]+2,z[0]-p[0],z[1]-p[1]-2)}c.clip();
    let i=0;for(let y=RP.bk;y>y0;y-=hh,i++)for(let X=x-R+(i%2)*RP.m*.28;X<x+R;){const w=RP.m*(.44+q()*.3),d=Math.hypot((X+w/2-x)/R,(y-RP.bk+RP.m*.8)/(R*.8))+(q()-.5)*.08;if(d<.8)poly(c,[[X+1,y-1],[X+1,y-hh+1],[X+w-1,y-hh+1],[X+w-1,y-1]],d<.3?C[0]+'.34)':d<.55?C[1]+'.22)':C[2]+'.12)');X+=w}c.restore()}),{x:x-R,y:y0})}
/* ---- vivants ---- */
function sprites(){const L=[400,-120];nu=[5,14].map(s=>can(420,150,c=>{[[210,98,300,58,0],[128,104,190,34,3],[296,106,220,38,7]].forEach(([x,y,w,h,q])=>LB.da.cumulus(c,x,y,w,h,s+q,'#3a4772','#97a6d0','rgba(24,31,60,.45)',L));c.globalCompositeOperation='destination-out';c.fillStyle=lg(c,0,50,0,99,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);c.fillRect(0,50,420,110);c.fillStyle=lg(c,0,0,420,0,[[0,'rgba(0,0,0,1)'],[.16,'rgba(0,0,0,0)'],[.84,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);c.fillRect(0,0,420,150)},1.6));
  vo=can(256,64,c=>{const r=rn(3);for(let i=0;i<16;i++){const x=40+r()*176,w=30+r()*50,y=32+(r()-.5)*16,g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(206,217,246,.34)');g.addColorStop(1,'rgba(206,217,246,0)');c.save();c.translate(x,y);c.scale(w,w*.24);c.fillStyle=g;c.beginPath();c.arc(0,0,1,0,TAU);c.fill();c.restore()}},1)}
function voile(c,m,seed,t){const r=rn(seed),y=geo.hz+(H-geo.hz)*m[0],w=W*m[1],span=W+w*2;for(let i=0;i<3;i++){const x=((r()*span+i*span/3+t*m[2])%span)-w*1.5;c.globalAlpha=m[3]*(.7+.3*Math.sin(t*.2+i*2));c.drawImage(vo,x,y+(r()-.5)*H*.05,w,w*.16)}c.globalAlpha=1}
function fanion(c,t,x,y,s,n,st){const h=prof(n).h,on=st!=='closed'&&LB.CH_COL[n],col=on?mx(LB.CH_COL[n],'#1c2240',.28):mx('#566287','#1c2240',.2),N=6,L=21;c.save();c.translate(x,y);c.scale(s,s);c.translate(0,-192-h);
  const w=i=>Math.sin(T*3.4+n*1.9-i*.95)*(.35+i*.42),pt=[];for(let i=0;i<=N;i++)pt.push([i/N*L,w(i)+i*.35]);
  c.beginPath();c.moveTo(0,0);for(let i=1;i<=N;i++)c.lineTo(pt[i][0],pt[i][1]+i*.12);c.lineTo(L*.82,pt[N][1]+4.2);for(let i=N;i>=0;i--)c.lineTo(pt[i][0]*(i===N?.98:1),pt[i][1]+8-i*.32);c.closePath();c.fillStyle=css(col);c.fill();
  c.save();c.clip();for(let i=0;i<N;i++){const d=w(i+1)-w(i);c.fillStyle=d>0?'rgba(6,8,22,'+Math.min(.42,d*.32)+')':'rgba(236,240,255,'+Math.min(.34,-d*.3)+')';c.fillRect(i/N*L,-8,L/N+.3,24)}c.restore();c.restore()}
/* cloche dans la baie, en volume */
const CL=new Path2D('M-1.2 -1H1.2V2.2Q5 3 5.2 10L7.2 15H-7.2L-5.2 10Q-5 3 -1.2 2.2Z');
function clocheD(c,x,y,s,n,on){const SW=HUB_T.swing,b=ringAt[n],a=rm()?0:Math.sin(T*.9+n)*.025+(b!=null&&T>=b?Math.sin((T-b)*SW.speed)*SW.amp*Math.max(0,1-(T-b)/SW.dur):0);c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.rect(-7.4,-120.5,14.8,25.5);c.clip();c.translate(0,-117);c.rotate(a);
  c.fillStyle=on?'#1a1524':'#1c2233';c.fill(CL);c.save();c.clip(CL);c.fillStyle=on?'rgba(255,236,190,.5)':'rgba(190,200,226,.32)';c.fillRect(-7.4,13.2,15,1.2);c.fillRect(2.6,0,1.1,14);c.restore();c.fillStyle='#0c0f1b';c.beginPath();c.arc(Math.sin(a*3)*2,16.6,1.7,0,TAU);c.fill();c.restore()}
/* ---- feu de la tour I : langues qui sortent de la baie, longent le toit et se détachent (LB.fx.langue) ---- */
const LG=[[[-10,-99],[-31,-108],[-25,-134],[-9,-166],9,1.5,0],[[11,-99],[32,-110],[26,-138],[11,-172],10,1.35,.4],[[-9,-103],[-24,-118],[-19,-146],[-3,-186],7,1.7,.75],[[10,-104],[23,-122],[17,-150],[5,-184],7,1.8,.2],[[-13,-96],[-22,-100],[-27,-116],[-20,-140],6,1.15,.55],[[13,-96],[23,-101],[29,-118],[22,-146],6.5,1.25,.9]],
 LF=[[[-5,-96],[-9,-106],[-3,-113],[-5,-121],5,1.1,.1],[[4,-96],[8,-106],[2,-114],[5,-122],5,1,.6],[[-17,-91],[-24,-97],[-21,-105],[-24,-113],3.6,1.2,.3],[[17,-91],[25,-98],[21,-106],[25,-115],3.8,1.3,.8]];
const langue=(c,q,f)=>{const u=((T/q[5]+q[6])%1),k1=ez(Math.min(1,u*1.7)),k0=ez(cl((u-.38)/.62))*.96;LB.fx.langue(c,q,q[4]*(.65+.5*f),k0,k1,1-.45*u,T)};
const fumee=(c,f)=>{for(const m of[0,1])for(let i=0;i<13;i++){const v=(T/9+i/13)%1,R=(5+v*26)*Math.min(1,v*5)*(1-v*v)*f,x=2+Math.pow(v,1.3)*46+Math.sin(T*.7+i*2)*3*v,y=-166-v*74;c.fillStyle=m?'#4a547a':'#303959';c.beginPath();m?c.ellipse(x+R*.35,y-R*.32,R*.72,R*.52,0,0,TAU):c.ellipse(x,y,R*1.3,R,0,0,TAU);c.fill()}};
function feu(c,x,y,s,n,f,img){if(f<=.01)return;c.save();c.translate(x,y);c.scale(s,s);fumee(c,f);c.globalAlpha=cl(f*2);for(const q of LG)langue(c,q,f);c.restore();c.drawImage(img.e,x+img.ox,y+img.oy,img.w,img.h);
  c.save();c.translate(x,y);c.scale(s,s);c.globalAlpha=cl(f*2)*(.8+.2*Math.sin(T*8.3)*Math.sin(T*5.1));poly(c,[[-14,-84],[14,-84],[17,-52],[-17,-52]],'rgba(255,132,54,.16)');poly(c,[[-13,-122],[13,-122],[20,-127],[-20,-127]],'rgba(255,170,84,.5)');c.restore()}
function feuAv(c,x,y,s,n,f){if(f<=.01)return;c.save();c.translate(x,y);c.scale(s,s);c.globalAlpha=cl(f*2);c.save();c.clip(new Path2D(PORTE));langue(c,LF[0],f);langue(c,LF[1],f);c.restore();langue(c,LF[2],f);langue(c,LF[3],f);c.globalAlpha=1;LB.fx.braises(c,VFX_T.fire.embers,T,0,-128,f,1.7/Math.max(.6,s),31);c.restore()}
/* ---- eau de la tour II : elle déborde de la baie, passe la galerie et tombe le long du fût en filets ---- */
const EAU=['#0e3f4c','#1d7f86','#63cdc2','#dcfaf3'];
function eau(c,x,y,s,n,f){if(f<=.01)return;c.save();c.translate(x,y);c.scale(s,s);c.lineCap='round';c.globalAlpha=cl(f*1.8);
  c.save();c.clip(new Path2D(PORTE));c.fillStyle=EAU[1];c.beginPath();c.moveTo(-9,-94);for(let i=0;i<=8;i++)c.lineTo(-9+i*2.25,-107+Math.sin(T*2.6+i*.9)*1.1);c.lineTo(9,-94);c.fill();c.strokeStyle=EAU[3];c.lineWidth=.9;c.beginPath();for(let i=0;i<=8;i++)c.lineTo(-9+i*2.25,-107+Math.sin(T*2.6+i*.9)*1.1);c.stroke();c.restore();
  /* nappe qui passe la galerie : brins aux bords mouvants, trois tons, chacun de sa longueur */
  const brin=(a,w,ph,len,col,al)=>{const N=11,ca=Math.max(.3,Math.cos(a)),sn=Math.sin(a),px=v=>sn*(v<.1?lp(15,25,v*10):25-2.6*Math.sin((v-.1)*3)+5*v*v),py=v=>v<.1?lp(-94,-90,v*10):lp(-90,8,((v-.1)/.9)*((v-.1)/.9)*.35+((v-.1)/.9)*.65),q=v=>w*ca*(v<.1?.75:1)*(.72+.5*v+.22*Math.sin(v*13-T*7.5+ph*9)+.12*Math.sin(v*29-T*11+ph*5))*(v>len-.14?Math.max(0,(len-v)/.14):1);
    c.globalAlpha=al*cl(f*1.8);c.fillStyle=col;c.beginPath();for(let i=0;i<=N;i++){const v=i/N*len;c.lineTo(px(v)-q(v),py(v))}for(let i=N;i>=0;i--){const v=i/N*len;c.lineTo(px(v)+q(v),py(v))}c.closePath();c.fill()};
  for(const [a,w,ph] of [[-1.12,2.6,.1],[-.72,3.2,.5],[-.3,4.4,.9],[.1,5,.3],[.5,4,.7],[.9,2.8,.2],[1.2,2.2,.6]]){const l=.95+.05*Math.sin(ph*17+T*.9);brin(a,w*(.8+.4*f),ph,1,EAU[0],.55);brin(a,w*.8,ph+.1,l,EAU[1],.95);brin(a-.05,w*.42,ph+.3,l*.94,EAU[2],.9);brin(a+.03,w*.16,ph+.6,l*.8,EAU[3],1)}c.globalAlpha=cl(f*1.8);
  for(let i=0;i<9;i++){const u=(T*.8+i*.37)%1,a=(i/8-.5)*2.4;c.globalAlpha=(1-u)*f;c.fillStyle=i%3?EAU[2]:EAU[3];c.beginPath();c.ellipse(Math.sin(a)*30+Math.sin(i*5)*8*u,8-Math.sin(u*Math.PI)*9,1.5+u*3.4,1+u*1.6,0,0,TAU);c.fill()}c.restore()}
/* fils entre les tours : une chaîne de lumière ; éteinte, un simple trait pâle */
function fils(c,pos,ds){for(let i=0;i<6;i++){const j=(i+1)%6,a=geo.towers[i],b=geo.towers[j],on=shown[a.n]==='done'&&LB.CH_COL[a.n]&&!vfxHold(a.n);if(ds!==(Math.min(a.depth,b.depth)<.2))continue;const A=pos(i),Z=pos(j),X0=A[0],Y0=a.y-6*a.s,X1=Z[0],Y1=b.y-6*b.s,mxx=(X0+X1)/2,my=(Y0+Y1)/2+16*geo.cen.u;
    c.strokeStyle=on?css(LB.CH_COL[a.n],.75):'rgba(214,224,250,.16)';c.lineWidth=on?1.7:1.1;c.beginPath();c.moveTo(X0,Y0);c.quadraticCurveTo(mxx,my,X1,Y1);c.stroke();
    if(on&&!rm()){for(let k=0;k<3;k++){const v=(T*.05+k/3)%1,q=1-v;c.fillStyle=css(mx(LB.CH_COL[a.n],'#fff8e0',.6),Math.sin(v*Math.PI)*.9);c.beginPath();c.arc(q*q*X0+2*q*v*mxx+v*v*X1,q*q*Y0+2*q*v*my+v*v*Y1,1.9*geo.cen.u,0,TAU);c.fill()}}}}
function build(){ciel();mer();tours();rempart();sprites();
  /* chaque rang de nuages : seulement ce que le rang de devant, le rempart et le bas de l'écran laissent voir (marge : son balancement) */
  const f={e:fg,x:-fg.mg,y:RP.y0,w:fg.w,h:fg.h};rows.forEach((r,i)=>{const n=rows[i+1],b=q=>q.z*1.4+5.5*geo.cen.u,v=q=>q.z*.07+.5,F=[{...f,m:9*geo.cen.u,n:v(r)}];r.m=b(r);if(n)F.push({e:n.e,x:n.x,y:n.y,w:n.w,h:n.h,m:b(n),n:v(r)+v(n)});
    const lim=(H-r.y+r.z*.1+2)/r.h*r.e.height;r.bx=LB.vol.visible(r,F,[0,W]).map(q=>[q[0],q[1],q[2],Math.min(q[3],Math.ceil(lim)-q[1])]).filter(q=>q[3]>0);veille(LB.vol.serre(r).e)})}
/* image partielle : le décor (nuages, tours, brume) bouge de moins d'un quart de pixel par image, il est repeint par tiers ; à chaque image : le Veilleur, la tour en proie à son élément,
   la tour qui sonne, le trajet de l'étincelle, les oiseaux. Allumage, fil, entrée dans un chapitre, changement d'état ou de taille, mouvement réduit : image entière. */
let bande=0,entieres=0,etincelle=null;
function anime(){if(vfx.enter)return true;for(let n=1;n<=HUB_T.towers;n++)if(vfxHold(n)||lightAt[n]!=null&&T<lightAt[n]+HUB_T.light.dur+3)return true;return false}
const secoue=n=>[[ringAt[n],HUB_T.swing.dur],[vfx.react[n],3]].some(([q,d])=>q!=null&&T<q+d);
/* zones à repeindre [x0, y0, x1, y1] (px) */
function zones(){const u=geo.cen.u,vp=geo.vp,Q=vp.s,V=[vp.x-112*Q,vp.y-178*Q,vp.x+112*Q,H];bande=(bande+1)%3;
  const Z=[V,...[[[0,0,W,V[1]*.52]],[[0,V[1]*.52,W,V[1]]],[[0,V[1],V[0],H],[V[2],V[1],W,H]]][bande]],grandes=Z.slice();
  const ajoute=z=>{if(!grandes.some(q=>z[0]>=q[0]&&z[1]>=q[1]&&z[2]<=q[2]&&z[3]<=q[3]))Z.push(z)};
  for(const {n,x,y,s} of geo.towers){if(secoue(n))ajoute([x-62*s,y-240*s,x+62*s,y+12*s]);else if(VFX_T.el[n]&&vfxF(n,shown[n])>.01)ajoute([x-44*s,y-222*s,x+44*s,y-70*s])}
  const sp=vfx.spark||etincelle;etincelle=vfx.spark;   /* une image de plus après son arrivée, pour l'effacer */
  if(sp){const t=geo.towers[sp.n-1],a=vfxLantern(),K=VFX_T.spark,g=(K.halo+12)*u,by=t.y-108*t.s;ajoute([Math.min(a.x,t.x)-g,Math.min(a.y,by)-K.lift*u-g,Math.max(a.x,t.x)+g,Math.max(a.y,by)+g])}
  const b=vol(.1);if(b)ajoute([b.x-(b.d>0?90:20)*u,b.y-22*u,b.x+(b.d>0?20:90)*u,b.y+22*u]);
  return Z}
function draw(){let k='';for(let n=1;n<=HUB_T.towers;n++)k+=(shown[n]||'')+(n>1&&vfxHold(n-1)?'h':'')+',';
  if(G!==geo){G=geo;key=k;build();entieres=2}else if(k!==key){key=k;tours();entieres=2}
  if(entieres<=0&&!rm()&&!anime())for(const z of zones()){const a=Math.max(0,Math.floor(z[0]*D)),b=Math.max(0,Math.floor(z[1]*D)),e=Math.min(cv.width,Math.ceil(z[2]*D)),f=Math.min(cv.height,Math.ceil(z[3]*D));if(e<=a||f<=b)continue;
    cx.save();cx.setTransform(1,0,0,1,0,0);cx.beginPath();cx.rect(a,b,e-a,f-b);cx.clip();Vz=[a/D,b/D,e/D,f/D];try{peint()}finally{cx.restore()}}
  else{if(entieres>0)entieres--;Vz=[-1e9,-1e9,1e9,1e9];peint()}
  drawnAt=performance.now()}
/* vol d'oiseaux en cours (tête du vol, sens), ou null */
function vol(marge){const K=T_.oiseaux,tt=T%K.every;if(tt>=K.dur+(marge||0))return null;const u=tt/K.dur,d=Math.floor(T/K.every)%2?-1:1;return{d,x:d>0?-40+u*(W+80):W+40-u*(W+80),y:geo.hz*(.5-.16*Math.sin(u*Math.PI))}}
/* hors de la zone repeinte : inutile de dessiner */
let Vz=[-1e9,-1e9,1e9,1e9];const vu=(x0,y0,x1,y1)=>x1>Vz[0]&&x0<Vz[2]&&y1>Vz[1]&&y0<Vz[3];
function peint(){
  const R=rm(),t=R?0:T,cen=geo.cen,A=T_.sway,o=R?0:Math.sin(T*A.f)*A.a*cen.u,c=cx,m=M();
  c.globalAlpha=1;vfxBase();c.scale(D,D);if(vu(0,0,W,sky.h))c.drawImage(sky,-sky.mg+o*A.ciel,0,sky.w,sky.h);
  if(!R){const r=rn(77);c.fillStyle='#f6f2ff';for(let i=0;i<14;i++){const x=r()*W,y=r()*r()*geo.hz*.85,f=.6+r()*1.4;if(Math.hypot(x-m.x,y-m.y)<m.r*1.1)continue;c.globalAlpha=.15+.75*(.5+.5*Math.sin(T*f+i*2.1));c.beginPath();c.arc(x,y,1.25,0,TAU);c.fill()}c.globalAlpha=1}
  T_.nuages.forEach(([y,w,v,q],i)=>{const wd=W*w,h=wd*150/420,span=W+wd*1.3,x=((i*span*.37+span*.2+t*v)%span)-wd*1.15;c.globalAlpha=.94;c.drawImage(nu[q],x,geo.hz*y-h*.5,wd,h)});c.globalAlpha=1;
  /* un vol d'oiseaux, de temps en temps */
  {const b=R?null:vol(),K=T_.oiseaux;if(b){const {d,x:bx,y:by}=b;c.fillStyle='rgba(12,16,34,.9)';
    for(let i=0;i<K.n;i++){const x=bx-d*(i*13+(i%2)*5)*cen.u,y=by+((i*7)%11-5)*cen.u*1.6+Math.sin(T*1.3+i)*2,z=K.size*cen.u*(.9+(i%3)*.18),a=.55*Math.sin(T*K.flap+i*1.7);c.beginPath();c.moveTo(x-z,y-z*a);c.quadraticCurveTo(x-z*.4,y-z*.35,x,y+z*.12);c.quadraticCurveTo(x+z*.4,y-z*.35,x+z,y-z*a);c.quadraticCurveTo(x+z*.35,y+z*.02,x,y+z*.32);c.quadraticCurveTo(x-z*.35,y+z*.02,x-z,y-z*a);c.fill()}}}
  const par=t0=>o*(t0.depth<.2?A.back:t0.depth<.7?A.mid:A.front),pos=i=>[geo.towers[i].x+par(geo.towers[i])];
  let ri=0;const rang=y=>{for(;ri<rows.length&&rows[ri].at<=y;ri++){const q=rows[ri],Hh=T_.houle,u=R?0:Math.sin(T*(Hh.f[0]+(ri*7%5)/5*(Hh.f[1]-Hh.f[0]))*2+ri*2.4),b=R?0:Math.sin(T*.42+ri*1.7);if(vu(0,q.y-2,W,q.y+q.h+2))LB.vol.pose(c,q.e,q.bx||(q.bx=LB.vol.decoupe(q.e)),q.x+u*q.z*1.4+o*lp(.2,1.1,cl((q.at-geo.hz)/(H-geo.hz))),q.y+b*q.z*.07,q.w,q.h)}};
  const ord=[[2,3],[1,4],[0,5]];
  ord.forEach((pr,gi)=>{rang(geo.towers[pr[0]].y-2*geo.towers[pr[0]].s);if(gi===1)fils(c,pos,true);if(gi===2)fils(c,pos,false);
    if(!R&&gi)voile(c,T_.voile[gi-1],20+gi*9,T);
    if(gi===2){const p=R?.5:.5+.5*Math.sin(T*TAU/HUB_T.beat);glow(c,cen.x+o*.6,cen.y,20*cen.u,'255,255,255',.08+.12*p);c.fillStyle='rgba(255,255,255,'+(.35+.35*p)+')';c.beginPath();c.arc(cen.x+o*.6,cen.y,Math.max(2,2.6*cen.u),0,TAU);c.fill()}
    for(const i of pr){const t0=geo.towers[i],n=t0.n,x=t0.x+par(t0),y=t0.y,s=t0.s,img=twr[i],hold=n>1&&vfxHold(n-1),st=hold?'closed':shown[n],el=VFX_T.el[n],f=el?vfxF(n,st):0,on=st==='play'||st==='done';if(!vu(x-75*s,y-300*s,x+130*s,y+100*s))continue;
      const T1=T;if(R)T=0;   /* mouvement réduit : éléments, cloche et fanion figés */
      try{
      if(el==='fire'&&f>.01)feu(c,x,y,s,n,f,img);else c.drawImage(img.e,x+img.ox,y+img.oy,img.w,img.h);
      if(on){const col=LB.CH_COL[n],a=lightOf(n,st);glow(c,x,y-107*s,(card===n?52:36)*s,rgbOf(col),.34*a);if(st==='done'&&lightAt[n]!=null&&a<1){c.save();c.translate(x,y);c.scale(s,s);c.globalAlpha=1-a;c.fillStyle=css(ETEINT[1]);c.fill(new Path2D(PORTE));c.restore()}}
      clocheD(c,x,y,s,n,on);
      if(el==='fire')feuAv(c,x,y,s,n,f);else if(el==='eau')eau(c,x,y,s,n,f);else if(el==='ronce'&&f>.01){const q=t0.x;t0.x=x;try{elRonce(c,t0,f)}finally{t0.x=q}}
      fanion(c,t0,x,y,s,n,st)}finally{T=T1}}});
  rang(1e9);if(!R)voile(c,T_.voile[2],47,T);vfxWire(c);
  if(!R){const Mo=HUB_T.motes,r=rn(99);c.fillStyle='#dfe7fb';for(let i=0;i<14;i++){const x=r()*W,sp=Mo.speed[0]+r()*Mo.speed[1],y=H-((r()*H+T*sp)%(H*.6)),a=r();c.globalAlpha=(.12+.3*a)*(.6+.4*Math.sin(T*1.1+i));c.beginPath();c.arc(x+Math.sin(T*.6+i)*Mo.sway,y,.8+a,0,TAU);c.fill()}c.globalAlpha=1}
  /* rempart, lumière de la lanterne, Veilleur */
  const of=o*A.fg*.35;if(vu(0,RP.y0-2,W,H))LB.vol.pose(c,fg,fg.bx||(fg.bx=LB.vol.decoupe(fg)),-fg.mg+of,RP.y0,fg.w,fg.h);const vp=geo.vp,S2=vp.s,fl=cote(),al=R?1:.92+.08*Math.sin(T*5.1)*Math.sin(T*3.3+1);
  for(const z of[1,-1]){const w=(1+fl*z)/2;if(w<.01)continue;const l=chaude(z);c.globalAlpha=al*w;c.drawImage(l,l.x+of,l.y,l.w,l.h)}c.globalAlpha=1;   /* pendant un demi-tour, la lumière passe d'un côté à l'autre */
  glow(c,vp.x+of+fl*60*S2,vp.y-140*S2,66*S2,rgbOf(LB.BRAND.lantern),.3);
  if(vu(vp.x-130*S2,vp.y-215*S2,vp.x+130*S2,H))LB.drawWatcherTour(c,vp.x+of,vp.y,S2,VT,'idle',T,{glow:.55,breath:!R});
  vfxTop()}
/* côté de la lanterne : 1 à droite, -1 à gauche, entre les deux pendant un demi-tour */
function cote(){if(!VT)VT=LB.watcherTour(face);VT.va(face,T);VT.at(T);return VT.p}
return{draw,cote}})();
