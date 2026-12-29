/* ---------- LB.cloches : les cloches des hauts faits (planche docs/planches/succes.html, validée le 22 déc. 2026) ----------
   La cloche du Clocher (Chapitre I), tournée au tour ; rallumée, elle prend le métal de sa page (C), sinon elle reste en fer. Servent à la page du hub
   (site/src/js/09-carillon.js) et à la plaque en combat (31-feats.js).
   PG : par page, nom, numéro, couleur de la gravure (lis), métal (8 tons, du plus sombre au plus clair). sprite(f, o) cuit une cloche ; pose(c, sp, x, y, s, ang, rel) la dessine. */
LB.cloches=(()=>{const {TAU,poly,B,css,mx}=LB.vol;
const BRZ=['#33202c','#4d3130','#6d4833','#8f623a','#b58446','#dbb066','#f6dfa6','#fff4e6'],FER=['#0f1326','#191f37','#242c49','#313b5b','#434f73','#5b688f','#8290b6','#b4bfde'];
const PG={
 k:{n:{en:'Skills',fr:'Compétences'},lis:'#ffe08a',C:BRZ},
 1:{num:'I',n:{en:'Chapter I · Ember Bridge',fr:'Chapitre I · Ember Bridge'},lis:'#ffb673',C:BRZ},
 2:{num:'II',n:{en:'Chapter II · Silent Bells',fr:'Chapitre II · Silent Bells'},lis:'#b5f5dc',C:['#1b2b2f','#2a4442','#3c645a','#56846e','#8aa97f','#c6c78a','#efe8b6','#fffbe8']},
 3:{num:'III',n:{en:'Chapter III · Hollow Roots',fr:'Chapitre III · Hollow Roots'},lis:'#e0f2ae',C:['#26281a','#404327','#5e6133','#827f41','#ab9f55','#d1c373','#f0e6a8','#fffbe2']},
 4:{num:'IV',n:{en:'Chapter IV · Frostbound',fr:'Chapitre IV · Frostbound'},lis:'#e4f6ff',C:['#1f2c49','#34496f','#527099','#7899c0','#a5c5e0','#cfe5f4','#eef8fd','#ffffff']},
 5:{num:'V',n:{en:'Chapter V · Ashen Vigil',fr:'Chapitre V · Ashen Vigil'},lis:'#eef1f3',C:['#25262b','#3b3c43','#585960','#7c7d83','#a5a5a8','#cbcac9','#ecebe8','#ffffff']},
 6:{num:'VI',n:{en:'Chapter VI · The Breach',fr:'Chapitre VI · The Breach'},lis:'#e2cbff',C:['#1d1430','#33234f','#4e3874','#70549c','#9a7cc4','#c4abe2','#e9dcf8','#ffffff']},
 7:{num:'VII',n:{en:'Chapter VII · The First Bell',fr:'Chapitre VII · The First Bell'},lis:'#fff0c2',C:['#2b2533','#4a3f48','#6e5f5c','#97856f','#c2ad82','#e6d3a0','#faeec6','#fffdf2']},
 L:{n:{en:'The long road',fr:'Longue haleine'},lis:'#ffe08a',C:BRZ},
 V:{n:{en:'Vigils',fr:'Veillées'},lis:'#ffe08a',C:BRZ}};
/* ---------- gravures : centrées sur (0, 34), 24 de large ---------- */
const flocon=(c,x,y,r)=>{for(let i=0;i<6;i++){const a=i*TAU/6+TAU/12,X=Math.cos(a),Y=Math.sin(a);c.moveTo(x,y);c.lineTo(x+X*r,y+Y*r);const m=.6*r,q=.32*r;for(const s of[-1,1]){const b=a+s*.75;c.moveTo(x+X*m,y+Y*m);c.lineTo(x+X*m+Math.cos(b)*q,y+Y*m+Math.sin(b)*q)}}};
function glyph(c,g){c.beginPath();
  const fl=(x,y,s)=>{c.moveTo(x,y-9*s);c.bezierCurveTo(x+6*s,y-3*s,x+6.5*s,y+3*s,x+2.5*s,y+7*s);c.quadraticCurveTo(x,y+8.5*s,x-2.5*s,y+7*s);c.bezierCurveTo(x-6.5*s,y+3*s,x-4*s,y-2*s,x,y-9*s)},
    ring=r=>{c.moveTo(r,34);c.arc(0,34,r,0,6.283)},
    wv=(y,a)=>{c.moveTo(-a,y);c.quadraticCurveTo(-a/2,y-5,0,y);c.quadraticCurveTo(a/2,y+5,a,y)},
    leaf=(x,y,s)=>{c.moveTo(x,y-7*s);c.quadraticCurveTo(x+6*s,y,x,y+7*s);c.quadraticCurveTo(x-6*s,y,x,y-7*s);c.moveTo(x,y-5*s);c.lineTo(x,y+7*s)},
    bl=(x,y,s)=>{c.moveTo(x-2.5*s,y-4*s);c.quadraticCurveTo(x,y-7*s,x+2.5*s,y-4*s);c.lineTo(x+4.5*s,y+3*s);c.lineTo(x-4.5*s,y+3*s);c.closePath()},
    lan=(fx)=>{c.moveTo(-3,24);c.lineTo(3,24);c.moveTo(-5.5,28);c.lineTo(5.5,28);c.lineTo(4.5,41);c.lineTo(-4.5,41);c.closePath();c.moveTo(0,21);c.lineTo(0,24);if(fx)fl(0,35,.42)};
  switch(g){
   case'guard':c.moveTo(-2,24);c.lineTo(-2,44);c.moveTo(4,25);c.quadraticCurveTo(10,34,4,43);break;
   case'cour':c.moveTo(-8,46);c.quadraticCurveTo(-5.5,38,-5.5,31);c.quadraticCurveTo(-6,26,-9,22.5);c.moveTo(-5.5,31);c.quadraticCurveTo(-3,24,5,22.5);c.moveTo(-6.4,38);c.quadraticCurveTo(-11.5,37,-11.5,32.5);c.quadraticCurveTo(-7,33,-6.4,38);c.moveTo(5,22.5);c.lineTo(5,27);c.moveTo(1,30.5);c.lineTo(5,27);c.lineTo(9,30.5);c.closePath();c.moveTo(2,30.5);c.lineTo(2.4,41);c.lineTo(7.6,41);c.lineTo(8,30.5);c.moveTo(5,33);c.quadraticCurveTo(7.2,36.6,5,38.4);c.quadraticCurveTo(2.8,36.6,5,33);break;   /* la branche fourchue du novice et sa petite lanterne */
   case'dodge':c.moveTo(-9,40);c.quadraticCurveTo(-8,26,6,27);c.moveTo(2,23.5);c.lineTo(6.5,27);c.lineTo(2.5,31);break;
   case'dome':c.moveTo(-11,41);c.lineTo(11,41);c.moveTo(-9,41);c.arc(0,41,9,Math.PI,0);break;
   case'return':c.moveTo(9,40);c.lineTo(-3,40);c.quadraticCurveTo(-10,40,-10,33);c.quadraticCurveTo(-10,26,-2,26);c.lineTo(7,26);c.moveTo(3,22.5);c.lineTo(7,26);c.lineTo(3,29.5);break;
   case'mirror':c.ellipse(0,34,6.5,9.5,0,0,6.283);c.moveTo(0,25);c.lineTo(0,43);break;
   case'riposte':for(let i=0;i<8;i++){const a=i*.785;c.moveTo(Math.cos(a)*3.5,34+Math.sin(a)*3.5);c.lineTo(Math.cos(a)*(i%2?7:10),34+Math.sin(a)*(i%2?7:10))}break;
   case'fall':c.save();c.translate(0,34);c.rotate(.5);c.translate(0,-34);lan(false);c.restore();c.moveTo(-11,44);c.lineTo(11,44);break;
   case'perfect':ring(10);c.moveTo(3,34);c.arc(0,34,3,0,6.283);c.moveTo(0,20.5);c.lineTo(0,24);break;
   case'flame':fl(0,34,1.1);break;
   case'wave':c.moveTo(-11,43);c.quadraticCurveTo(-9,28,1,27);c.quadraticCurveTo(10,27,10,35);c.quadraticCurveTo(6,32,3,35);c.moveTo(-11,43);c.lineTo(11,43);break;
   case'whip':c.moveTo(-10,43);c.quadraticCurveTo(-9,25,3,29);c.quadraticCurveTo(10,32,5,38);c.moveTo(8,26);c.lineTo(12,23);c.moveTo(10,31);c.lineTo(14,31);break;
   case'beam':c.moveTo(-10,34);c.lineTo(11,25);c.moveTo(-10,34);c.lineTo(11,34);c.moveTo(-10,34);c.lineTo(11,43);c.moveTo(-6,34);c.arc(-8,34,2,0,6.283);break;
   case'vine':c.moveTo(0,21);c.bezierCurveTo(-10,27,10,35,0,42);c.quadraticCurveTo(-3,45,-4,48);leaf(7,28,.6);leaf(-7,36,.6);break;
   case'seed':c.moveTo(-9,44);c.lineTo(9,44);c.moveTo(-5,44);c.quadraticCurveTo(0,38,5,44);c.moveTo(0,40);c.lineTo(0,32);c.moveTo(0,32);c.quadraticCurveTo(-8,31,-9,23);c.quadraticCurveTo(-1,24,0,32);c.moveTo(0,32);c.quadraticCurveTo(8,31,9,23);c.quadraticCurveTo(1,24,0,32);break;
   case'crit':c.moveTo(-9,44);c.lineTo(-1,24);c.moveTo(1,44);c.lineTo(9,24);c.moveTo(-4,24);c.lineTo(-1,24);c.lineTo(-2,27);c.moveTo(6,24);c.lineTo(9,24);c.lineTo(8,27);break;
   case'grown':c.moveTo(-11,44);c.lineTo(11,44);c.moveTo(3,44);c.lineTo(0,41);c.lineTo(-3,44);c.lineTo(0,47);c.closePath();lan(false);break;
   case'arch':c.moveTo(-11,28);c.lineTo(11,28);c.moveTo(-9,42);c.lineTo(-9,33);c.quadraticCurveTo(0,24,9,33);c.lineTo(9,42);break;
   case'crucible':c.moveTo(-8,28);c.lineTo(8,28);c.lineTo(6,40);c.quadraticCurveTo(0,44,-6,40);c.closePath();c.moveTo(8,28);c.lineTo(11,26);fl(0,24.5,.3);break;
   case'bell':bl(0,35,1.6);c.moveTo(1.6,42.5);c.arc(0,42.5,1.6,0,6.283);break;
   case'flames':fl(-7.5,36,.55);fl(0,32,.7);fl(7.5,36,.55);break;
   case'chain':c.ellipse(-4,31,4.5,3,-.6,0,6.283);c.moveTo(8.5,37);c.ellipse(4,37,4.5,3,-.6,0,6.283);break;
   case'horns':c.moveTo(-3,36);c.quadraticCurveTo(-11,33,-9,23);c.moveTo(3,36);c.quadraticCurveTo(11,33,9,23);c.moveTo(-3,36);c.quadraticCurveTo(0,44,3,36);break;
   case'trialF':ring(11);fl(0,35,.65);break;
   case'trialW':ring(11);wv(31,6.5);wv(37.5,6.5);break;
   case'trialE':ring(11);leaf(0,34,.95);break;
   case'tower':c.moveTo(-4.5,43);c.lineTo(-2.6,29);c.lineTo(2.6,29);c.lineTo(4.5,43);c.closePath();c.moveTo(-3.5,29);c.lineTo(0,23.5);c.lineTo(3.5,29);c.moveTo(-10,27);c.lineTo(-6,28);c.moveTo(10,27);c.lineTo(6,28);break;
   case'eye':c.moveTo(-11,34);c.quadraticCurveTo(0,24,11,34);c.quadraticCurveTo(0,44,-11,34);c.moveTo(3,34);c.arc(0,34,3,0,6.283);break;
   case'harpoon':c.moveTo(-8,42);c.lineTo(7,25);c.moveTo(1,25);c.lineTo(7,25);c.lineTo(7,31);c.moveTo(-3,36);c.lineTo(-6,33);break;
   case'head':c.moveTo(3,29);c.arc(0,29,3,0,6.283);wv(38,10);break;
   case'lowtide':wv(40,10);c.moveTo(0,24);c.lineTo(0,34);c.moveTo(-3.5,30.5);c.lineTo(0,34);c.lineTo(3.5,30.5);break;
   case'bells3':bl(-7,31,.75);bl(7,31,.75);bl(0,40,.75);break;
   case'jelly':c.moveTo(-8,32);c.quadraticCurveTo(0,20,8,32);c.closePath();for(const x of[-5,0,5]){c.moveTo(x,33);c.quadraticCurveTo(x+2,38,x,43)}break;
   case'antlers':c.moveTo(0,44);c.lineTo(0,37);for(const k of[-1,1]){c.moveTo(0,37);c.quadraticCurveTo(k*7,34,k*8,24);c.moveTo(k*4.5,33);c.lineTo(k*10.5,31);c.moveTo(k*7.4,28);c.lineTo(k*3.5,25)}break;
   case'nine':for(let i=0;i<3;i++)for(let j=0;j<3;j++){const x=(i-1)*6,y=34+(j-1)*6;c.moveTo(x+1.5,y);c.arc(x,y,1.5,0,6.283)}break;
   case'staff':c.moveTo(-3,44);c.lineTo(3,26);c.moveTo(3,26);c.quadraticCurveTo(6,22,9,24);c.moveTo(3,26);c.quadraticCurveTo(-1,22,-4,24);c.moveTo(4.5,29);c.lineTo(9,29);break;
   case'ball':c.moveTo(7,35);c.arc(0,35,7,0,6.283);c.moveTo(-5,30);c.lineTo(5,40);c.moveTo(5,30);c.lineTo(-5,40);c.moveTo(-11,26);c.lineTo(-8,26);c.moveTo(-12,30);c.lineTo(-9,30);break;
   case'spiral':for(let a=0;a<14.5;a+=.25){const r=.75*a,x=Math.cos(a)*r,y=34+Math.sin(a)*r;a?c.lineTo(x,y):c.moveTo(x,y)}break;
   case'stump':c.moveTo(-6,40);c.lineTo(-5,28);c.lineTo(5,28);c.lineTo(6,40);c.moveTo(-5,28);c.quadraticCurveTo(0,25,5,28);c.moveTo(-6,40);c.quadraticCurveTo(-9,42,-11,44);c.moveTo(6,40);c.quadraticCurveTo(9,42,11,44);c.moveTo(-1,40);c.lineTo(-1,44);break;
   case'roots':c.moveTo(-11,27);c.lineTo(11,27);c.moveTo(0,27);c.lineTo(0,34);c.quadraticCurveTo(-6,38,-8,44);c.moveTo(0,34);c.quadraticCurveTo(6,38,8,44);c.moveTo(0,34);c.lineTo(0,44);break;
   case'spires':for(const[x,h]of[[-7,13],[0,18],[7,13]]){c.moveTo(x-2.6,43);c.lineTo(x,43-h);c.lineTo(x+2.6,43)}c.moveTo(-11,43);c.lineTo(11,43);break;
   case'tally':for(const x of[-7,-3.5,0,3.5])  {c.moveTo(x,26);c.lineTo(x,42)}c.moveTo(-10,39);c.lineTo(7,28);break;
   case'glass':c.moveTo(-6.5,25);c.lineTo(6.5,25);c.lineTo(-6.5,43);c.lineTo(6.5,43);c.closePath();break;
   case'trials':for(const x of[-7,0,7]){c.moveTo(x+3.2,34);c.arc(x,34,3.2,0,6.283)}c.moveTo(-11,40);c.lineTo(11,40);break;
   case'cloak':c.moveTo(0,23);c.quadraticCurveTo(-4,24,-5,29);c.lineTo(-10,43);c.lineTo(10,43);c.lineTo(5,29);c.quadraticCurveTo(4,24,0,23);c.moveTo(-1,30);c.lineTo(1,30);break;
   case'lantern':lan(true);break;
   case'relit':lan(true);c.moveTo(-10,25);c.lineTo(-8,27);c.moveTo(10,25);c.lineTo(8,27);c.moveTo(-11,33);c.lineTo(-8.5,33);c.moveTo(11,33);c.lineTo(8.5,33);break;
   case'spiked':c.moveTo(5.5,35);c.arc(0,35,5.5,0,6.283);for(let i=0;i<8;i++){const a=i*.785;c.moveTo(Math.cos(a)*5.5,35+Math.sin(a)*5.5);c.lineTo(Math.cos(a)*9,35+Math.sin(a)*9)}c.moveTo(-6,28);c.lineTo(-10,23);break;
   case'nowet':c.moveTo(0,24);c.bezierCurveTo(6,32,6,40,0,41);c.bezierCurveTo(-6,40,-6,32,0,24);c.moveTo(-10,25);c.lineTo(10,43);break;
   case'nostaff':c.moveTo(-3,44);c.lineTo(3,26);c.moveTo(3,26);c.quadraticCurveTo(6,22,9,24);c.moveTo(3,26);c.quadraticCurveTo(-1,22,-4,24);c.moveTo(-10,25);c.lineTo(10,43);break;
   case'thread':c.moveTo(0,40);c.bezierCurveTo(-11,32,-6,23,0,29);c.bezierCurveTo(6,23,11,32,0,40);c.moveTo(0,40);c.lineTo(0,45);break;
   case'series':for(let i=0;i<5;i++){const x=-10+i*5;c.moveTo(x+1.6,34);c.arc(x,34,1.6,0,6.283)}c.moveTo(-11,39);c.lineTo(11,39);break;
   case'revenant':c.moveTo(-9,44);c.lineTo(9,44);c.moveTo(-4,44);c.lineTo(-4,30);c.quadraticCurveTo(-4,24,2,24);c.quadraticCurveTo(8,24,8,30);c.lineTo(8,36);c.moveTo(4.5,33);c.lineTo(8,36.5);c.lineTo(11,33);break;
   case'vigil':c.moveTo(6,25);c.arc(0,34,10,-1,1);c.arc(4.5,34,7.6,.85,-.85,true);break;
   case'chimes':for(let i=0;i<6;i++){const a=i*1.047+.3,x=Math.cos(a)*9,y=34+Math.sin(a)*5;c.moveTo(x+1.6,y);c.arc(x,y,1.6,0,6.283)}c.moveTo(1,34);c.arc(0,34,1,0,6.283);break;
   case'tale':c.moveTo(0,27);c.quadraticCurveTo(-5,24,-11,26);c.lineTo(-11,41);c.quadraticCurveTo(-5,39,0,42);c.quadraticCurveTo(5,39,11,41);c.lineTo(11,26);c.quadraticCurveTo(5,24,0,27);c.lineTo(0,42);break;
   /* 29 déc. : cinq de plus (Veillées) */
   case'presque': c.moveTo(-1.8,21);c.lineTo(-1.8,25.2);c.moveTo(-.2,26.8);c.arc(-1.8,26.8,1.6,0,TAU);c.moveTo(-3.2,28.2);c.lineTo(-3.6,30.2);c.moveTo(-1.8,28.4);c.lineTo(-1.8,30.4);c.moveTo(-.4,28.2);c.lineTo(0,30.2); c.moveTo(-5.8,47);c.lineTo(-5.8,40);c.quadraticCurveTo(-9.2,38.6,-7.8,35.6);c.quadraticCurveTo(-5.6,35.8,-3.8,38);c.lineTo(-3.8,35.4);c.quadraticCurveTo(-1.9,32.2,0,35.4);c.lineTo(0,38);c.quadraticCurveTo(4.8,37.6,5.6,41);c.lineTo(5.6,47);break;
   case'aiguiser': c.rect(-11,41.4,22,4.8); c.save();c.translate(-1,39.4);c.rotate(-.2);c.moveTo(-11.6,-1.6);c.lineTo(-5.4,-1.6);c.lineTo(-5.4,1.6);c.lineTo(-11.6,1.6);c.closePath();c.moveTo(-5.4,-3.2);c.lineTo(-5.4,3.2); c.moveTo(-5.4,-2);c.lineTo(10,-2);c.quadraticCurveTo(13,-.6,14,1.6);c.lineTo(-5.4,1.6);c.restore(); c.moveTo(7.4,30);c.lineTo(8.6,33);c.moveTo(11.2,31.4);c.lineTo(11.4,34.2);c.moveTo(4,31.6);c.lineTo(4.6,34);break;
   case'applaudir': for(const k of[-1,1]){c.save();c.translate(k*10.8,46.6);c.rotate(-k*.6); c.moveTo(-3.6,2);c.lineTo(-3.6,-13);c.quadraticCurveTo(-3.6,-16,0,-16);c.quadraticCurveTo(3.6,-16,3.6,-13);c.lineTo(3.6,-2);c.quadraticCurveTo(3.4,1.4,0,2.4);c.quadraticCurveTo(-3,2.4,-3.6,2); c.moveTo(-1.2,-16);c.lineTo(-1.2,-10.6);c.moveTo(1.2,-16);c.lineTo(1.2,-10.6);c.moveTo(-3.6,-8);c.quadraticCurveTo(-6.4,-8.4,-5.8,-5.4);c.quadraticCurveTo(-5,-3.6,-3.6,-3.6);c.restore()} c.moveTo(-1,28.4);c.lineTo(-1,24.4);c.moveTo(-5.4,29.6);c.lineTo(-8,26.4);c.moveTo(3.6,29.6);c.lineTo(6.2,26.4);break;
   case'carte': c.moveTo(-8.4,26);c.lineTo(10.6,26);c.lineTo(10.6,42);c.lineTo(-8.4,42);c.moveTo(-6.6,34);c.ellipse(-8.4,34,2.2,8.2,0,0,TAU); c.moveTo(1.6,30.4);c.lineTo(6.8,35.6);c.moveTo(6.8,30.4);c.lineTo(1.6,35.6);c.moveTo(-3.4,39);c.lineTo(-1.6,37.8);c.moveTo(0,37);c.lineTo(1.4,38.4);break;
   case'bougie': c.moveTo(-3.4,44);c.lineTo(-3.4,32.4);c.lineTo(3.4,32.4);c.lineTo(3.4,44);c.moveTo(-9,45);c.lineTo(9,45);c.moveTo(-9,45);c.quadraticCurveTo(0,47.6,9,45); c.moveTo(0,32.4);c.lineTo(0,29.6);c.moveTo(0,27.4);c.quadraticCurveTo(-4,25.4,-.2,23.2);c.quadraticCurveTo(3.6,21,.4,19.2); c.moveTo(-3.4,35.8);c.quadraticCurveTo(-5,38,-3.4,40.4);break;
   case'allbells':bl(0,33,1.8);c.moveTo(-11,43);c.lineTo(11,43);break;
   case'boulet':c.moveTo(3.5,38);c.arc(-3,38,6.5,0,TAU);c.moveTo(4.6,31);c.ellipse(3,31.6,2.6,1.7,-.8,0,TAU);c.moveTo(8.6,27);c.ellipse(6.8,27.6,2.6,1.7,-.8,0,TAU);c.moveTo(12.4,23);c.ellipse(10.6,23.6,2.6,1.7,-.8,0,TAU);c.moveTo(-6,35.4);c.quadraticCurveTo(-5,33.6,-3,33.8);break;
   case'miroir':c.moveTo(7,30);c.ellipse(0,30,7,8,0,0,TAU);c.moveTo(0,38);c.lineTo(0,46);c.moveTo(-2.4,46);c.lineTo(2.4,46);c.moveTo(-3,32);c.lineTo(2,25);c.moveTo(0,33);c.lineTo(3.4,28);break;
   case'quille':c.moveTo(-3.4,45);c.bezierCurveTo(-7,38,-3,34,-2.2,30);c.bezierCurveTo(-4,24,-2,22,0,22);c.bezierCurveTo(2,22,4,24,2.2,30);c.bezierCurveTo(3,34,7,38,3.4,45);c.closePath();c.moveTo(-2.3,29.4);c.lineTo(2.3,29.4);c.moveTo(-10,26);c.lineTo(-7,29);c.moveTo(10,26);c.lineTo(7,29);c.moveTo(-11,35);c.lineTo(-8,35);c.moveTo(11,35);c.lineTo(8,35);break;
   case'flocon':flocon(c,0,34,11);break;
   case'trialG':c.moveTo(11,34);c.arc(0,34,11,0,TAU);flocon(c,0,34,7);break;
   case'saut':c.moveTo(-11,44);c.lineTo(-6,44);c.moveTo(6,44);c.lineTo(11,44);c.moveTo(-7,40);c.quadraticCurveTo(0,17,7,38);c.moveTo(3,35.4);c.lineTo(7.2,39);c.lineTo(9,33.6);c.moveTo(1.8,25);c.arc(0,25,1.8,0,TAU);break;
   case'crevasse':c.moveTo(-12,30);c.lineTo(-4.5,30);c.lineTo(-6,36);c.lineTo(-3.4,40);c.lineTo(-4.6,46);c.moveTo(12,30);c.lineTo(4.5,30);c.lineTo(3,35);c.lineTo(5,40);c.lineTo(3.6,46);c.moveTo(0,21);c.lineTo(0,38);c.moveTo(-2.8,34.8);c.lineTo(0,38);c.lineTo(2.8,34.8);break;
   case'bond':c.moveTo(-3,45);c.lineTo(-2,35);c.lineTo(0,31.5);c.lineTo(2.2,36);c.lineTo(3.4,45);c.moveTo(0,31.5);c.lineTo(.4,45);c.moveTo(-11,43);c.bezierCurveTo(-8,16,8,16,10.6,40);c.moveTo(7.4,37.4);c.lineTo(10.7,41);c.lineTo(12.4,36.2);c.moveTo(-11,45);c.lineTo(11,45);break;
   case'freres':for(const [x,y,s] of [[-7,1,.8],[7,1,.8],[0,0,1]]){const h=k=>45-k*s+y*0;c.moveTo(x-5*s,45);c.quadraticCurveTo(x-5.4*s,h(12),x,h(21));c.quadraticCurveTo(x+5.4*s,h(12),x+5*s,45);c.moveTo(x-2*s,h(11.5));c.quadraticCurveTo(x,h(17),x+2*s,h(11.5))}c.moveTo(-12,45);c.lineTo(12,45);break;
   case'heaume':c.moveTo(-7,44);c.lineTo(-8,32);c.quadraticCurveTo(-7,23,0,22);c.quadraticCurveTo(7,23,8,32);c.lineTo(7,44);c.quadraticCurveTo(0,47,-7,44);c.moveTo(-6,32.5);c.lineTo(6,32.5);c.moveTo(0,32.5);c.lineTo(0,41);c.moveTo(-3.6,37);c.lineTo(-3.6,40);c.moveTo(3.6,37);c.lineTo(3.6,40);break;
   case'piege':for(let i=0;i<5;i++){c.moveTo(-9+i*3.6,43-i*3.8);c.lineTo(-7+i*3.6,40.9-i*3.8)}c.moveTo(-9.6,36);c.lineTo(-3.4,42.4);c.moveTo(7,29);c.lineTo(11,24);c.moveTo(2,22);c.lineTo(2.6,25);c.moveTo(10,35);c.lineTo(7.4,34);break;
   case'douze':for(let i=0;i<12;i++){const a=i*TAU/12-TAU/4,x=Math.cos(a)*10.5,y=34+Math.sin(a)*10.5,q=i?1.1:2.2;c.moveTo(x+q,y);c.arc(x,y,q,0,TAU)}c.moveTo(-2,39);c.lineTo(-1.4,32);c.quadraticCurveTo(0,28,1.4,32);c.lineTo(2,39);c.closePath();break;
   case'plume':c.moveTo(-9,46);c.quadraticCurveTo(-3,36,8,22);c.quadraticCurveTo(-4,24,-6,38);c.quadraticCurveTo(4,38,8,22);c.moveTo(-1,46);c.lineTo(10,46);break;
   case'souvenir':c.moveTo(-10,42);c.quadraticCurveTo(-7,46,0,45.4);c.quadraticCurveTo(7,46,10,42);c.moveTo(-6,37);c.lineTo(-3,25);c.lineTo(7,23);c.lineTo(5,34);c.closePath();c.moveTo(-1.4,28.6);c.lineTo(4,27.6);c.moveTo(-2.4,32);c.lineTo(2.6,31);break;
   case'oups':c.moveTo(-9,45);c.lineTo(-6,29);c.lineTo(3,26.6);c.lineTo(4.4,40);c.closePath();c.moveTo(-4,33);c.lineTo(0,32);c.moveTo(-4.6,36.6);c.lineTo(0,35.6);c.moveTo(9,22);c.lineTo(9,34);c.moveTo(9.6,38.6);c.arc(9,38.6,.6,0,TAU);break;
   case'dents':c.moveTo(-11,28);c.quadraticCurveTo(0,20,11,28);for(let i=0;i<5;i++){const x=-9+i*4.5;c.moveTo(x-2,27.4-1.6*Math.cos(x*.12)-1);c.lineTo(x,33.6);c.lineTo(x+2,27.4-1.6*Math.cos(x*.12)-1)}c.moveTo(-11,41);c.quadraticCurveTo(0,49,11,41);for(let i=0;i<4;i++){const x=-6.8+i*4.5;c.moveTo(x-2,43.6);c.lineTo(x,37);c.lineTo(x+2,43.6)};break;
   case'aileron':c.moveTo(-6,39);c.quadraticCurveTo(-2,25,8,22);c.quadraticCurveTo(4,31,7,39);for(const y of[40,44.6]){c.moveTo(-11,y);c.quadraticCurveTo(-7.4,y-3,-3.7,y);c.quadraticCurveTo(0,y+3,3.7,y);c.quadraticCurveTo(7.4,y-3,11,y)};break;
   case'tasse':c.moveTo(-8,31);c.lineTo(6,31);c.quadraticCurveTo(6,43,-1,43);c.quadraticCurveTo(-8,43,-8,31);c.moveTo(6,33);c.quadraticCurveTo(11.6,32.6,10.6,36.6);c.quadraticCurveTo(9.4,39.6,4.8,38.8);c.moveTo(-10,46);c.lineTo(8,46);for(const x of[-4,1]){c.moveTo(x,28);c.quadraticCurveTo(x-2.4,25.6,x,23.6);c.quadraticCurveTo(x+2,22,x,20)};break;
   case'tortue':c.moveTo(-9,40);c.quadraticCurveTo(-8,27,0,27);c.quadraticCurveTo(7,27,7.6,40);c.closePath();c.moveTo(7.4,38);c.quadraticCurveTo(9,31,11.6,33);c.quadraticCurveTo(13,35.6,10,37.6);c.moveTo(-6,40);c.lineTo(-6.6,44);c.moveTo(4,40);c.lineTo(4.6,44);c.moveTo(-3.6,40);c.lineTo(-2,33);c.lineTo(2,33);c.lineTo(3.6,40);c.moveTo(-2,33);c.lineTo(-4.6,29.6);c.moveTo(2,33);c.lineTo(4.4,29.6);break;
   /* Chapitre VII et remplaçants (27 déc.) */
   case'bain':wv(40,11);wv(45,11);c.moveTo(-3,22);c.lineTo(-3,33);c.quadraticCurveTo(-2,36,2,36);c.lineTo(7,36);c.quadraticCurveTo(7,32,3,31);c.lineTo(3,22);break;
   case'fesse':c.moveTo(-11,45);c.lineTo(-5,38);c.moveTo(-5,38);c.bezierCurveTo(4,28,-6,20,4,22);c.bezierCurveTo(12,24,4,34,8,40);c.moveTo(5,44);c.lineTo(7,42);c.moveTo(10,45);c.lineTo(10,42);c.moveTo(12,39);c.lineTo(10,40);break;
   case'cvague':c.moveTo(-11,44);c.quadraticCurveTo(-8,30,2,29);c.quadraticCurveTo(10,29,9,36);c.quadraticCurveTo(5,32,3,37);c.moveTo(-11,44);c.lineTo(11,44);for(const [x,y]of[[-6,24],[4,22],[11,27]]){c.moveTo(x+1,y);c.arc(x,y,1,0,TAU)}break;
   case'barre':c.moveTo(-12,30);c.lineTo(12,26);c.moveTo(-12,34);c.lineTo(12,30);c.moveTo(-12,30);c.lineTo(-12,34);c.moveTo(12,26);c.lineTo(12,30);c.moveTo(-5,44);c.lineTo(0,38);c.lineTo(5,44);break;
   case'encensoir':c.moveTo(0,21);c.lineTo(-6,33);c.moveTo(0,21);c.lineTo(6,33);c.moveTo(-7,33);c.lineTo(7,33);c.moveTo(-6,33);c.quadraticCurveTo(-7,43,0,43);c.quadraticCurveTo(7,43,6,33);c.moveTo(-3,46);c.lineTo(3,46);c.moveTo(0,31);c.quadraticCurveTo(-4,28,0,26);break;
   case'cle':c.moveTo(1,27);c.arc(-5,27,6,0,TAU);c.moveTo(-1,31);c.lineTo(10,43);c.moveTo(6,39);c.lineTo(10,35);c.moveTo(9,42);c.lineTo(12,39);break;
   case'pierre':c.moveTo(-2,44);c.lineTo(-7,38);c.lineTo(-4,29);c.lineTo(5,27);c.lineTo(9,35);c.lineTo(6,43);c.closePath();c.moveTo(-4,29);c.lineTo(1,35);c.lineTo(9,35);c.moveTo(-12,30);c.lineTo(-8,30);c.moveTo(-12,36);c.lineTo(-10,36);break;
   case'premiere':bl(0,32,1.5);c.moveTo(1.5,39);c.arc(0,39,1.5,0,TAU);c.moveTo(-8,45);c.lineTo(8,45);c.moveTo(-11,26);c.lineTo(-8,28);c.moveTo(11,26);c.lineTo(8,28);c.moveTo(0,19);c.lineTo(0,21);break;
   case'tableau':c.rect(-9,23,18,23);c.moveTo(-6,26);c.lineTo(6,26);c.moveTo(3,32);c.arc(0,32,3,0,TAU);c.moveTo(-6,43);c.quadraticCurveTo(-5,36,0,36);c.quadraticCurveTo(5,36,6,43);break;
   case'poisson':c.moveTo(-10,34);c.quadraticCurveTo(-1,24,7,34);c.quadraticCurveTo(-1,44,-10,34);c.moveTo(7,34);c.lineTo(12,28);c.lineTo(12,40);c.closePath();c.moveTo(-4.4,32);c.arc(-5.4,32,1,0,TAU);break;
   case'trone':c.moveTo(-7,45);c.lineTo(-7,25);c.quadraticCurveTo(0,19,7,25);c.lineTo(7,45);c.moveTo(-10,37);c.lineTo(10,37);c.moveTo(-10,37);c.lineTo(-10,45);c.moveTo(10,37);c.lineTo(10,45);break;
   case'chutes':for(const [x,y]of[[-8,26],[0,32],[8,38]]){c.moveTo(x,y);c.lineTo(x,y+8);c.moveTo(x-3,y+5);c.lineTo(x,y+8);c.lineTo(x+3,y+5)}break;
   case'pantin':c.moveTo(-10,22);c.lineTo(10,22);c.moveTo(-8,22);c.lineTo(-8,34);c.moveTo(8,22);c.lineTo(8,34);c.moveTo(3,28);c.arc(0,28,3,0,TAU);c.moveTo(0,31);c.lineTo(0,39);c.moveTo(-8,34);c.lineTo(0,34);c.lineTo(8,34);c.moveTo(-4,46);c.lineTo(0,39);c.lineTo(4,46);break;
   case'duo':fl(-5.5,35,.9);fl(5.5,35,.9);c.moveTo(-10,45);c.lineTo(10,45);break;
  case'indemne':c.moveTo(0,22);c.lineTo(5,24);c.quadraticCurveTo(1,30,9,30);c.quadraticCurveTo(9,40,0,46);c.quadraticCurveTo(-9,40,-9,26);c.closePath();c.moveTo(2,34);c.arc(-1,34,3,0,TAU);c.moveTo(10,24);c.lineTo(13,21);c.moveTo(11,28);c.lineTo(14,27);break;   // bouclier cabossé : le coup n'a pas passé
   case'voies':c.moveTo(0,46);c.lineTo(0,24);c.moveTo(-3,27);c.lineTo(0,23);c.lineTo(3,27);c.moveTo(0,38);c.quadraticCurveTo(-9,36,-9,27);c.moveTo(-12,30);c.lineTo(-9,26);c.lineTo(-6,30);c.moveTo(0,38);c.quadraticCurveTo(9,36,9,27);c.moveTo(6,30);c.lineTo(9,26);c.lineTo(12,30);break;
   case'balance':c.moveTo(0,23);c.lineTo(0,45);c.moveTo(-5,45);c.lineTo(5,45);c.moveTo(-9,27);c.lineTo(9,27);for(const x of[-9,9]){c.moveTo(x,27);c.lineTo(x-4,36);c.quadraticCurveTo(x,40,x+4,36);c.closePath()}break;
   case'gateau':c.moveTo(-10,32);c.lineTo(10,28);c.lineTo(10,41);c.lineTo(-10,45);c.closePath();c.moveTo(-10,38);c.lineTo(10,34);c.moveTo(3,29);c.lineTo(3,23);fl(3,20.5,.22);break;
   case'trialL':ring(11);c.moveTo(3.4,34);c.arc(0,34,3.4,0,TAU);for(let i=0;i<8;i++){const a=i*TAU/8;c.moveTo(Math.cos(a)*5.4,34+Math.sin(a)*5.4);c.lineTo(Math.cos(a)*8.4,34+Math.sin(a)*8.4)}break;
   case'percer':c.arc(1,34,10,-2.55,2.55);c.moveTo(-13,34);c.lineTo(3.4,34);c.moveTo(-.8,29.8);c.lineTo(3.6,34);c.lineTo(-.8,38.2);break;
   case'marteler':c.save();c.translate(-1,29);c.rotate(-.5);c.rect(-7,-4,12,7.4);c.moveTo(5,-2.6);c.lineTo(8,-1);c.lineTo(8,1);c.lineTo(5,2);c.moveTo(-.6,-4);c.lineTo(-.6,-6);c.moveTo(-.6,3.4);c.lineTo(-.6,17);c.restore();c.moveTo(-10.6,38);c.lineTo(-4.4,38);c.moveTo(-7.5,38);c.lineTo(-7.5,46);break;
   case'ceinture':c.moveTo(-12,28.6);c.quadraticCurveTo(-6,31,-3,30.6);c.moveTo(-12,34);c.quadraticCurveTo(-6,36,-3,35);c.moveTo(12,28.6);c.quadraticCurveTo(6,31,3,30.6);c.moveTo(12,34);c.quadraticCurveTo(6,36,3,35);c.moveTo(-3,29.4);c.lineTo(3,29.4);c.lineTo(3.4,36);c.lineTo(-3.4,36);c.closePath();c.moveTo(-3,36);c.lineTo(-9,45);c.lineTo(-4.6,47);c.lineTo(0,37.4);c.lineTo(4.6,47);c.lineTo(9,45);c.lineTo(3,36);break;
   case'toit':c.moveTo(-9,40);c.lineTo(0,29);c.lineTo(9,40);c.moveTo(4.4,34.4);c.lineTo(4.4,29);c.lineTo(7.2,29);c.lineTo(7.2,37.6);c.moveTo(-12,42);c.quadraticCurveTo(-7,38.6,-2,41.6);c.quadraticCurveTo(4,45,12,40.6);c.moveTo(-8,46);c.quadraticCurveTo(0,44,8,46);for(const [x,y] of[[-9,25],[-3,22.4],[2,26],[10,23.6],[-10,32]]){c.moveTo(x+.5,y);c.arc(x,y,.5,0,TAU)}break;
   case'crosse':c.moveTo(-6,47);c.lineTo(-3.4,29);c.bezierCurveTo(-2.6,20,8,19.6,8,27);c.moveTo(8,27);c.lineTo(8,30);c.moveTo(4.6,30.4);c.lineTo(11.4,30.4);c.lineTo(10.4,39.4);c.lineTo(5.6,39.4);c.closePath();c.moveTo(8,33);c.lineTo(8,36.6);break;
   case'carotte':c.moveTo(-8.6,45);c.quadraticCurveTo(-5,34,1.4,29.4);c.quadraticCurveTo(7,29.6,6.2,35.4);c.quadraticCurveTo(1,41,-8.6,45);c.moveTo(3.8,31.8);c.quadraticCurveTo(3.6,25,6,22.4);c.moveTo(4.6,31);c.quadraticCurveTo(9,27.6,12,27.8);c.moveTo(-2.4,35.4);c.lineTo(.4,37.4);c.moveTo(-10.6,24);c.lineTo(11,45.6);break;
   case'main':c.moveTo(-12,45);c.quadraticCurveTo(-8,42,-5.4,42);c.moveTo(12,45);c.quadraticCurveTo(8,42,6,42);c.moveTo(-5.4,43);c.lineTo(-5.8,37.6);c.quadraticCurveTo(-11.6,34,-9.4,31);c.quadraticCurveTo(-7.6,30.4,-5,33.6);c.lineTo(-5.4,25);c.quadraticCurveTo(-3.8,22.6,-2.2,25);c.lineTo(-2,31.6);c.lineTo(-1.6,22.6);c.quadraticCurveTo(0,20.2,1.6,22.6);c.lineTo(1.6,31.6);c.lineTo(2.4,24);c.quadraticCurveTo(4.2,22,5.4,24.4);c.lineTo(5,32.6);c.lineTo(6.4,28);c.quadraticCurveTo(8.2,26.8,9,29);c.quadraticCurveTo(8.4,37,6,43);break;
   case'marches':c.moveTo(-12,46);c.lineTo(-12,40);c.lineTo(-6,40);c.lineTo(-6,34);c.lineTo(0,34);c.lineTo(0,28);c.lineTo(6,28);c.lineTo(6,22);c.lineTo(12,22);c.lineTo(12,46);c.closePath();c.moveTo(0,34);c.lineTo(3,37.4);c.lineTo(.6,40.6);c.lineTo(3.4,46);c.moveTo(3,37.4);c.lineTo(7,36);break;
   case'goliath':{const f=(x,b,s)=>{c.moveTo(x+2.6*s,b-18.4*s);c.arc(x,b-18.4*s,2.6*s,0,TAU);c.moveTo(x-4.6*s,b);c.lineTo(x-3.8*s,b-13.6*s);c.lineTo(x+3.8*s,b-13.6*s);c.lineTo(x+4.6*s,b);c.closePath()};f(4,45,1.16);f(-8.4,45,.46);c.moveTo(-12,45);c.lineTo(12,45);break}
   case'croises':c.moveTo(-9,46);c.lineTo(5,26);c.bezierCurveTo(8,20,13,24,9.6,28.4);c.moveTo(9,46);c.lineTo(-6.4,24);c.moveTo(-10,26.6);c.lineTo(-3,21.4);c.moveTo(-12,24.2);c.lineTo(-5,19.4);c.moveTo(-10,26.6);c.lineTo(-12,24.2);c.moveTo(-3,21.4);c.lineTo(-5,19.4);break;
   case'anneaux':c.moveTo(3,34);c.arc(-4,34,7,0,TAU);c.moveTo(11,34);c.arc(4,34,7,0,TAU);break;
   case'phenix':c.moveTo(0,40);c.quadraticCurveTo(-4,34,-1.6,29);c.quadraticCurveTo(-.6,25,2,24.6);c.lineTo(4.4,26.4);c.lineTo(2,27.4);c.quadraticCurveTo(3.6,34,0,40);for(const k of[-1,1]){c.moveTo(k*2,31);c.quadraticCurveTo(k*8,29,k*11.6,21.4);c.quadraticCurveTo(k*12.4,29,k*8.6,32);c.moveTo(k*8.6,32);c.quadraticCurveTo(k*7,36,k*2,37)}c.moveTo(-11,46);c.quadraticCurveTo(-5,41,0,43);c.quadraticCurveTo(5,41,11,46);break;
   case'trialC':ring(11);c.moveTo(-9.6,39.4);c.lineTo(9.6,39.4);c.moveTo(-6.6,39.4);c.quadraticCurveTo(-2.6,38,0,31.6);c.quadraticCurveTo(2.6,38,6.6,39.4);for(const y of[25.4,28.2]){c.moveTo(.4,y);c.arc(0,y,.4,0,TAU)}break;
   case'pancarte':c.moveTo(-8,32);c.lineTo(0,23);c.lineTo(8,32);c.moveTo(.9,22.4);c.arc(0,22.4,.9,0,TAU);c.rect(-11,32,22,12);c.moveTo(-3,35);c.lineTo(3,41);c.moveTo(3,35);c.lineTo(-3,41);break;
   case'pantoufle':c.moveTo(-11,28);c.quadraticCurveTo(-9.4,25,-6.6,26);c.quadraticCurveTo(-2,38,5,37.4);c.quadraticCurveTo(12,38.6,12,42.6);c.lineTo(2,42.6);c.quadraticCurveTo(-4,41,-7.6,35);c.lineTo(-8.4,43);c.lineTo(-10.6,43);c.lineTo(-11,28);c.moveTo(6,29);c.lineTo(6,33);c.moveTo(4,31);c.lineTo(8,31);break;
   case'porte':c.moveTo(-9.6,45);c.lineTo(-9.6,32);c.quadraticCurveTo(-9.6,23,0,22);c.quadraticCurveTo(9.6,23,9.6,32);c.lineTo(9.6,45);c.moveTo(-12,45);c.lineTo(12,45);c.moveTo(0,22);c.lineTo(0,45);for(const k of[-1,1]){c.moveTo(k*9.6,30);c.lineTo(k*4.6,30);c.moveTo(k*9.6,41);c.lineTo(k*4.6,41);c.moveTo(k*3.4+1.5,36);c.arc(k*3.4,36,1.5,0,TAU)}break;
   case'ok':c.moveTo(-9,24);c.lineTo(9,24);c.quadraticCurveTo(12,24,12,27);c.lineTo(12,37);c.quadraticCurveTo(12,40,9,40);c.lineTo(-1.6,40);c.lineTo(-6.6,45.4);c.lineTo(-6.4,40);c.lineTo(-9,40);c.quadraticCurveTo(-12,40,-12,37);c.lineTo(-12,27);c.quadraticCurveTo(-12,24,-9,24);c.moveTo(-1.4,32);c.ellipse(-4.6,32,3.2,4,0,0,TAU);c.moveTo(2.4,28);c.lineTo(2.4,36);c.moveTo(7,28);c.lineTo(2.6,32.4);c.lineTo(7.2,36);break;
   case'cintre':c.moveTo(-2.4,25);c.bezierCurveTo(-2.4,20,4,21,3,25.4);c.quadraticCurveTo(0,27.4,0,31);c.lineTo(-11,39.4);c.quadraticCurveTo(-12.6,42,-9.6,42);c.lineTo(9.6,42);c.quadraticCurveTo(12.6,42,11,39.4);c.lineTo(0,31);break;
   case'echec':c.save();c.translate(0,36);c.rotate(1.08);c.translate(0,-35);c.moveTo(-5.4,47);c.lineTo(5.4,47);c.lineTo(4.4,43.6);c.lineTo(-4.4,43.6);c.closePath();c.moveTo(-3,43.6);c.quadraticCurveTo(-1.6,38,-2.4,33);c.moveTo(3,43.6);c.quadraticCurveTo(1.6,38,2.4,33);c.moveTo(-3.4,33);c.lineTo(3.4,33);c.moveTo(-2.6,33);c.lineTo(-4.4,27);c.quadraticCurveTo(0,24.4,4.4,27);c.lineTo(2.6,33);c.moveTo(0,25.4);c.lineTo(0,20.4);c.moveTo(-2,22.4);c.lineTo(2,22.4);c.restore();c.moveTo(-12,46);c.lineTo(12,46);break;
   case'chut':ring(10.6);for(const x of[-3.8,3.8]){c.moveTo(x+.8,31);c.arc(x,31,.8,0,TAU)}c.moveTo(-5.4,38.4);c.lineTo(5.4,38.4);for(const x of[-3.6,0,3.6]){c.moveTo(x,36.4);c.lineTo(x,40.4)}break;
   case'dragon':c.moveTo(4.4,28);c.quadraticCurveTo(-1,25.4,-4,29);c.lineTo(-9.6,30.4);c.quadraticCurveTo(-12.4,31.6,-11.6,34.6);c.lineTo(-8.4,34.4);c.lineTo(-7.4,36.6);c.lineTo(-5.8,34.4);c.lineTo(-1,35.4);c.lineTo(-8.6,39.4);c.quadraticCurveTo(-4,42.6,1.4,40.4);c.quadraticCurveTo(3.4,43,2.4,46.6);c.moveTo(4.4,28);c.quadraticCurveTo(11.6,33,11.4,46.6);c.moveTo(1.4,26.8);c.quadraticCurveTo(4,22.4,10,21.4);c.quadraticCurveTo(8,24.6,6.4,29.4);c.moveTo(9.2,33.6);c.lineTo(12.8,32.6);c.lineTo(10.8,37.6);c.moveTo(-1.4,30.8);c.lineTo(1,30.4);break;
   case'fantome':c.moveTo(-8,45);c.lineTo(-8,31);c.quadraticCurveTo(-7.6,22,0,22);c.quadraticCurveTo(7.6,22,8,31);c.lineTo(8,45);c.lineTo(4,41.6);c.lineTo(0,45);c.lineTo(-4,41.6);c.closePath();for(const x of[-3,3]){c.moveTo(x+.9,30);c.ellipse(x,30,.9,1.5,0,0,TAU)}c.moveTo(1.6,36);c.ellipse(0,36,1.6,2,0,0,TAU);break;
   case'enfer':c.moveTo(-10,45);c.lineTo(-10,31);c.quadraticCurveTo(-9,22,0,21.4);c.quadraticCurveTo(9,22,10,31);c.lineTo(10,45);c.moveTo(-12,45);c.lineTo(12,45);c.moveTo(-6.4,45);c.quadraticCurveTo(-7.4,39,-4.4,34.6);c.quadraticCurveTo(-3.8,37.6,-2.4,38.4);c.quadraticCurveTo(-2.4,32,.6,27.6);c.quadraticCurveTo(1.2,33,2.8,37.6);c.quadraticCurveTo(4.2,36.6,4.4,34);c.quadraticCurveTo(7.6,39,6.4,45);break;
   case'trialO':ring(11);c.moveTo(2.4,27.4);c.arc(0,34,7,-1.22,1.22,true);c.quadraticCurveTo(-4.6,34,2.4,27.4);break;
   case'choix':c.moveTo(0,21);c.lineTo(0,47);c.moveTo(-3.6,47);c.lineTo(3.6,47);c.moveTo(-1,23.6);c.lineTo(8,23.6);c.lineTo(11.6,26.8);c.lineTo(8,30);c.lineTo(-1,30);c.closePath();c.moveTo(1,33);c.lineTo(-8,33);c.lineTo(-11.6,36.2);c.lineTo(-8,39.4);c.lineTo(1,39.4);c.closePath();break;
   case'soleil':c.moveTo(6,34);c.arc(0,34,6,0,TAU);for(let i=0;i<8;i++){const a=i*TAU/8;c.moveTo(Math.cos(a)*8.8,34+Math.sin(a)*8.8);c.lineTo(Math.cos(a)*12,34+Math.sin(a)*12)}c.moveTo(-3.8,34);c.quadraticCurveTo(0,30.4,3.8,34);c.quadraticCurveTo(0,37.6,-3.8,34);c.moveTo(.6,34);c.arc(0,34,.6,0,TAU);break;
   case'fanee':c.moveTo(-8,38);c.lineTo(3,38);c.lineTo(1.6,46);c.lineTo(-6.6,46);c.closePath();c.moveTo(-2.5,38);c.bezierCurveTo(-3.4,26,0,21.6,4.4,22.6);c.quadraticCurveTo(7.6,23.6,7.8,27.4);c.moveTo(9.6,30);c.arc(7.8,30,1.8,0,TAU);for(const [a,b] of[[-4,31],[-2.4,36],[1.6,37],[4.4,33.6]]){c.moveTo(7.8+a*.42,30+(b-30)*.42);c.lineTo(7.8+a,b)}c.moveTo(-2.9,32);c.quadraticCurveTo(-8,29.6,-9.6,33.6);c.quadraticCurveTo(-6,35,-2.9,32);break;}
}
/* ---------- la cloche : tournée au tour (celle du Clocher), pivot en (0, 0), bouche en y = 104 ---------- */
const PR=[[12,15],[15,21.5],[20,26],[30,29.5],[44,32.5],[58,35.5],[70,39],[82,45],[92,53],[99,60],[103,63]],lar=y=>{for(let i=1;i<PR.length;i++)if(y<=PR[i][0]){const a=PR[i-1],b=PR[i];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0])}return 63};
const ST=[[-1,-.9,2],[-.9,-.74,1],[-.74,-.5,0],[-.5,-.22,1],[-.22,.06,2],[.06,.3,3],[.3,.5,4],[.5,.62,5],[.62,.74,6],[.74,.86,4],[.86,.95,3],[.95,1,7]];
function robe(c,C,on,g,tint,pal,neige){
  c.strokeStyle=C[0];c.lineWidth=6.4;c.beginPath();c.arc(0,9,7.4,Math.PI,0);c.stroke();c.strokeStyle=C[4];c.lineWidth=2.4;c.beginPath();c.arc(0,9,7.6,Math.PI*1.25,Math.PI*1.95);c.stroke();
  ST.forEach(([a,b,k])=>{const p=[],q=[];PR.forEach(([y])=>{const w=lar(y),d=Math.sin(Math.acos(Math.max(-1,Math.min(1,(a+b)/2))))*w*.085;p.push([a*w-.3,y+d]);q.push([b*w+.3,y+d])});poly(c,[...p,...q.reverse()],C[k])});
  for(const [k,x,y,a,b] of[[4,0,13,15,4],[6,4,12.4,9,2.2]]){c.fillStyle=C[k];c.beginPath();c.ellipse(x,y,a,b,0,0,TAU);c.fill()}
  const an=(y,e,k)=>{const w=lar(y)-.4;c.lineWidth=e;c.strokeStyle=k;c.beginPath();c.ellipse(0,y,w,w*.085,0,0,Math.PI);c.stroke()};
  [[23,1.4],[27.5,2.6],[pal?78:79,pal?0:1.4],[88.5,4]].forEach(([y,e])=>{if(!e)return;an(y+e*.7,1.6,css(C[0],.75));an(y,e,css(C[2],.9));c.save();c.beginPath();c.rect(-6,0,80,120);c.clip();an(y-e*.25,Math.max(.8,e*.42),css(C[6],.75));c.restore()});
  const S=new Path2D();PR.forEach(([y,w],i)=>i?S.lineTo(-w,y):S.moveTo(-w,y));for(let a=Math.PI;a>=0;a-=.2)S.lineTo(Math.cos(a)*63,103+Math.sin(a)*5.4);PR.slice().reverse().forEach(([y,w])=>S.lineTo(w,y));S.closePath();
  B(c,S,[-62,14,124,92],44,css(C[7],.1),7,1.5,22,2.6);B(c,S,[-62,30,124,76],40,css(C[0],.2),8,1.5,26,3);
  if(on)B(c,S,[-58,46,40,56],16,'rgba(255,176,96,.2)',12,1.45,20,3.4);   /* la lanterne, en bas à gauche */
  else B(c,S,[-60,14,120,60],26,'rgba(170,184,226,.07)',21,.1,26,5);      /* poussière */
  if(g){c.lineCap='round';c.lineJoin='round';const K=1.72,L=(dx,dy,w,k)=>{c.save();c.translate(dx,54+dy);c.scale(K,K);c.translate(0,-34);glyph(c,g);c.strokeStyle=k;c.lineWidth=w/K;c.stroke();c.restore()};
    if(on){L(1,1.4,5,css(C[7],.5));L(0,0,5.4,css(C[0],.92));L(0,.2,2.7,tint)}else{L(.9,1.2,3.6,css(C[6],.34));L(0,0,3.6,css(C[0],.95))}}
  if(pal){const [n,k]=pal,w=12.5;for(let i=0;i<n;i++){const x=(i-(n-1)/2)*w,y=79.6+Math.sqrt(1-(x/43)**2)*4,l=(q,kk)=>poly(c,[[x,y-q],[x+q,y],[x,y+q],[x-q,y]],kk);l(4.8,css(C[0],.95));l(3.2,i<k?(on?tint:C[6]):C[2])}}
  if(neige&&!on)B(c,S,[-30,12,60,14],14,'rgba(230,244,255,.4)',31,.1,16,3)}
