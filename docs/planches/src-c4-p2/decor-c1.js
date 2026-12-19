/* ---------- planche C4 · P2 · v12 (19 déc.) : salle au niveau des décors du C1, Sentinelle plus effrayante ----------
   Méthode des décors du C1 : même point de fuite que le dallage (480,170) ; retour du mur de gauche en fuite avec son miroir,
   pieds posés (ombres de contact, reflets sur les dalles polies), arcs de voûte sombres au premier plan, masses sombres en avant-plan.
   La Sentinelle garde son dessin validé : on ajoute le gel (glaçons, cristaux, fissures de glace) et le souffle froid du heaume vide. */
const P2T={vp:[480,170],cornerL:44,cornerR:950,
  fore:{glint:{f:.35}},
  breath:{n:4,v:.28}};
function roomVolume(c){const VP=P2T.vp,xl=P2T.cornerL,xr=P2T.cornerR,ray=(x,y,X)=>y+(y-VP[1])*(X-x)/(x-VP[0]);
  /* mur de gauche en fuite : assises qui filent vers VP, miroir en ogive vu de biais */
  const yl=ray(xl,WB,0);fillP(c,PP([[0,0],[xl,0],[xl,WB],[0,yl]]),'#1d2937');
  for(let y=40;y<WB;y+=28){line(c,[[xl,y],[0,ray(xl,y,0)]],'rgba(3,6,10,.45)',1.4);line(c,[[xl,y+1.5],[0,ray(xl,y,0)+1.5]],'rgba(170,200,222,.08)',1)}
  for(let k=0;k<3;k++)for(let y=40+(k%2)*28;y<WB;y+=56){const x=10+k*12;line(c,[[x,ray(xl,y,x)],[x,ray(xl,y+28,x)]],'rgba(3,6,10,.4)',1.2)}
  {const a=[7,ray(xl,118,7)],b=[34,ray(xl,126,34)],d=[34,ray(xl,330,34)],e=[7,ray(xl,338,7)];fillP(c,PP([[a[0]-4,a[1]+16],[(a[0]+b[0])/2-2,a[1]-22],[b[0]+3,b[1]+12],[d[0]+3,d[1]+5],[e[0]-4,e[1]+6]]),'#0e151d');
    fillP(c,PP([[a[0],a[1]+18],[(a[0]+b[0])/2,a[1]-12],[b[0],b[1]+14],d,e]),'#6f8ba1');fillP(c,PP([[a[0],a[1]+18],[(a[0]+b[0])/2,a[1]-12],[b[0],b[1]+14],[b[0],b[1]+70],[a[0],a[1]+110]]),'#8ea8bb');
    line(c,[[a[0],a[1]+18],[(a[0]+b[0])/2,a[1]-12],[b[0],b[1]+14]],'rgba(206,228,244,.5)',1.2);line(c,[[12,ray(xl,250,12)],[30,ray(xl,214,30)]],'rgba(214,232,244,.35)',1.2)}
  fillP(c,PP([[0,0],[xl,0],[xl,WB],[0,yl]]),'rgba(5,9,14,.35)');
  line(c,[[xl,0],[xl,WB]],'rgba(3,6,10,.85)',3);line(c,[[xl+2,60],[xl+2,WB]],'rgba(186,214,232,.22)',1.2);
  line(c,[[xl,WB],[0,yl]],'rgba(3,6,10,.7)',2.4);
  /* angle de droite */
  fillP(c,PP([[xr,0],[W,0],[W,ray(xr,WB,W)],[xr,WB]]),'#0f1720');line(c,[[xr,0],[xr,WB]],'rgba(186,214,232,.25)',1.2);
  /* pieds posés : ombres de contact et reflets sur les dalles polies */
  for(const [x,w] of [[211,34],[771,34],[108,46]]){c.fillStyle='rgba(3,6,10,.45)';c.beginPath();c.ellipse(x,WB+5,w,6,0,0,TAU);c.fill();
    c.fillStyle=DA.lg(c,0,WB+4,0,WB+70,[[0,'rgba(8,13,20,.3)'],[1,'rgba(8,13,20,0)']]);c.fillRect(x-w*.45,WB+4,w*.9,70)}
  /* reflet pâle de la rosace sur les dalles */
  fillP(c,PP([[RO.x-110,WB+6],[RO.x+110,WB+6],[RO.x+150,WB+60],[RO.x-150,WB+60]]),'rgba(150,186,210,.07)');fillP(c,PP([[RO.x-60,WB+6],[RO.x+60,WB+6],[RO.x+84,WB+44],[RO.x-84,WB+44]]),'rgba(150,186,210,.06)');
  /* arcs de voûte au premier plan : deux écoinçons sombres, liseré, glaçons */
  for(const s of [1,-1]){c.save();if(s<0){c.translate(W,0);c.scale(-1,1)}
    fillP(c,P2('M0 0L0 196Q16 70 268 0Z'),'#080d13');fillP(c,P2('M0 196Q16 70 268 0L290 0Q34 74 14 214L0 214Z'),'#1a2532');
    c.strokeStyle='rgba(196,220,236,.3)';c.lineWidth=1.3;c.beginPath();c.moveTo(14,214);c.quadraticCurveTo(34,74,290,0);c.stroke();
    for(let k=0;k<9;k++){const u=k/9+.05,v=1-u,x=v*v*14+2*v*u*34+u*u*290,y=v*v*214+2*v*u*74,l=6+((k*7)%13);fillP(c,PP([[x-2.4,y+1],[x+2.4,y-1],[x+1,y+l]]),'rgba(160,190,210,.6)')}
    c.restore()}}
