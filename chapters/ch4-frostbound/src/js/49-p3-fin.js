/* ---------- la fin du Grand Blanc (suite de P3 ; planche docs/planches/c4-defaites.html, décision docs/decisions/2026-12-23-c4-defaites.md) ----------
   FIN3.scene(c, e, T) : toute la scène à l'instant e, depuis le dernier contre ; instants dans P3T.fin. */
/* Le corps est dessiné droit dans un calque, puis plié le long d'une échine : le crâne et la cage restent rigides, la queue se courbe.
   Une échine = le pivot (x, hauteur au-dessus du sol), l'angle du buste a, deux flexions b1 et b2, la nageoire caudale q. Longueur constante, rien ne se détache. */
const FIN3=(()=>{const {T:TON,poly,ligne}=K4,E=1.14,SOL=437,PIV=.45*SL,F3=P3T.fin;
const pis=L=>t=>{if(t<=L[0][0])return L[0][1];const n=L.length;if(t>=L[n-1][0])return L[n-1][1];let i=1;while(L[i][0]<t)i++;const a=L[i-1],b=L[i],m=b[2];let u=(t-a[0])/(b[0]-a[0]);u=m==='a'?u*u:m==='d'?1-(1-u)*(1-u):m==='l'?u:ez(u);return lp(a[1],b[1],u)};
const amorti=(t,t0,A,w,k)=>t<t0?0:A*Math.sin((t-t0)*w)*Math.exp(-(t-t0)*k);
const P={
 X:pis([[0,642],[.1,668,'d'],[.55,662],[1.05,652],[1.75,656],[2.12,650],[2.66,628,'l'],[2.84,640,'d'],[3.1,646],[3.62,650],[3.8,652],[4.16,612],[4.42,614],[4.86,580],[5.3,584],[5.5,582]]),
 /* hauteur du ventre au-dessus des planches */
 h:pis([[0,146],[.1,158,'d'],[.55,166],[1.05,168],[1.75,186],[2.12,180],[2.66,0,'a'],[2.84,0],[2.98,9,'d'],[3.12,0,'a']]),
 a:pis([[0,.2],[.1,.42,'d'],[.5,.2],[.85,.3],[1.1,.08],[1.72,-.3],[1.95,-.16],[2.2,-.2],[2.62,-.5],[2.84,-.02,'a'],[2.98,.07,'d'],[3.14,.0],[3.62,-.01],[3.95,.09],[4.2,.03],[4.42,.04],[4.76,.2],[5.24,.2],[5.44,-.01,'a'],[5.53,.02,'d'],[5.63,-.01]]),
 b1:pis([[0,-.05],[.16,-.55,'d'],[.46,.35],[.78,-.25],[1.1,.15],[1.72,.82],[1.95,.2],[2.25,-.05],[2.62,-.3],[2.9,-.34],[3.12,.36,'a'],[3.24,.27,'d'],[3.4,.33],[3.78,.33],[3.94,.02,'d'],[4.16,.34,'a'],[4.42,.3],[4.6,.05,'d'],[4.86,.32,'a'],[5.24,.24],[5.5,.33]]),
 b2:pis([[0,-.08],[.22,-.75,'d'],[.55,.6],[.9,-.35],[1.2,.2],[1.76,.7],[2.02,.3],[2.3,-.2],[2.7,-.55],[2.98,-.72],[3.16,.5,'a'],[3.3,.28,'d'],[3.5,.5],[3.8,.52],[4,-.35,'d'],[4.22,.55,'a'],[4.34,.4,'d'],[4.46,.5],[4.66,-.12,'d'],[4.92,.56,'a'],[5.2,.5]]),
 q:pis([[0,0],[.28,-.5,'d'],[.62,.45],[.95,-.3],[1.4,.1],[2.1,.1],[2.8,-.4],[3.06,-.6],[3.22,.35,'a'],[3.4,.1],[3.85,.1],[4.06,-.5,'d'],[4.26,.35,'a'],[4.5,.1],[4.72,-.35,'d'],[4.96,.3,'a'],[5.3,.12]]),
 jaw:pis([[0,.9],[.12,1.35,'d'],[.9,1.2],[1.2,.75],[1.7,1.25],[2.1,.55],[2.6,.7],[2.72,.12,'a'],[2.95,.34,'d'],[3.2,.12],[3.7,.12],[3.95,.5],[4.2,.4],[4.42,.45],[4.78,1.12],[5.22,1.0],[5.42,.1,'a'],[5.52,.18,'d'],[5.66,.08]]),
 /* balayage de la nageoire proche : 0 = couchée vers la queue, PI = tendue vers la tête ; lev = levée du sol */
 ph:pis([[2.84,.5],[3.3,.5],[3.62,2.5],[3.78,2.56],[4.16,1.1],[4.24,1.05],[4.42,2.45],[4.5,2.5],[4.86,1.5],[5.3,1.45],[5.6,1.05]]),
 lev:pis([[2.6,1],[2.88,0,'a'],[3.3,0],[3.46,.5],[3.64,0,'a'],[4.2,0],[4.31,.36],[4.44,0,'a']]),
 gash:pis([[0,.8],[.3,.95],[1.05,.86],[1.7,1.3],[2.1,.95],[2.84,.8],[3,.62],[3.5,.56],[5.5,.42]])};
const SAMP=(()=>{const L=[];for(let u=.04;u<=.7;u+=.03)L.push(u);return L})();
/* l'échine : place et angle d'un point u du corps */
const tMou=e=>30.6+(e<2?e:2+(1-Math.exp(-(e-2)*1.4))/1.4*.9);      /* l'ondulation propre du corps s'éteint avec lui */
function pose(e){const a=P.a(e)+(e>1.05&&e<2?.02*Math.sin(e*46)*ez(S01(e,1.05,.6)):0)+(e>4.7&&e<5.28?.012*Math.sin(e*52):0),b1=P.b1(e),b2=P.b2(e),S={e,a,b1,b2,q:P.q(e),jaw:P.jaw(e),X:P.X(e),Y:0};
  let m=-1e9;const jo=S.jaw*.62,hx=.2*SL-70*Math.cos(jo)-22*Math.sin(jo),hy=28+70*Math.sin(jo)+22*Math.cos(jo);m=Math.max(m,((hx-PIV)*Math.sin(a)+hy*Math.cos(a))*E);
  for(const u of SAMP){const p=pt(S,u,1);m=Math.max(m,p[1])}S.Y=SOL-m-P.h(e);return S}
const ang=(S,u)=>S.a+S.b1*ez((u-.42)/.28)+S.b2*ez((u-.68)/.27);
function axe(S,u){if(u<=.45){const d=(u-.45)*SL*E;return[S.X+d*Math.cos(S.a),S.Y+d*Math.sin(S.a),S.a]}let x=S.X,y=S.Y,v=.45;while(v<u-1e-6){const d=Math.min(.02,u-v),A=ang(S,v+d/2);x+=d*SL*E*Math.cos(A);y+=d*SL*E*Math.sin(A);v+=d}return[x,y,ang(S,u)]}
/* point du flanc : v de -1 (dos) à 1 (ventre) */
function pt(S,u,v){const p=axe(S,u),w=(spine(u,tMou(S.e))+hw(u)*v)*E;return[p[0]-w*Math.sin(p[2]),p[1]+w*Math.cos(p[2])]}
/* ---- le calque et ses plis ---- */
let B=null,B0=null,clef=null;const BX=[-70,-250,700,470];LB.mem.set('p3-fin3',{uses:['p3'],free(){for(const x of [B,B0,SL0&&SL0.d,SL0&&SL0.f])if(x)LB.mem.zero(x);B=B0=clef=SL0=null}});
/* ce que le calque montre : tant que rien n'y bouge d'un demi-pixel, il n'est pas redessiné (les seuils, dans l'ordre : ondulation, gueule, plaie, queue, lune, ventre, lueur, regards) */
const SEUIL=[.012,.007,.008,.005,.02,.5,.03,.04],change=K=>{const v=!clef||clef.length!==K.length||K.some((x,i)=>Math.abs(x-clef[i])>(SEUIL[i]||SEUIL[7]));if(v)clef=K;return v};
/* les regards s'éteignent un à un, la grappe d'abord, l'orbite en dernier */
const EXT=[2,1.45,5.05,1.7,2.3,1.6,2.6,1.3,2.15,1.5,2.45,5.45,1.2,1.4,1.7,1.9,1.25,1.85];
const oeil=e=>i=>{const t=EXT[i%EXT.length];return(1-ez(S01(e,t,.22)))*(e>.1&&e<.5?1.15:1)*(i===2&&e>3.6&&e<5.05?1.2:1)};
const front=e=>e<F3.feuilles[0]?1e4:lp(600,-60,Math.pow(S01(e,F3.feuilles[0],F3.feuilles[1]-F3.feuilles[0]),.86));
const tFront=x=>F3.feuilles[0]+Math.pow(cl((600-x)/660),1/.86)*(F3.feuilles[1]-F3.feuilles[0]);
const jit=(i,j)=>{const s=Math.sin(i*127.1+j*311.7)*43758.5;return s-Math.floor(s)};
function calque(e,S,r){const w=Math.ceil(BX[2]*r),h=Math.ceil(BX[3]*r),f=front(e),t=tMou(e),oe=oeil(e);LB.mem.use('p3-fin3');if(!B0||Math.abs(B0.width-w)>w*.06){if(!B0)B0=document.createElement('canvas');B0.width=w;B0.height=h;clef=null}
  const net=x=>{const c=x.getContext('2d'),q=x.width/BX[2];c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.clearRect(0,0,x.width,x.height);c.setTransform(q,0,0,q,-BX[0]*q,-BX[1]*q);return c};
  const lune=1-S01(e,F3.lune-.12,.18),ventre=-58*Math.pow(S01(e,F3.creve,F3.lune-F3.creve),2),lan=.9*ez(S01(e,4.3,.4))*(1-ez(S01(e,5.3,.7))),gash=P.gash(e);
  if(f>-60&&change([t,S.jaw,gash,S.q,lune,ventre,lan,...EXT.map((_,k)=>oe(k))])){const c=net(B0),bel=W_.bel,S0=W_.S;W_.sansNag=1;W_.S=null;W_.oeil=oe;W_.sec=e>F3.lune+.04?1:0;W_.belY=ventre;W_.bel=lune;W_.fouet=S.q;
    shark(c,PIV,0,{t,a:0,jaw:S.jaw,gash,adv:1,eyesK:1,fin:0,lan});W_.sansNag=W_.oeil=W_.sec=W_.belY=W_.fouet=0;W_.bel=bel;W_.S=S0}
  if(f>=1e3){B=B0;return f}
  if(B===B0||!B)B=document.createElement('canvas');if(B.width!==B0.width||B.height!==B0.height){B.width=B0.width;B.height=B0.height}
  {const c=net(B);if(f>-60){c.setTransform(1,0,0,1,0,0);c.drawImage(B0,0,0);const q=B.width/BX[2];c.setTransform(q,0,0,q,-BX[0]*q,-BX[1]*q)}
    /* le bord du corps s'en va par feuillets : des morceaux carrés, chacun à son heure */
    c.globalCompositeOperation='destination-out';c.fillStyle='#000';c.fillRect(f+64,BX[1],900,BX[3]);const g=12.5,p=new Path2D();for(let i=Math.floor((f-64)/g);i<(f+76)/g;i++)for(let j=-20;j<17;j++){const k=jit(i,j),x=(i+.5+.4*(jit(j,i)-.5))*g,y=(j+.5)*g,s=cl((x-f+(k-.5)*112)/30)*g*.92;if(s<=0)continue;const a=.8+k*1.2,ca=Math.cos(a)*s,sa=Math.sin(a)*s;p.moveTo(x+ca,y+sa);p.lineTo(x-sa,y+ca);p.lineTo(x-ca,y-sa);p.lineTo(x+sa,y-ca);p.closePath()}c.fill(p);
    /* dessous, l'arête : elle tient un instant, puis part à son tour */
    c.globalCompositeOperation='destination-over';squelette(c,e,t,f);c.globalCompositeOperation='source-over'}
  return f}
function squelette(c,e,t,f){const reste=x=>{const d=(e-tFront(x)-.42)/.3;return 1-cl(d)};const L=[];
  for(let x=92;x<415;x+=11.6){const k=reste(x);if(k<=0||x<f-40)continue;const u=x/SL,y=spine(u,t)-6,h=hw(u),q=1-k;L.push([x,y+q*22,k]);
    if(u>.24&&u<.86){for(const s of [-1,1]){const l=h*(s<0?.86:.98);BLW.cote(c,[[x,y+q*30],[x+(s<0?-3:9),y+s*l*.6+q*40],[x+(s<0?7:-3),y+s*l*k+q*46]],3.1*k,0,TON('os',s<0?.62:.86),0)}}
    c.save();c.translate(x,y+q*22);c.rotate(q*2*(jit(x|0,3)-.5));c.fillStyle=TON('os',.95);const z=(3+h*.05)*k;c.beginPath();c.moveTo(-5*k,-z);c.lineTo(3.6*k,-z-2.6*k);c.lineTo(5*k,z);c.lineTo(-4*k,z+1);c.fill();c.restore()}
  for(let x=92;x<415;x+=11.6)if(x>f-40&&reste(x)>0){const u=x/SL;c.fillStyle=TON('encre',.05,.55);c.beginPath();c.ellipse(x,spine(u,t)-4,8,hw(u)*.18+2,0,0,TAU);c.fill()}}
/* nageoires : épaule sur le corps, bout posé sur les planches ; elles poussent, tirent, puis lâchent */
const NL=112,NA=.27;
function nage(c,S,e,loin){const f=front(e);if(f<150)return;const k0=loin?.82:1,sh=pt(S,.33,.46),im=loin?GB4.Q.nf:(W_.bl&&W_.bl.nag?BLW.nag():GB4.Q.n),s=E*k0;
  const air=S.a+.5+Math.sin(tMou(e)*1.3+(loin?1:0))*.12+(e<1?-.7*Math.exp(-e*4)*Math.sin(e*16):0)+(e>2.1?-.75*ez(S01(e,2.1,.4)):0);
  let ph=P.ph(e-(loin?.07:0)),l=P.lev(e),Ls=NL*s,sx=loin?26:0,G=[sh[0]+Math.cos(ph)*Ls*.93+sx,(loin?SOL-16:SOL+1)+Math.sin(ph)*(loin?6:15)-l*46*(e>3?1:0)],A=Math.atan2(G[1]-sh[1],G[0]-sh[0]),d=Math.hypot(G[0]-sh[0],G[1]-sh[1])/Ls;
  const g=e<2.84?ez(S01(e,2.66,.2)):1,an=lp(air,A-NA,g),kl=lp(1,Math.min(1.04,d),g),vers=ph>Math.PI/2?1:0;
  c.save();c.translate(sh[0],sh[1]);c.rotate(an+NA);c.scale(s*kl,s*(vers&&g>.5?-1:1)*lp(1,Math.max(.6,Math.sqrt(kl)),g));c.rotate(-NA);if(f<330){const u=cl((330-f)/170);c.scale(1-u,1-u*.6)}c.drawImage(im,-14,-34,130,120);c.restore()}
function corps(c,e,S){const m=c.getTransform(),r=Math.min(2.2,Math.max(.6,Math.hypot(m.a,m.b)*E)),f=calque(e,S,r);if(f<-55)return;
  nage(c,S,e,1);
  const q=B.width/BX[2],D_=(x0,x1,px,py,a,o,y0,y1)=>{c.save();c.translate(px,py);c.rotate(a);c.scale(E,E);c.drawImage(B,(x0-BX[0])*q,(y0-BX[1])*q,(x1-x0)*q,(y1-y0)*q,-(o||0),y0,x1-x0,y1-y0);c.restore()},Y0=BX[1],Y1=BX[1]+BX[3],sec=e>F3.lune+.04;
  /* la queue d'abord, puis les tranches vers l'avant : chaque tranche recouvre la jointure de la suivante ; celles qui ont le même angle n'en font qu'une */
  const n=46,x0=PIV,x1=.95*SL,st=(x1-x0)/n,L=[];let x=S.X,y=S.Y;for(let i=0;i<n;i++){const A=ang(S,(x0+(i+.5)*st)/SL),l=L[L.length-1];if(l&&Math.abs(A-l[2])<.006&&i-l[3]<8)l[4]=i+1;else L.push([x,y,A,i,i+1]);x+=st*E*Math.cos(A);y+=st*E*Math.sin(A)}
  D_(x1-1,BX[0]+BX[2],x,y,ang(S,.95),1,Y0,Y1);for(let i=L.length-1;i>=0;i--){const [X,Y,A,a,b]=L[i],u=(x0+a*st)/SL,h=hw(u)+58,bout=x0+b*st>SL*.8;D_(x0+a*st-1,x0+b*st+1.6,X,Y,A,1,sec&&!bout?-h:Y0,sec&&!bout?h:Y1)}
  D_(BX[0],PIV+1.2,S.X,S.Y,S.a,PIV-BX[0],sec?-140:Y0,sec?140:Y1);
  nage(c,S,e,0)}
function ombre(c,e,S){const f=front(e);let h=P.h(e);const a=.5*Math.exp(-h/90)+.05;c.save();c.clip(isleShape());for(const [k,o] of [[1.25,.4],[1,.75]]){c.fillStyle='rgba(3,9,26,'+a*o+')';const up=[],dn=[];for(let i=0;i<=20;i++){const u=lp(.01,.92,i/20);if(u*SL>f+20)break;const p=axe(S,u),w=(6+hw(u)*.2)*k*(1+h/260);up.push([p[0]-10,SOL-w*.55]);dn.push([p[0]+4,SOL+w*.62])}if(up.length>2)poly(c,[...up,...dn.reverse()],c.fillStyle)}c.restore()}
/* ---- morceaux de l'aileron : ils tombent, glissent, restent ---- */
const MOR=FPIECES.map(([Pg,vx,vy,w],i)=>({Pg,vx:vx*1.1-30,vy:vy*1.05,w,sol:[428,444,434,440][i]}));
function eclats(c,e){const S=pose(0),L=104*1.24,h=122*1.24,o=axe(S,.33),b=[o[0]+(66+14)*E*Math.sin(S.a),o[1]-(60)*E*Math.cos(S.a)],G=760;
  MOR.forEach((m,i)=>{const mx=m.Pg.reduce((s,q)=>s+q[0],0)/m.Pg.length*.8,my=m.Pg.reduce((s,q)=>s+Math.max(-1,q[1]),0)/m.Pg.length,p0=[b[0]+mx*L*E,b[1]+my*h*E];let X=p0[0]+m.vx*e,Y=p0[1]+m.vy*e+.5*G*e*e,R=m.w*e;
    const ts=(-m.vy+Math.sqrt(m.vy*m.vy+2*G*(m.sol-p0[1])))/G,xs=p0[0]+m.vx*ts;if(e>ts){if(xs>735){if(Y>540)return}else{const d=e-ts,g=m.vx*.12*(1-Math.exp(-d*6));X=xs+g;Y=m.sol-Math.max(0,Math.sin(Math.min(1,d/.24)*Math.PI))*11;const cib=Math.round(m.w*ts/Math.PI)*Math.PI+(i%2?1.35:-1.4);R=lp(m.w*ts,cib,ez(d/.24));
        /* il est emporté avec les feuillets */const pa=e-6.9-i*.2;if(pa>0){Y-=pa*pa*60;R+=pa*1.4;if(pa>1.6)return;c.globalAlpha=1-ez(pa/1.6)}
        const k=ez(d/.24);c.save();c.translate(X,Y);c.scale(1,1-.62*k);c.rotate(R);tesson(c,m,L,h,mx,my);c.restore();c.globalAlpha=1;return}}
    c.save();c.translate(X,Y);c.rotate(R);tesson(c,m,L,h,mx,my);c.restore()})}
function tesson(c,m,L,h,mx,my){c.scale(E*.86,E*.86);c.translate(-mx*L,-my*h);c.clip(PP(m.Pg.map(q=>[q[0]*L,q[1]*h])));vane(c,L,h,{deep:0,eye:0})}
/* ---- feuillets : ils quittent la peau là où passe le bord, montent un peu, puis tombent en neige ---- */
let FE=null;const feuilles=()=>FE||(FE=(()=>{const r=rn(191),L=[];for(let i=0;i<190;i++){const head=i>150,u=head?.02+r()*.3:.03+r()*.93,v=(r()*2-1)*.85,x=u*SL+(r()-.5)*50,t0=tFront(x)-.05+r()*.12;L.push({u,v,t0,vx:-22-r()*46,up:34+r()*70,w:(r()-.5)*5,ph:r()*6,s:.62+Math.pow(r(),1.6)*.85,c:i%4,d:.75+r()*.5,sol:402+Math.pow(r(),.8)*46,am:9+r()*18})}return L})());
/* le ponton garde ce qui y tombe : deux calques, derrière et devant le corps ; chaque morceau posé y est peint une fois */
let SL0=null;const SOLB=[-60,378,830,96];
function sols(c,e){const k=Math.min(2.4,c.canvas.width/W*1.25);if(!SL0||SL0.k!==k||e<SL0.e){LB.mem.use('p3-fin3');const mk=()=>{const x=document.createElement('canvas');x.width=Math.ceil(SOLB[2]*k);x.height=Math.ceil(SOLB[3]*k);return x};if(SL0){LB.mem.zero(SL0.d);LB.mem.zero(SL0.f)}SL0={k,d:mk(),f:mk(),mis:new Set()}}SL0.e=e}
const pose1=(q,av,f)=>{if(SL0.mis.has(q))return;SL0.mis.add(q);const c=(av?SL0.f:SL0.d).getContext('2d');c.setTransform(SL0.k,0,0,SL0.k,-SOLB[0]*SL0.k,-SOLB[1]*SL0.k);f(c)},tapis=(c,av)=>c.drawImage(av?SL0.f:SL0.d,SOLB[0],SOLB[1],SOLB[2],SOLB[3]);
/* instant où y(d) passe sous sol, après son sommet */
const touche=(y,sol)=>{let a=0,m=1e9;for(let d=0;d<3;d+=.06){const v=y(d);if(v<m){m=v;a=d}}let b=a+.1;while(y(b)<sol&&b<14)b+=.3;for(let i=0;i<14;i++){const z=(a+b)/2;y(z)>sol?b=z:a=z}return b};
function neige(c,e){for(const q of feuilles()){const d=e-q.t0;if(d<0)continue;if(!q.p)q.p=pt(pose(q.t0),q.u,q.v);const [x0,y0]=q.p;
    /* soulevé par la lumière qui s'en va, puis porté par l'air */const Y=d=>y0-q.up*(1-Math.exp(-d*1.7))*1.15+Math.max(0,d-.35)*40*q.d+Math.pow(Math.max(0,d-.35),1.5)*9,X=d=>x0+q.vx*(1-Math.exp(-d*.8))*1.4+Math.sin(d*2.1*q.d+q.ph)*q.am*Math.min(1,d);
    if(q.tl==null){q.tl=touche(Y,q.sol);q.xl=X(q.tl);if(q.xl>=700)q.tl=1e9}
    if(d>=q.tl){pose1(q,1,c=>{c.save();c.translate(q.xl,q.sol);c.scale(1,.5);leaf(c,0,0,q.ph+q.tl*q.w,q.s,PAPER[(q.c+2)%4],false);c.restore()});continue}
    const y=Y(d);if(y>500)continue;leaf(c,X(d),y,q.ph+d*q.w,q.s*lp(.7,1,cl(d*4))*(1-.12*Math.sin(d*5+q.ph)),(d<.22+.5*(q.ph/6)?DPAPER:PAPER)[q.c],d<1.1)}}
/* ce qu'il a mangé s'en va vers le haut, de plus en plus blanc */
let LUE=null;const lueurs=()=>LUE||(LUE=(()=>{const r=rn(33),L=[];for(let i=0;i<54;i++){const u=.06+r()*.8,t0=i<16?1.5+r()*1.1:tFront(u*SL)-.25+r()*.7;L.push({t0,du:1.9+r()*1.3,dx:(r()-.5)*30,ph:r()*6,z:1.5+r()*1.7,p:pt(pose(Math.min(t0,F3.feuilles[1])),i<16?.5+jit(i,5)*.12:u,-.3)})}return L})());
function lumen(c,e){for(const {t0,du,dx,ph,z,p} of lueurs()){const d=e-t0;if(d<0||d>du)continue;const k=d/du,w=lp(176,250,k)|0;c.globalAlpha=Math.min(1,d*5)*(1-ez((k-.55)/.45));c.fillStyle='rgb('+w+','+Math.min(255,w+12)+','+Math.min(255,w+16)+')';const x=p[0]+dx+Math.sin(d*2.4+ph)*9,y=p[1]-20*d-46*d*d,q=z*(1.2-.6*k);c.beginPath();c.moveTo(x,y-q*2.1);c.quadraticCurveTo(x+q,y,x,y+q*1.2);c.quadraticCurveTo(x-q,y,x,y-q*2.1);c.fill()}c.globalAlpha=1}
/* souffle de feuillets et de givre quand il s'abat */
const GS={};function gerbeSol(c,e,t0,x0,x1,n,v,seed,av){const d=e-t0;if(d<0)return;
  const L=GS[seed]||(GS[seed]=(()=>{const r=rn(seed),L=[];for(let i=0;i<n;i++){const x=lp(x0,x1,r()),s=(x-(x0+x1)/2)/(x1-x0)*2,vx=(s*.9+(r()-.5)*.7)*v,vy=-v*(.35+r()*.75),w=(r()-.5)*11,z=.6+r()*.7,so=402+Math.pow(r(),.7)*46,k=r(),Y=d=>SOL-4+(vy*d+210*d*d)/(1+d*.9),tl=touche(Y,so),X=d=>x+vx*d/(1+d*.9);L.push({X,Y,w,z,so,k,i,tl:X(tl)<735?tl:1e9,av:so>SOL-3?1:0})}return L})());
  for(const q of L){if(q.av!==av)continue;const {X,Y,w,z,k,i}=q;
    if(d>=q.tl){pose1(q,av,c=>{const x=X(q.tl);if(k<.75){c.save();c.translate(x,q.so);c.scale(1,.55);leaf(c,0,0,k*9+w*q.tl,z,PAPER[i%4],k<.4);c.restore()}else ice(c,x,q.so,.1,9*z,3.4,1)});continue}
    const x=X(d),y=Y(d);if(y>560)continue;if(x>742&&y>468)continue;k<.75?leaf(c,x,y,k*9+w*d,z,PAPER[i%4],k<.4):ice(c,x,y,k*9+w*d,9*z,3.4,1)}}
/* la plume : elle était son échine ; elle tombe la dernière et se brise */
function plume(c,e){const K=F3.plume;if(e<K[0])return;const y=e<K[1]?lp(384,426,Math.pow(S01(e,K[0],K[1]-K[0]),2)):426-Math.max(0,Math.sin(S01(e,K[1],K[2]-K[1])*Math.PI))*8,a=e<K[1]?lp(-.12,.06,S01(e,K[0],.45)):.06,x=366;
  if(e<K[1]){quill(c,x,y,a,ez(S01(e,K[0],.12)),{eye:0});return}
  const b=ez(S01(e,K[1],.2)),cut=x+47;c.save();c.beginPath();c.rect(x-20,340,cut-x+20,140);c.clip();quill(c,x,y,.06,1,{eye:0});c.restore();c.save();c.translate(cut+9*b,y+3*b);c.rotate(.3*b);c.translate(-cut,-y);c.beginPath();c.rect(cut,300,120,180);c.clip();quill(c,x,y,.06,1,{eye:0});c.restore();chips(c,cut,426,e-K[1],{n:7,v:120,s:5,seed:23,floor:434})}
/* ---- le Veilleur ---- */
function veilleur(c,e,T,lamp){const M=[[0,'raise'],[1.0,'idle'],[2.5,'block'],[3.55,'idle'],[4.08,'block'],[5.72,'idle']];let i=0;while(i<M.length-1&&e>=M[i+1][0])i++;const recul=pis([[4.1,0],[4.4,-13],[6.6,-13],[7.2,0]])(e)+amorti(e,2.84,-5,16,5);
  c.fillStyle='rgba(4,10,24,.38)';c.beginPath();c.ellipse(VX+recul,HY+1,30,5,0,0,TAU);c.fill();
  LB.drawWatcher(c,VX,HY,M[i][1],T,{id:1,k:1,dx:recul,lamp,glow:M[i][1]==='idle'?.6:1,lit:1})}
/* ---- caméra ---- */
const cz=pis([[.0,1],[1.0,1.02],[1.9,1.1],[2.5,1.05],[2.84,1.02],[3.6,1.08],[4.8,1.4],[5.5,1.42],[6.7,1.1],[8.2,1.04],[9.4,1]]),cx=pis([[.0,480],[1.9,540],[2.84,520],[3.6,500],[4.8,412],[5.5,410],[6.9,500],[8.2,480]]),cy=pis([[0,270],[1.9,236],[2.84,285],[3.6,300],[4.8,345],[5.5,350],[6.9,280],[8.2,270]]);
function vide3(c,e,T){sols(c,e);const S=pose(e),li=S01(e,F3.lune-.1,1.7),l=ez(li),W0=axe(pose(Math.min(e,F3.lune+.25)),.58);
  /* la lune sort par la plaie du dos, puis reprend sa place */
  Object.assign(W_,{adv:1-ez(S01(e,1.2,.7)),moon:e>F3.lune-.1?1:0,ms:lp(.27,LM.s,ez(S01(e,F3.lune-.05,1.75))),mx:lp(W0[0]+8,LM.x,l),my:lp(W0[1]-44,LM.y,l)-Math.sin(li*Math.PI)*34,mr:-.5*(1-l),ml:ez(S01(e,F3.lune+.3,1.7)),dark:.22*(1-ez(S01(e,1.5,.9)))});
  W_.S=e<1.9?{X:S.X,Y:S.Y,a:S.a,fl:1,sc:1.14}:null;
  voidBack(c,T);couvercle(c,(1-ez(S01(e,.05,.7))),T,true);
  /* le ponton plie sous lui */const dy=amorti(e,2.84,9,9,2.6)+amorti(e,5.42,2.4,12,4);c.save();c.translate(0,dy);
  isle4(c,T);snow(c,T,.35);if(front(e)>-40)ombre(c,e,S);
  const gerbes=av=>{for(const [t,x0,x1,n,v,g] of [[F3.nez,400,470,22,250,301],[F3.sol,430,735,70,350,302],[F3.tir1[0]+.12,560,700,14,170,303],[F3.tir2[0]+.12,520,690,14,170,304],[5.42,340,420,18,170,305]])gerbeSol(c,e,t,x0,x1,n,v,g,av)};tapis(c,0);gerbes(0);eclats(c,e);corps(c,e,S);
  if(e<1.1)for(let i=0;i<1;i++){const p=axe(pose(0),.33);chips(c,p[0]+20,p[1]-150,e,{n:18,v:330,s:9,a0:0,da:TAU,seed:71,life:1.1,g:620})}
  tapis(c,1);gerbes(1);neige(c,e);plume(c,e);veilleur(c,e,T,1);lumen(c,e);c.restore();
  /* la queue frappe la mer de feuillets */for(const [t,n] of [[3.14,46],[4.2,30],[4.9,30]])spray(c,852,470,e-t,n,47+n,330,480)}
/* ---- toute la scène, à l'instant e (s depuis le coup) ---- */
function scene(c,e,T){const bl=W_.bl;TTG=T;BLT=e;wReset();W_.bl=bl;
  const bk=sg(e,F3.salle[0],F3.salle[1]),rv=1-bk,d=F3.nom,z=ez(S01(e,d-.6,1.6)),fixe=LB.motion.reduced();c.save();
  if(z>0){const q=1+3.1*z;c.translate(lp(0,480,z),lp(0,270,z));c.scale(q,q);c.translate(lp(0,-604,z),lp(0,-326,z))}
  if(rv<1){const f=sg(e,F3.visage[0],F3.visage[1]),lamp=lp(.75,1,bk),so={slump:lp(1,.45,f),quill:false,warm:lamp,vein:0,face:f,hand:[604,326]};roomBack(c,T);pupitre(c,lamp);scribe(c,T,so);breath(c,T,e>F3.visage[0])}
  if(rv>0){c.save();if(rv<1)c.clip(rifts(rv));c.save();const Z=cz(e)*(1+(e<.6?.05*Math.exp(-Math.max(0,e-.05)*4.6):0));const mx=Math.min(480,480/Z+9*(Z-1)*9),my=270/Z;D.cam(c,Z,Math.max(mx,Math.min(960-mx,cx(e))),Math.max(my+4*Math.min(1,(Z-1)*20),Math.min(540-my,cy(e))));
      let s=LB.impact.shake(e,1.4)+(fixe?0:11*Math.exp(-(e-2.84)*4.5)*(e>2.84?1:0)+4*Math.exp(-(e-2.66)*9)*(e>2.66?1:0)+3*Math.exp(-(e-5.42)*7)*(e>5.42?1:0)+1.6*ez(S01(e,1.05,.6))*(1-S01(e,1.9,.3))+5*Math.exp(-(e-1.8)*6)*(e>1.8?1:0));c.translate(Math.sin(T*91)*s*.8,Math.cos(T*73)*s*.55);
      vide3(c,e,T);if(e<.95){const S=pose(0),p=axe(S,.33);hitFx(c,e,[p[0]+30,p[1]-140],.95,12);star8g(c,VX+53,HY-168,46*(1-S01(e,.3,.5)),T,1)}
      c.restore();voidFront(c,T);c.restore();if(rv<1){riftEdge(c,rv,T);W_.S=null;W_.adv=0;plume(c,e);LB.drawWatcher(c,VX,HY,'idle',T,{id:1,lamp:1,glow:.6})}}
  else{W_.S=null;plume(c,e);hero(c,T,{lamp:1,glow:.6})}
  if(rv<1){c.save();c.globalAlpha=1-rv;roomFront(c,T);c.restore()}
  vign4(c,.5);
  if(z>0){const N=[];for(let i=0;i<=70;i++){const u=i/70;N.push([lp(590,628,u),lp(331.6,318,u)+Math.sin(u*34)*2.3*(1-.35*u)+Math.sin(u*13)*1.3-(i<6?5-i:0)*.6])}const w=S01(e,d+.6,2.2);if(w>0){const Q=part(N,0,w);rim(c,Q,'rgba(232,151,58,.4)',2.2);rim(c,Q,'#5b2d0c',1);rim(c,Q,'#ffd27a',.55);if(w<1){const p=Q[Q.length-1];star8g(c,p[0],p[1],5,T*5,1)}}}
  c.restore();if(z>0)vign4(c,.45*z);W_.adv=0;W_.S=null}
return{scene}})();
return{SALLE,render,seg,trSeg,luneDraw,finDraw:FIN3.scene,LU,NAIT:PL_T.tr.rise.map(x=>x-.5),finLen:P3T.fin.d,GEST,BLW,VX,HY,perdu,renvoie,depart,cible,oeil,prepare,vide}})();
