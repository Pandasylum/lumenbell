/* ===== Colosse, redessin entier (refonte, lot 2) =====
   Même repère, mêmes prises et mêmes champs que l'ancien (lean, drop, sx, dF, dN, off, nn, ham, legs, tip…) : timings, impacts et cibles ne changent pas.
   Nouveau : pieds posés et genoux qui plient (bassin, cuisse, tibia, pied), dos en trois pièces (bassin, ventre, poitrine), mains à doigts articulés,
   queue en écailles imbriquées, ailes à doigts et membrane vivante, tassettes, crochet et flammes qui suivent avec retard.
   Les pièces sont cuites une fois ; à chaque image on les pose. Membranes d'ailes et flammes sont en aplats, sans flou ni calque. */
const COLOSSE=(()=>{
  /* WX : largeur en cours (vues du demi-tour), les tracés d'une pièce sont élargis vers la face avant d'être peints ; SANSC : tête sans ses cornes */
  let WX=null,SANSC=false;const wr=d=>d.replace(/([A-Za-z])([^A-Za-z]*)/g,(z,k,r)=>{if(!'MLCQH'.includes(k))return z;let i=0;return k+(r.match(/-?\d*\.?\d+/g)||[]).map(v=>k==='H'||i++%2===0?+WX(+v).toFixed(2):v).join(' ')});
  const TAU=6.283185307179586,PC=new Map(),P=d=>{if(WX)return new Path2D(wr(d));let p=PC.get(d);if(!p)PC.set(d,p=new Path2D(d));return p},cl=v=>v<0?0:v>1?1:v,lp=(a,b,u)=>a+(b-a)*u,D=Math.PI/180;
  let K=1,SP=null;
  /* tons : pierre volcanique (violet nuit au rose cendré), fer de forge, corne, braise */
  const TP={n:['#2c1536','#3d1d42','#5e2f50','#86485a'],f:['#22102c','#2f1637','#48233f','#69384c']},   /* proche, lointain : ombre, base, clair, accroche */
    FE={n:['#241a30','#3f3049','#64506a','#a08698'],f:['#1c1426','#32263c','#4e3d55','#7d687c']},CO=['#3a2130','#7a5560','#bd9790','#ead0b8'];
  const MAT={lum:'rgba(232,140,120,.10)',omb:'rgba(8,2,26,.13)',froid:'rgba(110,98,180,.13)',acc:'rgba(255,214,178,.13)'};
  /* accord au décor : chaque phase a sa lumière (s), son ombre (o), son ton moyen (m), sa force (k, plus forte sur le fer que sur la peau), son liseré et le côté d'où il vient. Le feu et les yeux ne sont jamais teintés.
     1 le pont : lune pêche, nuit mauve ; 2 la Fonderie : lave par en dessous, ombre prune ; 3 le Clocher : lune lavande, ombre indigo */
  const ACC={1:{s:[255,196,160],m:[160,86,138],o:[84,46,120],k:.11,nuit:'#4a2f6e',contre:'rgba(134,122,226,.5)',lis:['rgba(255,222,184,.95)','rgba(255,166,106,.92)','rgba(240,110,60,.9)'],d:[-2.4,-1.3],nap:['rgba(255,196,160,0)','rgba(70,40,120,.16)']},
    2:{s:[255,164,96],m:[190,86,78],o:[86,30,84],k:.14,nuit:'#4c2050',contre:'rgba(150,118,240,.5)',lis:['rgba(226,120,96,.8)','rgba(255,150,74,.95)','rgba(255,196,110,1)'],d:[-1.7,1.9],nap:['rgba(40,10,62,.26)','rgba(255,122,44,.3)']},
    3:{s:[208,202,255],m:[124,106,190],o:[58,44,130],k:.24,nuit:'#36286e',contre:'rgba(112,140,236,.55)',lis:['rgba(240,232,255,.95)','rgba(196,180,246,.9)','rgba(150,116,200,.85)'],d:[-2.2,-1.6],nap:['rgba(196,190,255,.15)','rgba(34,22,92,.2)']}};
  let PH=1,TN=new Map();
  const lum=(r,g,b)=>r*.3+g*.59+b*.11;
  function tn(v){if(typeof v!=='string')return v;let q=TN.get(v);if(q)return q;q=v;const h=/^#([0-9a-f]{6})$/i.exec(v),m=h?[0,2,4].map(i=>parseInt(h[1].slice(i,i+2),16)):(/^rgba?\(([^)]*)\)$/.exec(v)||[0,''])[1].split(',').map(Number);
    if(m.length>2&&!m.some(isNaN)){const [r,g,b]=m,L=lum(r,g,b),feu=r-b>118||(r>228&&g-b>42)||(L>228&&r-b<20);
      if(!feu){const A=ACC[PH],u=cl(L/200)*2,sat=(Math.max(r,g,b)-Math.min(r,g,b))/(Math.max(r,g,b)+1),t=[0,1,2].map(i=>u<1?lp(A.o[i],A.m[i],u):lp(A.m[i],A.s[i],u-1)),f=L/lum(t[0],t[1],t[2]),k=Math.min(.85,A.k*(1+1.5*cl(1-sat*1.9))),n=[r,g,b].map((x,i)=>Math.round(Math.min(255,lp(x,t[i]*f,k))));q='rgba('+n+','+(m[3]==null?1:m[3])+')'}}
    TN.set(v,q);return q}
  /* toile de cuisson : toute couleur posée passe par l'accord */
  const DF=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,'fillStyle'),DS=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,'strokeStyle');
  const teinte=x=>{Object.defineProperty(x,'fillStyle',{get:DF.get,set(v){DF.set.call(this,tn(v))}});Object.defineProperty(x,'strokeStyle',{get:DS.get,set(v){DS.set.call(this,tn(v))}});return x};
  const lg=(c,x0,y0,x1,y1,st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(s=>g.addColorStop(s[0],tn(s[1])));return g};
  const st=(c,d,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke(P(d))};
  /* pièce : ombre portée sur ce qui est dessous, ton de base, plans, matière, puis arête claire (haut gauche) et creux (bas droite) pris dans la forme */
  /* main du peintre : touches larges au pinceau sec posées dans la forme (claires vers la lumière, sombres à l'opposé, quelques-unes dans la teinte voisine), poils visibles en bout de touche */
  const hexa=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
  function peint(c,p,d,fill,F){if(typeof fill!=='string'||fill[0]!=='#')return;const b=LB.da.bornes(d),S=b[2]*b[3];if(S<240)return;const r=LB.da.rn(Math.round(Math.abs(b[0]*11+b[1]*5+S))%9871+3),q=hexa(fill),w0=Math.min(b[2],b[3]),ax=b[2]>b[3]*1.25?.12:b[3]>b[2]*1.25?1.45:.95,n=Math.min(20,Math.round(4+S/420)),ro=q[0]>q[2]*1.02;
    const ton=k=>k>0?q.map((v,i)=>Math.round(Math.min(255,v+(k*[62,46,50][i])))):q.map((v,i)=>Math.round(v*(1+k*[.62,.7,.45][i])));
    c.save();c.clip(p);c.lineCap='butt';for(let i=0;i<n;i++){const u=r(),v=r(),x=b[0]+u*b[2],y=b[1]+v*b[3],l=(u+v)/2,cote=l<.5?1:-1,k=r()<.16?0:cote*(.35+r()*.75)*(Math.abs(l-.5)*1.3+.45),L=w0*(.28+r()*.5),W=Math.max(2.4,Math.min(15,w0*(.14+r()*.16))),a=ax+(r()-.5)*.75,cx=Math.cos(a),cy=Math.sin(a),cb=(r()-.5)*L*.3;
      const col=k===0?(ro?[q[0]+34,q[1]+8,q[2]-6]:[q[0]+6,q[1]+8,q[2]+34]).map(z=>Math.max(0,Math.min(255,z))):ton(k),al=(k===0?.2:k>0?.2:.24)*(F||1)*(.6+r()*.6);
      const N=Math.max(3,Math.round(W/1.5));for(let j=0;j<N;j++){const o=(j/(N-1)-.5)*W,e0=r()*L*.22,e1=r()*L*.42;if(r()<.13)continue;const x0=x-cy*o-cx*(L/2-e0),y0=y+cx*o-cy*(L/2-e0),x1=x-cy*o+cx*(L/2-e1),y1=y+cx*o+cy*(L/2-e1);c.strokeStyle='rgba('+col.map(Math.round)+','+(al*(.3+r()*.22)).toFixed(3)+')';c.lineWidth=W/N*2.3;c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo((x0+x1)/2-cy*cb,(y0+y1)/2+cx*cb,x1,y1);c.stroke()}}
    c.restore()}
  /* modelé (référence : la Voix du C2) : un côté clair, un côté qui plonge dans l'ombre, une arête de lumière qui s'effile, un fil de contre-jour froid dans l'ombre.
     LUX = d'où vient la lumière dans le repère de la pièce (les bras et la main sont couchés dans le leur) */
  let LUX=[-.72,-.7];
  const RD=new Path2D('M-900 -900H900V900H-900Z'),lune=(c,p,x,y,col)=>{const q=new Path2D(RD);q.addPath(p,new DOMMatrix([1,0,0,1,x,y]));c.fillStyle=col;c.fill(q,'evenodd')};
  function modele(c,p,d,o,e){const b=LB.da.bornes(d),S=b[2]*b[3],A=ACC[PH],X=b[0]+b[2]/2,Y=b[1]+b[3]/2,r=(Math.abs(LUX[0])*b[2]+Math.abs(LUX[1])*b[3])/2,g0=(op,st)=>{c.globalCompositeOperation=op;const g=c.createLinearGradient(X+LUX[0]*r,Y+LUX[1]*r,X-LUX[0]*r,Y-LUX[1]*r);st.forEach(q=>g.addColorStop(q[0],q[1]));DF.set.call(c,g);c.fillRect(b[0]-4,b[1]-4,b[2]+8,b[3]+8);c.globalCompositeOperation='source-over'},f=S<240?.55:1,m=o.mo==null?1:o.mo;
    if(m>0){g0('multiply',[[0,'#fff'],[.34,'#fff'],[.68,teint2(A.nuit,.56*f*m)],[1,teint2(A.nuit,.98*f*m)]]);g0('soft-light',[[0,'rgba(255,236,220,'+.5*f*m+')'],[.4,'rgba(255,236,220,0)'],[1,'rgba(255,236,220,0)']])}
    if(o.creux!==0)lune(c,p,LUX[0]*e*1.5,LUX[1]*e*1.5,'rgba(8,0,20,.4)');
    if(S>900&&m>0)lune(c,p,LUX[0]*e*.62,LUX[1]*e*.62,A.contre);
    lune(c,p,-LUX[0]*e*.95,-LUX[1]*e*.95,o.ar||'rgba(255,190,160,.42)')}
  const teint2=(h,k)=>'rgb('+hexa(h).map(v=>Math.round(255+(v-255)*k))+')';
  function pc(c,d,fill,plans,o){o=o||{};const p=P(d);if(WX)d=wr(d);
    if(o.ao!==0){c.save();c.globalCompositeOperation='source-atop';c.shadowColor='rgba(6,0,16,.85)';c.shadowBlur=(o.ao||6)*K;c.shadowOffsetX=1.2*K;c.shadowOffsetY=2.4*K;c.fillStyle='rgba(8,0,18,.7)';c.fill(p);c.restore()}
    c.fillStyle=fill;c.fill(p);c.save();c.clip(p);
    (plans||[]).forEach(([q,col,f])=>{c.save();if(f)c.filter='blur('+f*K+'px)';c.fillStyle=col;c.fill(P(q));c.restore()});c.restore();
    if(o.mat!==0)LB.da.matiere(c,p,d,o.mat||MAT);peint(c,p,d,fill,o.pt||1.4);
    c.save();c.clip(p);const e=o.e||1.5;    modele(c,p,d,o,e);c.restore();return p}
  /* fêlure de braise : la fente commune (LB.fx.fente) deux fois, la croûte ouverte puis la braise au fond ; elle s'amincit et meurt. L : ses points ; part : 1 elle part d'un bord ou d'une autre fêlure, large au départ */
  function fendu(c,L,w,part){const sd=Math.round(Math.abs(L[0][0]*7+L[0][1]*3))%97+2,Q=LB.fx.casse(WX?L.map(p=>[WX(p[0]),p[1]]):L,8,2.4,sd),l=(i,u)=>w*(part?Math.pow(1-u,.55):Math.pow(Math.sin(Math.PI*(.05+.9*u)),.6))+.14;
    LB.fx.fente(c,Q,(i,u)=>l(i,u)*1.3,['#12030e','#4a1620','rgba(255,190,156,.2)'],sd,1);LB.fx.fente(c,Q,(i,u)=>l(i,u)*.66,['#c63d17','#ff8b35','#ffdc93'],sd,1)}
  const chemins=d=>d.split('M').filter(Boolean).map(q=>q.split('L').map(p=>p.trim().split(/[ ,]+/).map(Number)));
  /* le signe de forge de ses armes (boule, marteau, pointe de queue) : gravé d'un trait égal, ce n'est pas une fêlure */
  function signe(c,d,w){c.save();c.translate(.7,.9);st(c,d,'rgba(8,0,14,.8)',w*2.1);c.restore();c.save();c.shadowColor='#ff4a12';c.shadowBlur=7*K;st(c,d,'#d9481a',w*1.15);c.restore();st(c,d,'#ff8b35',w*.72);st(c,d,'#ffdc93',w*.3)}
  /* feuL : sur un calque vide ; feu : dans une pièce, jamais au-delà de son bord */
  const feuL=(c,d,w)=>{const N=[];for(const L of chemins(d)){fendu(c,L,w*.74,N.some(p=>p[0]===L[0][0]&&p[1]===L[0][1]));N.push(...L)}},
    feu=(c,d,w)=>{c.save();c.globalCompositeOperation='source-atop';feuL(c,d,w);c.restore()};
  const rivet=(c,x,y,r)=>{c.fillStyle='rgba(8,0,18,.7)';c.beginPath();c.arc(x+.5,y+.7,r*1.25,0,TAU);c.fill();c.fillStyle='#8d7086';c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.fillStyle='#ecc9b4';c.beginPath();c.arc(x-r*.3,y-r*.35,r*.42,0,TAU);c.fill()};
  const fer=(c,d,T,plans,o)=>pc(c,d,T[1],plans,Object.assign({pt:1,ar:'rgba(255,214,190,.5)',mat:{lum:'rgba(200,170,190,.10)',omb:'rgba(8,2,26,.15)',froid:'rgba(120,120,200,.12)',acc:'rgba(255,226,200,.16)'}},o||{}));

  /* cuir : épais, tanné à la suie, bord usé plus clair ; coutures, lanières, une boucle ou deux */
  const CU={n:['#260e18','#5a2826','#8c4636','#c88058'],f:['#1c0a16','#411e22','#66342c','#935a44']};
  const cuir=(c,d,T,plans,o)=>pc(c,d,T[1],plans,Object.assign({pt:1.7,e:1.2,ar:'rgba(255,206,160,.4)',mat:{lum:'rgba(236,170,110,.12)',omb:'rgba(8,2,18,.17)',froid:'rgba(110,90,170,.10)',acc:'rgba(255,212,160,.14)'}},o||{}));
  const couture=(c,d,w)=>{c.save();c.setLineDash([3.4,2.8]);c.translate(.5,.8);st(c,d,'rgba(8,0,14,.75)',(w||1)*1.5);c.translate(-.5,-.8);st(c,d,'rgba(226,176,128,.8)',w||1);c.restore()};
  const pli=(c,d,w)=>{st(c,d,'rgba(8,0,14,.42)',w||1.4);c.save();c.translate(-.8,-1);st(c,d,'rgba(255,200,150,.16)',(w||1.4)*.6);c.restore()};
  const boucle=(c,x,y,a,k)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(k||1,k||1);const d='M-4.4 -4.6H4.4V4.6H-4.4Z';c.save();c.translate(.8,1.2);st(c,d,'rgba(8,0,14,.7)',2.4);c.restore();st(c,d,'#8d7086',1.9);st(c,'M-4.4 4V-4.6H4','#ecc9b4',.8);st(c,'M-4 0H3.4','#a08698',1.3);c.restore()};

  /* ---- jambes : repères locaux, y vers le bas (hanche -> genou -> cheville), l'avant vers -x ---- */
  const LT=53,LS=44;
  function cuisse(c,T){
    pc(c,'M-22 -16C-33 -4 -37 18 -30 36C-26 48 -22 62 -8 67C6 71 18 64 20 52C27 36 32 10 27 -12C16 -28 -10 -30 -22 -16Z',T[1],[
      ['M-22 -20C-40 0 -38 30 -24 54C-16 44 -10 30 -8 12C-7 -4 -12 -18 -22 -20Z',T[2]],['M-24 -14C-36 4 -34 26 -26 40C-24 24 -24 4 -16 -12Z',T[3]],
      ['M10 -26C4 0 6 34 0 70L34 70V-26Z',T[0]],['M-4 -24C4 -4 6 22 0 50C6 40 14 18 12 -22Z','rgba(255,150,130,.07)']],{ao:9});
    st(c,'M-8 -14C-4 6 -6 30 -13 48M11 -16C13 4 11 28 5 50','rgba(8,0,18,.55)',2);st(c,'M-9.6 -12C-5.6 8 -7.6 30 -14.4 46','rgba(255,170,140,.16)',1);feu(c,'M-22 -2L-14 10L-22 21L-15 33M-14 10L-4 14',1.8,1)}
  function tibia(c,T,F){
    pc(c,'M-15 -9C-19 6 -18 20 -14 32C-12 38 -14 42 -13 48C-11 60 11 60 13 48C14 43 12 40 13 36C24 26 27 6 17 -9C9 -18 -8 -18 -15 -9Z',T[1],[['M6 -14C2 8 4 30 2 58L30 58V-14Z',T[0]],['M8 -10C20 0 20 22 11 34C12 20 12 4 8 -10Z',T[2]]],{ao:7});
    /* jambière de fer, arête au milieu */
    fer(c,'M-20 -6L-6 -11L6 -5L5 18L0 33L-9 38L-17 31L-19 14Z',F,[['M-20 -6L-6 -11L-8 38L-17 31L-19 14Z',F[2]],['M-20 -6L-14 -8.4L-14 34L-17 31L-19 14Z',F[3]]],{ao:5});
    st(c,'M-7 -10L-7.6 37','rgba(255,220,196,.4)',1);st(c,'M-19 11Q-7 17 5.4 10','rgba(8,0,18,.6)',1.8);[[-15,4],[1.4,3]].forEach(q=>rivet(c,q[0],q[1],1.5))}
  /* blessures laissées par les rages, gardées jusqu'à la fin : quatre crans (CR, plus bas), un par rage ; o.bl : g puis s en phase I, b puis t en phase II.
     BASE : n cran déjà atteint en entrant dans la phase ; s lanière du front partie, t cuirs des hanches arrachés (pièces repeintes). */
  const BASE={1:{n:0},2:{n:2,s:1},3:{n:4,s:1,t:1}};let BLF=null;
  const CAS=()=>BLF||BASE[PH]||BASE[1];
  function genou(c,T,F){
    fer(c,'M-20 -8C-15 -18 3 -19 12 -9L14 6C8 15 -9 17 -17 9Z',F,[['M-20 -8C-15 -18 -3 -17 0 -12L-5 13L-17 9Z',F[2]]],{ao:7});
    pc(c,'M-15 -7L-31 -15Q-39 -17 -46 -15Q-38 -8 -30 1L-15 7Z',CO[1],[['M-15 -7L-31 -15L-46 -15L-31 -8L-15 -2Z',CO[2]],['M-15 2L-32 -4L-46 -15L-30 1L-15 7Z',CO[0]]],{ao:4,mat:0});
    st(c,'M-15 -9Q-11 0 -14 9','rgba(8,0,18,.65)',2);rivet(c,3,-8,1.7);rivet(c,5,5,1.7)}
  function pied(c,T,F){   /* cheville en (0,0), semelle à y = 30 */
    pc(c,'M-13 -2C-12 -17 11 -17 13 -3C15 1 18 1 21 4C30 11 34 21 31 30L-43 30C-43 24 -39 19 -31 14C-21 8 -15 4 -13 -2Z',T[1],[['M-13 -12C-15 -2 -21 7 -31 14L-43 24L-16 21C-8 12 -3 0 -3 -12Z',T[2]],['M8 -12C10 4 14 18 13 30L36 30V-12Z',T[0]],['M-14 -8C-17 2 -23 9 -33 15L-24 15C-16 9 -11 0 -10 -10Z',T[3]]],{ao:8});
    /* étrier de cuir : la bande passe sur le cou-de-pied */
    {const U=T===TP.f?CU.f:CU.n;cuir(c,'M-13 1C-4 8 10 10 22 7C25 9 27 12 28 15C14 19 -6 17 -20 9Z',U,[['M8 0H32V22H6Z',U[0]]],{ao:4,e:1})}
    /* talon griffu */
    pc(c,'M25 13Q36 15 42 30L29 30Q29 21 22 18Z',CO[1],[['M25 13Q36 15 42 30L37 30Q32 20 24 16Z',CO[2]]],{ao:3,mat:0,e:1});
    /* trois orteils : phalange bombée et griffe */
    [[4,19,.94],[-15,18,1.05],[-33,18.5,.88]].forEach(([x,y,k],i)=>{const X=q=>(x+q*k).toFixed(1),Y=q=>(30-(30-y)*0+(q-30)*k).toFixed(1);
      pc(c,`M${X(9)} ${Y(30)}C${X(11)} ${Y(20)} ${X(5)} ${Y(12)} ${X(-2)} ${Y(12)}C${X(-11)} ${Y(12)} ${X(-15)} ${Y(20)} ${X(-15)} ${Y(30)}Z`,i?T[2]:T[1],[[`M${X(-15)} ${Y(30)}C${X(-15)} ${Y(20)} ${X(-11)} ${Y(12)} ${X(-2)} ${Y(12)}C${X(-7)} ${Y(17)} ${X(-9)} ${Y(23)} ${X(-9)} ${Y(30)}Z`,T[3]],[`M${X(3)} ${Y(10)}L${X(4)} ${Y(30)}L${X(14)} ${Y(30)}V${Y(10)}Z`,T[0]]],{ao:4,e:1.1});
      pc(c,`M${X(-6)} ${Y(19)}C${X(-14)} ${Y(18)} ${X(-21)} ${Y(23)} ${X(-24)} ${Y(30.4)}L${X(-8)} ${Y(30.4)}C${X(-4)} ${Y(27)} ${X(-3)} ${Y(22)} ${X(-6)} ${Y(19)}Z`,CO[1],[[`M${X(-6)} ${Y(19)}C${X(-14)} ${Y(18)} ${X(-21)} ${Y(23)} ${X(-24)} ${Y(30.4)}L${X(-19)} ${Y(28)}C${X(-16)} ${Y(23)} ${X(-10)} ${Y(21.4)} ${X(-5)} ${Y(22)}Z`,CO[3]]],{ao:3,mat:0,e:.8})});
  }
  /* le dessous du pied : voûte sombre, coussinets sous le talon, la paume et chaque orteil ; caché quand il est posé, il descend quand le pied quitte le sol (plante) */
  function semelle(c,T){
    pc(c,'M-52 27C-51 34 -44 37 -36 36C-26 41 -8 41 6 39C16 37 22 39 30 39C38 38 42 33 41 27Z',T[0],[['M-52 27C-51 32 -44 33 -30 32C-6 35 20 32 41 27Z',T[1]]],{ao:4,e:1.1});
    [['M17 29C16 38 23 42 31 41C38 40 41 34 39 28C33 26 22 26 17 29Z','M19 30C24 33 33 33 38 30C33 27 24 27 19 30Z'],['M-24 32C-24 39 -14 43 -4 42C6 42 13 38 12 32C2 29 -14 29 -24 32Z','M-22 33C-14 36 2 36 10 33C2 30 -14 30 -22 33Z'],
     ['M-49 28C-50 35 -44 39 -38 38C-32 37 -31 32 -32 28Z','M-48 29C-44 32 -36 32 -33 29Z'],['M-32 28C-33 36 -26 40 -19 39C-12 38 -11 32 -12 28Z','M-31 29C-26 32 -17 32 -13 29Z'],['M-11 28C-12 35 -6 39 1 38C8 37 9 32 8 28Z','M-10 29C-5 32 3 32 7 29Z']].forEach(([d,l],i)=>pc(c,d,T[1],[[l,T[2]]],{ao:3,e:.9,mat:i<2?1:0}));
    st(c,'M-20 38C-12 40 0 40 8 37M21 37C26 39 33 38 36 35','rgba(8,0,18,.45)',1.1)}
  /* ce que le pied montre de son dessous, de 0 posé à 1 en l'air : p = [x, y, angle] de la cheville, f = 1 le lointain */
  const plante=(p,f)=>{const h=(f?-35.5:-25)-p[1];return PH===2?1:cl(Math.max((h-3)/16,(-h-12)/16,(Math.abs(p[2]||0)-.12)/.3))},
    plantes=(c,f,x,y,a,k,s)=>{if(s<.03||!SP.sem)return;c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);c.translate(0,27);c.scale(1,s);c.translate(0,-27);img(c,SP.sem[f]);c.restore()};
  /* cheville bandée : lanières croisées, nouées dehors ; le tibia et le pied tournent dessous sans montrer de raccord */
  function cheville(c,f){const T=f?CU.f:CU.n;
    cuir(c,'M8 5C14 7 18 11 20 18L15.6 16.6L13.6 21C12 15 8 12 3 10Z',T,[],{ao:3,e:.9});
    cuir(c,'M-12 -16Q0 -12 11.6 -16C15 -14 15.6 -8 15.4 -2C16 4 16 8 13 11Q0 17 -13 11C-17 8 -16.6 3 -16 -2C-16 -8 -15.4 -14 -12 -16Z',T,[['M-20 -20H-5V20H-22Z',T[2]],['M6 -20H22V20H8Z',T[0]]],{ao:5});
    [['M-15.6 -4C-6 1 7 6 15 9.6L15.6 3C8 -1 -4 -6 -14.8 -11Z',2],['M-15.6 9C-7 7 7 -1 14.8 -7L14.6 -13C7 -7 -6 0 -16 2.6Z',1]].forEach(([d,i])=>cuir(c,d,[T[0],T[i],T[2],T[3]],[],{ao:3,e:1}));
    couture(c,'M-11.6 -13.6Q0 -9.8 11 -13.6',.7);st(c,'M6 3C9 .4 12 3 9.6 6C7 8 4.6 6 6 3',T[3],1.9);st(c,'M6 3C9 .4 12 3 9.6 6','rgba(255,214,170,.5)',.6)}
  /* ---- bassin et tassettes ---- */
  function hanches(c){pc(c,'M-44 -136Q-2 -150 44 -132C50 -120 46 -108 34 -102L6 -96L-12 -96L-36 -103C-46 -110 -50 -122 -44 -136Z',TP.n[0],[['M-44 -136Q-20 -146 0 -144L-6 -90L-38 -98Z',TP.n[1]]],{ao:0})}
  function bassin(c){const T=CU.n;
    /* ceinture large, bourrelet en haut */
    cuir(c,'M-50 -138Q-2 -155 50 -134C51 -126 50 -118 48 -112Q0 -130 -48 -116C-51 -123 -51 -131 -50 -138Z',T,[['M-50 -138Q-28 -148 -10 -149L-12 -120L-48 -114Z',T[2]],['M16 -150L54 -136L50 -108L12 -126Z',T[0]]],{ao:7});
    cuir(c,'M-50 -138Q-2 -155 50 -134L49.4 -128.6Q-2 -149 -50.4 -132Z',[T[0],T[2],T[2],T[3]],[['M16 -150L54 -136V-124L14 -142Z',T[1]]],{ao:3,e:1});
    couture(c,'M-47 -119.4Q0 -133.4 46.6 -115.6',.9);pli(c,'M-36 -131L-33 -121M31 -137L33 -122M39 -132L39 -120',1.4);
    [27,20].forEach((x,i)=>{c.fillStyle='rgba(8,0,14,.8)';c.beginPath();c.ellipse(x,-131.6-i*1.6,1.5,1.9,0,0,TAU);c.fill()});
    /* boucle : tête de bélier de forge, braise au centre */
    fer(c,'M-19 -140L-6 -145.6L6 -139L4.6 -122L-6 -112L-16.6 -123Z',FE.n,[['M-19 -140L-6 -145.6L-7 -112L-16.6 -123Z',FE.n[2]]],{ao:6});c.save();c.shadowColor='#ff5a1f';c.shadowBlur=6*K;c.fillStyle='#e9641f';c.fill(P('M-7 -138L0 -129L-7 -118L-14 -129Z'));c.restore();c.fillStyle='#ffc777';c.fill(P('M-7.5 -134.6L-3.6 -129L-7.5 -123L-11 -129Z'))}
  /* tassette : pan de cuir en deux épaisseurs, bord usé, charnière en (0,0) */
  function tassetteB(c,w,T,m){const a=w/2,N=['#16080f','#2c121a'];
    cuir(c,`M${-a} -4Q0 1 ${a} -4L${a*1.02} 7L${a*.62} 5L${a*.5} 13L${a*.16} 8L${-a*.08*m} 17L${-a*.36} 7L${-a*.6} 11L${-a*.72} 5L${-a*1.02} 9Z`,T,[[`M${-a*1.1} 4L${a*1.1} 3V20H${-a*1.1}Z`,N[1]]],{ao:4});
    st(c,`M${a*1.02} 7L${a*.62} 5L${a*.5} 13L${a*.16} 8L${-a*.08*m} 17L${-a*.36} 7L${-a*.6} 11L${-a*.72} 5L${-a*1.02} 9`,'#120509',2);st(c,`M${a*.62} 4L${a*.5} 12L${a*.16} 7L${-a*.08*m} 15.6L${-a*.36} 6`,'rgba(214,134,88,.8)',.9);
    /* fil de couture qui pend */
    st(c,`M${a*.3} 8C${a*.36} 16 ${a*.1} 20 ${a*.24} 28`,'rgba(226,176,128,.85)',.9);c.fillStyle='#0c0212';for(const x of[-.55,.2,.7]){c.beginPath();c.arc(a*x,.6,1.3,0,TAU);c.fill()}}
  function tassette(c,w,h,T,m){if(CAS().t)return tassetteB(c,w,T,m);const a=w/2,q=(x,y)=>(x*a).toFixed(1)+' '+(y*h).toFixed(1);
    cuir(c,`M${q(-.86,.1)}L${q(.9,.1)}C${q(1.06,.4)} ${q(1.1,.66)} ${q(1,.86)}L${q(.66,.94)}L${q(.4,.88)}L${q(.1*m,1.06)}L${q(-.3,.94)}L${q(-.62,1)}L${q(-1,.84)}C${q(-1.08,.6)} ${q(-1,.3)} ${q(-.86,.1)}Z`,[T[0],T[0],T[1],T[2]],[],{ao:6,e:1.2});
    cuir(c,`M${-a} -4Q0 1 ${a} -4C${q(1.04,.2)} ${q(1.12,.44)} ${q(1,.66)}Q${q(.5,.8)} ${q(.05*m,.84)}Q${q(-.5,.8)} ${q(-1.04,.66)}C${q(-1.1,.44)} ${q(-1.04,.2)} ${-a} -4Z`,T,[[`M${-a*1.2} -5L${q(-.2,-.05)}L${q(-.1,.9)}L${q(-1.2,.8)}Z`,T[2]],[`M${q(.45,-.1)}L${q(1.3,-.1)}V${h}L${q(.4,.9)}Z`,T[0]]],{ao:4});
    couture(c,`M${q(-.86,.08)}C${q(-.94,.3)} ${q(-.94,.44)} ${q(-.86,.58)}Q${q(-.4,.71)} ${q(.05*m,.74)}Q${q(.46,.7)} ${q(.84,.58)}C${q(.92,.44)} ${q(.9,.3)} ${q(.84,.08)}`,.9);
    pli(c,`M${q(-.4,.12)}Q${q(-.5,.34)} ${q(-.36,.56)}M${q(.3,.1)}Q${q(.44,.3)} ${q(.34,.5)}`,1.5)}
  function pagne(c){   /* bande de cuir brûlé au milieu, bord rongé */
    pc(c,'M-13 -4L12 -4C14 10 15 24 12 40L7 34L3 47L-3 36L-8 50L-11 38L-15 42C-17 26 -15 10 -13 -4Z','#4a1a2a',[['M-13 -4L-4 -4C-6 14 -7 30 -8 50L-11 38L-15 42C-17 26 -15 10 -13 -4Z','#6d2b34'],['M5 -4L16 -4V44L4 40Z','rgba(8,0,18,.35)']],{ao:6,e:1.1});
    st(c,'M-6 2C-8 16 -9 26 -10 36M1 2C1 14 0 26 0 34M7 2C9 14 9 24 8 32','rgba(8,0,18,.4)',1.3);feu(c,'M12 40L7 34L3 47L-3 36L-8 50L-11 38L-15 42',.9,.8)}
  /* ---- buste ---- */
  function ventre(c){const T=TP.n;
    pc(c,'M-60 -186C-54 -166 -50 -150 -46 -134C-40 -122 38 -118 46 -130C48 -146 58 -164 72 -186Z',T[1],[['M24 -190C18 -164 20 -140 14 -118L60 -118L80 -190Z',T[0]],['M-60 -186L-50 -186C-46 -164 -42 -146 -40 -126L-48 -130Z',T[3]]],{ao:0});
    [['M-55 -180Q-41 -186 -25 -181L-24 -164Q-38 -170 -49 -162Z',1],['M-20 -181Q0 -186 22 -178L19 -161Q0 -168 -19 -164Z',0],['M-47 -159Q-37 -165 -24 -160L-23 -145Q-33 -150 -42 -143Z',1],['M-19 -160Q-1 -165 17 -157L14 -142Q-2 -148 -18 -145Z',0]].forEach(([d,k])=>pc(c,d,k?T[2]:'#4c2546',[[d.split('L')[0]+'L-20 -176Z',k?'rgba(255,180,150,.13)':'rgba(255,180,150,.07)']],{ao:4,e:1.2}));
    pc(c,'M28 -182Q46 -184 62 -178L50 -158Q38 -164 25 -162Z',T[1],[],{ao:4,e:1.1});pc(c,'M24 -158Q36 -162 48 -154L43 -138Q32 -144 21 -142Z',T[1],[],{ao:4,e:1.1})}
  const S_B='M-68 -240C-85 -234 -90 -212 -83 -194C-77 -178 -66 -166 -50 -163C-30 -158 34 -156 58 -164C76 -171 90 -188 93 -206C96 -226 90 -240 75 -246L32 -259L-24 -256Z';
  function poitrine(c){const T=TP.n;
    pc(c,S_B,T[1],[['M24 -262L78 -248C98 -238 96 -212 88 -192C78 -174 64 -162 48 -160L20 -160L32 -200Z',T[0]],['M-68 -240L-30 -258L30 -262L24 -246L-40 -240L-80 -222Z',T[2]]],{ao:0});
    /* deux pectoraux de basalte, l'un plus large (de trois quarts) */
    pc(c,'M-72 -231C-60 -243 -40 -242 -29 -235L-25 -204C-28 -187 -46 -178 -62 -181C-76 -186 -84 -202 -81 -215Z',T[2],[['M-72 -231C-60 -243 -44 -242 -36 -238L-52 -206L-82 -206Z',T[3]],['M-82 -200C-66 -190 -42 -190 -25 -208L-25 -176L-70 -172Z',T[1]]],{ao:7,e:2});
    pc(c,'M-19 -236C0 -245 30 -244 46 -234C58 -222 58 -204 47 -190C32 -178 4 -178 -11 -187C-18 -196 -20 -216 -19 -236Z',T[2],[['M12 -246L62 -240V-176L6 -176C24 -190 30 -214 12 -246Z',T[1]],['M-19 -236C-6 -243 8 -244 18 -242L-4 -214L-19 -210Z','#743c56'],['M36 -242L64 -240V-176L30 -178C46 -196 48 -220 36 -242Z',T[0]]],{ao:7,e:2});
    /* flanc : dentelés */
    [[62,-206,1],[60,-191,.9],[54,-177,.8]].forEach(([x,y,k])=>pc(c,`M${x-8*k} ${y+4}L${x+16*k} ${y-8}L${x+23*k} ${y-3}L${x+9*k} ${y+9}Z`,T[1],[],{ao:3,e:1,mat:0}));
    /* éraflures */
    st(c,'M-66 -222L-52 -214M-61 -227L-49 -221M10 -199L27 -207','rgba(8,0,18,.55)',1.5);st(c,'M-66 -220.6L-52 -212.6M10 -197.6L27 -205.6','rgba(255,190,160,.25)',.8)}
  /* le foyer : la poitrine fendue, la braise au fond (calque à part, son éclat respire) */
  function foyer(c){c.save();c.fillStyle='rgba(8,0,14,.85)';c.fill(P('M-26 -245L-34 -228L-25 -216L-37 -200L-25 -186L-31 -172L-20 -158L-16 -172L-22 -186L-13 -200L-12 -216L-22 -228Z'));c.restore();
    c.save();c.shadowColor='#ff4a12';c.shadowBlur=9*K;c.fillStyle='#c63d17';c.fill(P('M-26 -241L-32 -228L-23 -216L-34 -200L-23 -186L-28 -172L-20 -161L-18 -172L-23 -186L-15.4 -200L-14.4 -215L-24 -228Z'));c.restore();
    c.fillStyle='#ff8b35';c.fill(P('M-26 -236L-30 -228L-21 -215L-31 -200L-21.6 -186L-26 -173L-21 -165L-20 -173L-24 -186L-18 -200L-17 -214L-26 -227Z'));c.fillStyle='#ffe2a0';c.fill(P('M-19.4 -210L-27 -200L-23 -190L-20 -200Z'));
    feu(c,'M-31 -228L-46 -219L-54 -207L-68 -205M-15 -216L-1 -221L8 -212L22 -215M-32 -200L-42 -192M-14 -200L-4 -194',1.9,1)}
  function cou(c){const T=TP.f;pc(c,'M-62 -243C-46 -252 -8 -258 14 -250L20 -222C2 -206 -34 -204 -50 -212Z',T[1],[['M-14 -256L18 -252V-210L-14 -206Z',T[0]],['M-62 -243L-40 -248L-34 -210L-50 -212Z',T[2]]],{ao:12});st(c,'M-40 -244C-36 -230 -36 -220 -38 -212M-8 -248C-4 -234 -4 -222 -8 -210','rgba(8,0,18,.6)',2)}
  /* ---- épaulières : deux enclumes ---- */
  /* l'acier ne se fend pas comme la pierre : il casse. L : le contour du trou ; on voit la tranche du métal, claire en bas, dans l'ombre en haut, et la braise du corps au fond */
  function casseFer(c,L){const p=L.map(q=>[WX?WX(q[0]):q[0],q[1]]),tr=(x,y)=>{p.forEach((q,i)=>i?c.lineTo(q[0]+x,q[1]+y):c.moveTo(q[0]+x,q[1]+y));c.closePath()},bord=(x,y,col)=>{c.beginPath();c.rect(-400,-500,800,800);tr(x,y);c.fillStyle=col;c.fill('evenodd')};
    c.save();c.globalCompositeOperation='source-atop';c.beginPath();tr(.5,1.5);c.fillStyle='rgba(255,226,206,.5)';c.fill();c.beginPath();tr(0,0);c.fillStyle='#150712';c.fill();c.clip();
    const m=[0,1].map(k=>p.reduce((s,q)=>s+q[k],0)/p.length),fond=(k,col)=>{c.beginPath();p.forEach((q,i)=>{const x=m[0]+(q[0]-m[0])*k,y=m[1]+(q[1]-m[1])*(k+.12)+.8;i?c.lineTo(x,y):c.moveTo(x,y)});c.closePath();c.fillStyle=col;c.fill()};
    fond(.7,'#3f1016');fond(.5,'#8e2a1a');fond(.26,'#e0692c');
    bord(-1.3,-2,'#5a3a50');bord(-.6,-1,'#b48f9c');c.restore();
    /* les lèvres de tôle repliées vers nous : une sur deux côtés, chacune à sa taille, avec son ombre et son pli */
    const n=p.length,q=LB.da.rn(Math.abs(Math.round(p[0][0]*3+p[0][1]))+n);c.save();c.globalCompositeOperation='source-atop';for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<5.5)continue;let u=(b[1]-a[1])/l,v=-(b[0]-a[0])/l;const M=[(a[0]+b[0])/2,(a[1]+b[1])/2];if((M[0]-m[0])*u+(M[1]-m[1])*v<0){u=-u;v=-v}const h=l*(.34+.4*q()),w=.3+.4*q(),T=[a[0]+(b[0]-a[0])*w+u*h,a[1]+(b[1]-a[1])*w+v*h],tri=(P,col)=>{c.beginPath();P.forEach((z,j)=>j?c.lineTo(z[0],z[1]):c.moveTo(z[0],z[1]));c.closePath();c.fillStyle=col;c.fill()};
      tri([[a[0],a[1]],[b[0]+.8,b[1]+1.6],[T[0]+1.4,T[1]+2.6]],'rgba(8,0,18,.55)');tri([a,b,T],v>0?'#c7aab2':u<0?'#8f7288':'#5f4459');tri([[lp(a[0],b[0],.5),lp(a[1],b[1],.5)],b,T],v>0?'#a4848f':'#4a3247')}c.restore()}
  const BRI=[[79,-216],[74,-223],[76,-229],[67,-233],[70,-239.5],[63,-249],[75,-243.5],[78.5,-236],[88,-232],[86,-226],[93,-219],[85,-221]];
  function paulR(c){const F=FE.n;
    fer(c,'M50 -230L54 -206C66 -195 104 -194 120 -204L128 -230Z',F,[['M50 -230L78 -230L74 -196L54 -206Z',F[2]],['M96 -232H130V-192H92Z','rgba(8,0,18,.38)']],{ao:12});
    st(c,'M52 -213Q86 -200 122 -212','rgba(8,0,18,.6)',1.8);st(c,'M52.6 -211.4Q86 -198.4 121 -210.4','rgba(255,214,190,.3)',.9);
    fer(c,'M38 -257L121 -266C139 -267 153 -257 166 -244C146 -243 134 -240 124 -230C112 -224 64 -222 46 -228C40 -236 37 -246 38 -257Z',F,[['M38 -257L121 -266C136 -267 147 -260 156 -252L120 -254L38 -244Z',F[3]],['M38 -244L120 -254L156 -252L166 -244C146 -243 134 -240 124 -230L46 -228Z',F[2]],['M70 -230L74 -248L166 -246L124 -228Z','rgba(8,0,18,.22)']],{ao:12,e:2});
    st(c,'M39 -244.6L120 -254.4L155 -251.6','rgba(255,226,206,.6)',1);[[50,-251],[82,-254.4],[114,-258]].forEach(q=>rivet(c,q[0],q[1],2.4));
    st(c,'M92 -264L96 -257L91 -251M134 -263L131 -257','rgba(8,0,18,.6)',1.3);casseFer(c,BRI)}
  function paulL(c){const F=FE.f;
    fer(c,'M-108 -232L-104 -206C-94 -198 -66 -198 -56 -206L-52 -232Z',F,[['M-108 -232L-88 -232L-86 -200L-104 -206Z',F[2]],['M-74 -234H-50V-198H-76Z','rgba(8,0,18,.38)']],{ao:10});
    fer(c,'M-42 -252L-96 -255C-111 -254 -124 -245 -139 -232C-121 -231 -110 -229 -102 -221C-90 -217 -62 -217 -48 -222C-43 -232 -41 -242 -42 -252Z',F,[['M-42 -252L-96 -255C-109 -254 -119 -248 -130 -239L-95 -243L-42 -241Z',F[3]],['M-42 -241L-95 -243L-130 -239L-139 -232C-121 -231 -110 -229 -102 -221L-48 -222Z',F[2]]],{ao:10,e:1.8});
    st(c,'M-43 -241.6L-95 -243.6L-129 -239.4','rgba(255,226,206,.45)',1);[[-52,-246.6],[-80,-248.6]].forEach(q=>rivet(c,q[0],q[1],2.1))}
  /* ---- cornes : bagues le long d'une courbe, chacune avec son plan clair et son creux ---- */
  function corne(c,A,w0,n,casse){const f=u=>{const v=1-u;return[0,1].map(k=>v*v*v*A[0][k]+3*v*v*u*A[1][k]+3*v*u*u*A[2][k]+u*u*u*A[3][k])},N=u=>{const a=f(Math.max(0,u-.02)),b=f(Math.min(1,u+.02)),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[-(b[1]-a[1])/l,(b[0]-a[0])/l]},w=u=>w0*Math.pow(1-u,.72)*(1-.06*u)+.4;
    const E=(u,k)=>{const p=f(u),q=N(u),r=w(u);return[p[0]+q[0]*r*k,p[1]+q[1]*r*k]},fx=p=>p[0].toFixed(1)+' '+p[1].toFixed(1),um=casse||1;
    let d='M'+fx(E(0,-1));for(let i=1;i<=14;i++)d+='L'+fx(E(um*i/14,-1));if(casse){d+='L'+fx(E(um-.07,-.3))+'L'+fx(E(um+.05,.2))}for(let i=14;i>=0;i--)d+='L'+fx(E(um*i/14,1));d+='Z';
    const g=lg(c,A[0][0],A[0][1],A[3][0],A[3][1],[[0,'#33182f'],[.4,'#5e3547'],[.75,'#a07a78'],[1,'#e6cbb2']]);pc(c,d,g,[],{ao:8,mat:0,e:1.8,ar:'rgba(255,226,196,.55)'});
    c.save();c.clip(P(d));   /* face à l'ombre */
    let q='M'+fx(E(0,.15));for(let i=1;i<=14;i++)q+='L'+fx(E(i/14,.15));for(let i=14;i>=0;i--)q+='L'+fx(E(i/14,1.3));c.fillStyle='rgba(18,2,24,.38)';c.fill(P(q+'Z'));
    for(let i=1;i<n;i++){const u=Math.pow(i/n,.92)*.9;if(u>um)break;const a=E(u,-1.1),b=E(u,1.1),m=f(Math.min(1,u+.05));st(c,'M'+fx(a)+'Q'+fx(m)+' '+fx(b),'rgba(12,0,18,.62)',2.1*(1-u*.5));c.save();c.translate(.6,-1.5);st(c,'M'+fx(a)+'Q'+fx(m)+' '+fx(b),'rgba(255,222,194,.3)',1);c.restore()}
    c.restore();if(casse){const a=f(um),b=f(um-.14),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;arrache(c,[E(um,-1),E(um-.07,-.3),E(um+.05,.2),E(um-.01,1)],[(b[0]-a[0])/l,(b[1]-a[1])/l])}}
  const COR_P=[[-13,-256],[22,-262],[58,-272],[50,-326]],COR_L=[[-60,-256],[-84,-262],[-106,-276],[-86,-318]];
  /* ---- tête ---- */
  const S_T='M-12 -269L-50 -274C-66 -272 -76 -262 -78 -248L-80 -236L-74 -226L-73 -214C-70 -206 -64 -202 -55 -201L-36 -199C-25 -202 -15 -211 -8 -223L1 -243C3 -258 -2 -266 -12 -269Z';
  const YG='M-76 -242L-60 -231.6L-63.6 -229L-73.6 -234.6Z',YP='M-52 -229.6L-27 -247L-31.4 -236L-45 -227.4Z';
  const CROCS=['M-72 -213L-69 -205L-67 -215Z','M-65.6 -216L-61 -214L-64.6 -201.6Z','M-59.6 -214L-57.4 -209L-55 -212Z','M-51 -214L-48 -208.6L-46 -216Z','M-41 -217L-35 -216L-37 -202Z','M-32 -215.4L-29 -210L-27 -211Z'];
  /* la gueule ouverte de j : la même gorge que fermée, étirée jusqu'à la mâchoire, sans marche ; les crocs passent devant. L : son contour ; n : premier croc encore là ; h : force du feu ; w : largeur dans la vue */
  function gorge(c,L,bas,n,h,w,noir){const g=c.createLinearGradient(0,-214,0,bas);if(noir)[[0,'#1c0610'],[.4,'#3c0d12'],[.66,'#8e2414'],[.88,'#d9602a'],[1,'#f0923c']].forEach(([s,k])=>g.addColorStop(s,k));else{g.addColorStop(0,'#5a120e');g.addColorStop(.42,'#a92c12');g.addColorStop(.74,h<.5?'#b8431c':'#f07a28');g.addColorStop(1,h<.5?'#d9702a':'#ffc566')}const W=w||(x=>x);c.fillStyle=g;c.beginPath();L.forEach((p,i)=>i?c.lineTo(W(p[0]),p[1]):c.moveTo(W(p[0]),p[1]));c.closePath();c.fill();
    CROCS.slice(n||0).forEach(d=>chemins(d.replace('Z','')).forEach(q=>{c.beginPath();q.forEach((p,i)=>i?c.lineTo(W(p[0]),p[1]):c.moveTo(W(p[0]),p[1]));c.closePath();c.fillStyle='#f0dcc0';c.fill()}))}
  const OUV=(j,k)=>[[-74,-206],[-64,-211],[-55,-207],[-44,-211],[-24,-208],[-23,-196+j*.75],[-48,-194+j*.9],[-74,-194+j*(k||1.1)]];
  function tete(c,brise){const T=TP.n;
    if(!SANSC)corne(c,COR_P,17.5,8,brise?.3:0);
    pc(c,S_T,T[1],[['M-22 -272L4 -250L-6 -218L-36 -198L-30 -238Z',T[0]],['M-50 -274C-66 -272 -76 -262 -78 -248L-80 -236L-74 -226L-73 -214L-60 -202L-50 -230L-46 -262Z',T[2]]],{ao:12,e:2});
    /* pommette et joue */
    pc(c,'M-34 -232L-12 -240L-4 -236C-8 -222 -17 -210 -27 -204L-36 -212Z',T[2],[['M-18 -240L0 -238L-24 -202L-30 -208Z',T[1]]],{ao:4,e:1.3});
    pc(c,'M-78 -232L-66 -226L-64 -212L-72 -212L-75 -224Z',T[3],[],{ao:3,e:1.1,mat:0});
    /* orbites creuses, yeux */
    c.fillStyle='#0c0212';c.fill(P('M-81 -249L-60 -235L-53 -233L-22 -256L-23 -238L-43 -223L-56 -223L-79 -234Z'));
    c.save();c.shadowColor='#ff8a1c';c.shadowBlur=10*K;c.fillStyle='#ffae2e';c.fill(P(YG));c.fill(P(YP));c.restore();c.fillStyle='#ffe37a';c.fill(P('M-74 -240L-62 -232L-65 -230.4L-72.6 -235Z'));c.fill(P('M-49 -230.4L-29.4 -244L-33 -236L-44.6 -228.4Z'));c.fillStyle='#fffbe0';c.fill(P('M-47 -231.4L-36 -239.4L-38.6 -233Z'));c.fill(P('M-70 -237L-64 -232.6L-66.6 -232Z'));
    /* front et arcades : un masque lourd qui descend entre les yeux */
    pc(c,'M-83 -257L-74 -263L-48 -272L-16 -268L-3 -261L-9 -248L-26 -252L-52 -233L-51 -225L-60 -225L-61 -233L-80 -246Z',T[2],[['M-83 -257L-74 -263L-58 -268L-62 -234L-80 -246Z',T[3]],['M-40 -271L-3 -261L-9 -248L-26 -252L-44 -240Z',T[1]]],{ao:7,e:1.8});
    st(c,'M-66 -262C-62 -254 -61 -246 -60 -238M-48 -268C-51 -258 -53 -248 -54 -238M-30 -266C-32 -260 -36 -254 -42 -249','rgba(8,0,18,.55)',1.7);
    st(c,'M-79.6 -246.4L-61 -233.4M-52 -233.4L-26 -252.4L-10 -248.6','rgba(255,150,84,.75)',1.1);
    /* piques d'arcade */
    [['M-77 -260L-84 -272L-68 -264Z',0],['M-24 -266L-14 -280L-9 -263Z',1]].forEach(q=>pc(c,q[0],CO[1],[],{ao:3,e:1,mat:0}));
    /* bandeau de cuir d'où monte le feu, noué derrière */
    if(CAS().s){st(c,'M-73 -258.6C-56 -268 -30 -270 -12 -263.6','rgba(8,0,18,.3)',5);st(c,'M-72 -255.4C-56 -264.6 -30 -266.8 -12 -260','rgba(226,150,140,.28)',1)}
    else cuir(c,'M-74 -264C-58 -275 -28 -277 -11 -269L-12 -259.6C-30 -267 -56 -265 -72 -255Z',CU.n,[['M-74 -264C-58 -275 -40 -276 -34 -275L-35 -264C-50 -266 -62 -261 -72 -255Z',CU.n[2]]],{ao:5,e:1.1});if(!CAS().s)couture(c,'M-71 -258.6C-56 -267 -30 -269.4 -13 -262.4',.8);(CAS().s?[]:[[-55,-270],[-35,-273.4]]).forEach(([x,y])=>st(c,`M${x} ${y}l3.4 8.6`,'rgba(8,0,14,.5)',1.5));
    /* museau : arête, narines */
    pc(c,'M-68 -229L-57 -232L-47 -228L-43 -219L-51 -215.6L-57 -219L-62 -215.6L-70 -218Z',T[2],[['M-68 -229L-57 -232L-57 -219L-62 -215.6L-70 -218Z',T[3]]],{ao:4,e:1.1,mat:0});c.save();c.shadowColor='#ff5a1f';c.shadowBlur=4*K;st(c,'M-66 -219L-62.4 -221M-51.6 -221L-47 -219','#ff8a35',1.7);c.restore();st(c,'M-64 -225L-57 -227L-50 -224','rgba(8,0,18,.5)',1.2);
    /* gueule */
    const G='M-76 -203L-73 -212L-64 -216L-55 -211.6L-44 -217L-32 -215L-22 -205L-28 -199L-42 -196.6L-58 -196L-70 -198Z';
    c.save();c.shadowColor='#ff5a1f';c.shadowBlur=7*K;c.fillStyle=lg(c,0,-217,0,-196,[[0,'#22040e'],[.45,'#9c220e'],[1,'#ff9d34']]);c.fill(P(G));c.restore();
    st(c,'M-77 -203L-73 -212.6L-64 -216.8L-55 -212.4L-44 -217.8L-32 -215.8L-21 -205','rgba(8,0,18,.8)',2.6);st(c,'M-77 -204.4L-73 -214L-64 -218.4L-55 -214L-44 -219.4L-32 -217.4L-20 -206','rgba(255,160,110,.5)',1.1);
    CROCS.forEach(d=>{c.fillStyle='#8a6258';c.save();c.translate(.7,.5);c.fill(P(d));c.restore();c.fillStyle='#f0dcc0';c.fill(P(d))});
    /* balafres et oreille */
    feu(c,'M-24 -236L-19 -226L-23 -220L-15 -213M-19 -226L-11 -230',1.6,1);
    pc(c,'M-4 -249L9 -255L8 -248L15 -247L6 -235L-5 -231Z',T[1],[['M-4 -249L9 -255L4 -245L-3 -238Z',T[2]]],{ao:4,e:1.1,mat:0})}
  function corneL(c){corne(c,COR_L.map(p=>p),13,7)}
  function machoire(c){const T=TP.n;
    pc(c,'M-78 -205L-69 -199L-58 -196.6L-42 -197.4L-29 -200L-20 -208L-22 -194C-27 -186 -36 -182 -46 -184L-52 -178L-60 -183C-68 -182 -74 -188 -76 -194Z',T[2],[['M-78 -205L-69 -199L-60 -197L-62 -182C-70 -183 -74 -188 -76 -194Z',T[3]],['M-38 -198L-18 -210L-22 -192L-44 -182Z',T[1]]],{ao:6,e:1.5});
    st(c,'M-52 -194L-52 -181M-64 -193L-62 -186M-38 -194L-40 -187','rgba(8,0,18,.5)',1.4);
    ['M-60 -196L-57 -203L-54 -196.6Z','M-51 -196.6L-48 -202.4L-45 -197Z','M-40 -197.4L-37.6 -202L-35 -198Z'].forEach(d=>{c.fillStyle='#f0dcc0';c.fill(P(d))});
    [['M-79 -200C-85 -210 -84 -218 -79 -226C-76 -216 -72 -208 -68.6 -198Z'],['M-34 -198C-27 -207 -24 -216 -25 -226C-17 -216 -16 -206 -22 -196Z']].forEach(([d])=>pc(c,d,CO[2],[[d.split('C')[0]+'L-80 -226L-77 -200Z',CO[3]]],{ao:4,e:1.3,mat:0,ar:'rgba(255,244,220,.9)'}))}
  /* ---- bras : repère du segment (0,0)->(L,0) ; +y = le côté éclairé ---- */
  const L1=68,L2=66,PY=-124;
  function bras1(c,f){const T=f?TP.f:TP.n;
    pc(c,'M-21 -14C-12 -31 12 -31 30 -25C46 -21 60 -18 72 -14C80 -8 80 8 72 14C58 22 44 28 26 28C8 31 -14 28 -22 12C-25 4 -25 -6 -21 -14Z',T[1],[['M-22 -30H84V-6C56 -10 20 -14 -24 -8Z',T[0]],['M-16 14C6 8 40 6 70 4L74 18L30 32L-10 30Z',T[2]],['M8 22C24 18 44 16 62 11L56 20L28 27Z',T[3]]],{ao:8,ar:'rgba(255,190,160,.12)'});
    st(c,'M4 -8C22 -4 44 -4 64 -6M-6 12C14 8 36 5 58 5','rgba(8,0,18,.5)',2);st(c,'M20 25C36 24 52 20 66 13','rgba(255,196,164,.45)',1.3);feu(c,'M12 14L24 4L36 13L50 5M24 4L20 -8',2,1)}
  function bras2(c,f){const T=f?TP.f:TP.n;
    pc(c,'M-15 -12C-4 -23 14 -25 30 -22L70 -15C74 -8 74 8 70 14L32 22C14 26 -6 23 -15 11C-19 4 -19 -5 -15 -12Z',T[1],[['M-18 -26H74V-5C44 -9 12 -10 -18 -4Z',T[0]],['M-12 13C8 8 40 7 70 6V24H-8Z',T[2]]],{ao:7,ar:'rgba(255,190,160,.12)'});
    /* brassard de cuir : manchon cousu, ourlet au coude, trois sangles qui tournent autour du bras */
    const U=f?CU.f:CU.n;cuir(c,'M17 -21.6C32 -21.4 52 -18.6 71 -16.4Q76 0 71 16.4C54 19 34 21.6 17 21.8Q11 0 17 -21.6Z',U,[['M8 3Q44 6 80 3V26H8Z',U[2]],['M8 -26H80V-9Q44 -12 8 -9Z',U[0]]],{ao:6,ar:'rgba(255,206,160,.2)'});
    cuir(c,'M14 -23Q8 0 14 23.4L22.6 22.6Q16.4 0 22.6 -22.4Z',[U[0],U[2],U[2],U[3]],[['M6 -26H26V-7H6Z',U[1]]],{ao:4,e:1});
    [[32,20.4],[46,19],[60,17.6]].forEach(([x,h],i)=>{cuir(c,`M${x} ${-h}Q${x-6} 0 ${x} ${h}L${x+6.4} ${h-.7}Q${x+.6} 0 ${x+6.4} ${-h+.7}Z`,[U[0],U[2],U[2],U[3]],[[`M${x-8} -24H${x+9}V-11Q${x} -9 ${x-8} -11Z`,U[0]],[`M${x-8} -11Q${x} -9 ${x+9} -11V2H${x-8}Z`,U[1]]],{ao:3.4,e:.9});boucle(c,x+.8,6.6,.06,.72)});
    couture(c,'M24 19Q46 17.4 69 14.2',.8)}
  function coude(c,f){const F=f?CU.f:CU.n;cuir(c,'M-17 -13C-7 -21 8 -18 14 -10Q19 0 14 10C8 18 -7 21 -17 13Q-13 0 -17 -13Z',F,[['M-19 1H20V22H-19Z',F[2]]],{ao:6});couture(c,'M-13 -12Q-9 0 -13 12',.8);
    pc(c,'M10 -8C22 -9 34 -5 46 3C34 6 22 9 10 9Z',CO[1],[['M10 0C22 0 34 1 46 3C34 6 22 9 10 9Z',CO[2]]],{ao:4,mat:0,e:1.1});st(c,'M9 -10Q14 0 9 11','rgba(8,0,18,.6)',1.8)}
  /* mains : poing fermé (tient la chaîne ou le manche), paume, et doigts libres en deux phalanges */
  function poing(c,f,d){const T=f?TP.f:TP.n;/* la main qui tient la chaîne, en deux pièces ; d 2 : la paume, sous la chaîne ; 1 : les doigts et le pouce, écartés d'un maillon, par-dessus */
    if(d!==1)pc(c,'M-9 -14C-2 -20 10 -21 18 -18C24 -10 24 10 18 17C10 20 -2 19 -9 13Z',T[1],[['M-10 -22H26V-7H-10Z',T[0]]],{ao:7,ar:'rgba(255,190,160,.14)'});
    if(d===2)return;
    /* quatre doigts repliés : le dos de la phalange, la jointure, le bout qui rentre dans la paume, et sa griffe ; chacun a sa longueur */
    (d?[[-15.2,.8,-.1,.94],[-6.9,.86,-.03,1.06],[6.8,.86,.04,1.02],[14.8,.78,.12,.86]]:[[-14.5,.9,-.1,.94],[-5,1,-.03,1.06],[5,1,.03,1.02],[14,.84,.1,.86]]).forEach(([y,k,a,l],i)=>{const N=(q)=>q.replace(/(-?[\d.]+) (-?[\d.]+)/g,(z,u,v)=>{const X=u*l,Y=v*k,C=Math.cos(a),Z=Math.sin(a);return(X*C-Y*Z).toFixed(1)+' '+(X*Z+Y*C+y).toFixed(1)}),H=i>1?T[2]:T[1];
      pc(c,N('M29 -3.4C36 -1.6 36 5 26 8.4C28 5 27 2.6 22 1.6Z'),CO[1],[[N('M29 -3.4C36 -1.6 36 5 26 8.4C31 4 31 0 25 -1Z'),CO[3]]],{ao:3,e:.8,mat:0});
      pc(c,N('M1 -5.4C5 -7.6 9 -7.6 12.6 -6C17 -7.4 24 -6.6 28.6 -4.4C32.4 -2 31.6 2.6 27.6 3.4C22 4.4 18 5.6 12.6 5C8 6 4 5.8 1 4.8Z'),H,[[N('M0 -8H34V-2.6C24 -4.4 12 -3.8 0 -2Z'),i>1?T[3]:T[2]],[N('M0 2.4C12 3 22 2 32 0V8H0Z'),T[0]]],{ao:4,e:1.1,mat:0});
      st(c,N('M12.4 -5C14 -2 14 2 12.6 4.4'),'rgba(8,0,18,.5)',1.2);st(c,N('M22.6 -5C24.2 -2.4 24 .8 22.8 3'),'rgba(8,0,18,.38)',1)});
    pc(c,'M-4 17C2 22 14 23 21 18C24 13 20 9 15 10L0 9Z',T[2],[['M-4 17C2 22 14 23 21 18L18 15C10 17 2 16 -3 13Z',T[3]]],{ao:4,e:1.1,mat:0})}
  function paume(c,f){const T=f?TP.f:TP.n;pc(c,'M-9 -14C0 -19 12 -18 21 -14C26 -6 26 6 21 13C12 18 0 17 -9 13Z',T[1],[['M-10 -20H28V-5H-10Z',T[0]],['M-6 6H26V20H-6Z',T[2]]],{ao:6,ar:'rgba(255,190,160,.16)'});st(c,'M4 -11L15 -10M4 -2L16 -1M4 7L15 7','rgba(8,0,18,.4)',1.6)}
  function ph1(c,f){const T=f?TP.f:TP.n;pc(c,'M-4 -5.6C2 -7.4 12 -6.6 17 -5C20 -2 20 3 17 5C10 7 0 7 -4 5.4C-6 2 -6 -3 -4 -5.6Z',T[1],[['M-6 0.6H20V9H-6Z',T[2]]],{ao:3,e:1,mat:0})}
  function ph2(c,f){const T=f?TP.f:TP.n;pc(c,'M9 -4C18 -4 26 -1.6 33 4.4C24 5.6 16 5 9 4Z',CO[1],[['M9 .6C18 .6 26 1 33 4.4C24 5.6 16 5 9 4Z',CO[3]]],{ao:0,e:.8,mat:0});pc(c,'M-3 -4.8C3 -6 10 -5.4 13 -3.6C15 -1 14 3 12 4.4C7 6 0 6 -3 4.6C-5 2 -5 -2 -3 -4.8Z',T[1],[['M-5 .4H16V8H-5Z',T[2]]],{ao:3,e:1,mat:0})}
  /* ---- armes ---- */
  function bouleP(c){for(let i=0;i<9;i++){c.save();c.rotate(i*TAU/9+.2);const l=i%3?40:48;pc(c,`M15 -12.5Q28 -5 ${l} 0Q28 5 15 12.5Z`,'#4d2a3c',[[`M15 0H${l}L15 12.5Z`,'#2c1424'],[`M15 -12.5Q28 -5 ${l} 0L16 -4Z`,CO[2]]],{ao:3,e:1,mat:0});c.restore()}}
  function bouleF(c){signe(c,'M-9 -17L1 -4L-5 7L3 19M1 -4L15 -10M-5 7L-17 9',2.4)}
  function bouleC(c){
    pc(c,'M0 -26C15 -26 26 -14 26 0C26 15 14 26 0 26C-15 26 -26 15 -26 0C-26 -15 -15 -26 0 -26Z',FE.n[1],[['M-30 -30H10C-4 -20 -14 -4 -12 16L-30 20Z',FE.n[2]],['M-20 -16C-12 -25 0 -26 6 -25C-6 -20 -14 -12 -17 -2Z',FE.n[3]],['M30 -8C22 12 6 20 -14 21L0 30H30Z','rgba(8,0,18,.42)']],{ao:8,e:2});
    st(c,'M-25 5Q-2 14 25 3','rgba(8,0,18,.6)',2)}
  const HL=238;
  function marteau(c){
    pc(c,`M${-HL} -7.5H-6V7.5H${-HL}Z`,'#3a2028',[[`M${-HL} -7.5H-6V-2.4H${-HL}Z`,'#7a4a48'],[`M${-HL} 3H-6V8H${-HL}Z`,'rgba(8,0,18,.45)']],{ao:4,mat:0,e:1});
    for(let x=-HL+16;x<-HL+58;x+=8)st(c,`M${x} -8L${x+7} 8`,'rgba(12,2,14,.7)',2.6);for(let x=-HL+17;x<-HL+58;x+=8)st(c,`M${x} -8L${x+7} 8`,'rgba(224,150,120,.3)',.9);
    [-HL+4,-HL+58,-HL+100,-72].forEach(x=>fer(c,`M${x} -10.5h13v21h-13Z`,FE.n,[[`M${x} -10.5h13v6h-13Z`,FE.n[3]],[`M${x} 4h13v7h-13Z`,FE.n[0]]],{ao:3,e:1,mat:0}));
    fer(c,`M${-HL-12} 0L${-HL+4} -13V13Z`,FE.n,[],{ao:3,e:1,mat:0});
    /* masse : bloc de forge à pans coupés, face claire à gauche */
    pc(c,'M-28 -42L-19 -52H20L30 -42V42L20 52H-19L-28 42Z',TP.n[1],[['M-28 -42L-19 -52H-8V52H-19L-28 42Z',TP.n[2]],['M-28 -42L-19 -52L-19 52L-28 42Z',TP.n[3]],['M12 -52H20L30 -42V42L20 52H12Z',TP.n[0]]],{ao:10,e:2});
    [[-40,10],[30,10]].forEach(([y,h])=>{fer(c,`M-31 ${y}H33V${y+h}H-31Z`,FE.n,[[`M-31 ${y}H-6V${y+h}H-31Z`,FE.n[2]],[`M-31 ${y}H33V${y+2.6}H-31Z`,FE.n[3]]],{ao:4,e:1.1});[-24,-2,24].forEach(x=>rivet(c,x,y+h/2+.4,1.8))});
    fer(c,'M30 -22L48 0L30 22Z',FE.n,[['M30 -22L48 0H30Z',FE.n[3]]],{ao:3,e:1.2});fer(c,'M-28 -14H-20V14H-28Z',FE.n,[],{ao:3,e:1});
    signe(c,'M-7 -25L5 -10L-4 4L8 25M5 -10L18 -17M-4 4L-16 12',2.8,1)}
  /* ce qui le tient dans son dos : une sangle de cuir passe par-dessus le manche, sous la masse, et file derrière l'épaulière (repère du marteau) */
  function sangle(c){const U=CU.n;cuir(c,'M-70 -27C-54 -27 -40 -20 -37 -8Q-35 0 -37 8C-40 20 -54 27 -70 27L-70 16C-58 16 -50 12 -48 5Q-46.6 0 -48 -5C-50 -12 -58 -16 -70 -16Z',U,[['M-72 -30H-34V-4H-50L-72 -18Z',U[2]],['M-72 30H-34V7H-50L-72 18Z',U[0]]],{ao:5,e:1.1});couture(c,'M-68 -24C-55 -24 -43 -18 -40 -7Q-38.6 0 -40 7C-43 18 -55 24 -68 24',.7);boucle(c,-46.5,-14.5,.75,.8)}
  /* la chaîne commune, dans le fer du Colosse ; un maillon tous les PAS : 0 de champ, 1 de face, 2 le champ qui ressort par-dessus son voisin */
  /* le fer de la chaîne : les tons de la boule (FE.n), son contour sombre */const FERC=()=>LB.chaine.de('#4d3c55','#b496a4'),cerne=(c,p,w)=>{c.save();c.lineCap='round';c.lineWidth=w+1.7;c.strokeStyle='#160c20';c.stroke(p);c.restore()},SM=12.6,PAS=17;
  function maillon(c,i){const K=FERC(),w=SM*.42;if(i===1){cerne(c,K.face(SM),w);K.fer(c,K.face(SM),w,.52,0,1);return}const p=i?K.champ(SM,.2,.62):K.champ(SM,-.84,.84);if(!i)cerne(c,p,w*1.6);K.fer(c,p,w*1.6,.46,0,i?0:1)}
  const crochet=c=>FERC().crochet(c,0,0,11,.5);
  /* platine rivée à la ceinture : l'anneau où la chaîne se prend */
  function platine(c){const K=FERC(),p=new Path2D();fer(c,'M-13 -8L-8 -13H8L13 -8V8L8 13H-8L-13 8Z',FE.n,[['M-13 -8L-8 -13H8L13 -8L9 -5H-9Z',FE.n[3]],['M-9 -5L9 -5L9 9H-9Z',FE.n[1]]],{ao:5,e:1.2});[[-9,-9],[9,-9],[-9,9],[9,9]].forEach(q=>rivet(c,q[0],q[1],1.9));p.arc(0,1,7,0,TAU);K.fer(c,p,4.4,.52,0,1)}
  /* col de la boule, tourné vers la chaîne : forgé avec elle, il s'évase sous la fonte (dessiné avant la boule, qui le recouvre jusqu'à 26 : le symbole de feu reste entier) et finit en œil */
  function collier(c){const p=new Path2D();p.arc(37.5,0,6.4,0,TAU);cerne(c,p,5.4);FERC().fer(c,p,5,.5,0,1);fer(c,'M16 -19Q27 -14 30.5 -7.5L34.5 -5.6V5.6L30.5 7.5Q27 14 16 19Z',FE.n,[['M16 -19Q27 -14 30.5 -7.5L34.5 -5.6L34 -2.4L29 -3.4Q24 -7 16 -9Z',FE.n[2]],['M16 8Q26 6 34 2.6L34.5 5.6L30.5 7.5Q27 14 16 19Z',FE.n[0]]],{ao:4,e:1.4});st(c,'M30.6 -7Q32.4 0 30.6 7','rgba(8,0,18,.55)',1.3)}
  /* ---- queue : écaille (repère : x vers la pointe, dos en -y), lame ---- */
  function ecaille(c){const T=TP.n;pc(c,'M-22 -15C-10 -25 12 -24 24 -13C30 -4 30 6 24 15C10 25 -10 24 -22 17C-27 6 -27 -5 -22 -15Z',T[1],[['M-28 4C-8 12 14 12 32 3V28H-28Z','#4b2844'],['M-24 -16C-8 -27 14 -26 28 -12C14 -16 -6 -16 -25 -8Z',T[3]],['M-26 -10C-6 -17 14 -17 30 -8C22 -4 2 -6 -26 -2Z',T[2]]],{ao:0,e:1.6});
    st(c,'M23 -13C29 -4 29 6 23 15','rgba(8,0,18,.65)',2.4);st(c,'M-8 14C-7 18 -7 20 -8 23M4 14C5 18 5 20 4 23M15 12C16 15 16 18 15 21','rgba(8,0,18,.4)',1.4)}
  function epine(c){pc(c,'M-12 3C-4 -6 6 -18 17 -27C16 -14 14 -4 12 5C4 8 -6 8 -12 3Z',CO[1],[['M-12 3C-4 -6 6 -18 17 -27C10 -15 4 -5 0 5Z',CO[2]]],{ao:0,mat:0,e:1.2,ar:'rgba(255,230,206,.6)'})}
  function lame(c){fer(c,'M-10 -7C2 -12 6 -22 12 -34C24 -26 44 -14 66 0C44 14 26 24 14 32C10 20 2 11 -10 7Z',FE.n,[['M12 -34C24 -26 44 -14 66 0L4 0C10 -10 12 -20 12 -34Z',FE.n[2]],['M12 -34C24 -26 44 -14 66 0L52 -2C38 -12 24 -20 13 -24Z',FE.n[3]]],{ao:4,e:1.8});signe(c,'M2 0L42 0M20 -12L28 0M18 11L25 0',1.8,1)}
  /* ---- calques en cache ---- */
  LB.mem.set('c1-colosse',{uses:['p1','p2','p3','menu','intro'],free:()=>{SP=AV=null;deja=false;for(const k in AIL)delete AIL[k]}});
  const mk=(w,h)=>{const e=document.createElement('canvas');e.width=Math.max(1,Math.ceil(w));e.height=Math.max(1,Math.ceil(h));return e};
  function bake(box,fn,k){const R=SP.R*(k||1),e=mk(box[2]*R,box[3]*R),x=teinte(e.getContext('2d')),K0=K;K=R;x.setTransform(R,0,0,R,-box[0]*R,-box[1]*R);fn(x);K=K0;return{e,box}}
  function liser(b,col,d){const y=mk(b.e.width,b.e.height),x=y.getContext('2d'),R=SP.R;x.drawImage(b.e,0,0);x.globalCompositeOperation='destination-out';x.drawImage(b.e,d[0]*R,d[1]*R);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,y.width,y.height);const c=b.e.getContext('2d');c.setTransform(1,0,0,1,0,0);c.drawImage(y,0,0);y.width=y.height=0;return b}
  function braise(b,fn,ajuste){const R=b.e.width/b.box[2],e=mk(b.e.width,b.e.height),x=e.getContext('2d'),K0=K;K=R;x.setTransform(R,0,0,R,-b.box[0]*R,-b.box[1]*R);fn(x);K=K0;x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='destination-in';x.drawImage(b.e,0,0);return{e,box:b.box}}
  const oubli=()=>{SP=null;for(const k in AIL)delete AIL[k]};
  /* changement de phase : les pièces sont recuites dans la lumière du lieu */
  /* un dessin à blanc montre la phase qui vient pendant que l'autre est encore à l'écran : le jeu quitté est gardé (AV) et repris tel quel. av : cuit d'avance, pas encore joué */
  let deja=false;
  function accord(){const n=R?3:Q?2:1;if(n===PH)return;const blanc=LB.prep.actif(),A=AV&&AV.n===n?AV:null;AV=SP&&(deja||blanc)?{n:PH,SP,TN,LUX,AIL:Object.assign({},AIL),it:[],av:deja}:null;
    oubli();PH=n;TN=new Map();LIS.d=ACC[n].d;if(A){({SP,TN,LUX}=A);Object.assign(AIL,A.AIL);for(const _ of A.it);}deja=!!(A&&A.av&&blanc)}
  /* jeu de la phase qui vient, cuit pièce par pièce pendant la carte de victoire (LB.prep) ; accord() l'adopte et finit ce qui manque.
     Il a ses propres SP, PH, TN et LUX, échangés avec ceux de la phase à l'écran le temps d'une étape. */
  let AV=null;
  const echange=A=>{[SP,A.SP]=[A.SP,SP];[PH,A.n]=[A.n,PH];[TN,A.TN]=[A.TN,TN];[LUX,A.LUX]=[A.LUX,LUX]};
  function* prepare(n){if(n===PH)return;const vus=new Set();if(SP)for(const k in SP)[].concat(SP[k]).forEach((q,i)=>{if(q&&q.e&&LIS.S.has(q.e))vus.add(k+i)});
    const A=AV={n,SP:null,TN:new Map(),LUX:[-.72,-.7],it:cuisson(vus),av:true};
    let ca=null;for(let fini=false;!fini;){echange(A);try{if(ca)fini=ca.next().done;else if(A.it.next().done)ca=cassures()}finally{echange(A)}yield;if(AV!==A)return}}
  /* nappe de lumière : le haut et le bas des pièces debout prennent la couleur du lieu */
  const DEBOUT=['han','bas','ven','poi','poi_','tet','tetB','paulL','paulR','paulRB','cui','tib','pie','sem','chv','gen','pag','tasF','tasN','eca','lam'];
  function nappe(){const N=ACC[PH].nap,un=b=>{if(!b)return;if(Array.isArray(b)){b.forEach(un);return}const c=b.e.getContext('2d'),w=b.e.width,h=b.e.height;c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-atop';const a=c.createLinearGradient(0,0,0,h),z=N[0].replace(/[\d.]+\)$/,'0)'),y=N[1].replace(/[\d.]+\)$/,'0)');a.addColorStop(0,N[0]);a.addColorStop(.42,z);a.addColorStop(.5,y);a.addColorStop(1,N[1]);DF.set.call(c,a);c.fillRect(0,0,w,h);c.globalCompositeOperation='source-over'};DEBOUT.forEach(k=>un(SP[k]));
    /* ombres portées d'une pièce sur l'autre : la tête sur la poitrine, la poitrine sur le ventre, les tassettes sur les cuisses, le genou sur le tibia, le col sur les bras */
    const pose=(b,x,y,rx,ry,a)=>{const c=b.e.getContext('2d'),k=b.e.width/b.box[2];c.setTransform(k*rx,0,0,k*ry,(x-b.box[0])*k,(y-b.box[1])*k);c.globalCompositeOperation='source-atop';const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(14,4,34,'+a+')');g.addColorStop(.55,'rgba(14,4,34,'+a*.72+')');g.addColorStop(1,'rgba(14,4,34,0)');DF.set.call(c,g);c.fillRect(-1,-1,2,2);c.globalCompositeOperation='source-over'};
    pose(SP.poi,-44,-212,74,46,.72);pose(SP.poi,62,-232,58,30,.5);pose(SP.ven,0,-190,80,34,.7);
    SP.cui.forEach((b,i)=>{pose(b,2,-22,46,34,i?.72:.6);if(i)pose(b,0,20,60,80,.28)});SP.tib.forEach((b,i)=>{pose(b,0,-12,30,18,.55);if(i)pose(b,0,20,50,70,.25)});
    SP.br1.forEach((b,i)=>{pose(b,0,0,42,40,.6);if(i)pose(b,40,0,80,50,.25)});SP.pie.forEach(b=>pose(b,2,-8,26,14,.45))}
  const build=()=>{for(const _ of cuisson());};
  /* vus : pièces dont le liseré sert (relevées sur la phase d'avant), cuit d'avance lui aussi */
  function* cuisson(vus){LB.mem.use('c1-colosse');const R=Math.min(3,1.1*Math.max(1,typeof dpr==='number'?dpr:1));SP={R};K=R;const two=f=>[f(0),f(1)];
    yield;SP.cui=two(f=>bake([-44,-36,84,110],x=>cuisse(x,f?TP.f:TP.n)));yield;SP.tib=two(f=>bake([-26,-22,60,82],x=>tibia(x,f?TP.f:TP.n,f?FE.f:FE.n)));yield;SP.gen=two(f=>bake([-50,-24,70,48],x=>genou(x,f?TP.f:TP.n,f?FE.f:FE.n)));yield;SP.pie=two(f=>bake([-64,-22,112,58],x=>pied(x,f?TP.f:TP.n,f?FE.f:FE.n)));yield;SP.sem=two(f=>bake([-60,20,110,30],x=>semelle(x,f?TP.f:TP.n)));yield;SP.chv=two(f=>bake([-28,-24,58,56],x=>cheville(x,f)));
    yield;SP.bas=bake([-60,-160,122,60],bassin);yield;SP.han=bake([-54,-150,108,62],hanches);yield;SP.tasF=bake([-24,-8,48,58],x=>tassette(x,36,46,CU.f,-1));yield;SP.tasN=bake([-28,-8,56,64],x=>tassette(x,44,50,CU.n,1));yield;SP.pag=bake([-22,-10,42,66],pagne);
    yield;SP.ven=bake([-68,-196,148,82],ventre);yield;SP.poi=bake([-96,-270,198,122],x=>{poitrine(x);cou(x)});yield;SP.foy=bake([-76,-254,106,104],foyer);
    yield;SP.paulR=bake([32,-272,142,86],paulR);yield;SP.paulL=bake([-146,-262,110,72],paulL);yield;SP.corL=bake([-124,-326,84,84],corneL);
    yield;SP.tet=bake([-94,-336,174,144],x=>tete(x));yield;SP.tetB=bake([-94,-336,174,144],x=>tete(x,true));yield;SP.mac=bake([-92,-232,84,60],machoire);
    LUX=[.12,.99];yield;SP.br1=two(f=>bake([-32,-38,122,76],x=>bras1(x,f)));yield;SP.br2=two(f=>bake([-26,-32,108,64],x=>bras2(x,f)));yield;SP.cou=two(f=>bake([-22,-24,74,48],x=>coude(x,f)));
    yield;SP.poi_=two(f=>bake([-16,-28,56,58],x=>poing(x,f)));yield;SP.poiP=bake([-16,-28,56,58],x=>poing(x,1,2));yield;SP.poiD=bake([-8,-26,42,52],x=>poing(x,1,1));yield;SP.pau=two(f=>bake([-16,-26,50,52],x=>paume(x,f)));yield;SP.p1=two(f=>bake([-9,-11,32,22],x=>ph1(x,f)));yield;SP.p2=two(f=>bake([-9,-10,46,20],x=>ph2(x,f)));LUX=[-.72,-.7];
    const RM='rgba(255,170,104,.9)';yield;SP.ham=liser(bake([-HL-16,-58,HL+70,116],marteau),RM,[2,2]);yield;SP.san=bake([-71,-32,56,64],x=>{x.translate(5,0);sangle(x)});yield;SP.balP=bake([-52,-52,104,104],bouleP);yield;SP.balC=liser(bake([-30,-30,60,60],bouleC),RM,[1.6,.8]);yield;SP.balF=bake([-30,-30,60,60],bouleF);yield;SP.mai=[0,1,2].map(p=>bake([-15.8,-10,31.6,20],x=>maillon(x,p)));SP.cro=bake([-15,-6,34,46],crochet);yield;SP.pla=bake([-16,-16,32,32],platine);SP.col=bake([21,-15,24.4,30],collier);
    LUX=[-.25,-.97];yield;SP.eca=[1,.6].map(k=>bake([-32,-32,66,64],ecaille,k));yield;SP.epi=bake([-18,-32,40,44],epine);yield;SP.lam=bake([-16,-42,90,82],lame);LUX=[-.72,-.7];
    /* enclume brisée (phase III) et le morceau arraché */
    const BEC='M116 -276L112 -260L122 -248L110 -236L122 -222L116 -196L190 -196L190 -280Z',LCA=[[118,-270],[112,-260],[122,-248],[110,-236],[122,-222],[116,-196]];
    yield;SP.paulRB=bake([32,-272,142,86],x=>{paulR(x);x.save();x.globalCompositeOperation='destination-out';x.fill(P(BEC));x.restore();
      /* tranche du fer arraché : épaisseur sombre, cœur encore rouge, bord dentelé ; deux fêlures filent dans la plaque, un rivet a sauté */
      x.save();x.globalCompositeOperation='source-atop';x.fillStyle='#1c0a16';x.fill(P('M117 -270L108 -262L117 -249L104 -237L116 -223L112 -203L124 -200L128 -270Z'));x.fillStyle='#7c1f16';x.fill(P('M118 -270L111 -261L120 -248L107.6 -236.6L119 -222.6L115 -203L124 -200L128 -270Z'));x.restore();
      arrache(x,LCA,[-1,.12],1);casseFer(x,[[112,-254],[102,-251],[94,-254],[82,-248],[93,-248],[101,-244],[110,-243]]);
      x.fillStyle='rgba(8,0,18,.75)';x.beginPath();x.ellipse(82,-254.4,2.6,2.6,0,0,TAU);x.fill()});
    /* la corne arrachée, à part : elle tombe et roule */
    yield;SP.corT=liser(bake([4,-336,76,104],x=>{corne(x,COR_P,17.5,8);x.save();x.globalCompositeOperation='destination-in';x.fill(P('M20 -300L15 -284L23 -273L14 -262L21 -250L18 -240L90 -236V-340H20Z'));x.restore();arrache(x,[[20,-300],[15,-284],[23,-273],[14,-262],[21,-250],[18,-240]],[1,-.1])}),RM,[1.6,1.4]);
    yield;SP.paulRP=liser(bake([32,-272,142,86],x=>{paulR(x);x.save();x.globalCompositeOperation='destination-in';x.fill(P(BEC));x.restore();arrache(x,LCA,[1,.12],1)}),RM,[2,1]);
    /* fissures : dans chaque pièce, l'opacité suit la blessure ou la rage */
    const f=(d,w)=>x=>feuL(x,d,w||2.8,1);
    yield;SP.poiC=braise(SP.poi,f('M-31 -228L-52 -232L-66 -224L-86 -230M-15 -216L12 -228L34 -222L50 -236M-22 -186L4 -180L26 -188L48 -176M-32 -200L-52 -192L-66 -178'));yield;SP.poiR=braise(SP.poi,f('M50 -236L66 -220L60 -204L84 -190M-66 -224L-76 -206L-70 -190M8 -180L14 -166'));
    yield;SP.venC=braise(SP.ven,f('M-26 -174L-34 -160L-24 -150L-32 -136M-24 -166L4 -160L12 -146M30 -174L40 -160L34 -146'));
    yield;SP.tetC=braise(SP.tet,f('M-48 -268L-44 -256L-52 -250L-46 -242M-70 -236L-68 -226L-74 -218M-30 -262L-22 -258L-14 -262',2.1));yield;SP.tetBC=braise(SP.tetB,f('M-48 -268L-44 -256L-52 -250L-46 -242M-70 -236L-68 -226L-74 -218M-30 -262L-22 -258L-14 -262',2.1));
    yield;SP.paulRC=braise(SP.paulR,x=>{x.save();x.beginPath();BRI.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.clip();LB.matiere.lueur(x,77.5,-232,13,'255,120,44',.8);x.restore()});yield;SP.paulLC=braise(SP.paulL,x=>{x.save();st(x,'M-100 -219C-88 -215.5 -64 -215.5 -52 -219.5','#a8401c',.8);x.restore()});
    yield;SP.cuiC=two(i=>braise(SP.cui[i],f('M-20 -14L-10 6L-20 22L-8 40L-14 58M-10 6L8 14')));yield;SP.tibC=two(i=>braise(SP.tib[i],f('M10 -8L4 8L14 22L6 40')));yield;SP.pieC=two(i=>braise(SP.pie[i],f('M4 -8L-6 4L2 14L-8 24')));
    yield;SP.br1C=two(i=>braise(SP.br1[i],f('M2 -10L18 2L30 -8L44 6L62 -2M18 2L14 16')));yield;SP.br2C=two(i=>braise(SP.br2[i],f('M2 6L10 -4L18 6M34 -14L42 -2L36 10M52 -10L58 2L54 12',2.2)));
    yield;SP.glow=bake([-64,-64,128,128],x=>{const g=x.createRadialGradient(0,0,0,0,0,64);g.addColorStop(0,'rgba(255,150,60,1)');g.addColorStop(.35,'rgba(255,110,40,.4)');g.addColorStop(1,'rgba(255,90,30,0)');x.fillStyle=g;x.fillRect(-64,-64,128,128)},.5);yield;nappe();muet();if(PH===3)SP.poi.muet=1;rogne();
    /* ce qui est déjà cassé en entrant dans la phase ; SP.I : pièces entières de l'autre côté du corps, pour le demi-tour */
    if(PH===3)SP.I={poi:SP.poi,ven:SP.ven,paulL:SP.paulL,br1:SP.br1[1],cui:SP.cui[0],tib:SP.tib[0],gen:SP.gen[0]};
    for(let i=1;i<=BASE[PH].n;i++)yield* CR[i](SP);
    if(PH>1)yield* PLAIES.base(SP);   /* les plaies de rage du pont (27-plaies.js) */
    if(vus)for(const k in SP){let i=0;for(const q of [].concat(SP[k])){if(vus.has(k+i++)&&q.e&&!q.muet){yield;LIS.sil(q.e)}}}}
  /* pièces dont le liseré ne se voit jamais (cachées par leurs voisines) : pas rejouées */
  const MUET=['chv','sem','mac','p20','han','pau','tasF','tasN','bas','p1','eca1','cou','ven','pag','cui0','tib0','br10'],muet=()=>MUET.forEach(k=>{const m=/^(\w+?)([01])$/.exec(k),q=SP[k]?SP[k]:m&&SP[m[1]][+m[2]];(Array.isArray(q)?q:[q]).forEach(z=>{z.muet=1})});
  /* marges vides retirées : boîtes serrées relevées une fois (ROG, millièmes de la boîte dessinée) ; même image, moins de pixels et de mémoire */
  /* cadres serrés des pièces, en millièmes : tools/colosse-cadres.js les remesure ; à relancer si une pièce change de forme, sinon elle est coupée */
  let BRUT=false;const ROG={"cui0":[108,82,887,955],"cui1":[108,82,887,955],"tib0":[75,55,841,978],"tib1":[75,55,841,978],"gen0":[38,132,936,821],"gen1":[38,132,936,821],"pie0":[72,125,960,930],"pie1":[72,125,960,930],"sem0":[57,166,931,788],"sem1":[57,166,931,788],"chv0":[171,112,852,823],"chv1":[171,112,852,823],"bas":[63,212,915,826],"han":[50,102,946,891],"tasF":[66,39,925,1000],"tasN":[56,35,936,979],"pag":[107,68,882,925],"ven":[42,104,954,912],"poi":[41,78,966,922],"foy":[294,34,693,987],"paulR":[28,52,953,885],"paulL":[49,75,959,881],"corL":[275,75,817,1000],"tet":[36,56,867,1000],"tetB":[36,378,682,1000],"mac":[86,75,898,925],"br10":[52,101,911,899],"br11":[52,101,911,899],"br20":[58,113,933,894],"br21":[58,113,933,894],"cou0":[49,94,939,897],"cou1":[49,94,939,897],"poi_0":[96,70,952,907],"poi_1":[96,70,952,907],"poiP":[96,117,710,829],"poiD":[53,43,1000,983],"pau0":[108,139,838,844],"pau1":[108,139,838,844],"p10":[56,122,930,858],"p11":[56,122,930,858],"p20":[58,159,942,864],"p21":[58,159,942,864],"ham":[8,39,986,958],"san":[80,56,734,944],"balP":[104,48,966,896],"balC":[37,37,963,963],"balF":[45,45,917,985],"mai0":[0,159,1000,910],"mai1":[0,0,1000,1000],"mai2":[400,204,929,796],"cro":[133,19,814,893],"pla":[42,42,958,944],"col":[0,0,1000,1000],"eca0":[68,134,939,894],"eca1":[56,117,955,906],"epi":[113,82,910,918],"lam":[50,77,925,918],"paulRB":[28,63,643,885],"corT":[113,78,691,843],"paulRP":[536,52,953,822],"poiC":[59,260,748,803],"poiR":[73,256,920,870],"venC":[202,237,752,763],"tetC":[101,457,470,843],"tetBC":[101,457,470,843],"paulRC":[236,305,406,632],"paulLC":[399,572,848,661],"cuiC0":[227,181,638,873],"cuiC1":[227,181,638,873],"tibC0":[446,143,750,791],"tibC1":[446,143,750,791],"pieC0":[477,195,636,852],"pieC1":[477,195,636,852],"br1C0":[256,327,785,733],"br1C1":[256,327,785,733],"br2C0":[239,248,811,724],"br2C1":[239,248,811,724]};
  function rogne(){const un=(s,k)=>{if(!s)return;if(Array.isArray(s)){s.forEach((q,i)=>un(q,k+i));return}const b=ROG[k];if(!s.e||!b||s.rg||BRUT)return;s.rg=1;const W=s.e.width,H=s.e.height,x=Math.floor(b[0]*W/1000),y=Math.floor(b[1]*H/1000),w=Math.max(1,Math.ceil(b[2]*W/1000)-x),h=Math.max(1,Math.ceil(b[3]*H/1000)-y);if(w*h>W*H*.93)return;
    const e=mk(w,h),B=s.box;e.getContext('2d').drawImage(s.e,-x,-y);e.og=[x,y,W,H];s.box=[B[0]+x*B[2]/W,B[1]+y*B[3]/H,w*B[2]/W,h*B[3]/H];s.e.width=1;s.e=e};for(const k in SP)un(SP[k],k)}
  const img=(c,s)=>{if(s.muet&&c===LIS.P)return;c.drawImage(s.e,s.box[0],s.box[1],s.box[2],s.box[3]);if(FROID>.01&&s.pl)voile(c,s.fr||(s.fr=masque(s)),FROID*.7)};
  function seg(c,s,x,y,a,kx,ky){if(s.muet&&c===LIS.P)return;c.save();c.translate(x,y);c.rotate(a);if(kx!=null)c.scale(kx,ky==null?kx:ky);img(c,s);c.restore()}
  const voile=(c,s,a)=>{if(a>.01&&c!==LIS.P){const g=c.globalAlpha;c.globalAlpha=g*Math.min(1,a);img(c,s);c.globalAlpha=g}};
  function halo(c,x,y,r,a){if(a<=0||c===LIS.P)return;c.save();c.globalCompositeOperation='screen';c.globalAlpha=Math.min(1,a);c.drawImage(SP.glow.e,x-r,y-r,2*r,2*r);c.restore()}

  /* ---- liseré : la silhouette du corps, rejouée en couleur et décalée vers la source (même principe que l'ancien) ---- */
  const LIS={on:true,fin:.85,d:[-2.4,-1.3],S:new WeakMap(),P:null,
    ton(x,e){const g=x.createLinearGradient(0,0,e.width*.25,e.height),q=ACC[PH].lis;g.addColorStop(0,q[0]);g.addColorStop(.4,q[1]);g.addColorStop(1,q[2]);return g},
    sil(i){let e=LIS.S.get(i);if(!e){e=mk(i.width*LIS.fin,i.height*LIS.fin);const x=e.getContext('2d'),g=i.og||[0,0,i.width,i.height],F=LIS.fin;x.drawImage(i,0,0,e.width,e.height);x.globalCompositeOperation='source-in';x.translate(-g[0]*F,-g[1]*F);x.fillStyle=LIS.ton(x,{width:g[2]*F,height:g[3]*F});x.fillRect(g[0]*F-1,g[1]*F-1,e.width+2,e.height+2);LIS.S.set(i,e)}return e},
    px(c){if(LIS.P&&LIS.Pc===c)return LIS.P;LIS.Pc=c;const M={drawImage:(i,...a)=>c.drawImage(LIS.sil(i),...a)};
      return LIS.P=new Proxy(c,{get(t,k){let v=M[k];if(v)return v;v=t[k];if(typeof v!=='function')return v;return M[k]=v.bind(t)},set(t,k,v){t[k]=v;return true}})}};

  /* ---- suite des mouvements : ressorts (retard des pièces pendues, de la queue, des ailes, du feu). Horloge = o.t ; saut de temps : tout repart au repos ---- */
  const MV={t:null,dt:0,neuf:true,s:{},wx:0,vx:0,vit:0};
  function tic(t,c){const d=MV.t==null?9:t-MV.t;MV.neuf=d<0||d>.25;MV.dt=MV.neuf?0:d;MV.t=t;const T=c.getTransform(),k=Math.hypot(T.a,T.b)||1,x=T.e/k;if(MV.neuf)MV.vx=0;else if(MV.dt>0){const v=Math.max(-700,Math.min(700,(x-MV.wx)/MV.dt));MV.vx+=(v-MV.vx)*Math.min(1,MV.dt*14)}MV.wx=x}
  function res(n,but,w,z){let s=MV.s[n];if(!s||MV.neuf){s=MV.s[n]={x:but,v:0};return but}let d=MV.dt;while(d>1e-5){const h=Math.min(d,1/90);s.v+=((but-s.x)*w*w-2*z*w*s.v)*h;s.x+=s.v*h;d-=h}return s.x}
  const vit=n=>MV.s[n]?MV.s[n].v:0;

  /* ---- couronne : langues de feu souples, en trois tons, couchées par le mouvement ---- */
  const LAN=[[-68,-258,8,38,-10,1],[-22,-264,11,50,8,5],[-57,-262,12,64,-14,2],[-30,-267,12,72,2,4],[-44,-267,15,88,-8,3],[-52,-262,8,34,-6,7],[-36,-265,8,40,4,6]],TF=[[1,'#a5331a'],[.7,'#ea6a22'],[.4,'#ffc062'],[.17,'#fff0c0']];
  function langues(c,T,q,vent,L){LB.matiere.criniere(c,L.map(([x,y,w,h,l,k])=>[x,y+2,w,h*q*(1+.12*Math.sin(T*6.3+k*2.1)+.06*Math.sin(T*11+k)),l*.9+(vent||0)*(.7+.05*k),k]),T)}
  function couronne(c,T,warm,fz,vent){const q=Math.min(1.6,.78+.26*warm)*fz;langues(c,T,q,vent,LAN);
    for(let i=0;i<6;i++){const v=(T*.72+i/6)%1,x=-42+(i%4-1.5)*13+vent*.8*v+Math.sin(T*3+i*2)*7*v,y=-300-v*66*q,z=(5.6-v*5)*fz;if(z<.7)continue;LB.matiere.flammeche(c,x,y,Math.PI/2-vent*.01,z*2.6,i,T)}}

  /* ---- ailes : bras, avant-bras, cinq doigts ; la membrane se tend et se gonfle. Même repère et même envergure que les anciennes (racine en 0,0) ---- */
  const AIB=[[0,1,1,0,0],[1,0,1,0,0]];   /* cran 4 : membranes crevées, aile proche puis lointaine */
  const AIL={},WK={S:[0,-6],a1:Math.atan2(-90,70),l1:114,a2:Math.atan2(-52,78),l2:93.7,f:[[330,-178],[322,-84],[250,-46],[176,-24],[106,-6]].map(q=>[Math.atan2(q[1]+148,q[0]-148),Math.hypot(q[0]-148,q[1]+148)])};
  const trous=[[[.45,.62,.13],[.7,.35,.07]],[[.35,.55,.16],[.72,.72,.1]],[[.5,.6,.12],[.3,.32,.07]],[[.55,.66,.14]],[[.5,.6,.1]]];
  /* la charpente : coude, poignet, bouts des doigts, au repère de l'aile */
  const os_=q=>{const l1=q.l1||0,l2=q.l2||0,pli=q.pli||0,e2=WK.a2+l1*.7+pli*.5,S=WK.S,E=[S[0]+WK.l1*Math.cos(WK.a1+l1*.25-pli*.25),S[1]+WK.l1*Math.sin(WK.a1+l1*.25-pli*.25)],W=[E[0]+WK.l2*Math.cos(e2),E[1]+WK.l2*Math.sin(e2)];
    return{S,E,W,F:WK.f.map(([a,l],i)=>{const b=a+l1*.7+l2*(.55+.12*(4-i))+(1.75-a)*pli*.72;return[W[0]+l*Math.cos(b),W[1]+l*Math.sin(b)]})}};
  /* une aile ne passe pas à travers le sol, sans changer de taille : l'épaule monte, le poignet se casse d'autant (garde) et les doigts viennent se poser sur les dalles.
     doux : la reprise suit la profondeur, sans saut ; penche (rad) : jeté à terre par un contre, il garde sa pose. Rend [angle repris à l'épaule, pose] ; sd côté, an son angle, kx, ky ses échelles, M la poitrine, w comme aileV */
  const AILE_T={sol:16,max:1,garde:.6,doux:80,penche:[.95,1.25]};
  function aileSol(sd,x0,y0,an,kx,ky,M,w){const pose=d=>d?{...w,l2:(w.l2||0)+d*AILE_T.garde}:w,
    bas=d=>{const o=os_(pose(d)),co=Math.cos(an-d),si=Math.sin(an-d);let m=-1e9;for(const p of [o.W,...o.F]){const u=p[0]*kx,v=p[1]*ky;m=Math.max(m,M[1]*(x0+sd*(co*u-si*v))+M[3]*(y0+si*u+co*v)+M[5])}return m};
    const tr=bas(0)-AILE_T.sol;if(tr<=0)return[0,w];const P=AILE_T.penche,pe=1-cl((Math.abs(Math.atan2(M[1],M[0]))-P[0])/(P[1]-P[0]));if(pe<=0)return[0,w];let a=0,b=Math.min(AILE_T.max,tr/AILE_T.doux)*pe;if(bas(b)<AILE_T.sol)for(let i=0;i<9;i++){const m=(a+b)/2;bas(m)>AILE_T.sol?a=m:b=m}return[b,pose(b)]}
  function aileV(c,loin,rongee,w){const AB=!rongee&&NB>3?AIB[loin?1:0]:null;const q=w||{},cr=q.creux==null?.24:q.creux,{S,E,W,F}=os_(q);
    const pts=[...F,[44,12]],B=[6,44],T=q.t||0;
    let g=(AIL.g||(AIL.g=new WeakMap())).get(c);if(!g){const G=(a)=>lg(c,20,20,310,-130,a);g=[G([[0,'#3a1631'],[.4,'#6f2f41'],[.72,'#5a2742'],[1,'#33183c']]),G([[0,'#401a33'],[.38,'#8a4048'],[.7,'#6a3048'],[1,'#3a1c42']])];AIL.g.set(c,g)}
    const bord=(i,k)=>{const a=pts[i],b=pts[i+1],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],o=i===4?E:W;return[m[0]+(o[0]-m[0])*k,m[1]+(o[1]-m[1])*k]};
    const uv=(i,u,v)=>{const o=i===4?[(E[0]+W[0])/2,(E[1]+W[1])/2]:W,n=bord(i,cr*1.7+.02*Math.sin(T*3+i)),a=pts[i],b=pts[i+1],z=1-u,x=z*z*a[0]+2*z*u*n[0]+u*u*b[0],y=z*z*a[1]+2*z*u*n[1]+u*u*b[1];return[o[0]+(x-o[0])*v,o[1]+(y-o[1])*v]};
    /* la peau se déchire, elle ne se fend pas : DEC, l'accroc le long de l'os ; ouvre : un vrai trou, avec la tranche de la peau en haut, la braise qui la ronge dessous et le lambeau qui pend */
    const ux=(E[0]-S[0])/WK.l1,uy=(E[1]-S[1])/WK.l1,V=(u,v)=>[S[0]+ux*WK.l1*u-uy*v,S[1]+uy*WK.l1*u+ux*v],DEC=[[.93,9],[.84,13],[.8,23],[.7,20],[.63,37],[.55,29],[.44,41],[.38,27],[.24,30],[.34,18],[.46,17],[.55,12],[.66,14],[.78,9]].map(q=>V(...q));
    const ouvre=tr=>{const bord=(x,y,col)=>{c.beginPath();c.rect(-500,-500,1000,1000);tr(1,x,y);c.fillStyle=tn(col);c.fill('evenodd')};c.save();c.beginPath();tr(1,0,0);c.clip();bord(2.4,5.7,'#c4541f');bord(2.2,5.2,'#7c261c');bord(1.7,3.8,'#2a0e22');bord(-.5,-1.1,'#93475a');c.restore()};
    /* membrane */
    c.lineJoin='round';c.lineCap='round';
    for(let i=0;i<5;i++){const ronge=rongee||!!(AB&&AB[i]),a=pts[i],b=pts[i+1],n=bord(i,cr*1.7+.02*Math.sin(T*3+i)),o=i===4?E:W;
      const pan=()=>{c.beginPath();c.moveTo(o[0],o[1]);if(i===4){c.lineTo(W[0],W[1])}c.lineTo(a[0],a[1]);
        if(ronge){for(let j=1;j<=9;j++){const u=j/10,h=((i*37+j*53)%11)/11,p=uv(i,u,j%2?1-.05*h-(j===5?.12:0):.92-.13*h);c.lineTo(p[0],p[1])}c.lineTo(b[0],b[1])}
        else{const p=uv(i,.3,1),r=uv(i,.335,.93),s=uv(i,.37,1);c.quadraticCurveTo((a[0]+n[0])/2,(a[1]+n[1])/2,p[0],p[1]);c.lineTo(r[0],r[1]);c.lineTo(s[0],s[1]);c.quadraticCurveTo((b[0]+n[0])/2+(n[0]-b[0])*.1,(b[1]+n[1])/2+(n[1]-b[1])*.1,b[0],b[1])}
        if(i===4){c.lineTo(B[0],B[1]);c.lineTo(S[0],S[1])}c.closePath()};
      const tr=(k,dx=0,dy=0)=>{if(i===4){DEC.forEach((p,j)=>j?c.lineTo(p[0]+dx,p[1]+dy):c.moveTo(p[0]+dx,p[1]+dy));c.closePath()}if(ronge)for(const [u,v,r] of trous[i]){for(let j=0;j<=9;j++){const z=j/9*TAU,rr=r*k*(.75+.45*(((j*7+i*3)%5)/5)),p=uv(i,u+Math.cos(z)*rr,v+Math.sin(z)*rr*1.2);j?c.lineTo(p[0]+dx,p[1]+dy):c.moveTo(p[0]+dx,p[1]+dy)}c.closePath()}};
      pan();tr(1);c.fillStyle=g[loin?1:0];c.fill('evenodd');
      /* pli sombre sous le doigt, plan clair, tensions */
      const pl=(u0,u1,v,col)=>{const p=uv(i,u0,.98),r=uv(i,u1,v);c.beginPath();c.moveTo(o[0],o[1]);c.quadraticCurveTo((o[0]+p[0])/2+(r[0]-p[0])*.3,(o[1]+p[1])/2+(r[1]-p[1])*.3,p[0],p[1]);c.lineTo(r[0],r[1]);c.quadraticCurveTo((o[0]+r[0])/2,(o[1]+r[1])/2,o[0],o[1]);c.fillStyle=tn(col);c.fill()};
      c.save();pan();tr(1);c.clip('evenodd');
      if(!ronge){pl(.62,.97,.97,'rgba(14,2,28,.34)');pl(.04,.3,.95,'rgba(255,170,140,.10)');pl(.4,.52,.95,'rgba(255,170,140,.07)')}
      else pl(.8,.97,.8,'rgba(14,2,28,.3)');
      c.strokeStyle=tn('rgba(16,2,28,.3)');c.lineWidth=1.8;c.beginPath();for(const u of [.22,.46,.7]){const p=uv(i,u,.3),r=uv(i,u+.05,.62),s=uv(i,u,ronge?.74:.9);c.moveTo(p[0],p[1]);c.quadraticCurveTo(r[0],r[1],s[0],s[1])}c.stroke();
      c.restore();if(ronge||i===4)ouvre(tr);
      if(ronge){/* le bord rongé : la peau épaissie, puis la braise qui la mange au creux des accrocs seulement */
        const R_=[a];for(let j=1;j<=9;j++){const u=j/10,h=((i*37+j*53)%11)/11;R_.push(uv(i,u,j%2?1-.05*h-(j===5?.12:0):.92-.13*h))}R_.push(b);
        c.strokeStyle=tn('#4a1a2c');c.lineWidth=2.6;c.beginPath();R_.forEach((p,j)=>j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();
        for(let j=2;j<10;j+=2){const p=R_[j],q=R_[j-1],r=R_[j+1],k=.34+.2*((i+j)%3)/2,A=[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k],Z=[p[0]+(r[0]-p[0])*k,p[1]+(r[1]-p[1])*k],m=[p[0]+(o[0]-p[0])*.02,p[1]+(o[1]-p[1])*.02];c.fillStyle=tn('#d4501f');c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(p[0],p[1]);c.lineTo(Z[0],Z[1]);c.lineTo(m[0],m[1]);c.closePath();c.fill()}}
      else{c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(n[0],n[1],b[0],b[1]);c.strokeStyle=tn('rgba(255,190,156,'+(loin?.55:.38)+')');c.lineWidth=1.5;c.stroke()}}
    /* os : effilés, renflés aux articulations, arête claire au-dessus */
    const os=(A,Z,w0,w1,cb,col,li)=>{const dx=Z[0]-A[0],dy=Z[1]-A[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,mx=(A[0]+Z[0])/2+nx*cb*l,my=(A[1]+Z[1])/2+ny*cb*l,wm=(w0+w1)*.36;
      c.beginPath();c.moveTo(A[0]+nx*w0,A[1]+ny*w0);c.quadraticCurveTo(mx+nx*wm,my+ny*wm,Z[0]+nx*w1,Z[1]+ny*w1);c.lineTo(Z[0]-nx*w1,Z[1]-ny*w1);c.quadraticCurveTo(mx-nx*wm,my-ny*wm,A[0]-nx*w0,A[1]-ny*w0);c.closePath();c.fillStyle=tn(col);c.fill();
      c.beginPath();c.moveTo(A[0]-nx*w0*.55,A[1]-ny*w0*.55);c.quadraticCurveTo(mx-nx*wm*.6,my-ny*wm*.6,Z[0]-nx*w1*.6,Z[1]-ny*w1*.6);c.strokeStyle=tn(li);c.lineWidth=Math.max(1,w0*.26);c.stroke()};
    const noeud=(p,r)=>{c.fillStyle=tn('#22102c');c.beginPath();c.arc(p[0],p[1],r+1.4,0,TAU);c.fill();c.fillStyle=tn('#4e2b48');c.beginPath();c.arc(p[0],p[1],r,0,TAU);c.fill();c.fillStyle=tn('rgba(255,196,164,.6)');c.beginPath();c.arc(p[0]-r*.25,p[1]-r*.35,r*.4,0,TAU);c.fill()},
      ergot=(p,a,l,r)=>{const x=Math.cos(a),y=Math.sin(a);c.fillStyle=tn(CO[1]);c.beginPath();c.moveTo(p[0]-y*r,p[1]+x*r);c.quadraticCurveTo(p[0]+x*l*.6-y*r*.8,p[1]+y*l*.6+x*r*.8,p[0]+x*l+y*r*1.2,p[1]+y*l-x*r*1.2);c.quadraticCurveTo(p[0]+x*l*.4+y*r,p[1]+y*l*.4-x*r,p[0]+y*r,p[1]-x*r);c.closePath();c.fill();c.strokeStyle=tn('rgba(255,226,200,.6)');c.lineWidth=1;c.stroke()};
    const li=loin?'rgba(255,200,170,.7)':'rgba(255,190,160,.55)';
    for(let i=4;i>=0;i--){os(W,F[i],i?3.8:5,1.1,i?-.05-.012*i:-.03,'#2b1334',li);ergot(F[i],Math.atan2(F[i][1]-W[1],F[i][0]-W[0])+.25,i?9:18,i?1.6:2.6)}
    os(S,E,10,7,-.05,'#3a1b40',li);os(E,W,7.6,5.4,-.06,'#3a1b40',li);
    ergot(W,WK.a2-1.15,30,5);noeud(E,6.4);noeud(W,6.2);}
  function ailes(c,o,w){accord();if(!SP)build();const dr=(o.drop||0)+(o.plie||0)*26,co=Math.cos(o.lean||0),si=Math.sin(o.lean||0),sx=o.sx||1,tb=w.tombe||0,env=w.env||1,bat=w.bat||0,tt=MV.t||0;
    const a1=res('a1',bat,13,.75),a2=res('a2',bat,8.5,.6),ln=res('al',(o.lean||0),7,.7);
    for(const sd of [1,-1]){const x=sd*34,y=-238,pli=cl((1-env)*.35)+tb*.42,k=(sd>0?.66:.68)*Math.max(.8,env),ph=Math.sin(tt*1.7+(sd>0?0:.5));
      const X_=sx*co*x-si*y+si*PY,Y_=sx*si*x+co*y+PY+dr-co*PY,an=(w.dis||0)*sd+.14+bat*.8+tb*(sd>0?.5:.62)+(1-tb)*.012*ph,ky=k*(1-.1*tb),
        v={l1:(a1-bat)*1.1+(1-tb)*.02*Math.sin(tt*1.7-.7),l2:(a2-bat)*1.2+(1-tb)*.03*Math.sin(tt*1.7-1.5)+sd*((o.lean||0)-ln)*.5,pli,creux:.24+Math.max(-.1,Math.min(.14,-vit('a2')*.03))-tb*.06,t:tt+sd},[lv,vs]=aileSol(sd,X_,Y_,an,k,ky,[1,0,0,1,0,0],v);
      c.save();c.translate(X_,Y_);c.scale(sd,1);c.rotate(an-lv);c.scale(k,ky);aileV(c,sd<0,w.ronge,vs);c.restore()}}
  /* phase II : le même battement, dans le repère de l'appelant */
  function aileVol(c,sd,ang,ech,wo){accord();if(!SP)build();const n='v'+sd,b1=res(n+'1',ang,15,.8),b2=res(n+'2',ang,9.5,.62),tt=MV.t||0;c.save();c.scale(sd,1);c.rotate(ang);const k=ech*Math.max(.001,lp(.55,1,wo));c.scale(k,k);
    aileV(c,sd<0,false,{l1:(b1-ang)*.9,l2:(b2-ang)*1.05,pli:1-wo,creux:.24+Math.max(-.12,Math.min(.16,-vit(n+'2')*.028)),t:tt+sd});c.restore()}
  /* ---- articulations ---- */
  function ik(S,H,side,l1,l2){l1=l1||L1;l2=l2||L2;const dx=H[0]-S[0],dy=H[1]-S[1];let d=Math.hypot(dx,dy);const a=Math.atan2(dy,dx);d=Math.min(l1+l2-1,Math.max(Math.abs(l1-l2)+8,d));const b=Math.acos((l1*l1+d*d-l2*l2)/(2*l1*d)),e=a+side*b;return[[S[0]+l1*Math.cos(e),S[1]+l1*Math.sin(e)],[S[0]+d*Math.cos(a),S[1]+d*Math.sin(a)]]}
  /* main : g = prise (1 poing fermé), f = ouverture des doigts (0 repliés, 1 tendus), k = griffes sorties */
  function main(c,W,a,far,m){if(m.g>.55&&m.pr!=null)a=m.pr;if(m.g>.55){seg(c,m.ch?SP.poiP:SP.poi_[far],W[0],W[1],a);return}
    const wa=a+(m.po||0),sg=Math.max(-1,Math.min(1,(.75*Math.sin(wa)+.66*Math.cos(wa))*1.9)),cu=(lp(1.05,.12,m.f)*(1-.75*m.k)+m.g*.9)*sg,ev=.075+.07*m.f+.12*m.k;c.save();c.translate(W[0],W[1]);c.rotate(a+m.po);
    const dgt=(x,y,r,l,q)=>{const a1=r+cu*.55*q,a2=a1+cu*.85*q,x2=x+15*l*Math.cos(a1),y2=y+15*l*Math.sin(a1);seg(c,SP.p2[far],x2,y2,a2,l*(1+.55*m.k),l*(1+.12*m.k));seg(c,SP.p1[far],x,y,a1,l,l)};
    dgt(18,-10.5,-1.7*ev,.92,1);dgt(21,-3.6,-.5*ev,1.02,1);img(c,SP.pau[far]);dgt(21,3.6,.7*ev,1.02,1);dgt(17,10.5,2*ev,.9,1);
    {/* la main se retourne : le pouce traverse la paume, il ne saute pas d'un bord à l'autre */const u=Math.max(.4,Math.abs(sg)),q=sg/u*(.45+.55*u),b=1.1*q;seg(c,SP.p2[far],4+13*Math.cos(b),9*q+13*Math.sin(b),(.55-.2*m.k)*q,.85*(1+.4*m.k),.9);seg(c,SP.p1[far],4,9*q,b,.86,.95)}c.restore()}
  function bras(c,S,H,far,vn,m,sansMain){const [E,W]=ik(S,H,m&&m.cote!=null?m.cote:-1),a1=Math.atan2(E[1]-S[1],E[0]-S[0]),a2=Math.atan2(W[1]-E[1],W[0]-E[0]);
    seg(c,SP.br1[far],S[0],S[1],a1);if(vn>.01&&c!==LIS.P){c.save();c.globalAlpha*=vn;seg(c,SP.br1C[far],S[0],S[1],a1);c.restore()}
    if(!sansMain)main(c,W,a2,far,m);
    seg(c,SP.br2[far],E[0],E[1],a2);if(vn>.01&&c!==LIS.P){c.save();c.globalAlpha*=vn;seg(c,SP.br2C[far],E[0],E[1],a2);c.restore()}
    const ux=2*E[0]-S[0]-W[0],uy=2*E[1]-S[1]-W[1];seg(c,SP.cou[far],E[0],E[1],Math.hypot(ux,uy)<4?a1-1.57:Math.atan2(uy,ux),.92);return{S,E,W,an:m&&m.pr!=null&&m.g>.55?m.pr:a2}}
  /* le creux du poing, d'où part la chaîne qu'il tient ; b : ce que rend bras() */
  const creux=(b,x,y)=>{const C=Math.cos(b.an),S=Math.sin(b.an);return[b.W[0]+C*x-S*y,b.W[1]+S*x+C*y]},
    /* la chaîne traverse le poing : elle sort du côté où elle tire, un maillon paraît entre les doigts, le bout pend de l'autre côté ; de -1 à 1, sans saut quand la boule passe d'un côté à l'autre */
    cote=(b,T)=>{const G=creux(b,17,0);return Math.max(-1,Math.min(1,((T[1]-G[1])*Math.cos(b.an)-(T[0]-G[0])*Math.sin(b.an))/22))},sort=(b,T)=>creux(b,17,cote(b,T)*17),
    serre=(c,b,T)=>{const v=cote(b,T),k=v<0?1:-1,q=Math.abs(v),A=creux(b,17,-k*17),D=creux(b,17,k*19),l=(p,q,i)=>seg(c,SP.mai[i],(p[0]+q[0])/2,(p[1]+q[1])/2,Math.atan2(q[1]-p[1],q[0]-p[0]),.92);
      if(q>.15)l([D[0],D[1]],[D[0]+k*2,D[1]+13*q],0);const G=creux(b,17,0),d=[(A[0]-D[0])/36,(A[1]-D[1])/36];for(const [m,i] of[[0,0],[-15,1],[15,1]]){const M=[G[0]+d[0]*m,G[1]+d[1]*m];l([M[0]-d[0]*6,M[1]-d[1]*6],[M[0]+d[0]*6,M[1]+d[1]*6],i)}
      seg(c,SP.poiD,b.W[0],b.W[1],b.an)};
  /* chaîne : autant de maillons que sa longueur en demande, jamais un trou ; chacun passe dans le suivant. n : 0, les compter ; rend l'angle du bout */
  const CHX=new Float32Array(65),CHY=new Float32Array(65),CHL=new Float32Array(65);
  /* suit : nom d'une chaîne qui bouge sans cesse ; elle garde son nombre de maillons tant qu'il lui va, sinon ils se redistribuent d'un coup au moindre balancement */
  const CHN={};
  function chaine(c,p,k,suit){let L=0;for(let i=0;i<=64;i++){const u=i/64,v=1-u,a=v*v*v,b=3*v*v*u,d=3*v*u*u,e=u*u*u;CHX[i]=a*p[0][0]+b*p[1][0]+d*p[2][0]+e*p[3][0];CHY[i]=a*p[0][1]+b*p[1][1]+d*p[2][1]+e*p[3][1];if(i)L+=Math.hypot(CHX[i]-CHX[i-1],CHY[i]-CHY[i-1]);CHL[i]=L}
    const l=L/(PAS*k),n=suit&&Math.abs(l-CHN[suit])<1.3?CHN[suit]:Math.max(1,Math.round(l)),M=[];if(suit)CHN[suit]=n;let j=0;for(let i=0;i<n;i++){const d=(i+.5)*L/n;while(j<63&&CHL[j+1]<d)j++;const f=(d-CHL[j])/((CHL[j+1]-CHL[j])||1);M.push([lp(CHX[j],CHX[j+1],f),lp(CHY[j],CHY[j+1],f),Math.atan2(CHY[j+1]-CHY[j],CHX[j+1]-CHX[j])])}
    const e=Math.max(.86,Math.min(1.16,L/n/(PAS*k)))*k;for(const [s,q] of[[0,0],[1,1],[2,0]])for(let i=q;i<n;i+=2){if(s===2&&i===n-1)continue;const m=M[i],r=Math.cos(m[2])<0;seg(c,SP.mai[s],m[0],m[1],m[2]+(r?Math.PI:0),r?-e:e,k)}
    return n?M[n-1][2]:0}
  /* où la chaîne qu'on vient de tracer entre dans la boule (k : son échelle) : le collier se met là, même chaîne molle */
  function entree(k){const X=CHX[64],Y=CHY[64];let i=0;while(i<56&&Math.hypot(CHX[i]-X,CHY[i]-Y)>26*k)i++;return Math.atan2(CHY[i]-Y,CHX[i]-X)}
  /* la boule pendue à la platine de sa hanche */
  function pendue(c,a){c.translate(0,33);boulet(c,a,.8,-Math.PI/2)}
  /* boule : les piques et la braise tournent, la lumière reste */
  /* d : d'où vient la chaîne ; son collier est rivé de ce côté */
  function boulet(c,a,k,d){c.scale(k,k);seg(c,SP.balP,0,0,a);if(d!=null)seg(c,SP.col,0,0,d);img(c,SP.balC);seg(c,SP.balF,0,0,a)}
  /* ---- queue ---- */
  const COLQ={sx:.82},NQ=13,QX=new Float32Array(NQ+2),QY=new Float32Array(NQ+2);
  const queueSol=o=>[[30,-130],[150-(o.lean||0)*40,-56],[120,18],[232+(o.rage||0)*6,-26-(o.rage||0)*34]].map((q,i)=>i?[30+(q[0]-30)*COLQ.sx,q[1]]:q);
  function queue(c,Pt,o,vie){const f=u=>{const v=1-u;return[0,1].map(k=>v*v*v*Pt[0][k]+3*v*v*u*Pt[1][k]+3*v*u*u*Pt[2][k]+u*u*u*Pt[3][k])};
    /* longueur d'arc : écailles régulières */
    let L=0,p=f(0);const T=[0],M=28;for(let i=1;i<=M;i++){const q=f(i/M);L+=Math.hypot(q[0]-p[0],q[1]-p[1]);T.push(L);p=q}
    const inv=s=>{let i=1;while(i<M&&T[i]<s)i++;return(i-1+(s-T[i-1])/((T[i]-T[i-1])||1))/M};
    for(let i=0;i<=NQ;i++){const u=inv(L*Math.pow(i/NQ,.9)),q=f(u),a=f(Math.max(0,u-.02)),b=f(Math.min(1,u+.02)),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,w=vie*4.5*Math.pow(i/NQ,1.3)*Math.sin((o.t||0)*1.9-i*.55);QX[i]=q[0]-(b[1]-a[1])/l*w;QY[i]=q[1]+(b[0]-a[0])/l*w}
    const an=i=>Math.atan2(QY[Math.min(NQ,i+1)]-QY[Math.max(0,i-1)],QX[Math.min(NQ,i+1)]-QX[Math.max(0,i-1)]);
    seg(c,SP.lam,QX[NQ],QY[NQ],Math.atan2(QY[NQ]-QY[NQ-1],QX[NQ]-QX[NQ-1]));
    for(let i=NQ-1;i>=0;i--){const u=i/NQ,w=(25*(1-u)+6.5)/24,l=Math.hypot(QX[i+1]-QX[i],QY[i+1]-QY[i]),a=an(i),x=(QX[i]+QX[i+1])/2,y=(QY[i]+QY[i+1])/2,k=Math.max(w*.72,l/34);
      if(i%2===0&&i>1&&i<NQ-1){const z=w*1.05+.16;seg(c,SP.epi,x+Math.sin(a)*21*w,y-Math.cos(a)*21*w,a,z)}
      seg(c,SP.eca[w<.62?1:0],x,y,a,k,w)}}

  /* ---- assemblage ---- */
  const STOW={P:[94,-256],a:-62,g:50,wN:0,wF:0,s:0,r:1};
  function frame(o){const dr=o.drop+(o.plie||0)*26,co=Math.cos(o.lean),si=Math.sin(o.lean),A=[o.sx*co,o.sx*si,-si,co,si*PY,PY+dr-co*PY];return{A,dr,pt:(x,y)=>[A[0]*x+A[2]*y+A[4],A[1]*x+A[3]*y+A[5]]}}
  const rep=(o,dr,k,py)=>{const co=Math.cos(o.lean*k),si=Math.sin(o.lean*k),sx=1+(o.sx-1)*k,B=[sx*co,sx*si,-si,co,si*py,py+dr-co*py];return{A:B,pt:(x,y)=>[B[0]*x+B[2]*y+B[4],B[1]*x+B[3]*y+B[5]]}};
  /* ==== blessures des rages, refaites (planche docs/planches/c1-blessures-2.html) ====
     Quatre crans, un par rage, qui s'ajoutent : 1 l'épaulière et la jambière éclatent, 2 le flanc s'ouvre, une corne et la lanière partent, 3 les brassards brûlent et la croûte des avant-bras éclate d'un côté, 4 les cuirs, la cuisse et les ailes.
     Une cassure part toujours d'un bord et change la silhouette ; dessous, la croûte est épaisse, puis des côtes de basalte, puis la braise. */
  let NOTE=null;
  const PLC=(()=>{
    const X=L=>WX?L.map(p=>[WX(p[0]),p[1]]):L,poly=(c,L,col)=>{c.fillStyle=col;c.beginPath();X(L).forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()},
      tr=(c,L)=>{c.beginPath();X(L).forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath()},cen=L=>[L.reduce((a,p)=>a+p[0],0)/L.length,L.reduce((a,p)=>a+p[1],0)/L.length],dv=L=>'M'+L.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')+'Z';
    const ligne=(c,L,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();X(L).forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()};
    /* fêlure : large au départ de la plaie, elle s'amincit et meurt ; lit creusé, braise, cœur */
    function fente(c,L,w){if(NOTE)NOTE.push([L,w*1.7]);fendu(c,L,w,1)}
    /* côte de basalte à contre-jour : corps sombre, arête claire dessus, dessous rougi par la braise */
    function cote(c,P0,w,v){const N=12,q=u=>[0,1].map(k=>(1-u)*(1-u)*P0[0][k]+2*u*(1-u)*P0[1][k]+u*u*P0[2][k]),S=[];for(let i=0;i<=N;i++){const u=i/N,p=q(u),a=q(Math.max(0,u-.03)),b=q(Math.min(1,u+.03)),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;let n=[(b[1]-a[1])/l,-(b[0]-a[0])/l];if(n[1]>0)n=[-n[0],-n[1]];S.push([p,n,w*(.78+.42*Math.abs(u-.4))])}
      const bd=(a,b,col)=>poly(c,S.map(([p,n,z])=>[p[0]+n[0]*z*a,p[1]+n[1]*z*a]).concat(S.map(([p,n,z])=>[p[0]+n[0]*z*b,p[1]+n[1]*z*b]).reverse()),col);
      bd(1.35,-1.5,'rgba(10,0,14,.85)');bd(1,-1,v||'#2a1130');bd(1,.2,'#4a2444');bd(1,.62,'#8a5a72');bd(-.35,-1,'#7c1f16');bd(-.68,-1.05,'#ff8b35')}
    /* plaie : L contour (repère de la pièce), o : m le cœur de la braise, ep épaisseur de la croûte, n [tranche sombre, moyenne, claire], cotes, fentes, hors la partie qui quitte la silhouette, feu 0 à 1 */
    function breche(c,L,o){if(NOTE)NOTE.push([L]);const m=o.m||cen(L),mx0=X([m])[0][0],ce=o.ce||cen(L),ep=o.ep||6,n=L.length,q=LB.da.rn(o.s||5),R=Math.max(...L.map(p=>Math.hypot(p[0]-m[0],p[1]-m[1]))),F=o.feu==null?1:o.feu,T=o.n||['#2c1230','#6d3a50','#a06a78'];
      /* la plaie éclaire la pierre autour */
      c.save();c.globalCompositeOperation='source-atop';{const g=c.createRadialGradient(mx0,m[1],R*.35,mx0,m[1],R*1.45);g.addColorStop(0,'rgba(255,110,40,'+(o.hal||.3)*F+')');g.addColorStop(.6,'rgba(216,64,30,'+(o.hal||.3)*.25*F+')');g.addColorStop(1,'rgba(216,64,30,0)');DF.set.call(c,g);c.fillRect(m[0]-R*2,m[1]-R*2,R*4,R*4)}
      for(const f of o.fentes||[])fente(c,f[0],f[1]);
      tr(c,L);c.clip();c.fillStyle='#12030e';c.fillRect(m[0]-R*2,m[1]-R*2,R*4,R*4);
      /* la braise, en aplats qui se resserrent vers le cœur */
      if(F>.05){const g=c.createRadialGradient(mx0,m[1],0,mx0,m[1],R*(.55+.45*F));[[0,'#ffc777'],[.16,'#ff8b35'],[.38,'#c63d17'],[.66,'#64161a'],[1,'#1c0610']].forEach(q=>g.addColorStop(q[0],q[1]));DF.set.call(c,g);c.fillRect(m[0]-R*2,m[1]-R*2,R*4,R*4)}
      /* des braises tassées au fond, inégales */
      for(let i=0;i<7;i++){const a=q()*TAU,d=R*.5*Math.sqrt(q()),x=m[0]+Math.cos(a)*d,y=m[1]+Math.sin(a)*d*.7,z=R*(.07+.09*q());if(F>.05)poly(c,[[x-z,y+z*.3],[x-z*.3,y-z*.7],[x+z*.8,y-z*.4],[x+z,y+z*.4],[x,y+z*.8]],i%3?'rgba(58,12,24,.55)':'rgba(255,217,140,.5)')}
      for(const [P0,w,v] of o.cotes||[])cote(c,P0,w,v);
      /* le bord du haut fait de l'ombre dans le creux */
      c.save();c.translate(1.5,2.5);tr(c,L);c.restore();c.lineJoin='round';c.strokeStyle='rgba(8,0,16,.5)';c.lineWidth=ep*2.7;c.stroke();c.restore();
      /* tranche de la croûte : épaisse là où elle regarde la lumière */
      c.save();if(o.libre)0;else c.globalCompositeOperation='source-atop';
      const I=L.map((p,i)=>{const d=Math.hypot(p[0]-ce[0],p[1]-ce[1])||1,fa=((p[0]-ce[0])*.5+(p[1]-ce[1])*.86)/d,e=Math.min(d*.6,ep*(.8+.7*fa)*(.75+.55*q())+1.2);return[p[0]+(ce[0]-p[0])/d*e,p[1]+(ce[1]-p[1])/d*e]});
      for(let i=0;i<n;i++){const A=L[i],B=L[(i+1)%n],a=I[i],b=I[(i+1)%n],mx=(A[0]+B[0])/2-ce[0],my=(A[1]+B[1])/2-ce[1],f=(mx*.5+my*.86)/(Math.hypot(mx,my)||1);poly(c,[A,B,b,a],f>.45?T[2]:f>-.1?T[1]:T[0]);
        const u=.6;poly(c,[[lp(A[0],a[0],u),lp(A[1],a[1],u)],[lp(B[0],b[0],u),lp(B[1],b[1],u)],b,a],f>.45?'#b8431c':f>-.1?'#6a1c1a':'#3a0c18');if(f>.2)ligne(c,[a,b],'#ffb45c',.4+.7*f)}
      for(let i=0;i<n;i++){const A=L[i],B=L[(i+1)%n],mx=(A[0]+B[0])/2-ce[0],my=(A[1]+B[1])/2-ce[1],f=(mx*.5+my*.86)/(Math.hypot(mx,my)||1);if(f>.1)ligne(c,[A,B],'rgba(255,220,196,.6)',.8);else ligne(c,[A,B],'rgba(10,0,16,.85)',1.7)}
      c.restore();
      if(o.hors){c.save();c.globalCompositeOperation='destination-out';poly(c,o.hors,'#000');c.restore();
        /* là où la croûte manque jusqu'au bord, la paroi du fond garde une arête chauffée */
        if(o.paroi){c.save();c.globalCompositeOperation='source-atop';ligne(c,o.paroi,'#1a0612',5);ligne(c,o.paroi,'#d9481a',2);ligne(c,o.paroi,'#ffb45c',.8);c.restore()}}
    }
    const bloc=(c,L,T,o)=>pc(c,dv(L),T[1],[[dv([L[0],L[1],L[2],cen(L)]),T[3]],[dv([cen(L),...L.slice(-3)]),T[0]]],Object.assign({ao:4,e:1.1,mat:0},o||{}));
    return{poly,tr,ligne,fente,cote,breche,bloc,cen,dv}})();
  const {breche,fente,poly:polyB,ligne:ligneB}=PLC;
  const ouvreP=(c,L)=>{c.save();c.globalCompositeOperation='destination-out';PLC.tr(c,L);c.fillStyle='#000';c.fill();c.restore()};
  /* tranche de fer arraché le long d'une ligne : sombre, puis rouge, puis un fil clair ; d = vers l'intérieur de la plaque */
  function arrache(c,L,d,fer){c.save();c.globalCompositeOperation='source-atop';const O=(k,z)=>L.map((p,i)=>[p[0]+d[0]*k*(i%2?1:.55)+(z||0),p[1]+d[1]*k]);polyB(c,[...L,...O(8).reverse()],'#1c0a16');polyB(c,[...L,...O(5.6).reverse()],'#6a4a5e');polyB(c,[...L,...O(3.2).reverse()],'#c9a9ae');ligneB(c,O(6.4),fer?'#7a3428':'#d9481a',fer?1.1:1.5);if(fer)L.slice(1).forEach((q,i)=>{const p=L[i],w=.25+.5*((i*7%5)/5);ligneB(c,[p,[p[0]+(q[0]-p[0])*(.55+w*.6),p[1]+(q[1]-p[1])*(.55+w*.6)]],'rgba(255,236,216,'+(i%2?.3:.75)+')',i%2?.7:1)});else ligneB(c,L,'rgba(255,236,216,.85)',1.1);c.restore()}

  /* ---- cran 1 ---- */
  const EP_L=[[-107,-270],[-99,-251],[-108,-243],[-95,-229],[-102,-218],[-94,-207],[-98,-192]];
  function paulL1(c){paulL(c);ouvreP(c,[...EP_L,[-150,-190],[-150,-270]]);arrache(c,EP_L,[1,.15],1);
    c.save();c.globalCompositeOperation='source-atop';casseFer(c,[[-102,-254],[-91,-250.5],[-84,-253],[-73,-248],[-84,-247.5],[-91,-243.5],[-104,-246]]);casseFer(c,[[-98,-233],[-88,-235],[-82,-229],[-73,-223],[-84,-224],[-90,-228],[-98,-224]]);c.restore();
    /* une lame de la plaque tient encore par un rivet, pliée vers le bas */
    fer(c,'M-86 -217L-97 -214L-105 -205L-109 -192L-104 -194L-102 -186L-96 -193L-93 -200L-85 -205Z',FE.f,[['M-86 -217L-97 -214L-105 -205L-109 -192L-103 -198L-97 -206L-86 -211Z',FE.f[3]],['M-102 -186L-96 -193L-93 -200L-85 -205L-86 -208L-97 -201L-102 -193Z',FE.f[0]]],{ao:7,e:1.3});rivet(c,-93,-210,1.8)}
  /* l'épaule de pierre, à nu : la croûte a sauté avec le fer */
  function bras1F(c,f){bras1(c,f==null?1:f);const L=[[-30,-20],[-12,-24],[-3,-16],[9,-19],[19,-8],[14,1],[21,9],[8,17],[-4,12],[-12,22],[-30,16]];
    breche(c,L,{m:[-3,-2],ep:5.5,s:8,cotes:[[[[-20,-14],[-2,-10],[8,14]],2.9],[[[-22,2],[-8,4],[0,18]],2.6]],fentes:[[[[19,-8],[31,-13],[38,-6],[52,-10],[60,-5]],2.3],[[[21,9],[33,8],[42,15]],1.9]]})}
  /* genouillère arrachée : la rotule de basalte, fendue, une moitié de plaque pend encore au bord */
  function genou1(c,f){const T=f?TP.f:TP.n,F=f?FE.f:FE.n;
    pc(c,'M-19 -10C-15 -20 6 -20 14 -9L15 6C9 15 -10 17 -17 9Z',T[1],[['M-19 -10C-15 -20 -4 -19 -2 -14L-6 12L-17 9Z',T[2]]],{ao:7});
    breche(c,[[-26,-8],[-14,-11],[-9,-4],[-2,-10],[5,-2],[-1,4],[2,12],[-8,9],[-14,16],[-26,8]],{m:[-9,1],ep:3.6,s:3,ce:[-10,1],cotes:[[[[-17,-4],[-9,0],[-10,11]],2]],fentes:[[[[5,-2],[10,-4],[13,-10]],1.6]],hors:[[-30,-3],[-17,-4],[-13,1],[-18,6],[-30,7]]});
    fer(c,'M3 -17L13 -12L17 -4L15 8L8 14L10 6L4 3L9 -4L2 -9Z',F,[['M3 -17L13 -12L10 -4L2 -9Z',F[3]],['M9 -4L17 -4L15 8L8 14L10 6L4 3Z',F[0]]],{ao:5,e:1.3});rivet(c,11,-6,1.8);rivet(c,12,4,1.6)}
  /* le tibia : la jambière a lâché, il en reste le bas tordu ; la croûte s'écaille sur la braise */
  function tibia1(c,f){const T=f?TP.f:TP.n,F=f?FE.f:FE.n;pc(c,'M-15 -9C-19 6 -18 20 -14 32C-12 38 -14 42 -13 48C-11 60 11 60 13 48C14 43 12 40 13 36C24 26 27 6 17 -9C9 -18 -8 -18 -15 -9Z',T[1],[['M-15 -9C-19 6 -18 20 -14 32L-7 40C-9 20 -8 4 -4 -14Z',T[2]],['M6 -14C2 8 4 30 2 58L30 58V-14Z',T[0]],['M8 -10C20 0 20 22 11 34C12 20 12 4 8 -10Z',T[2]]],{ao:7});
    breche(c,[[-24,-6],[-12,-9],[-5,-3],[-9,5],[-1,11],[-7,18],[-3,26],[-13,24],[-24,28]],{m:[-13,8],ce:[-13,9],ep:3.8,s:12,cotes:[[[[-19,2],[-12,4],[-7,12]],2],[[[-20,14],[-13,15],[-8,22]],1.9]],fentes:[[[[-1,11],[6,8],[10,14],[14,12]],1.7]],hors:[[-28,-2],[-17,-1],[-14,6],[-18,12],[-15,20],[-28,24]]});
    fer(c,'M-17 26L-10 30L-4 24L2 31L5 22L4 34L0 40L-9 44L-17 38Z',F,[['M-17 26L-10 30L-8 43L-17 38Z',F[3]],['M2 31L5 22L4 34L0 40L-3 41Z',F[0]]],{ao:5,e:1.2});rivet(c,-12,35,1.5)}
  /* ---- cran 2 ---- */
  /* le flanc : un pan de la poitrine et du ventre parti, les côtes de basalte sur la braise */
  const FL=[[112,-224],[86,-226],[72,-217],[78,-208],[56,-207],[44,-195],[50,-187],[30,-184],[20,-171],[28,-162],[14,-153],[25,-140],[46,-133],[112,-128]],
    FLH=[[114,-222],[97,-222],[91,-211],[82,-201],[79,-190],[70,-181],[66,-169],[60,-158],[58,-147],[54,-136],[114,-126]],FLF=[[[[56,-207],[44,-213],[36,-208],[22,-216],[12,-212]],3],[[[20,-171],[8,-175],[-2,-169],[-14,-174]],2.6],[[[72,-217],[66,-227],[56,-231]],2.1]],
    FLC=[[[[38,-194],[66,-208],[92,-198]],5],[[[22,-178],[54,-191],[86,-177]],4.8],[[[16,-161],[46,-174],[76,-159]],4.4],[[[20,-146],[42,-157],[66,-145]],3.6]];
  const flanc=c=>breche(c,FL,{hal:.16,m:[48,-172],ce:[60,-176],ep:7,s:21,cotes:FLC,fentes:FLF,hors:FLH});
  function poi2(c){poitrine(c);cou(c);flanc(c)}
  function ventre2(c){ventre(c);flanc(c)}
  /* corne lointaine cassée net */
  const CL_L=[[-112,-268],[-101,-272],[-103,-280],[-94,-283],[-92,-291],[-80,-290]];
  function corneL2(c){corne(c,COR_L,13,7);ouvreP(c,[...CL_L,[-70,-340],[-130,-340]]);arrache(c,CL_L,[.4,1])}
  /* la tête : lanière partie, front fendu, l'œil proche à demi fermé par l'éclat, une défense cassée plus bas (mâchoire) */
  const front=c=>breche(c,[[-100,-284],[-66,-290],[-52,-280],[-57,-271],[-46,-265],[-53,-258],[-62,-261],[-66,-252],[-75,-256],[-82,-247],[-100,-250]],{hal:.16,m:[-72,-265],ce:[-72,-266],ep:4.6,s:31,cotes:[],fentes:[[[[-46,-265],[-37,-260],[-33,-250],[-24,-246]],2.1],[[[-52,-280],[-42,-278],[-36,-271],[-27,-272]],1.8]],hors:[[-104,-290],[-60,-290],[-64,-275],[-71,-270],[-70,-262],[-79,-259],[-84,-252],[-104,-248]]});
  function tete2(c,b){tete(c,b);front(c)}
  /* pendant le demi-tour : la mâchoire entière, sa défense de devant cassée net au même endroit que de profil */
  function machoireT(c){machoire2(c);ouvreP(c,[[-96,-240],[-68,-240],[-71,-213],[-74.5,-209],[-77,-214],[-81,-208.5],[-96,-212]])}
  function machoire2(c){machoire(c);ouvreP(c,[[-44,-236],[-34,-219],[-30,-222],[-26,-217],[-20,-221],[-10,-218],[-6,-236]]);fente(c,[[-28,-206],[-34,-198],[-31,-190],[-38,-183]],1.7)}
  /* ---- cran 3 : l'avant-bras garde son volume ; le brassard a brûlé, la croûte éclate du côté éclairé ---- */
  function bras3(c,f){const T=f?TP.f:TP.n,U=f?CU.f:CU.n;
    /* la pierre entière : le bras garde tout son volume */
    pc(c,'M-15 -12C-4 -23 14 -25 30 -22L70 -15C74 -8 74 8 70 14L32 22C14 26 -6 23 -15 11C-19 4 -19 -5 -15 -12Z',T[1],[['M-18 -26H74V-5C44 -9 12 -10 -18 -4Z',T[0]],['M-12 13C8 8 40 7 70 6V24H-8Z',T[2]],['M10 24C28 19 48 16 68 11L64 17L32 24Z',T[3]]],{ao:7,ar:'rgba(255,190,160,.12)'});
    st(c,'M4 -9C20 -13 42 -12 64 -8M50 -14L56 -7L53 1','rgba(8,0,18,.5)',1.8);
    /* le cuir a lâché : la croûte éclate du côté éclairé, depuis le bord, jamais jusqu'à l'autre côté */
    const L=f?[[20,30],[17,17],[23,10],[20,2],[30,-3],[37,3],[45,-1],[51,6],[48,13],[54,20],[52,30]]:[[13,32],[11,18],[17,11],[14,3],[23,-3],[31,-1],[37,-7],[46,-2],[49,5],[57,8],[54,15],[60,22],[57,32]];
    breche(c,L,{m:f?[35,13]:[35,11],ce:f?[36,10]:[35,8],ep:5,s:f?44:41,feu:f?.85:.95,hal:.2,cotes:f?[[[[22,6],[30,10],[31,21]],3.2],[[[36,4],[43,9],[43,20]],3]]:[[[[17,8],[25,12],[26,22]],3.4],[[[29,2],[37,8],[38,20]],3.6],[[[43,2],[50,9],[49,19]],3]],
      fentes:f?[[[[20,2],[12,-1],[7,-7],[0,-6]],1.8]]:[[[[14,3],[7,-1],[3,-8],[-6,-7]],2.1],[[[46,-2],[53,-6],[60,-4],[66,-8]],1.7]],
      hors:f?[[25,40],[24,21.5],[31,19],[36,21],[42,17.5],[48,19],[50,40]]:[[17,40],[18,22.5],[25,20],[31,22],[38,18],[45,19.5],[53,16.5],[56,40]]});
    /* ce qui reste du brassard : l'ourlet du coude, roussi, et un lambeau au poignet qui passe derrière la plaie */
    cuir(c,'M14 -23Q8 0 11 18L16 12L13 4L20 -3L17 -10L27 -13L24 -18L30 -21.8Z',['#1a0a12',U[0],U[1],U[2]],[['M8 -26H32V-12H8Z',U[0]]],{ao:4,e:1});ligneB(c,[[30,-21],[24,-18],[27,-13],[17,-10],[20,-3],[13,4],[16,12]],'#c2481c',1);
    cuir(c,'M46 -19L71 -16.4Q76 0 71 16.4L62 17.8L64 10L58 6L62 -1L53 -6L55 -12Z',['#1a0a12',U[0],U[1],U[2]],[['M44 -22H78V-8Q60 -11 44 -10Z',U[0]]],{ao:5,e:1});ligneB(c,[[46,-19],[55,-12],[53,-6],[62,-1],[58,6],[64,10],[62,17]],'#c2481c',1);
    cuir(c,`M64 -17Q58.6 0 64 17L69.6 16.4Q64.6 0 69.6 -16.4Z`,[U[0],U[1],U[2],U[3]],[['M56 -24H73V-6H56Z',U[0]]],{ao:3.4,e:.9});boucle(c,64.8,6,.06,.7);couture(c,'M54 -15Q62 -15 69 -13',.7)}
  /* ---- cran 4 ---- */
  function cuisse4(c,f){cuisse(c,f?TP.f:TP.n);breche(c,[[-46,-10],[-28,-14],[-18,-6],[-24,3],[-11,8],[-17,18],[-6,26],[-13,34],[-5,43],[-18,44],[-26,52],[-46,48]],{m:[-24,20],ce:[-24,19],ep:6,s:52,cotes:[[[[-34,0],[-22,4],[-13,16]],3.4],[[[-36,16],[-24,20],[-12,30]],3.6],[[[-32,32],[-22,34],[-13,42]],3]],fentes:[[[[-11,8],[0,4],[7,11],[17,6]],2.4],[[[-6,26],[4,29],[9,38]],2]],hors:[[-48,-6],[-31,-5],[-29,6],[-32,15],[-29,25],[-31,34],[-27,42],[-48,44]]})}
  function bassin4(c){bassin(c);ouvreP(c,[[20,-160],[23,-141],[29,-136],[24,-130],[31,-126],[26,-120],[33,-108],[70,-100],[70,-160]]);
    ligneB(c,[[23,-143],[29,-136],[24,-130],[31,-126],[26,-119]],'#120509',3);ligneB(c,[[22.4,-143],[28,-136],[23,-130],[30,-126],[25,-119]],'rgba(214,134,88,.85)',1);
    /* le bout de ceinture pend */
    cuir(c,'M24 -130C30 -122 33 -114 31 -104L36 -96L29 -98L26 -90L22 -99C24 -110 22 -120 16 -126Z',CU.n,[['M24 -130C27 -120 29 -110 27 -98L22 -99C24 -110 22 -120 16 -126Z',CU.n[2]]],{ao:4,e:1});couture(c,'M22 -124C27 -116 28 -108 26 -100',.8)}
  function pagne4(c){pagne(c);ouvreP(c,[[20,-10],[7,-6],[9,8],[3,14],[6,22],[0,27],[2,60],[24,60]]);ligneB(c,[[7,-6],[9,8],[3,14],[6,22],[0,27],[1,36]],'#e2591f',1.1)}
  /* ---- les pièces d'un cran, une par étape ; X hérite du cran d'avant. NB : cran à l'écran ---- */
  let NB=0;
  const cuit=(q,box,fn,deb,lux,bl)=>{const L0=LUX;LUX=lux||[-.72,-.7];BLF=bl||BASE[1];NOTE=[];const b=bake(box,fn);if(NOTE.length)b.pl=NOTE;NOTE=BLF=null;LUX=L0;if(deb)lave(b);if(q&&q.muet)b.muet=1;return b};
  /* surcouche de braise : elle s'arrête au bord de la plaie */
  const sans=(b,L)=>{const e=mk(b.e.width,b.e.height),x=e.getContext('2d'),r=b.e.width/b.box[2];x.drawImage(b.e,0,0);x.setTransform(r,0,0,r,-b.box[0]*r,-b.box[1]*r);ouvreP(x,L);return{e,box:b.box}};
  const BRL=[.12,.99],EP_H=[...EP_L,[-150,-190],[-150,-270]],B2T=[[8,-3],[8,40],[62,40],[62,2],[40,-8]];
  const CR={
    1:function*(X){X.paulL=cuit(X.paulL,[-146,-262,110,98],paulL1,1);yield;X.paulLC=sans(X.paulLC,EP_H);yield;X.br1=[X.br1[0],cuit(X.br1[1],[-32,-38,122,76],x=>bras1F(x,1),0,BRL)];yield;X.gen=[cuit(X.gen[0],[-50,-24,70,48],x=>genou1(x,0),1),X.gen[1]];yield;X.tib=[cuit(X.tib[0],[-30,-22,64,82],x=>tibia1(x,0),1),X.tib[1]];yield},
    2:function*(X){X.poi=tache(cuit(X.poi,[-96,-270,198,122],poi2,1),-44,-212,74,46,.72);yield;X.ven=cuit(X.ven,[-68,-196,150,82],ventre2,1);yield;X.poiC=sans(X.poiC,FL);X.poiR=sans(X.poiR,FL);X.venC=sans(X.venC,FL);yield;X.corL=cuit(X.corL,[-124,-326,84,84],corneL2);yield;
      X.tet=cuit(X.tet,[-94,-336,174,144],x=>tete2(x),1,0,BASE[3]);yield;X.tetB=cuit(X.tetB,[-94,-336,174,144],x=>tete2(x,true),1,0,BASE[3]);yield;X.mac=cuit(X.mac,[-92,-232,84,60],machoire2);yield},
    3:function*(X){const b=[];for(const f of [0,1]){b[f]=cuit(X.br2[f],[-26,-34,108,80],x=>bras3(x,f),0,BRL);yield}X.br2=b;X.br2C=X.br2C.map(q=>sans(q,B2T));yield},
    4:function*(X){X.cui=[cuit(X.cui[0],[-48,-36,88,110],x=>cuisse4(x,0),1),X.cui[1]];yield;X.bas=cuit(X.bas,[-60,-160,122,76],bassin4,1);yield;X.pag=cuit(X.pag,[-22,-10,42,66],pagne4,1);yield;
      X.tasN=cuit(X.tasN,[-28,-8,56,64],x=>tassette(x,44,50,CU.n,1),1,0,BASE[3]);X.tasF=cuit(X.tasF,[-24,-8,48,58],x=>tassette(x,36,46,CU.f,-1),1,0,BASE[3]);yield}};
  /* cran du corps : ce qui a cassé pendant la phase (o.bl), jamais moins que ce qui l'était en y entrant */
  const cranDe=o=>{const b=o.bl||{};return Math.max(BASE[PH].n,b.t?4:b.b?3:b.s?2:b.g?1:0)};
  function etat(i){if(i<=BASE[PH].n)return{X:SP};const V=SP.V||(SP.V=[]);if(!V[i]){const X=Object.create(etat(i-1).X);V[i]={X,it:CR[i](X)}}return V[i]}
  function jeu(n){for(let i=BASE[PH].n+1;i<=n;i++){const e=etat(i);if(e.it){for(const _ of e.it);e.it=null}}return etat(n).X}
  /* le corps de l'image : son cran, puis ses plaies de rage (27-plaies.js). bl.av : le premier coup du dernier contre du pont n'a encore cassé que la tête, au cran 2 */
  const AVANT=['corL','tet','tetB','mac'],avant=()=>{const S=jeu(1),D=jeu(2);if(!D.av_){D.av_=Object.create(S);for(const k of AVANT)D.av_[k]=D[k]}return D.av_};
  const pieces=(o,n)=>PLAIES.sur(o.bl&&o.bl.av&&n===1?avant():jeu(n),PLAIES.de(o));
  /* cuites d'avance, une pièce à la fois, pour que rien ne se cuise à l'instant du choc : sous la carte de victoire (prepare), sinon pendant l'entrée (LB.prep) */
  function* cassures(){const S=SP;for(let i=BASE[PH].n+1;i<=PH*2&&PH<3;i++){const e=etat(i);while(e.it&&SP===S){if(e.it.next().done)e.it=null;yield}if(SP!==S)return;yield* debris(i)}
    if(PH!==2)for(const _ of PLAIES.avance(PH,n=>n?jeu(n):avant())){yield;if(SP!==S)return}}
  const casser=()=>{accord();if(!SP)build();return cassures()},lance=()=>{if(SP.pret)return;SP.pret=1;LB.prep.lance(LB.mem.screen(),PH===3?[casser,BEL3.abimer]:[casser])};
  /* braise éteinte (il est mort, il est de pierre) : un voile sombre de la forme des plaies, au bord des pièces */
  let FROID=0;
  const masque=q=>{const e=mk(q.e.width,q.e.height),x=e.getContext('2d'),r=q.e.width/q.box[2];x.setTransform(r,0,0,r,-q.box[0]*r,-q.box[1]*r);for(const [L,w] of q.pl)w?PLC.ligne(x,L,'#1b0b1a',w):PLC.poly(x,L,'#1b0b1a');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='destination-in';x.drawImage(q.e,0,0);return{e,box:q.box}};
  /* la posture : chaque cran le voûte un peu plus ; elle s'efface pendant ses attaques (o.poids), les coups partent des mêmes points */
  const POST=[null,{lean:-.03,drop:3,tete:.05,plie:.12,dN:-3,off:[4,6],nn:[0,6]},{lean:.05,drop:7,tete:-.1,plie:.22,dN:-7,off:[8,10],nn:[12,-10]},{lean:-.03,drop:9,tete:-.14,plie:.3,dN:-8,off:[14,18],nn:[8,6]},{lean:-.08,drop:12,tete:-.2,plie:.42,dN:-12,off:[18,20],nn:[10,10]}];
  /* le choc : u secondes depuis le coup (o.tb horloge de la phase, o.bl instants) ; il part en arrière, un genou plie, la tête fouette, puis il se pose dans sa nouvelle posture ; .6 : il s'ajoute au recul du jeu */
  const CHOC=o=>{const b=o.bl;if(reduce||o.tb==null||!b)return -1;const u=o.tb-Math.max(...['g','s','b','t'].map(k=>b[k]==null?-99:b[k]));return u>=0&&u<2.4?u:-1};
  function posture(o,n){const w=o.poids||0,V=o.vol?.6:1,a=o.nn||[0,0],u=CHOC(o),k=u<0?0:.6*Math.sin(Math.min(1,u/.09)*1.5708)*Math.exp(-Math.max(0,u-.12)*2.6),tr=u<0?0:Math.exp(-u*5)*Math.sin(u*64),f=u<0?1:cl((u-.35)/.9),e=f*f*(3-2*f),A=POST[n-1],B=POST[n];
    const g=(key,i)=>{const z=q=>q?(i==null?q[key]:q[key][i]):0;return z(A)+(z(B)-z(A))*e};if(!w&&u<0)return o;
    return Object.assign({},o,{lean:o.lean+g('lean')*w+.3*k+.02*tr,drop:o.drop+(g('drop')+16*k)*w*V,plie:(o.plie||0)+(g('plie')*w+.5*k)*(o.vol?0:1),tete:(o.tete||0)+g('tete')*w+.42*k,dN:o.dN+g('dN')*w+10*k,dF:o.dF+12*k,off:[o.off[0]+g('off',0)*w-34*k,o.off[1]+g('off',1)*w-46*k],nn:[a[0]+g('nn',0)*w+34*k,a[1]+g('nn',1)*w-40*k],
      jaw:Math.max(o.jaw||0,15*Math.sin(Math.PI*cl(u/.9))*(u>=0?1:0)),warm:(o.warm||1)*(1-.45*k),eyes:u>=0?(o.eyes||0)*(1-k):o.eyes})}
  /* ce qui vit dans les plaies : la braise bat, des gouttes de lave en tombent */
  function goutte(c,x,y,sol,T,ph,k){const v=(T*.62+ph)%1,ch=.42;let Y,s;if(v<ch){s=v/ch;Y=y+s*3;s=.35+.65*s}else{const z=(v-ch)/.62;s=1;Y=y+3+z*z*620*.36;if(Y>sol){const w=(Y-sol)/60;if(w<1)for(let i=0;i<4;i++){c.fillStyle=i%2?'#ffb45c':'#e9641f';c.beginPath();c.arc(x+(i-1.5)*7*w,sol-Math.sin(w*Math.PI)*(5+i%3*3),1.7*(1-w)*k+.3,0,TAU);c.fill()}return}}
    const r=2.5*s*k;LB.matiere.flammeche(c,x,Y,-Math.PI/2,r*(v<ch?3.4:4.8),ph*9,T)}
  /* q : flanc (cœur et goutte), bras (coude, poignet) ; a : force de la braise ; sol : où les gouttes s'écrasent */
  function vie(c,t,n,q,a,sol){if(a<.05)return;const b=(.6+.4*Math.pow(Math.max(0,Math.sin(t*2.2-.6)),2))*a,pl=(x,y,ph,k)=>{if(!reduce&&a>.4&&y<sol-12)goutte(c,x,y,sol,t,ph,k)};
    if(n>=2){halo(c,q.flanc[0],q.flanc[1],44,.3*b);pl(q.bas[0],q.bas[1],.1,1.1)}
    if(n>=3)q.bras.forEach(([E,W],i)=>{const p=mixP(E,W,.52);halo(c,p[0],p[1],36,.34*b);pl(p[0],p[1]+8,i?.8:.35,1)})}
  /* ---- ce qui part en éclats ---- */
  const coupeP=(box,fn,L,deh)=>()=>bake(box,x=>{fn(x);x.save();x.globalCompositeOperation=deh?'destination-out':'destination-in';PLC.tr(x,L);x.fillStyle='#000';x.fill();x.restore()});
  /* éclat de croûte : un vrai morceau, en volume (LB.pierre.morceau), dans les tons du corps ; il est encore rouge au fond de sa cassure */
  const CROUTE={pal:['#2a1230','#64344e','#b0707f'],lis:'255,206,176',nuit:'12,4,20'},dalle=(g,n)=>()=>bake([-36,-34,72,68],x=>{const q=LB.da.rn(n*53+g*7),R=[0,21,14.5,9][g]*(.72+.62*q()),N=4+(n*3+g)%5,ex=.62+.5*q(),t0=q()*6.28,man=n%N,P=Array.from({length:N},(_,j)=>{/* chacun son tirage : quatre à huit bords, plus ou moins long, un côté mangé */const b=(j+.8*(q()-.5))/N*6.283+t0,r=R*(.72+.42*q())*(j===man?.6:1);return[Math.cos(b)*r*1.1,Math.sin(b)*r*ex,1]});LB.pierre.morceau(x,q,0,R*.72,P,R*(.45+.4*q()),[(q()-.5)*1,.35+.35*q(),(q()-.5)*.8],n%2?-1:1,CROUTE,0,0);
    /* une cassure sur deux est encore rouge, au bord, jamais en travers */if(n%2)return;const w=q()*6.28,X=Math.cos(w)*R,Y=Math.sin(w)*R*ex,l=.5+.4*q();x.save();x.globalCompositeOperation='source-atop';LB.fx.fente(x,LB.fx.casse([[X,Y],[X*(1-l*.5)-Y*.25,Y*(1-l*.5)+X*.2],[X*(1-l),Y*(1-l)]],3,2,n+3),(_,u)=>R*.09*(1-.85*u),['#ffb050','#a83416','rgba(255,206,150,.55)'],3,.9);x.restore()});
  const MC={ /* par cran : [fabrique, d'où (rig), vitesse, tour, centre du dessin] */
    1:()=>[[coupeP([-146,-262,60,80],paulL,[...EP_L,[-150,-190],[-150,-270]]),r=>r.pt(-116,-234),[-150,-330],-5,[-118,-236]],[()=>bake([-50,-24,70,48],x=>{genou(x,TP.n,FE.n);ouvreP(x,[[2,-26],[-3,-6],[4,2],[-2,24],[30,24],[30,-26]])}),r=>r.pt(38,-62),[-210,-250],-7,[-22,-2]],[dalle(2,1),r=>r.pt(44,-50),[-90,-330],4],[dalle(3,2),r=>r.pt(-96,-214),[-240,-190],7],[dalle(3,3),r=>r.pt(40,-40),[-260,-130],-9]],
    2:()=>[[dalle(1,4),r=>r.pt(76,-188),[190,-250],4],[dalle(2,5),r=>r.pt(66,-160),[250,-130],-6],[dalle(2,6),r=>r.pt(84,-206),[120,-360],7],[dalle(3,7),r=>r.pt(60,-146),[80,-210],-8],[()=>bake([-124,-330,84,90],x=>{corne(x,COR_L,13,7);ouvreP(x,[[-60,-240],[-97,-262],[-90,-276],[-97,-283],[-88,-292],[-60,-290],[-30,-300],[-30,-240]]);ouvreP(x,[[-130,-250],[-101,-262],[-94,-272],[-40,-230]])}),r=>r.hpt(-98,-300),[-170,-350],-6,[-98,-298]],[()=>bake([-38,-16,76,34],x=>{cuir(x,'M-32 -2C-14 -13 12 -13 31 0L29 9C12 -2 -14 -3 -30 7Z',CU.n,[['M-32 -2C-14 -13 4 -13 8 -10L6 0C-10 -2 -20 1 -30 7Z',CU.n[2]]],{ao:4,e:1.1});couture(x,'M-28 2C-12 -7 12 -7 27 4',.8)}),r=>r.hpt(-42,-272),[-60,-420],3],[dalle(3,8),r=>r.hpt(-78,-262),[-250,-240],9]],
    3:()=>[0,1].flatMap(f=>{const P=r=>f?r.fa:r.na,mi=u=>r=>mixP(P(r).E,P(r).W,u),s=f?-1:1;const le=()=>bake([-22,-18,46,38],x=>{cuir(x,'M-16 -12L8 -14L18 -4L11 0L17 9L4 7L-2 15L-8 6L-18 8L-12 -2Z',['#26101a','#4a2320','#7c4030','#a5603e'],[['M-20 1L20 2V18H-20Z','#26101a']],{ao:4,e:1});st(x,'M18 -4L11 0L17 9L4 7L-2 15L-8 6L-18 8','#e2591f',1.1)});return[[le,mi(.35),[s*150,-280],s*6],[le,mi(.7),[s*60,-200],-s*4],[dalle(2,9+f*20),mi(.5),[s*210,-160],s*7],[dalle(3,10+f*20),mi(.6),[-s*70,-330],-s*8],[dalle(3,11+f*20),mi(.3),[s*120,-380],s*9]]}),
    4:()=>[[()=>{const b=bake([-28,-8,56,64],x=>tassette(x,44,50,CU.n,1));return b},r=>r.pt(29,-104),[120,-260],3.4,[0,24]],[()=>{const b=bake([-24,-8,48,58],x=>tassette(x,36,46,CU.f,-1));return b},r=>r.pt(-35,-104),[-160,-230],-3,[0,22]],[dalle(1,12),r=>r.pt(16,-84),[-130,-300],-5],[dalle(2,13),r=>r.pt(20,-70),[-220,-170],7],[dalle(3,14),r=>r.pt(24,-60),[-60,-380],-9],[dalle(3,15),r=>r.pt(40,-120),[210,-300],8]]};
  /* éclats d'un cran, cuits une fois par phase */
  function* debris(n){const S=SP,D_=S.MC||(S.MC={}),L=D_[n]||(D_[n]=[]),M=MC[n]();while(L.length<M.length){const L0=LUX,m=M[L.length];LUX=[-.72,-.7];BLF=BASE[1];const b=lave(m[0]());BLF=null;LUX=L0;L.push([b,...m.slice(1)]);yield}}
  function eclats(n){accord();if(!SP)build();for(const _ of debris(n));return SP.MC[n]}
  let LAY=null;
  function draw(c,o){accord();if(!SP)build();else LB.mem.use('c1-colosse');
    if(o.tb!=null||PH===3&&o.bl)lance();
    const n=NB=cranDe(o),S=SP;if(!n)return corps(c,o);
    SP=pieces(o,n);try{const q=posture(o,n),r=corps(c,q);vie(c,o.t||0,n,r.plaies,(1-(o.out||0))*(1-(o.eteint||0)),o.sol==null?22:o.sol);return r}finally{SP=S}}
  /* le coup l'éclaire : ses propres couleurs s'avivent, son dessin reste lisible ; jamais un voile clair posé dessus */
  const avive=(x,L,k)=>{x.globalCompositeOperation='lighter';x.globalAlpha=k;x.drawImage(L,0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=1;x.fillStyle='rgba(255,226,170,'+k*.3+')';x.fillRect(0,0,L.width,L.height)};
  function corps(c,o){tic(o.t||0,c);const g=frame(o),A=g.A;
    if(o.back){c.save();o.back((dx=0)=>{c.transform(A[0],A[1],A[2],A[3],A[4],A[5]);if(dx)c.translate(dx,0)});c.restore()}
    const fl=o.flash||0,et=o.eteint||0;if(!(fl>.01||et>.01))return lisse(c,o,g);
    const cv=c.canvas,T=c.getTransform(),lw=LB.ailes.rw(cv),dx=(lw-cv.width)/2;if(!LAY)LAY=document.createElement('canvas');if(LAY.width!==lw||LAY.height!==cv.height){LAY.width=lw;LAY.height=cv.height}
    const x=LAY.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,LAY.width,LAY.height);x.setTransform(T.a,T.b,T.c,T.d,T.e+dx,T.f);const rig=lisse(x,o,g);
    x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';if(et>.01){x.fillStyle='rgba(30,22,48,'+.5*Math.min(1,et)+')';x.fillRect(0,0,LAY.width,LAY.height)}if(fl>.01)avive(x,LAY,Math.min(1,fl));
    x.globalCompositeOperation='source-over';c.save();LB.ailes.raw(c);c.drawImage(LAY,0,0);c.restore();return rig}
  function lisse(c,o,g){if(LIS.on){const x=LIS.px(c);x.save();const T=c.getTransform();x.translate(T.a<0?-LIS.d[0]:LIS.d[0],LIS.d[1]);core(x,o,g,true);x.restore()}return core(c,o,g,false)}
  const mixP=(p,q,u)=>[p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u];
  /* jambes : la hanche suit le bassin, le pied reste posé, le genou plie vers l'avant ; q = [x, levée, balancement] ; kn = un genou à terre */
  const HF=[-33,-106],HN=[32,-106],CF=[-56,-35.5],CN=[66,-25];
  function jambes(c,o,B,rl,sil){const LG=o.legs||{f:[0,0,0],n:[0,0,0]},kn=o.kneel||0,vol=o.vol||0;
    const but=(C,q)=>{const s=Math.sin(q[2]||0);return[C[0]+q[0]-s*88,C[1]-q[1]*(vol?1:.8)]};
    let aF=but(CF,LG.f),aN=but(CN,LG.n);const gap=aN[0]-aF[0];if(gap<58&&!o.court){const k=(58-gap)/2;aF[0]-=k;aN[0]+=k}
    let pF=(LG.f[2]||0)*.55-Math.min(.5,LG.f[1]*.011),pN=(LG.n[2]||0)*.55-Math.min(.5,LG.n[1]*.011);
    if(vol){const s=res('jv',MV.vx*.0011,6,.4);pF=-.42+s;pN=-.55+s;aF[0]+=s*26;aN[0]+=s*32;aF[1]+=6;aN[1]+=4}
    if(kn>0){aF=mixP(aF,[-88,-35.5],kn);aN=mixP(aN,[88,-47],kn);pN=lp(pN,-1.02,kn);pF*=1-kn}
    const ba=(1-(o.out||0))*(vol?0:2.2)*Math.sin((o.t||0)*1.1)-Math.min(0,o.lean)*9,hF=B.pt(HF[0]+ba,HF[1]),hN=B.pt(HN[0]+ba,HN[1]);if(!vol)[[hF,aF,.95],[hN,aN,1.06]].forEach(([h,a,k])=>{const r=(LT+LS)*k-1.5,dx=a[0]-h[0],m=Math.sqrt(Math.max(400,r*r-dx*dx));if(a[1]-h[1]>m)h[1]=a[1]-m});
    [[1,hF,aF,pF,.95],[0,hN,aN,pN,1.06]].forEach(([f,H,Ak,p,k])=>{const [G,Z]=ik(H,Ak,1,LT*k,LS*k);if(!f&&kn>0){const m=kn*(1-(o.leve||0));G[0]=lp(G[0],50,m);G[1]=lp(G[1],-33,m)}const a1=Math.atan2(G[1]-H[1],G[0]-H[0])-Math.PI/2,a2=Math.atan2(Z[1]-G[1],Z[0]-G[0])-Math.PI/2;
      const lay=(s,x,y,a)=>{if(s[f].muet&&c===LIS.P)return;c.save();c.translate(x,y);c.rotate(a);c.scale(k,s===SP.cui?k*.94:s===SP.tib?k*.95:k);img(c,s[f]);const C=s===SP.cui?SP.cuiC:s===SP.tib?SP.tibC:s===SP.pie?SP.pieC:null;if(C&&rl>0)voile(c,C[f],rl);c.restore()};
      lay(SP.cui,H[0],H[1],a1);lay(SP.tib,G[0],G[1],a2);if(!sil)plantes(c,f,Z[0],Z[1],p,k,vol?1:plante([Z[0],Z[1],p],f));lay(SP.pie,Z[0],Z[1],p);lay(SP.chv,Z[0],Z[1],a2*.62+p*.38);lay(SP.gen,G[0],G[1],(a1+a2)/2)});}
  /* ==== demi-tour du Colosse (coup de queue), 2.5D dessinée : il passe face à nous. a = -1 (trois quarts gauche, le dessin du jeu), 0 (de face), 1 (trois quarts droit) ;
     chaque pièce a sa place et sa largeur dans les trois vues, les poses entre deux sont peintes (TE.pas) puis glissées. Tête, buste, bassin et pieds ont chacun leur a : la tête mène, la queue finit.
     Ce qui n'est pas pareil des deux côtés (enclume et corne brisées, marteau, bandoulière, boule) reste du même côté du corps. ==== */
  const TE={pas:[.25,.5,.75,1],k:.68,feu:.46},   /* k, feu : finesse des vues (vite passées) et de leurs lueurs, pour la mémoire */
    /* largeur : trois quarts -> face, l'arête du nez, le sternum et le nombril passent au milieu */
    LTE=[[-96,-54],[-83,-44],[-76,-35],[-68,-19],[-57,0],[-52,6],[-27,31],[-12,37],[3,41],[15,53],[30,66]],LBU=[[-104,-98],[-90,-86],[-72,-68],[-25,-1],[-19,4],[47,64],[62,75],[95,86],[106,96]],LVE=[[-68,-60],[-62,-54],[-21,0],[22,34],[48,46],[72,60],[82,68]];
  const lin=(L,x)=>{let i=1;while(i<L.length-1&&L[i][0]<x)i++;const a=L[i-1],b=L[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])},nil=L=>L.map(q=>[q[1],q[0]]),autre=(L,m)=>x=>larg(L,m)(lin(nil(L),-lin(L,x))),larg=(L,m)=>x=>x+(lin(L,x)-x)*m;
  const T3=(l,f,r,a)=>a<0?f+(l-f)*-a:f+(r-f)*a,V3=(l,f,r,a)=>[T3(l[0],f[0],r[0],a),T3(l[1],f[1],r[1],a)],mir=p=>[-p[0],p[1]];
  const HP0=COR_P,HPF=[[16,-258],[52,-263],[88,-276],[80,-332]],mixL=(A,B,m)=>A.map((p,i)=>mixP(p,B[i],m)),coN=m=>mixL(HP0,HPF,m),coF=m=>mixL(COR_L,HPF.map(mir),m);
  const BECT='M116 -276L112 -260L122 -248L110 -236L122 -222L116 -196L190 -196L190 -280Z',LCAT=[[118,-270],[112,-260],[122,-248],[110,-236],[122,-222],[116,-196]];
  const coupe=x=>{x.save();x.globalCompositeOperation='destination-out';x.fill(P(BECT));x.restore();x.save();x.globalCompositeOperation='source-atop';x.fillStyle='#1c0a16';x.fill(P('M117 -270L108 -262L117 -249L104 -237L116 -223L112 -203L124 -200L128 -270Z'));x.fillStyle='#7c1f16';x.fill(P('M118 -270L111 -261L120 -248L107.6 -236.6L119 -222.6L115 -203L124 -200L128 -270Z'));x.restore();arrache(x,LCAT,[-1,.12],1);casseFer(x,[[112,-254],[102,-251],[94,-254],[82,-248],[93,-248],[101,-244],[110,-243]])};
  /* pied de face : cou-de-pied, étrier, trois orteils vers nous */
  function piedF(c){const T=TP.n;pc(c,'M-12 -3C-12 -17 12 -17 12 -3C14 4 22 10 26 18L27 30L-27 30L-26 18C-22 10 -14 4 -12 -3Z',T[1],[['M-12 -12C-14 4 -24 10 -27 22L-14 24C-8 14 -4 0 -4 -12Z',T[2]],['M12 -12C14 4 24 10 27 22L14 24C8 14 6 0 6 -12Z',T[0]]],{ao:7});
    cuir(c,'M-17 7C-8 13 8 13 17 7L22 14C10 21 -10 21 -22 14Z',CU.n,[],{ao:4,e:1});
    [[-17,.94,2],[17,.94,1],[0,1.1,2]].forEach(([x,k,t])=>{const q=(a,b)=>(x+a*k).toFixed(1)+' '+(31+(b-31)*k).toFixed(1);pc(c,`M${q(-10,31)}C${q(-12,20)} ${q(-7,13)} ${q(0,13)}C${q(7,13)} ${q(12,20)} ${q(10,31)}Z`,T[t],[[`M${q(-10,31)}C${q(-12,20)} ${q(-7,13)} ${q(0,13)}C${q(-4,18)} ${q(-6,24)} ${q(-6,31)}Z`,T[3]]],{ao:4,e:1.1});
      pc(c,`M${q(-6,22)}C${q(-3,18)} ${q(3,18)} ${q(6,22)}C${q(6,28)} ${q(3,34)} ${q(0,36)}C${q(-3,34)} ${q(-6,28)} ${q(-6,22)}Z`,CO[1],[[`M${q(-6,22)}C${q(-3,18)} ${q(0,18)} ${q(1,20)}L${q(0,36)}C${q(-3,34)} ${q(-6,28)} ${q(-6,22)}Z`,CO[3]]],{ao:3,mat:0,e:.8})})}
  /* genou de face : la pointe vient vers nous ; casse : la genouillère partie */
  function genouF(c,casse){if(casse){pc(c,'M-15 -9C-10 -17 10 -17 15 -8L13 8C7 14 -7 14 -13 8Z',TP.n[1],[],{ao:6});feu(c,'M-4 -4L4 2L0 9M4 2L11 0',1.6,1);fer(c,'M-17 -9C-12 -19 12 -19 17 -9L16 0L9 -4L5 2L0 -5L-4 3L-9 -2L-12 4L-16 1Z',FE.n,[['M-17 -9C-12 -19 -3 -18 -1 -14L-4 3L-9 -2L-12 4L-16 1Z',FE.n[2]]],{ao:6});rivet(c,-12,-7,1.6);rivet(c,12,-7,1.6);return}
    fer(c,'M-17 -9C-12 -19 12 -19 17 -9L15 9C8 16 -8 16 -15 9Z',FE.n,[['M-17 -9C-12 -19 -3 -18 -1 -14L-3 14L-15 9Z',FE.n[2]]],{ao:7});pc(c,'M-9 -5L0 -12L9 -5L7 6L0 13L-7 6Z',CO[1],[['M-9 -5L0 -12L1 0L0 13L-7 6Z',CO[2]],['M0 -12L9 -5L1 0Z',CO[3]]],{ao:4,mat:0,e:1});rivet(c,-12,-5,1.6);rivet(c,12,-5,1.6)}
  /* de face, les deux moitiés se répondent : la moitié proche fait foi */
  function deuxMoities(b){const q=mk(b.e.width,b.e.height),x=q.getContext('2d'),w=q.width,k=w/b.box[2],X=-b.box[0]*k;x.save();x.beginPath();x.rect(X-.5,0,w,q.height);x.clip();x.drawImage(b.e,0,0);x.restore();x.save();x.translate(2*X,0);x.scale(-1,1);x.beginPath();x.rect(X,0,w,q.height);x.clip();x.drawImage(b.e,0,0);x.restore();b.e.width=1;return{e:q,box:b.box}}
  const lave=b=>{const N=ACC[PH].nap,c=b.e.getContext('2d'),w=b.e.width,h=b.e.height;c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-atop';const a=c.createLinearGradient(0,0,0,h);a.addColorStop(0,N[0]);a.addColorStop(.42,N[0].replace(/[\d.]+\)$/,'0)'));a.addColorStop(.5,N[1].replace(/[\d.]+\)$/,'0)'));a.addColorStop(1,N[1]);DF.set.call(c,a);c.fillRect(0,0,w,h);c.globalCompositeOperation='source-over';return b};
  const tache=(b,x,y,rx,ry,a)=>{const c=b.e.getContext('2d'),k=b.e.width/b.box[2];c.setTransform(k*rx,0,0,k*ry,(x-b.box[0])*k,(y-b.box[1])*k);c.globalCompositeOperation='source-atop';const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(14,4,34,'+a+')');g.addColorStop(.55,'rgba(14,4,34,'+a*.72+')');g.addColorStop(1,'rgba(14,4,34,0)');DF.set.call(c,g);c.fillRect(-1,-1,2,2);c.globalCompositeOperation='source-over';return b};
  /* plaies du flanc et du front dans une vue : [de son côté, passé de l'autre côté du corps] ; elles se posent après la symétrie de la face */
  const deuxCotes=(b,L,m,fn)=>[larg(L,m),autre(L,m)].map(w=>{const e=mk(b.e.width,b.e.height),x=teinte(e.getContext('2d')),r=e.width/b.box[2],K0=K;x.drawImage(b.e,0,0);x.setTransform(r,0,0,r,-b.box[0]*r,-b.box[1]*r);K=r;WX=w;fn(x);WX=null;K=K0;return{e,box:b.box,muet:b.muet}});
  /* une étape de cuisson par appel : quatre vues entre le trois quarts et la face, les pièces à part, les plaies de chaque vue, puis ce qui a changé de côté */
  const FT=2*TE.pas.length+2;
  function cuireTour(i){if(!SP){accord();build()}const Q=SP.T||(SP.T={v:[],n:0}),L0=LUX;if(i==null)i=Q.n;if(i<Q.n||i>=FT)return Q.n<FT;const K1=TE.k;Q.n=i+1;
    if(i<TE.pas.length){const m=TE.pas[i],F=m===1,v={m},w=(L,box,fn,sym)=>{WX=larg(L,m);let b=bake(box,fn,K1);WX=null;if(F&&sym)b=deuxMoities(b);return b};LUX=[-.72*(1-m),-.7-.3*m];SANSC=true;
      const bx=lp(-94,-60,m),mx=lp(-92,-52,m);v.tet=lave(w(LTE,[bx,-292,lp(116,120,m),104],x=>tete(x),1));v.mac=w(LTE,[mx,-232,lp(84,104,m),60],machoireT,1);
      v.poi=w(LBU,[-100,-270,200,122],x=>{poitrine(x);cou(x)},1);lave(v.poi);tache(v.poi,-44*(1-m),-212,74,46,.72);tache(v.poi,lp(62,78,m),-232,lp(58,40,m),30,.5);if(m>.3)tache(v.poi,-78,-232,40,30,.5*m);
      v.ven=tache(lave(w(LVE,[-72,-196,150,82],ventre,1)),0,-190,80,34,.7);WX=larg(LBU,m);v.foy=bake([-76,-254,120,104],foyer,TE.feu);WX=null;v.poi.muet=v.ven.muet=v.mac.muet=1;
      const f=(L,b,d,z)=>{WX=larg(L,m);const r=bake(b,x=>feuL(x,d,z||2.8,1),TE.feu);WX=null;return r};
      v.poiC=f(LBU,[-98,-252,190,96],'M-31 -228L-52 -232L-66 -224L-86 -230M-15 -216L12 -228L34 -222L50 -236M-22 -186L4 -180L26 -188L48 -176M-32 -200L-52 -192L-66 -178M50 -236L66 -220L60 -204L84 -190M-66 -224L-76 -206L-70 -190M8 -180L14 -166');
      v.venC=f(LVE,[-56,-182,120,56],'M-26 -174L-34 -160L-24 -150L-32 -136M-24 -166L4 -160L12 -146M30 -174L40 -160L34 -146');v.tetC=f(LTE,[-60,-276,110,68],'M-48 -268L-44 -256L-52 -250L-46 -242M-70 -236L-68 -226L-74 -218M-30 -262L-22 -258L-14 -262',2.1);
      SANSC=false;const co=(A,w0,n,cs)=>{const X=A.map(p=>p[0]),x0=Math.min(...X)-20,x1=Math.max(...X)+20;return bake([x0,-340,x1-x0,100],x=>corne(x,A,w0,n,cs),K1)};v.cN=[0,.3,.6].map(z=>co(coN(m),17.5,8,z));v.cF=[0,.3,.6].map(z=>co(coF(m),lp(13,17.5,m),m>.5?8:7,z));Q.v[i]=v}
    else if(i===TE.pas.length){SANSC=true;Q.tet0=lave(bake([-94,-292,116,104],x=>tete(x)));Q.mac0=bake([-92,-232,84,60],machoireT);Q.mac0.muet=1;SANSC=false;Q.cF0=[0,.3].map(z=>bake([-124,-326,84,84],x=>corne(x,COR_L,13,7,z))).concat(SP.corL);Q.cN0=[0,.3,.6].map(z=>bake([-34,-336,106,104],x=>corne(x,COR_P,17.5,8,z)));
      /* l'enclume de l'autre épaule : entière ou brisée, lumière du même côté */
      LUX=[.72,-.7];Q.pm=[0,1].map(z=>lave(bake([-174,-272,142,86],x=>{x.scale(-1,1);paulR(x);if(z)coupe(x)},K1)));LUX=L0;
      Q.plB=lave(bake([-146,-262,110,72],x=>{paulL(x);x.save();x.scale(-1,1);x.save();x.globalCompositeOperation='destination-out';x.fill(P('M98 -276L94 -254L103 -244L93 -234L103 -222L98 -190L160 -190L160 -280Z'));x.restore();x.save();x.globalCompositeOperation='source-atop';x.fillStyle='#7c1f16';x.fill(P('M99 -270L91 -254L100 -244L90 -234L100 -221L97 -196L106 -196L110 -270Z'));x.restore();arrache(x,[[98,-272],[94,-254],[103,-244],[93,-234],[103,-222],[98,-196]],[-1,.12],1);casseFer(x,[[96,-250],[87,-247],[80,-250],[70,-245],[80,-244],[87,-240.5],[95,-240]]);x.restore()}));
      LUX=[0,-1];Q.pie=lave(bake([-32,-20,64,60],piedF,K1));Q.gen=[0,1].map(z=>lave(bake([-24,-24,48,44],x=>genouF(x,z),K1)));}
    else if(i<=2*TE.pas.length){const v=Q.v[i-TE.pas.length-1];v.tet=deuxCotes(v.tet,LTE,v.m,front);v.poi=deuxCotes(v.poi,LBU,v.m,flanc);v.ven=deuxCotes(v.ven,LBU,v.m,flanc)}
    else{Q.tet0=deuxCotes(Q.tet0,LTE,0,front);Q.poi=deuxCotes(SP.I.poi,LBU,0,flanc)[1];Q.ven=deuxCotes(SP.I.ven,LBU,0,flanc)[1];
      /* passés de l'autre côté : le bras droit devient le proche, la jambe gauche la lointaine */
      const I=SP.I;Q.L={br1:[cuit(null,[-32,-38,122,76],x=>bras1F(x,0),0,BRL),I.br1],br2:SP.br2,cui:[I.cui,cuit(null,[-48,-36,88,110],x=>cuisse4(x,1),1)],tib:[I.tib,cuit(null,[-30,-22,64,82],x=>tibia1(x,1),1)],gen:[I.gen,cuit(null,[-50,-24,70,48],x=>genou1(x,1),1)]}}
    LUX=L0;return Q.n<FT}
  /* la vue la plus proche, glissée jusqu'à la bonne pose */
  function vue(m){const V=SP.T.v;let b=null,d=m;for(const v of V)if(Math.abs(v.m-m)<d){d=Math.abs(v.m-m);b=v}return b}
  const glisse=(c,cx,m,v)=>{const m0=v?v.m:0;c.translate(-cx*(m-m0),0)};
  function membre(c,A,E,W,f,vn,sil,m,Z){const u=Math.hypot(E[0]-A[0],E[1]-A[1])/L1,w=Math.hypot(W[0]-E[0],W[1]-E[1])/L2,a1=Math.atan2(E[1]-A[1],E[0]-A[0]),a2=Math.atan2(W[1]-E[1],W[0]-E[0]);
    seg(c,Z.br1[f],A[0],A[1],a1,Math.max(.55,u),1);if(vn>.01&&!sil){c.save();c.globalAlpha*=vn;seg(c,SP.br1C[f],A[0],A[1],a1,Math.max(.55,u),1);c.restore()}main(c,W,a2,f,m);seg(c,Z.br2[f],E[0],E[1],a2,Math.max(.6,w),1);if(vn>.01&&!sil){c.save();c.globalAlpha*=vn;seg(c,SP.br2C[f],E[0],E[1],a2,Math.max(.6,w),1);c.restore()}
    const ux=2*E[0]-A[0]-W[0],uy=2*E[1]-A[1]-W[1];seg(c,SP.cou[f],E[0],E[1],Math.hypot(ux,uy)<4?a1-1.57:Math.atan2(uy,ux),.92)}
  const lisseU=u=>u*u*(3-2*u);
  function tourCore(c,o,sil){const R=o.tour,at=R.b,ah=R.h,ab=R.s,t=o.t||0,mt=1-Math.abs(at),mh=1-Math.abs(ah),mb=1-Math.abs(ab),st_=at<=0?1:-1,sh=ah<=0?1:-1,Q=SP.T;
    /* l'inclinaison change de côté avec lui */
    const O={lean:-at*o.lean,drop:o.drop+7*mt,plie:o.plie,sx:o.sx},g=frame(O),A=g.A,pt=g.pt,B=rep(O,g.dr,.22,-112),V=rep(O,g.dr,.6,-122),app=M=>c.transform(M[0],M[1],M[2],M[3],M[4],M[5]);
    const rg=o.rage||0,ca=Math.min(1,Math.max(o.fissure||0,rg)*1.5),ra=Math.min(1,Math.max(0,(rg-.35)*3)),rl=Math.min(1,Math.max(0,(rg-.7)*4)),warm=o.warm||1,fl=.85+.15*Math.sin(t*9),pul=.72+.28*Math.sin(t*2.2-.6),sf=Math.sin(t*2.2);
    const vx=MV.vx,tour=R.v||0,tas=res('tas',O.lean*.5-vx*.0016+tour*.05,8,.28),ven=Math.max(-40,Math.min(40,res('ven',-vx*.1-O.lean*40-tour*5,9,.6))),cha=res('cha',O.lean*18+vx*.03-tour*3,8,.22),cro=res('cro',-O.lean*.2-vx*.0022-tour*.05,6.5,.16);
    c.save();
    /* queue : ses points sont donnés à l'écran, la racine tient au bassin */
    {const P0=R.q.map(q=>q.slice()),r0=B.pt(T3(8,0,-8,ab),-128),d=B.pt(P0[0][0],P0[0][1]);P0[1][0]+=d[0]-P0[0][0];P0[1][1]+=d[1]-P0[0][1];P0[0]=r0;queue(c,P0,o,0)}
    /* marteau dans le dos, sur son épaule gauche : elle passe derrière lui */
    const hp=pt(T3(94,80,46,at),-256),ha=T3(-62,-70,-80,at)*D+O.lean;if(!sil){c.save();c.translate(hp[0]+50*Math.cos(ha),hp[1]+50*Math.sin(ha));c.rotate(ha);img(c,SP.ham);img(c,SP.san);c.restore()}
    /* jambes : chaque pied se replace à son tour ; le genou suit la pointe du pied */
    const jambe=(gauche,L)=>{const j=gauche?1:-1,ph=L.a,near=gauche?ph<.4:ph>-.4,h=B.pt(j*T3(gauche?32:33,33,gauche?33:32,ab),-106),C=gauche?V3(CN,[63,-29],mir(CF),ph):V3(CF,[-63,-29],mir(CN),ph),k=gauche?T3(1.06,1.02,.95,ph):T3(.95,1.02,1.06,ph),an=[C[0],C[1]-L.y*.8],f=near?0:1,PJ=!!gauche===near?SP:Q.L;
      const lim=(LT+LS)*k-1.5,dx=an[0]-h[0],mm=Math.sqrt(Math.max(400,lim*lim-dx*dx));if(an[1]-h[1]>mm)h[1]=an[1]-mm;
      const [G1,Z]=ik(h,an,1,LT*k,LS*k),[G2]=ik(h,an,-1,LT*k,LS*k),q=lisseU((ph+1)/2),G=mixP(G1,G2,q),mi=ph>0,e=Math.abs(ph),U=mi?mir:p=>p,H=U(h),N=U(G),W=U(Z);
      c.save();if(mi)c.scale(-1,1);const a1=Math.atan2(N[1]-H[1],N[0]-H[0])-Math.PI/2,a2=Math.atan2(W[1]-N[1],W[0]-N[0])-Math.PI/2,l1=Math.hypot(N[0]-H[0],N[1]-H[1])/(LT*k),l2=Math.hypot(W[0]-N[0],W[1]-N[1])/(LS*k),p=-Math.min(.5,L.y*.011)*e;
      const lay=(s,x,y,a,sx,sy,C)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(k*(sx||1),k*(sy||1));img(c,Array.isArray(s)?s[f]:s);if(C&&rl>0)voile(c,C[f],rl);c.restore()};
      lay(PJ.cui,H[0],H[1],a1,1,.94*Math.max(.8,l1),SP.cuiC);lay(PJ.tib,N[0],N[1],a2,1,.95*Math.max(.85,l2),SP.tibC);
      if(e>.42)lay(SP.pie,W[0],W[1],p,lp(.62,1,cl((e-.42)/.58)),1,SP.pieC);else lay(Q.pie,W[0]-e*9,W[1],0,1+e*.12,1);
      lay(SP.chv,W[0],W[1],a2*.62,lp(.94,1,e));if(e>.42)lay(PJ.gen,N[0],N[1],(a1+a2)/2,lp(.7,1,cl((e-.42)/.58)));else lay(Q.gen[gauche?1:0],N[0]-e*5,N[1],(a1+a2)/2);c.restore()};
    if(ab<0){jambe(0,R.fr);jambe(1,R.fl)}else{jambe(1,R.fl);jambe(0,R.fr)}
    /* ventre, bassin */
    const vt=vue(mt);
    c.save();app(V.A);c.scale(st_,1);glisse(c,-21,mt,vt);img(c,vt?vt.ven[st_>0?0:1]:st_>0?SP.ven:Q.ven);voile(c,vt?vt.venC:SP.venC,ca);c.restore();
    c.save();app(B.A);{const s=ab<=0?1:-1;c.scale(s,1);img(c,SP.han);const w=-tas*s;seg(c,SP.pag,-7*(1-mb),-116,w*.9);if(mb>.5){c.save();c.scale(-1,1);seg(c,SP.tasN,33,-122.5,-.22-w*.9,.96);c.restore()}else seg(c,SP.tasF,-35,-123,.24+w,lp(1,1.14,mb*2));seg(c,SP.tasN,lp(29,33,mb),-122,-.2+w*.85,lp(1,.96,mb));c.translate(5*mb,0);img(c,SP.bas)}c.restore();
    /* poitrine */
    c.save();app(A);halo(c,T3(-24,0,24,at),-205,90,.3*warm*fl);c.scale(st_,1);c.translate(0,-180);c.scale(1+.01*sf,1+.014*sf);c.translate(0,180);glisse(c,-21,mt,vt);img(c,vt?vt.poi[st_>0?0:1]:st_>0?SP.poi:Q.poi);if(vt)voile(c,vt.poiC,ca);else{voile(c,SP.poiC,ca);voile(c,SP.poiR,ra)}voile(c,vt?vt.foy:SP.foy,.78+.22*pul+warm*.05);c.restore();
    halo(c,...pt(T3(-24,0,24,at),-200),44,.38*pul*warm);
    /* repère de la tête */
    const hd=(o.dF+o.dN)/2,HX=T3(hd,0,-hd,ah),lk=-ah*((o.look||0)+(o.tete||0)),PVx=T3(-36,0,36,ah),bas=9*mh,vh=vue(mh),
      headM=()=>{app(A);c.translate(HX+PVx,-206+bas);c.rotate(lk);c.translate(-PVx,206);c.scale(sh,1);const z=1.08+.05*mh;c.translate(-46*(1-mh),-230);c.scale(z,z);c.translate(46*(1-mh),230)},cg=!!o.brise;   /* la corne brisée est la gauche : proche au départ, lointaine à l'arrivée */
    const cor=(L,L0,b)=>{c.save();headM();glisse(c,-34,mh,vh);img(c,vh?vh[L][b]:Q[L0][b]);c.restore()};
    const pointe=(x,y)=>{const m=larg(LTE,mh)(x),z=1.08+.05*mh,x1=((m+46*(1-mh))*z-46*(1-mh))*sh-PVx,y1=(y+230)*z-230+206,a=Math.cos(lk),b=Math.sin(lk);return pt(HX+PVx+x1*a-y1*b,-206+bas+x1*b+y1*a)};
    cor('cF','cF0',sh>0?2:cg?1:0);   /* la corne droite est cassée depuis la phase I : lointaine au départ, proche à l'arrivée */
    /* bras et enclumes, du plus loin au plus proche */
    const no=o.nn||[0,0],versN=[42-o.lean*70+no[0],113+o.lean*20+no[1]],versF=o.off,face=[58,82];
    const bras3=gauche=>{const near=gauche?at<.4:at>-.4,S=pt(gauche?T3(70+o.dN,71,70-o.dF,at):T3(-70+o.dF,-71,-70-o.dN,at),-215),v=gauche?V3(versN,face,mir(versF),at):V3(versF,mir(face),mir(versN),at),Ht=[S[0]+v[0],S[1]+v[1]],[E1,W]=ik(S,Ht,-1),[E2]=ik(S,Ht,1);
      /* le coude passe d'un côté à l'autre en pointant vers nous */
      const q=lisseU(cl(gauche?(at<0?0:at):(at<0?1+at:1))),E=mixP(E1,E2,q),mi=q>.5,f=near?0:1,Z=gauche===near?SP:Q.L,m={g:0,f:.4+.12*Math.sin(t*1.7)+.4*mt,k:Math.max(o.griffe||0,.55*mt),po:.12*(1-mt)};c.save();if(mi){c.scale(-1,1);membre(c,mir(S),mir(E),mir(W),f,ra,sil,m,Z)}else membre(c,S,E,W,f,ra,sil,m,Z);c.restore();return[E,W]};
    const enclume=gauche=>{const near=gauche?at<=0:at>0,b=!gauche||o.enclume;c.save();app(A);c.scale(st_,1);const y=-1.6*sf;
      if(near){const z=lp(1,.92,mt);c.translate(38+o.dN*(1-mt)+1*mt,-230+y);c.scale(z,z);c.translate(-38,230);img(c,b?SP.paulRB:SP.paulR);voile(c,SP.paulRC,b?0:Math.min(ra,ca))}
      else if(mt<.42){const z=1+.2*mt;c.translate(-42+o.dF*(1-mt),-230+y);c.scale(z,z);c.translate(42,230);img(c,!gauche?SP.paulL:b?Q.plB:SP.I.paulL);voile(c,SP.paulLC,b&&gauche?0:Math.min(ra,ca))}
      else{const z=lp(.76,.92,mt);c.translate(-39,-230+y);c.scale(z,z);c.translate(38,230);img(c,Q.pm[b?1:0]);if(!b){c.scale(-1,1);voile(c,SP.paulRC,Math.min(ra,ca))}}c.restore()};
    const pG=at<=0;const Wn=bras3(pG);enclume(pG);const Wf=bras3(!pG);enclume(!pG);
    /* bandoulière : de l'épaule gauche à la hanche droite, où pend la boule */
    if(!sil){const sl=B.pt(T3(-46,-50,-60,ab),-121),a=pt(T3(58+o.dN*.4,56,48,at),T3(-226,-224,-222,at)),b=pt(T3(40,26,12,at)+cha*.5,-186),d=V.pt(T3(0,-14,-26,at)+cha,-140);seg(c,SP.pla,sl[0],sl[1],0);chaine(c,[a,b,d,sl],.92);c.save();c.translate(sl[0],sl[1]);c.rotate(cro);pendue(c,cro*2);c.restore()}
    /* tête : elle mène */
    cor('cN','cN0',sh<0?2:cg?1:0);
    c.save();headM();const wx=larg(LTE,mh);halo(c,wx(-34),-280,58,.42*warm*fl);
    if(!sil){c.save();c.translate(42*mh,0);couronne(c,t*1.02,warm,1,ven*sh);c.restore()}
    c.save();glisse(c,-46,mh,vh);img(c,(vh?vh.tet:Q.tet0)[sh>0?0:1]);voile(c,vh?vh.tetC:SP.tetC,ca);c.restore();const j=(Math.max(o.jaw||0,11*Math.sin(Math.PI*mh*.5)))*.95,pg=L=>{c.beginPath();L.forEach((p,i)=>i?c.lineTo(wx(p[0]),p[1]):c.moveTo(wx(p[0]),p[1]));c.closePath();c.fill()};
    if(!sil&&j>.5){/* le fond de la gorge est noir, le feu ne monte que du bas */gorge(c,OUV(j,lp(1.1,.75,mh)),-194+j,0,1,wx,1)}
    c.save();c.translate(-18*(1-mh),-210);c.rotate(-j*.0085*(1-mh));c.translate(18*(1-mh),210+j*.55);glisse(c,-46,mh,vh);img(c,vh?vh.mac:Q.mac0||SP.mac);c.restore();
    if(!sil){const ey=Math.max(o.eyes||0,mh*.9);halo(c,wx(-40),-237,20+24*ey,.7*ey);halo(c,wx(-68),-237,14+18*ey,.6*ey);c.save();c.globalAlpha*=Math.min(1,ey);c.fillStyle='#fff7d4';
      for(const L of [[[-76,-242],[-60,-231.6],[-63.6,-229],[-73.6,-234.6]],[[-52,-229.6],[-27,-247],[-31.4,-236],[-45,-227.4]]])pg(L);c.restore()}
    c.restore();c.restore();if(sil)return null;
    return{pt,far:pt(-70,-215),near:pt(70,-215),fa:{E:Wf[0],W:Wf[1]},na:{E:Wn[0],W:Wn[1]},plaies:{flanc:pt(T3(56,66,58,at),-174),bas:pt(T3(52,62,54,at),-146),bras:pG?[Wf,Wn]:[Wn,Wf]},head:pointe(-40,-260),mouth:pointe(-50,-200),gueule:pointe(-58,-207),coeur:pt(T3(-20,0,20,at),-185)}}
  function core(c,o,g,sil){FROID=cl(o.out||0);try{return core_(c,o,g,sil)}finally{FROID=0}}
  function core_(c,o,g,sil){if(o.tour){while(cuireTour());return tourCore(c,o,sil)}
    const A=g.A,pt=g.pt,t=o.t||0,app=(M,dx)=>{c.transform(M[0],M[1],M[2],M[3],M[4],M[5]);if(dx)c.translate(dx,0)},applyM=(dx=0)=>app(A,dx);
    const B=rep(o,g.dr,.22,-112),V=rep(o,g.dr,.6,-122),far=pt(-70+o.dF,-215),near=pt(70+o.dN,-215),hd=(o.dF+o.dN)/2,mort=o.out||0;
    const hm=o.ham||STOW,r=hm.r||0,Pr=pt(hm.P[0],hm.P[1]),Pm=mixP(hm.P,Pr,r),an=hm.a*D+o.lean*r,dir=[Math.cos(an),Math.sin(an)],head=[Pm[0]+dir[0]*hm.g,Pm[1]+dir[1]*hm.g],surF=[Pm[0]+dir[0]*45,Pm[1]+dir[1]*45];
    const nn=o.nn||[0,0],Hr=[near[0]+42-o.lean*70+nn[0],near[1]+113+o.lean*20+nn[1]],Hn=mixP(Hr,Pm,hm.wN),H=mixP([far[0]+o.off[0],far[1]+o.off[1]],surF,hm.wF);
    const act=hm.wN>0,dos=hm.wN<.999||(hm.a>-100&&hm.wF<.5)||(hm.a>-60&&head[0]>40),fl=.85+.15*Math.sin(t*9),warm=o.warm||1,rm=!(t>0);
    const lk=(o.look||0)+(o.tete||0),PV=[-36,-206],headM=()=>{applyM(hd);c.translate(PV[0],PV[1]);c.rotate(lk);c.translate(-PV[0],-PV[1])};
    const hpt=(x,y)=>{const cx=x-PV[0],cy=y-PV[1],a=Math.cos(lk),b=Math.sin(lk);return pt(PV[0]+cx*a-cy*b+hd,PV[1]+cx*b+cy*a)};
    const rg=o.rage||0,ca=Math.min(1,Math.max(o.fissure||0,rg)*1.5),ra=Math.min(1,Math.max(0,(rg-.35)*3)),rl=Math.min(1,Math.max(0,(rg-.7)*4)),s=hm.s||0;
    const pul=(1-mort)*(.72+.28*Math.sin(t*2.2-.6)),sf=rm?0:Math.sin(t*2.2)*(1-mort);   /* souffle : la poitrine se gonfle, la braise suit */
    /* retards : pièces pendues, feu, crochet */
    const vx=MV.vx,tas=res('tas',o.lean*.5-vx*.0016,8,.28),cro=res('cro',-o.lean*.2-vx*.0022,6.5,.16),ven=Math.max(-34,Math.min(34,res('ven',-vx*.1-o.lean*40-lk*26,9,.6))),qL=res('ql',o.lean,5,.5),cha=res('cha',o.lean*18+vx*.03,8,.22);
    const sl=B.pt(-46,-121),tip=o.tip?mixP(o.tip,B.pt(-46,-100),s):B.pt(-46,-100),behind=s<.5&&tip[0]>-20&&tip[1]<-150;
    const marteau_=()=>{if(o.sansMarteau||sil)return;c.save();c.translate(head[0],head[1]);c.rotate(an);img(c,SP.ham);const z=cl(1-hm.wN*4)*cl(1-hm.wF*4)*cl(1-Math.abs(hm.g-50)/14);if(z>0)voile(c,SP.san,z);c.restore()};
    const boule_=b=>{if(sil)return;const W=sort(b,tip);
      if(s>=.999){c.save();c.translate(sl[0],sl[1]);c.rotate(cro+.02*Math.sin(t*2.2));pendue(c,cro*2);c.restore();return}
      const sg=(o.sag*(1-s)+4*s)*1.3,w2=[(W[0]*2+tip[0])/3,(W[1]*2+tip[1])/3+sg],w3=[(W[0]+tip[0]*2)/3,(W[1]+tip[1]*2)/3+sg];chaine(c,[W,w2,w3,tip],.95);const dB=entree(1-.2*s);if(!behind&&mF.g>.55)serre(c,b,tip);
      if(o.feu)o.feu(c,tip[0],tip[1]);else if(o.heat>.5&&s<.1)halo(c,tip[0],tip[1],56,.5*o.heat);
      c.save();c.translate(tip[0],tip[1]);boulet(c,tip[0]*.012*(1-s)+o.lean*s,1-.2*s,dB);c.restore()};
    /* mains : la lointaine tient la chaîne ou le manche, la proche le manche ; libres, elles respirent */
    const gk=o.griffe||0,mF={ch:!sil&&s<.999,g:Math.max(cl((1-s)*1.6),hm.wF),f:.42+.12*Math.sin(t*1.7+1)+.5*(o.ouvre||0),k:gk,po:.1*Math.sin(t*1.7)},mN={g:hm.wN,f:.36+.14*Math.sin(t*1.7),k:gk,po:.18+.08*Math.sin(t*1.7-.6)};
    const Bf=(([E,W])=>({W,an:Math.atan2(W[1]-E[1],W[0]-E[0])}))(ik(far,H,-1));c.save();
    {const Q=(o.qP||queueSol(o)).map(q=>q.slice()),r0=B.pt(8,-128),dx=B.pt(Q[0][0],Q[0][1]);Q[1][0]+=dx[0]-Q[0][0];Q[1][1]+=dx[1]-Q[0][1];Q[0]=r0;if(!o.qP){Q[2][0]-=(o.lean-qL)*50;Q[3][0]-=(o.lean-qL)*90+vx*.03;Q[3][1]+=7*Math.sin(t*1.15)*(1-mort)}queue(c,Q,o,o.qP||mort>.5?(o.vol?.6:0):1)}
    if(dos)marteau_();if(behind)boule_(Bf);
    jambes(c,o,B,rl,sil);
    if(o.wound>0&&!sil){c.save();c.strokeStyle='rgba(255,220,140,'+Math.min(1,o.wound)+')';c.lineWidth=3.5;c.lineCap='round';c.beginPath();c.moveTo(-63,-61);c.lineTo(-40,-61);c.moveTo(-63,-61);c.lineTo(-53,-77);c.moveTo(-63,-61);c.lineTo(-53,-45);c.stroke();c.restore()}
    /* bassin, tassettes, ventre, poitrine */
    c.save();app(V.A);img(c,SP.ven);voile(c,SP.venC,ca);c.restore();
    c.save();app(B.A);img(c,SP.han);seg(c,SP.pag,-7,-116,-tas*.9-o.lean*.22);seg(c,SP.tasF,-35,-123,.24-tas-o.lean*.22);seg(c,SP.tasN,29,-122,-.2-tas*.85-o.lean*.22);img(c,SP.bas);c.restore();
    c.save();applyM();halo(c,-24,-205,90,.3*warm*fl*(1-mort));c.translate(0,-180);c.scale(1+.010*sf,1+.014*sf);c.translate(0,180);img(c,SP.poi);voile(c,SP.poiC,ca);voile(c,SP.poiR,ra);voile(c,SP.foy,mort?1-mort*.8:.78+.22*pul+warm*.05);c.restore();
    halo(c,...pt(-24,-200),44,.38*pul*warm);
    let na=act?null:bras(c,near,Hn,0,ra,mN);
    c.save();headM();c.translate(-46,-230);c.scale(1.08,1.08);c.translate(46,230);img(c,SP.corL);c.restore();
    c.save();applyM(o.dN);c.translate(0,-1.6*sf);img(c,o.enclume?SP.paulRB:SP.paulR);voile(c,SP.paulRC,o.enclume?0:Math.min(ra,ca));c.restore();
    if(act)na=bras(c,near,Hn,0,ra,mN);
    const fa=bras(c,far,H,1,ra,mF);
    if(!dos)marteau_();if(act&&hm.wN>.55)seg(c,SP.poi_[0],na.W[0],na.W[1],na.an);
    c.save();applyM(o.dF);c.translate(0,-1.6*sf);img(c,SP.paulL);voile(c,SP.paulLC,Math.min(ra,ca));c.restore();
    /* bandoulière : de l'épaule proche à la hanche, elle balance */
    if(!sil){const a=pt(58+o.dN*.4,-226),m1=pt(40+cha*.5,-186),m2=V.pt(0+cha,-140);seg(c,SP.pla,sl[0],sl[1],0);chaine(c,[a,m1,m2,sl],.92,'bandou');if(s<.999)seg(c,SP.cro,sl[0],sl[1],cro)}
    /* tête */
    c.save();headM();c.translate(-46,-230);c.scale(1.08,1.08);c.translate(46,230);halo(c,-34,-280,58,.42*warm*fl*(1-mort));if(!sil&&mort<.98)couronne(c,rm?.3:t*1.02,warm,1-mort,ven);
    img(c,o.brise?SP.tetB:SP.tet);voile(c,o.brise?SP.tetBC:SP.tetC,ca);const j=(o.jaw||0)*.95;
    if(!sil&&j>.5)gorge(c,SP.gu?PLAIES.gueule(j):OUV(j),-194+j,SP.gu?3:0,1);
    c.save();c.translate(-18,-210);c.rotate(-j*.0085);c.translate(18,210+j*.55);img(c,SP.mac);c.restore();
    if(!sil){const ey=o.eyes||0;if(ey>.02&&!o.hurt){halo(c,-40,-237,20+24*ey,.7*ey);halo(c,-68,-237,14+18*ey,.6*ey);c.save();c.globalAlpha*=Math.min(1,ey);c.fillStyle='#fff7d4';c.fill(P(YG));c.fill(P(YP));c.restore()}
      if(o.hurt){c.fillStyle='#ffffff';c.fill(P(YG));c.fill(P(YP))}
      if(mort>.01){c.save();c.globalAlpha*=mort;c.fillStyle='#120616';c.fill(P('M-80 -247L-60 -233L-53 -231L-23 -253L-24 -238L-43 -224L-56 -224L-78 -234Z'));c.restore()}
      else if(!rm&&!o.hurt&&ey<.6){const b=(t%5.3)-4.9;if(b>0&&b<.2){const k=Math.sin(b/.2*Math.PI);c.save();c.beginPath();c.clip(P('M-81 -249L-60 -235L-53 -233L-22 -256L-23 -238L-43 -223L-56 -223L-79 -234Z'));c.fillStyle=tn(TP.n[2]);c.fillRect(-84,-258,64,10+26*k);c.fillStyle='rgba(8,0,18,.45)';c.fill(P('M-84 -256L-60 -241L-53 -239L-20 -262V-250L-52 -227L-60 -229L-84 -243Z'));st(c,'M-79 '+(-262+26*k)+'L-58 '+(-252+26*k)+'L-46 '+(-251+26*k)+'L-23 '+(-265+26*k),'#ff9a3a',1.5);c.restore()}}}
    c.restore();
    if(!dos&&hm.wF>.9)seg(c,SP.poi_[0],na.W[0],na.W[1],na.an);if(!behind)boule_(fa);else if(!sil&&s<.999&&mF.g>.55)serre(c,fa,tip);
    if(sil){c.restore();return null}
    if(o.breath!=null){const N=[hpt(-65,-218),hpt(-49,-219),hpt(-50,-200)];c.save();
      for(let i=0;i<12;i++){const age=((t*.55)+i/12)%1,te=t-age/.55,env=Math.max(0,-Math.sin(te*2.2));if(env<.05)continue;const n=N[i%3],x=n[0]-age*(16+i%4*5)+Math.sin(te*3+i)*3,y=n[1]-age*(34+i%3*8),q=2.5+age*11;
        c.fillStyle='rgba(72,52,80,'+(.42*(1-age)*env*(o.smoke||1))+')';c.beginPath();c.arc(x,y,q,0,TAU);c.fill();if(i%4===0){c.fillStyle='rgba(255,'+(140+i*8)+',60,'+(.8*(1-age)*env)+')';c.fillRect(x+q*.4,y-q*.3,1.6,1.6)}}c.restore()}
    const rig={far,near,fa,na,hpt,mouth:hpt(-49.6,-200+(o.jaw||0)*.4),head,P:Pm,dir,applyM,pt,coeur:pt(-20,-185),gueule:pt(-58,-207),plaies:{flanc:pt(56,-174),bas:pt(52,-146),bras:[[fa.E,fa.W],[na.E,na.W]]}};if(o.front)o.front(rig);c.restore();return rig}

  function eclatCorne(c){if(!SP)build();c.save();c.scale(1.08,1.08);c.translate(-42,280);img(c,SP.corT);c.restore()}
  function eclatEnclume(c){if(!SP)build();c.save();c.translate(-136,-232);img(c,SP.paulRP);c.restore()}
  /* ombres de contact : sous chaque pied, à sa vraie place */
  const OMB={F:[CF[0]-4,-7,44],N:[CN[0]-4,6.5,52],al:.55,ry:5,doux:[130,9,.22]};
  function ombres(c,o,x0,y0,s,k){if(!(k>0))return;const as=Math.abs(s);c.save();c.fillStyle='rgba(8,4,22,'+OMB.doux[2]*k+')';c.beginPath();c.ellipse(x0,y0,OMB.doux[0]*as,OMB.doux[1],0,0,TAU);c.fill();
    [[OMB.F,o.fx,o.fl,o.fa],[OMB.N,o.nx,o.nl,o.na]].forEach(([d,x,l,a])=>{const lv=Math.min(1,Math.max(0,(l||0)/60)),q=OMB.al*k*(1-.7*lv);if(q<=.01)return;c.fillStyle='rgba(8,4,22,'+q+')';c.beginPath();c.ellipse(x0+(d[0]+(x||0)-Math.sin(a||0)*88)*s,y0+d[1]*as,d[2]*as*(1-.3*lv),OMB.ry,0,0,TAU);c.fill()});c.restore()}
  /* le bloc qu'il brandit : la paume est derrière, le pouce et le bout des doigts reviennent dessus. r : son rayon ; b : {E, W} du bras ; f : 1 le lointain ; pierre(x, y) le dessine. Rend son centre */
  function tientBloc(c,b,f,r,pierre){if(!SP)build();const a=Math.atan2(b.W[1]-b.E[1],b.W[0]-b.E[0]),C=Math.cos(a),S=Math.sin(a),m=[b.W[0]+C*(r+10),b.W[1]+S*(r+10)],s=C<0?-1:1;pierre(m[0],m[1]);c.save();c.translate(m[0],m[1]);c.rotate(a);const k=r/30;
    for(const [t,l] of[[-.98,.86],[-.38,1],[.22,1],[.8,.88]]){const x=Math.cos(t)*r*1.02,y=Math.sin(t)*r*1.02,q=t+Math.PI+(t<0?-.3:.3)*.6;seg(c,SP.p1[f],x-Math.cos(q)*4,y-Math.sin(q)*4,q,.42*l*k,.9*k);seg(c,SP.p2[f],x+Math.cos(q)*2.5*k,y+Math.sin(q)*2.5*k,q,.42*l*k,.8*k)}
    seg(c,SP.p1[f],-r*.98,s*r*.5,s*.1,.8*k,1.05*k);seg(c,SP.p2[f],-r*.98+12*k,s*r*.5+s*1.4,-s*.22,.62*k,.95*k);c.restore();return m}
  function marteauSeul(c){if(!SP)build();img(c,SP.ham)}
  /* ==== corps libre (défaites, 27-fins-kit.js) : les mêmes pièces peintes, montées en chaîne. Le bassin porte le ventre, qui porte la poitrine, qui porte la tête et les épaules ;
     mains, chevilles et genoux ont leur place à eux : un appui reste où il est posé pendant que le corps bouge au-dessus. Repère de pose habituel, sol à 0.
     p : hx, hy bassin ; b, v, a angles du bassin, du ventre, de la poitrine (chacun par rapport au précédent) ; el largeur du tronc (couché, il se présente de profil) ;
     te tête ; ja mâchoire ; F, P chevilles [x, y, angle du pied] lointaine et proche ; kf, kn genou posé [x, y, part] ;
     H, N mains lointaine et proche [x, y] ; ha, na angle de la main sur le sol (sinon elle suit l'avant-bras) ; hg, ng poing ; ho, no doigts ouverts ; pl, pr épaulières ; hs, ns côté du coude, de -1 à 1 : il passe d'un côté à l'autre en tournant, jamais d'un coup ; nDev bras proche devant ;
     q queue (3 points, à plat) ; feu couronne ; foy foyer ; ca, ra, rl fissures ; yeux, clos ; ham marteau tenu {x, y, a} ==== */
  const mm=(M,N)=>[M[0]*N[0]+M[2]*N[1],M[1]*N[0]+M[3]*N[1],M[0]*N[2]+M[2]*N[3],M[1]*N[2]+M[3]*N[3],M[0]*N[4]+M[2]*N[5]+M[4],M[1]*N[4]+M[3]*N[5]+M[5]],
    ro=(a,x,y,s)=>{const C=Math.cos(a),S=Math.sin(a),k=s||1;return[k*C,k*S,-S,C,x-k*C*x+S*y,y-k*S*x-C*y]},ap=(M,x,y)=>[M[0]*x+M[2]*y+M[4],M[1]*x+M[3]*y+M[5]],norm=a=>a-TAU*Math.round(a/TAU);
  function monte(p){const E=p.el||1,B=mm([1,0,0,1,p.hx,p.hy],ro(p.b,0,-112)),V=mm(B,ro(p.v,0,-122)),A=mm(V,ro(p.a,0,-128)),e=M=>mm(M,[E,0,0,1,0,0]);
    const h=mm(A,[1,0,0,1,-36*E,0]);return{B:e(B),V:e(V),A:e(A),T:mm(mm(h,ro(p.te,0,-206)),[1.08,0,0,1.08,36+46*.08,230*.08]),ang:p.b+p.v+p.a}}
  function vif(c,p){accord();if(!SP)build();else LB.mem.use('c1-colosse');const n=NB=cranDe(p),S=SP;if(PH===3&&p.bl)lance();SP=pieces(p,n);try{const g=libre(c,p);if(n)vie(c,p.t||0,n,g.plaies,cl(p.foy||0)*(1-(p.froid||0)),p.sol==null?8:p.sol);return g}finally{SP=S}}
  function libre(c,p){tic(p.t||0,c);const deux=(x,M)=>{const y=LIS.px(x);y.save();y.translate(LIS.d[0],LIS.d[1]);vifCore(y,p,M,true);y.restore();return vifCore(x,p,M,false)},M=monte(p),fl=p.flash||0,fr=p.froid||0;
    if(p.dos)p.dos(c,M);
    if(!(fl>.01||fr>.01))return deux(c,M);
    const cv=c.canvas,T=c.getTransform(),lw=LB.ailes.rw(cv),dx=(lw-cv.width)/2;if(!LAY)LAY=document.createElement('canvas');if(LAY.width!==lw||LAY.height!==cv.height){LAY.width=lw;LAY.height=cv.height}
    const x=LAY.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,LAY.width,LAY.height);x.setTransform(T.a,T.b,T.c,T.d,T.e+dx,T.f);const g=deux(x,M);
    x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';if(fr>.01){x.fillStyle='rgba(30,22,48,'+.5*Math.min(1,fr)+')';x.fillRect(0,0,LAY.width,LAY.height)}if(fl>.01)avive(x,LAY,Math.min(1,fl));
    x.globalCompositeOperation='source-over';c.save();LB.ailes.raw(c);c.drawImage(LAY,0,0);c.restore();return g}
  /* les mêmes points sans rien dessiner : la scène y accroche le Veilleur, les éclats, les ombres */
  function os(p){const M=monte(p),B=M.B,A=M.A,k=(f,H,q,kn,s)=>{const G=ik(H,q,1,LT*s,LS*s)[0];return kn&&kn[2]>0?[lp(G[0],kn[0],kn[2]),lp(G[1],kn[1],kn[2])]:G};
    return{A:(x,y)=>ap(A,x,y),B:(x,y)=>ap(B,x,y),T:(x,y)=>ap(M.T,x,y),coeur:ap(A,-20,-185),tete:ap(M.T,-45,-262),far:ap(A,-70,-215),near:ap(A,70,-215),genF:k(1,ap(B,HF[0],HF[1]),p.F,p.kf,.95),genN:k(0,ap(B,HN[0],HN[1]),p.P,p.kn,1.06),ang:M.ang}}
  function vifCore(c,p,M,sil){FROID=cl((.35-(p.foy||0))/.35);try{return vifCore_(c,p,M,sil)}finally{FROID=0}}
  function vifCore_(c,p,M,sil){const t=p.t||0,app=m=>c.transform(m[0],m[1],m[2],m[3],m[4],m[5]),B=M.B,V=M.V,A=M.A,an=M.ang,E=p.el||1;
    const ca=p.ca||0,ra=p.ra||0,rl=p.rl||0,feuK=p.feu||0,foy=p.foy||0,sf=(p.sou==null?1:p.sou)*Math.sin(t*2.2),pul=foy*(.7+.3*Math.sin(t*(p.pouls||2.2)-.6));
    const vx=MV.vx,tas=res('vtas',an*.35-vx*.0016,8,.28),ven=Math.max(-40,Math.min(40,res('vven',-vx*.12-(an+p.te)*18,9,.6))),cha=res('vcha',an*16+vx*.03,8,.22),cro=res('vcro',-an*.2-vx*.0022,6.5,.16);
    const far=ap(A,-70+(p.dF||0)/E,-215),near=ap(A,70+(p.dN||0)/E,-215);
    const main_=(S,H,g,o,w,ph,s,kw)=>{const cote=s==null?-1:s,e=ik(S,H,cote),f=Math.atan2(e[1][1]-e[0][1],e[1][0]-e[0][0]);return{cote,g:g||0,f:Math.max(0,Math.min(1,(o==null?.42:o)+.08*Math.sin(t*1.7+ph))),k:p.gr||0,po:lp(.12+.06*Math.sin(t*1.7+ph),w==null?0:Math.max(-1.7,Math.min(1.7,norm(w-f))),w==null?0:kw==null?1:kw)}};
    /* un poing sur un manche : les doigts le barrent, le manche passe dans leur creux et non dans le poignet */
    const br=(f,S,H,m)=>{const h=p.ham;if(h&&m.g>.5){const C=Math.cos(h.a),N=Math.sin(h.a),d=(H[0]-h.x)*-N+(H[1]-h.y)*C,l=(H[0]-h.x)*C+(H[1]-h.y)*N;
      if(Math.abs(d)<9&&l<0&&l>-250){const e=ik(S,H,m.cote),a=Math.atan2(e[1][1]-e[0][1],e[1][0]-e[0][0]),q=[1,-1].map(s=>norm(h.a+s*Math.PI/2-a)).sort((x,y)=>Math.abs(x)-Math.abs(y))[0],g=a+Math.max(-1.25,Math.min(1.25,q)),u=cl((m.g-.5)*4);H=[H[0]-15*Math.cos(g)*u,H[1]-15*Math.sin(g)*u];m.pr=g}}
      return bras(c,S,H,f,ra,m)};
    const band=()=>{if(sil)return;const a=ap(A,58,-226),m1=ap(A,40+cha*.5,-186),m2=ap(V,cha,-140),sl=ap(B,-46,-121),q=p.tire&&p.tire(ap(A,-6,-178));
      /* p.tire : la crosse de l'esprit tient la chaîne, elle se tend jusqu'à elle */if(q){seg(c,SP.pla,sl[0],sl[1],0);for(const z of[a,sl])chaine(c,[z,[lp(z[0],q[0],.33),lp(z[1],q[1],.33)+3],[lp(z[0],q[0],.66),lp(z[1],q[1],.66)+3],q],.92);return}
      seg(c,SP.pla,sl[0],sl[1],0);chaine(c,[a,m1,m2,sl],.92,'bandou')};
    function boule_(){if(sil)return;const sl=ap(B,-46,-121),lib=sl[1]+49,bas=p.bas==null?-20:p.bas,bo=p.bo||0,x=Math.max(0,lib-bas),b=[sl[0]-x*.7+cro*30,Math.min(lib,bas)];let dB=-Math.PI/2;
      if(bo>0){const G=sort(fa,p.bt),f=q=>[lp(sl[0],G[0],bo),lp(sl[1],G[1],bo)][q],h=[f(0),f(1)],e=[lp(b[0],p.bt[0],bo),lp(b[1],p.bt[1],bo)],g=(p.bs==null?30:p.bs)*bo;/* la flamme de la boule passe sous la chaîne : on voit toujours ce qui la tient */if(p.bfeu&&bo>.5)p.bfeu(c,e[0],e[1]);chaine(c,[h,[(h[0]*2+e[0])/3,(h[1]*2+e[1])/3+g],[(h[0]+e[0]*2)/3,(h[1]+e[1]*2)/3+g],e],.92);dB=entree(lp(.8,p.bk||.8,bo));if(bo>.6&&p.hg>.55)serre(c,fa,p.bt);b[0]=e[0];b[1]=e[1]}
      else chaine(c,[sl,[sl[0],sl[1]+8],[b[0],b[1]-24],[b[0],b[1]-15]],.8);
      c.save();c.translate(b[0],b[1]);boulet(c,bo>0&&p.bk?p.bt[0]*.012:cro*2-x*.05,lp(.8,p.bk||.8,bo),dB);c.restore();p._b=b}
    c.save();let fa=null;const loin=()=>{fa=br(1,far,p.H,{...main_(far,p.H,p.hg,p.ho,p.ha,1,p.hs,p.hak),ch:!sil&&p.bo>.6})};if(p.fDer){loin();if(p.bDer)boule_()}
    {const q=p.q,r0=ap(B,8,-128),l=res('vq',an,5,.5),k=(an-l)*(p.qk==null?60:p.qk);queue(c,[r0,[q[0],q[1]],[q[2]+k*.5,q[3]],[q[4]+k,q[5]]],{t},p.vieQ==null?.7:p.vieQ)}
    /* la masse : rangée dans le dos (dosM), ou encore derrière lui pendant qu'il la tire (hamDer) */
    if(p.dosM&&!sil){const q=ap(A,94,-256);c.save();c.translate(q[0],q[1]);c.rotate(-62*D+an);c.translate(50,0);img(c,SP.ham);img(c,SP.san);c.restore()}
    const masse_=()=>{if(sil)return;c.save();c.translate(p.ham.x,p.ham.y);c.rotate(p.ham.a);img(c,SP.ham);c.restore()};if(p.ham&&p.hamDer)masse_();
    /* jambes */
    {const lay=(s,f,x,y,a,k)=>{if(s[f].muet&&c===LIS.P)return;c.save();c.translate(x,y);c.rotate(a);c.scale(k,s===SP.cui?k*.94:s===SP.tib?k*.95:k);img(c,s[f]);const C=s===SP.cui?SP.cuiC:s===SP.tib?SP.tibC:s===SP.pie?SP.pieC:null;if(C&&rl>0)voile(c,C[f],rl);c.restore()};
      [[1,ap(B,HF[0],HF[1]),p.F,p.kf,.95],[0,ap(B,HN[0],HN[1]),p.P,p.kn,1.06]].forEach(([f,H,q,kn,k])=>{const [G,Z]=ik(H,q,1,LT*k,LS*k);if(kn&&kn[2]>0){G[0]=lp(G[0],kn[0],kn[2]);G[1]=lp(G[1],kn[1],kn[2]);Z[0]=lp(Z[0],q[0],kn[2]);Z[1]=lp(Z[1],q[1],kn[2])}
        const a1=Math.atan2(G[1]-H[1],G[0]-H[0])-Math.PI/2,a2=Math.atan2(Z[1]-G[1],Z[0]-G[0])-Math.PI/2,r=q[2]||0,m=a1+norm(a2-a1)/2;p['_g'+f]=G;
        lay(SP.cui,f,H[0],H[1],a1,k);lay(SP.tib,f,G[0],G[1],a2,k);if(!sil)plantes(c,f,Z[0],Z[1],r,k,plante([Z[0],Z[1],r],f)*(kn&&kn[2]>0?1-kn[2]:1));lay(SP.pie,f,Z[0],Z[1],r,k);lay(SP.chv,f,Z[0],Z[1],a2*.62+r*.38,k);lay(SP.gen,f,G[0],G[1],m,k)})}
    c.save();app(V);img(c,SP.ven);voile(c,SP.venC,ca);c.restore();
    c.save();app(B);img(c,SP.han);const g=p.b;seg(c,SP.pag,-7,-116,-tas-g*.8);seg(c,SP.tasF,-35,-123,.24-tas-g*.7);seg(c,SP.tasN,29,-122,-.2-tas-g*.55);img(c,SP.bas);c.restore();
    c.save();app(A);halo(c,-24,-205,90,.3*foy);c.translate(0,-180);c.scale(1+.012*sf,1+.017*sf);c.translate(0,180);img(c,SP.poi);voile(c,SP.poiC,ca);voile(c,SP.poiR,ra);voile(c,SP.foy,.12+.88*Math.min(1,pul*1.25));c.restore();
    halo(c,...ap(A,-24,-200),44,.42*pul);
    /* mains : posées à plat, l'angle est celui du sol ; en l'air, elles prolongent l'avant-bras */
    const dev=p.nDev;let na=null;const proche=()=>{na=br(0,near,p.N,main_(near,p.N,p.ng,p.no,p.na,0,p.ns,p.nak))};if(p.nAv)band();if(!dev)proche();
    c.save();app(M.T);img(c,SP.corL);c.restore();
    const plq=(s,C,x,a)=>{c.save();app(A);c.translate(x,-215-1.6*sf);c.rotate(a||0);c.translate(-x,215);img(c,s);voile(c,C,s===SP.paulRB?0:Math.min(ra,ca));c.restore()};
    const plP=()=>plq(p.enclume?SP.paulRB:SP.paulR,SP.paulRC,70+(p.dN||0),p.pr);if(!dev)plP();
    if(!p.fDer)loin();
    const tenu=()=>{masse_();if(p.hg>.5)seg(c,SP.poi_[1],fa.W[0],fa.W[1],fa.an);if(p.ng>.5&&na)seg(c,SP.poi_[0],na.W[0],na.W[1],na.an)};if(p.ham&&!p.hamDer&&!p.hamAv&&!sil)tenu();
    plq(SP.paulL,SP.paulLC,-70+(p.dF||0),p.pl);
    /* bandoulière et boule : elles pendent droit, puis se posent sur les dalles */
    if(!p.nAv)band();if(!p.bDer||!p.fDer)boule_();
    /* tête ; le feu monte toujours vers le ciel, même quand elle se couche */
    c.save();app(M.T);const an2=an+p.te;halo(c,-34,-280,58,.42*feuK);
    if(!sil&&feuK>.03){c.save();c.translate(-45,-258);c.rotate(-an2*.9);c.translate(45,258);couronne(c,t*1.02,1,feuK,ven);c.restore()}
    img(c,p.brise===0?SP.tet:SP.tetB);voile(c,p.brise===0?SP.tetC:SP.tetBC,ca);const j=(p.ja||0)*.95,h=.25+.75*Math.min(1,feuK+foy*.8);
    if(!sil&&j>.5)gorge(c,SP.gu?PLAIES.gueule(j):OUV(j),-194+j,SP.gu?3:0,h);
    c.save();c.translate(-18,-210);c.rotate(-j*.0085);c.translate(18,210+j*.55);img(c,SP.mac);c.restore();
    if(!sil){const ey=p.yeux||0,cs=p.clos||0;if(ey>.02){halo(c,-40,-237,20+24*ey,.7*ey);halo(c,-68,-237,14+18*ey,.6*ey);c.save();c.globalAlpha*=Math.min(1,ey);c.fillStyle='#fff7d4';c.fill(P(YG));c.fill(P(YP));c.restore()}
      if(cs>.01){c.save();c.beginPath();c.clip(P('M-81 -249L-60 -235L-53 -233L-22 -256L-23 -238L-43 -223L-56 -223L-79 -234Z'));c.fillStyle=tn(TP.n[2]);c.fillRect(-84,-258,64,2+35*cs);c.fillStyle='rgba(8,0,18,.45)';c.fill(P('M-84 -256L-60 -241L-53 -239L-20 -262V-250L-52 -227L-60 -229L-84 -243Z'));c.restore()}}
    c.restore();if(dev){proche();plP()}if(p.ham&&p.hamAv&&!sil)tenu();   /* couché, le bras proche est devant tout le reste */
    c.restore();if(sil)return null;
    const T_=(x,y)=>ap(M.T,x,y);return{A:(x,y)=>ap(A,x,y),B:(x,y)=>ap(B,x,y),T:T_,coeur:ap(A,-20,-185),tete:T_(-45,-262),gueule:T_(-56,-200),loin:fa.W,proche:na.W,far,near,genF:p._g1,genN:p._g0,boule:p._b,ang:an,plaies:{flanc:ap(A,56,-174),bas:ap(A,52,-146),bras:[[fa.E,fa.W],[na.E,na.W]]}}}
  /* la posture de ses blessures, pour le corps libre (27-gestes.js) */
  const voute=o=>{accord();const n=cranDe(o);return n?posture(o,n):o};
  return{outils:()=>({epauL:()=>bake([-146,-262,110,72],paulL),boulet,chaine,ouvreP,arrache,cuit,sans,fente,breche,SP:()=>{if(!SP){accord();build()}return SP}}),vif,os,voute,draw,prepare,eclats,cuireTour,ailes,aileV,aileSol,aileVol,ombres,marteauSeul,eclatCorne,eclatEnclume,tientBloc,mesure(brut){BRUT=brut;SP=null;build();return SP}};
})();