/* cloche au repos, dans un calque ; o : on (rallumée), pal [paliers, atteints], neige, nue (sans gravure), jet (calque refait par son module), k (échelle) */
const sprite=(f,o)=>{const P=PG[f.grp],C=o.on?P.C:FER,e=LB.cacheLayer(150,126,c=>{c.translate(75,10);robe(c,C,o.on,o.nue?null:f.g,P.lis,o.pal,o.neige)},{k:o.k,jet:o.jet});return{e,C,on:o.on}};
/* pose la cloche : (x, y) = point d'attache, ang = balancement, rel = retard du battant ; la bouche et le battant bougent, le reste est cuit */
function pose(c,sp,x,y,s,ang,rel){const C=sp.C;c.save();c.translate(x,y);c.scale(s,s);c.rotate(ang);c.drawImage(sp.e,-75,-10,150,126);
  c.fillStyle=css(C[0]);c.beginPath();c.ellipse(0,103.5,58,5.6,0,0,TAU);c.fill();c.fillStyle=css(mx(C[1],'#05060e',.3));c.beginPath();c.ellipse(-6,102,46,3.2,0,Math.PI,TAU);c.fill();
  c.save();c.beginPath();c.rect(-62,103.5,124,40);c.ellipse(0,103.5,60.6,7.4,0,0,TAU);c.clip();c.translate(0,31);c.rotate(rel);poly(c,[[-2.6,60],[2.6,60],[2.6,76],[-2.6,76]],css(C[0]));for(const [a,b,r,k] of[[0,76,8,0],[1.5,75,5.8,2],[3.2,73.4,2.7,5]]){c.fillStyle=css(C[k]);c.beginPath();c.arc(a,b,r,0,TAU);c.fill()}c.restore();
  const l=(y,w,k,a,b)=>{c.strokeStyle=css(k);c.lineWidth=w;c.beginPath();c.ellipse(0,y,60.8,7.4,0,a,b);c.stroke()};l(103.5,5.4,C[2],0,Math.PI);l(102.6,2.2,C[4],.02,Math.PI*.8);l(102.4,1.8,C[7],.08,Math.PI*.38);c.restore()}
return{PG,sprite,pose}})();