/* avant-plan : cadre de miroir brisé appuyé au sol (gauche), socle renversé et chaîne (droite) ; un éclat accroche la lumière */
let FOREL=null;
function foreP2(c,t){FOREL=FOREL||LB.cacheLayer(W,H,q=>{
    /* gauche : cadre en ogive couché de biais, trois faces */
    q.save();q.translate(8,H+10);q.rotate(-.5);fillP(q,PP([[0,0],[0,-120],[34,-158],[68,-120],[68,0]]),'#0a1017');fillP(q,PP([[10,0],[10,-114],[34,-142],[58,-114],[58,0]]),'#04070b');
    fillP(q,PP([[68,0],[68,-120],[76,-126],[76,-6]]),'#05080c');line(q,[[0,-120],[34,-158],[68,-120]],'rgba(196,220,236,.4)',1.5);
    fillP(q,PP([[10,-40],[40,-90],[58,-60],[30,-20]]),'#3f566b');fillP(q,PP([[10,-40],[40,-90],[44,-74],[18,-36]]),'#6c889e');q.restore();
    for(const [x,y,a,s] of [[110,520,.4,1],[142,534,-.6,.7],[84,530,1.2,.6],[168,526,.2,.5]]){q.save();q.translate(x,y);q.rotate(a);q.scale(s,s);fillP(q,PP([[-14,0],[0,-9],[16,0],[2,7]]),'#33485b');fillP(q,PP([[-14,0],[0,-9],[4,-3],[-6,2]]),'#7d99ae');q.restore()}
    /* droite : socle renversé (trois faces), neige, glaçons */
    fillP(q,PP([[800,H],[812,486],[900,474],[W,486],[W,H]]),'#090e14');fillP(q,PP([[812,486],[900,474],[W,486],[W,478],[904,464],[822,476]]),'#1d2a37');
    line(q,[[822,476],[904,464],[W,478]],'rgba(196,220,236,.4)',1.5);for(let k=0;k<6;k++){const x=826+k*20,y=486-(k<4?k*2.6:10-(k-4)*-2.4)+2,l=6+((k*5)%11);fillP(q,PP([[x-2.4,y],[x+2.4,y],[x,y+l]]),'rgba(150,182,204,.55)')}
  },{k:2});
  c.drawImage(FOREL,0,0,W,H);
  const g=(t*P2T.fore.glint.f)%1;if(g<.25){const k=g/.25;c.save();c.translate(8,H+10);c.rotate(-.5);c.fillStyle='rgba(214,232,244,'+(.5*Math.sin(k*Math.PI))+')';c.fillRect(14+k*20,-36-k*46,3,14);c.restore()}}
/* le gel sur la Sentinelle. part 0 : sur l'armure fixe (derrière les bras) ; part 1 : par-dessus tout (souffle du heaume). Repère : pieds en (0,0). */
function iceS(c,x,y,a,l,w){c.save();c.translate(x,y);c.rotate(a);fillP(c,PP([[-w,0],[w,0],[w*.3,-l]]),'#5f7d96');fillP(c,PP([[-w,0],[0,0],[w*.3,-l]]),'#a9c8de');line(c,[[-w,0],[w*.3,-l]],'rgba(226,238,248,.6)',1);c.restore()}
function sentFrost(c,st,part){
  if(part===0){const r=rn(321);
    /* cristaux qui percent le haut du dos, de part et d'autre du heaume */
    iceS(c,-56,-266,-.55,40,8);iceS(c,-42,-274,-.25,28,6);iceS(c,-66,-258,-.9,22,5);iceS(c,36,-270,.45,46,8.4);iceS(c,50,-262,.8,28,6);iceS(c,24,-276,.15,22,4.6);iceS(c,60,-252,1.1,18,4.4);
    /* fissures de glace pâle dans la cuirasse */
    for(const [x0,y0] of [[-26,-236],[12,-214],[-8,-176]]){let x=x0,y=y0;const pts=[[x,y]];for(let i=0;i<4;i++){x+=(r()-.5)*16;y+=8+r()*10;pts.push([x,y])}line(c,pts,'rgba(3,6,10,.6)',2.6);line(c,pts,'rgba(176,210,234,.65)',1.1)}
    /* glaçons sous la pansière et les tassettes */
    for(let k=0;k<9;k++){const x=-44+k*9.4,l=6+r()*13;fillP(c,PP([[x-2.4,-150+Math.abs(k-4)*1.5],[x+2.4,-150+Math.abs(k-4)*1.5],[x+.4,-150+l]]),k%2?'#8fb0c8':'#bcd6e8')}
    for(const sx of [-1,1])for(let k=0;k<3;k++){const x=sx*(26+k*8)-8,l=5+r()*9;fillP(c,PP([[x-2,-92],[x+2,-92],[x,-92+l]]),'#8fb0c8')}}
  else{const hx=NECK[0]-22,hy=NECK[1]-34,K=P2T.breath,t=performance.now()/1000,sp=st.split>0?1.6:1;
    /* souffle froid qui tombe du heaume vide : il ne monte pas, il coule */
    for(let k=0;k<K.n;k++){const u=(t*K.v*sp+k/K.n)%1,a=.2*sp*Math.sin(u*Math.PI);c.fillStyle='rgba(176,204,224,'+Math.min(.4,a)+')';c.beginPath();c.ellipse(hx-6-u*26+Math.sin(u*5+k)*4,hy+6+u*u*70,5+u*15,3+u*7,.3,0,TAU);c.fill()}}}
