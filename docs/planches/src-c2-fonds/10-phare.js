/* ---------- le Phare de pierre (dessin A17 : même silhouette, sommet vide, joug sans cloche), redessiné en volume ----------
   Repère : pied en (0,0), fût ±70 à ±46, galerie à -250, beffroi, toit, flèche à -412. o = {pal:[ombre, moyen, clair], rim, jo joint, s côté de la lumière (1 droite), toit, bois, brume:[rgb,a bas,a haut], epave} */
PL.phare=(c,o)=>{const {TAU,cl,rn,lg,B,P,pp,poly,line,ton,mix}=PL,r=rn(o.seed||12),s=o.s||1,pal=o.pal,TL=s*.95,
  w=y=>70+(46-70)*(-y/250),e=y=>10*(-y/250),X=(th,y,k)=>(k||1)*w(y)*Math.sin(th),Y=(th,y)=>y-e(y)*Math.cos(th);
  const lum=th=>cl(.5+.55*Math.cos(th-TL)-.12+(Math.abs(th)>1.25&&th*s<0?.1:0));
  c.save();c.lineCap='round';c.lineJoin='round';
  /* épave prise dans les fondations, derrière le pied : coque brisée en volume */
  /* elle est échouée à côté de la tour, jamais dedans : o.epave = [décalage, hauteur] */
  if(o.epave){const bo=o.bois,[ex,ey]=o.epave.length?o.epave:[56,2];c.save();c.translate(ex,ey);c.save();c.translate(62,8);c.rotate(-.36);
    const HP=P('M-34 -2Q10 -44 96 -46L122 -58L116 -36L128 -30L112 -20Q70 16 -20 16Z');c.fillStyle=bo[0];c.fill(HP);c.save();c.clip(HP);
    for(let i=0;i<6;i++){const y=-44+i*10;c.fillStyle=ton(bo,.75-i*.13);c.beginPath();c.moveTo(-40,y+34);c.quadraticCurveTo(20,y+4,130,y-8);c.lineTo(130,y+1);c.quadraticCurveTo(20,y+13,-40,y+43);c.fill();c.strokeStyle='rgba(4,8,14,.6)';c.lineWidth=1.4;c.beginPath();c.moveTo(-40,y+43);c.quadraticCurveTo(20,y+13,130,y+1);c.stroke()}
    B(c,null,[-34,-58,160,74],36,'rgba(4,8,14,.24)',5,-.3,30,3);c.restore();c.strokeStyle=o.rim;c.globalAlpha=.7;c.lineWidth=1.5;c.stroke(P('M-34 -2Q10 -44 96 -46L122 -58'));c.globalAlpha=1;
    for(const x of[24,52,80]){c.strokeStyle=bo[0];c.lineWidth=5;c.beginPath();c.moveTo(x,-34-x*.1);c.quadraticCurveTo(x+4,-56,x+14,-66-x*.1);c.stroke();c.strokeStyle=ton(bo,.8);c.lineWidth=1.3;c.stroke()}
    c.restore();
    c.strokeStyle=bo[0];c.lineWidth=7;c.beginPath();c.moveTo(108,-24);c.lineTo(134,-152);c.stroke();c.strokeStyle=ton(bo,.8);c.lineWidth=1.8;c.beginPath();c.moveTo(110,-28);c.lineTo(135.5,-150);c.stroke();
    c.strokeStyle=bo[0];c.lineWidth=5;c.beginPath();c.moveTo(108,-102);c.lineTo(156,-120);c.stroke();c.strokeStyle=ton(bo,.7);c.lineWidth=1.3;c.beginPath();c.moveTo(109,-104);c.lineTo(156,-121.5);c.stroke();
    c.fillStyle=ton(bo,.45);c.fill(P('M112 -101L150 -115Q156 -92 146 -74L138 -84L134 -62L124 -78L118 -66Z'));c.fillStyle=ton(bo,.85);c.globalAlpha=.5;c.fill(P('M134 -109L150 -115Q156 -92 146 -74L142 -80Q146 -96 134 -109Z'));c.globalAlpha=1;c.restore()}
  /* ---- fût : pierres une à une sur le cylindre ---- */
  const H0=250,N=17,fut=new Path2D();fut.moveTo(-70,0);fut.lineTo(-46,-H0);fut.quadraticCurveTo(0,-H0-20,46,-H0);fut.lineTo(70,0);fut.quadraticCurveTo(0,8,-70,0);
  c.fillStyle=o.jo;c.fill(fut);c.save();c.clip(fut);
  for(let i=0;i<N;i++){const y0=-H0*i/N,y1=-H0*(i+1)/N;let th=-1.62-(i%2)*.22-r()*.1;while(th<1.6){const dt=.34+r()*.2,a=th+.02,b=th+dt-.02,m=(a+b)/2,k=lum(m)+(r()-.5)*.2-(i<3?.07*(3-i):0);
      c.fillStyle=ton(pal,k);c.beginPath();c.moveTo(X(a,y0),Y(a,y0)-.8);c.lineTo(X(m,y0),Y(m,y0)-.8);c.lineTo(X(b,y0),Y(b,y0)-.8);c.lineTo(X(b,y1),Y(b,y1)+.8);c.lineTo(X(m,y1),Y(m,y1)+.8);c.lineTo(X(a,y1),Y(a,y1)+.8);c.closePath();c.fill();
      c.strokeStyle='rgba('+o.lis+','+(.06+.42*cl(k)*cl(k))+')';c.lineWidth=1;c.beginPath();c.moveTo(X(a,y1),Y(a,y1)+1.4);c.lineTo(X(m,y1),Y(m,y1)+1.4);c.lineTo(X(b,y1),Y(b,y1)+1.4);c.stroke();th+=dt}}
  B(c,null,[-70,-250,140,250],70,'rgba('+o.lis+',.07)',21,1.45,34,4);B(c,null,[s>0?-70:0,-250,70,250],60,'rgba(3,10,18,.16)',23,1.5,40,6);
  B(c,null,[-72,-46,144,50],46,o.mousse||'rgba(40,110,92,.3)',25,1.5,20,4.5);
  /* coulures sous la galerie */
  for(let i=0;i<9;i++){const x=-42+r()*84;c.strokeStyle='rgba(3,10,18,.2)';c.lineWidth=2+r()*3;c.beginPath();c.moveTo(x,-246);c.lineTo(x*1.08,-246+30+r()*60);c.stroke()}
  c.restore();
  /* baies : embrasure épaisse, noir au fond */
  [[-14,-186,1],[10,-116,1.12]].forEach(([x,y,k])=>{c.save();c.translate(x,y);c.scale(k,k);c.fillStyle=ton(pal,.3);c.fill(P('M-11 20V0Q0 -18 11 0V20Z'));c.fillStyle='#04090f';c.fill(P('M-7 19V1Q0 -12 7 1V19Z'));c.fillStyle=ton(pal,.85);c.fill(P(s>0?'M-7 19V1Q-6 -4 -3 -7L-3 19Z':'M7 19V1Q6 -4 3 -7L3 19Z'));c.fillStyle=ton(pal,.9);c.fillRect(-12,19,24,3.4);c.fillStyle='rgba(3,8,14,.5)';c.fillRect(-12,22.4,24,2.4);c.restore()});
  c.strokeStyle=o.rim;c.lineWidth=2;c.globalAlpha=.85;c.beginPath();c.moveTo(s*69,-1);c.lineTo(s*45.4,-H0);c.stroke();c.globalAlpha=1;
  /* porte : voussoirs, marches */
  {c.fillStyle=ton(pal,.42);c.fill(P('M-29 3V-42Q0 -84 29 -42V3Z'));for(let i=0;i<9;i++){const a=Math.PI*(1-i/8),x=Math.cos(a)*24,y=-44-Math.sin(a)*24;c.save();c.translate(x,y);c.rotate(Math.PI/2-a);c.fillStyle=ton(pal,cl(.45+.4*s*Math.cos(a)));c.fillRect(-4.2,-5,8.4,10);c.restore()}
    c.fillStyle='#03080d';c.fill(P('M-19 3V-42Q0 -68 19 -42V3Z'));c.fillStyle=ton(pal,.8);c.fill(P(s>0?'M-19 3V-42Q-17 -49 -13 -53L-13 3Z':'M19 3V-42Q17 -49 13 -53L13 3Z'));
    for(let i=0;i<3;i++){c.fillStyle=ton(pal,.4+i*.05);c.fillRect(-26-i*7,1+i*5,52+i*14,5);c.fillStyle=ton(pal,.92);c.fillRect(-26-i*7,.4+i*5,52+i*14,1.5)}}
  /* ---- galerie : corbeaux, dessous dans l'ombre, dalle ronde, garde-corps ---- */
  const gy=-250;for(let i=0;i<9;i++){const th=-1.3+i*2.6/8,x=52*Math.sin(th),y=gy-6*Math.cos(th);c.fillStyle=ton(pal,cl(lum(th)-.15));c.fill(P(`M${x-4} ${y+16}L${x-5} ${y-2}H${x+5}L${x+4} ${y+6}Z`));c.fillStyle='rgba(3,8,14,.45)';c.fillRect(x-s*4.6-(s>0?0:2),y-2,2,14)}
  c.fillStyle=ton(pal,.08);c.beginPath();c.ellipse(0,gy-1,60,11,0,0,TAU);c.fill();
  c.fillStyle=lg(c,-64,0,64,0,s>0?[[0,ton(pal,.12)],[.5,ton(pal,.5)],[.85,ton(pal,.95)],[1,ton(pal,.7)]]:[[0,ton(pal,.7)],[.15,ton(pal,.95)],[.5,ton(pal,.5)],[1,ton(pal,.12)]]);c.fill(P(`M-64 ${gy-4}Q0 ${gy-22} 64 ${gy-4}V${gy-13}Q0 ${gy-31} -64 ${gy-13}Z`));
  c.strokeStyle=o.rim;c.globalAlpha=.8;c.lineWidth=1.5;c.beginPath();c.moveTo(-64,gy-13);c.quadraticCurveTo(0,gy-31,64,gy-13);c.stroke();c.globalAlpha=1;
  const by=gy-20,ry=9,ry2=6;
  /* piles du fond, joug, puis piles de devant */
  const pile=(x,y,w,h,k)=>{c.fillStyle=ton(pal,k);c.fillRect(x-w/2,y-h,w,h);c.fillStyle=ton(pal,cl(k+.38));c.fillRect(s>0?x+w/2-w*.36:x-w/2,y-h,w*.36,h);c.fillStyle='rgba(3,8,14,.4)';for(let q=9;q<h;q+=11)c.fillRect(x-w/2,y-q,w,1);c.fillStyle=ton(pal,k*.7);c.fillRect(x-w/2-2,y-h,w+4,4);c.fillRect(x-w/2-2,y-4,w+4,5);c.fillStyle='rgba('+o.lis+',.5)';c.fillRect(x-w/2-2,y-4,w+4,1.1)};
  pile(-20,by-3,7,60,.1);pile(20,by-3,7,60,.16);
  {c.fillStyle='#1b120f';c.fillRect(-34,-322,68,13);c.fillStyle=o.boisJ||'#4c3a30';c.fillRect(-34,-322,68,9);c.fillStyle='rgba('+o.lis+',.45)';c.fillRect(-34,-322,68,1.6);B(c,P('M-34 -322H34V-309H-34Z'),[-34,-322,68,13],14,'rgba(6,4,6,.4)',31,.02,24,1.6);
    /* ferrures vides : une chaîne rompue, un crochet nu */
    c.strokeStyle='#0c0a0c';c.lineWidth=4.4;c.beginPath();c.moveTo(-14,-311);c.lineTo(-14,-303);c.moveTo(14,-311);c.lineTo(14,-304);c.stroke();
    for(let i=0;i<4;i++){c.strokeStyle='#120c0c';c.lineWidth=3;c.beginPath();c.ellipse(-14+(i%2)*.6,-299+i*7,i%2?1.2:3,4.4,0,0,TAU);c.stroke();c.strokeStyle=o.fer||'#9a6a4e';c.lineWidth=1.3;c.stroke()}
    c.strokeStyle='#120c0c';c.lineWidth=4;c.beginPath();c.moveTo(14,-304);c.lineTo(14,-297);c.arc(10,-296,4,0,2.5);c.stroke();c.strokeStyle=o.fer||'#9a6a4e';c.lineWidth=1.4;c.stroke()}
  pile(-33,by+2,11,66,.3);pile(33,by+2,11,66,.46);
  /* garde-corps : montants puis lisse courbe, une travée arrachée */
  for(let i=0;i<13;i++){const th=-1.45+i*2.9/12,x=61*Math.sin(th),y=gy-12-9*Math.cos(th);if(i===7)continue;c.strokeStyle='#0b151c';c.lineWidth=2.6;c.beginPath();c.moveTo(x,y);c.lineTo(x+(i===6?3:0),y-17);c.stroke();c.strokeStyle='rgba('+o.lis+','+(.12+.5*lum(th))+')';c.lineWidth=.9;c.beginPath();c.moveTo(x+s,y);c.lineTo(x+s+(i===6?3:0),y-17);c.stroke()}
  const lisse=(a,b)=>{c.beginPath();for(let i=0;i<=10;i++){const th=a+(b-a)*i/10,x=61*Math.sin(th),y=gy-29-9*Math.cos(th);i?c.lineTo(x,y):c.moveTo(x,y)}};
  lisse(-1.45,.02);c.strokeStyle='#0b151c';c.lineWidth=3.6;c.stroke();c.strokeStyle='rgba('+o.lis+',.4)';c.lineWidth=1.2;c.stroke();lisse(.5,1.45);c.strokeStyle='#0b151c';c.lineWidth=3.6;c.stroke();c.strokeStyle='rgba('+o.lis+',.75)';c.lineWidth=1.2;c.stroke();
  /* ---- toit : cloche d'ardoises, rangs courbes ---- */
  const ty=-332,T=new Path2D('M-52 -330Q-26 -340 -9 -382L0 -398L9 -382Q26 -340 52 -330Q0 -318 -52 -330Z');c.fillStyle='rgba(3,8,14,.8)';c.beginPath();c.ellipse(0,-330,46,6,0,0,TAU);c.fill();
  c.fillStyle=o.toit[0];c.fill(T);c.save();c.clip(T);const tw=y=>{const u=cl((-330-y)/66);return 52*Math.pow(1-u,1.9)+7*(1-u)*u*2+1};
  for(let i=0;i<9;i++){const y0=-326-i*8,y1=y0-8.6;let th=-1.6-(i%2)*.15;while(th<1.6){const dt=.3,m=th+dt/2,k=lum(m)*.95+(r()-.5)*.2;c.fillStyle=ton(o.toit,k);const f=(q,y)=>[tw(y)*1.06*Math.sin(q),y+5*Math.cos(q)*(1-i/11)];poly(c,[f(th+.015,y0-.4),f(m,y0+1.2),f(th+dt-.015,y0-.4),f(th+dt-.015,y1),f(th+.015,y1)],c.fillStyle);th+=dt}}
  c.restore();c.strokeStyle=o.rim;c.globalAlpha=.85;c.lineWidth=1.7;c.stroke(P(s>0?'M1 -397L9 -382Q26 -340 52 -330':'M-1 -397L-9 -382Q-26 -340 -52 -330'));c.globalAlpha=1;
  c.strokeStyle='#0b151c';c.lineWidth=3;c.beginPath();c.moveTo(0,-396);c.lineTo(0,-414);c.stroke();c.strokeStyle=o.rim;c.lineWidth=1;c.beginPath();c.moveTo(s*.9,-396);c.lineTo(s*.9,-414);c.stroke();c.fillStyle='#0b151c';c.beginPath();c.arc(0,-400,3.4,0,TAU);c.fill();
  c.restore()};
/* palettes du Phare : nuit (lune à gauche ou à droite), aube */
PL.NUIT_P={pal:['#123440','#3d7075','#a9d9c8'],rim:'#e2fff2',jo:'#0a2029',lis:'222,255,242',toit:['#0c2430','#235059','#7db7ab'],bois:['#1c1a1e','#4a3f3b','#a08c78']};
PL.AUBE_P={pal:['#30284a','#75566d','#f0b38a'],rim:'#ffe9c4',jo:'#2a2138',lis:'255,228,190',toit:['#251f3a','#523f5c','#cf8c78'],bois:['#2a1e28','#6b4a48','#d79a74'],mousse:'rgba(70,84,84,.3)',boisJ:'#6a4a3c',fer:'#c98a5e'};
/* voile d'air sur un calque déjà peint (à appeler dans le calque) */
PL.air=(c,x0,y0,w,h,rgb,a0,a1)=>{c.save();c.globalCompositeOperation='source-atop';c.fillStyle=PL.lg(c,0,y0,0,y0+h,[[0,`rgba(${rgb},${a0})`],[1,`rgba(${rgb},${a1})`]]);c.fillRect(x0,y0,w,h);c.restore()};
/* ---------- grande épave dans l'eau : ligne d'eau en y 0, longueur ~270, arrière à gauche, brisée à droite (membrures à nu), deux mâts ----------
   o = {pal bois [ombre, moyen, clair], lis, s côté de la lumière, voile [ombre, moyen, clair]} */
PL.navire=(c,o)=>{const {B,P,poly,line,ton,rn,cl}=PL,r=rn(o.seed||5),pal=o.pal,s=o.s||1;c.save();c.lineCap='round';c.lineJoin='round';
  const L=(a,b,u)=>a+(b-a)*u,mat=(x,y,h,q,w,sv)=>{c.save();c.translate(x,y);c.rotate(q);
    c.strokeStyle=pal[0];c.lineWidth=.9;for(const [a,b] of[[-h*.3,.96],[-h*.2,.96],[h*.26,.96],[h*.17,.7]]){c.beginPath();c.moveTo(a,4);c.lineTo(0,-h*b);c.stroke()}for(let j=1;j<8;j++){const v=j/9;c.beginPath();c.moveTo(-h*.3*(1-v),-h*.96*v);c.lineTo(-h*.2*(1-v),-h*.96*v);c.stroke()}
    poly(c,[[-w,4],[w,4],[w*.5,-h],[-w*.5,-h]],ton(pal,.18));poly(c,s>0?[[w*.2,4],[w,4],[w*.5,-h],[0,-h]]:[[-w,4],[-w*.2,4],[0,-h],[-w*.5,-h]],ton(pal,.8));poly(c,[[-w*.5,-h],[-w*.2,-h-9],[0,-h-2],[w*.3,-h-13],[w*.5,-h]],ton(pal,.4));
    c.fillStyle=ton(pal,.2);c.beginPath();c.ellipse(0,-h*.62,w*2.6,w,0,0,7);c.fill();
    for(const [v,l,t] of sv){c.save();c.translate(0,-h*v);c.rotate(t);poly(c,[[-l,-1.2],[0,-2.6],[l,-1.2],[l,1.2],[0,2.4],[-l,1.2]],ton(pal,.25));line(c,[[-l,-1.4],[0,-2.6],[l,-1.4]],'rgba('+o.lis+',.5)',1);
      const F=P(`M${-l*.92} 1.5Q0 4 ${l*.86} 1.5Q${l*.98} ${l*.34} ${l*.8} ${l*.62}L${l*.62} ${l*.44}L${l*.5} ${l*.84}L${l*.24} ${l*.5}L${l*.06} ${l*.72}L${-l*.2} ${l*.4}L${-l*.44} ${l*.66}L${-l*.6} ${l*.3}L${-l*.86} ${l*.44}Q${-l*.98} ${l*.2} ${-l*.92} 1.5Z`);
      c.fillStyle=ton(o.voile,.42);c.fill(F);c.save();c.clip(F);B(c,null,[-l,0,l*2,l],16,'rgba('+o.lis+',.13)',9,1.4,l*.6,5);c.fillStyle=ton(o.voile,.85);c.globalAlpha=.55;c.fill(P(s>0?`M${l*.3} 0Q${l*.62} ${l*.3} ${l*.5} ${l}H${l*1.1}V0Z`:`M${-l*.3} 0Q${-l*.62} ${l*.3} ${-l*.5} ${l}H${-l*1.1}V0Z`));c.globalAlpha=1;for(const q of[-.5,0,.48]){c.strokeStyle='rgba(4,14,20,.28)';c.lineWidth=1;c.beginPath();c.moveTo(l*q,2);c.quadraticCurveTo(l*q+3,l*.4,l*q-1,l);c.stroke()}c.restore();c.restore()}
    c.restore()};
  /* membrures à nu, loin (l'autre bord), puis le creux */
  for(let i=0;i<5;i++){const x=86+i*17,h=64-i*9;c.strokeStyle=ton(pal,.05);c.lineWidth=6;c.beginPath();c.moveTo(x-4,8);c.quadraticCurveTo(x-20,-h*.55,x-6,-h);c.stroke()}
  mat(-40,-40,188,-.1,4.4,[[.84,38,.06],[.5,52,-.05]]);mat(38,-34,132,.16,3.8,[[.74,34,-.1]]);
  const top=[[-140,-92],[-104,-86],[-100,-66],[-58,-60],[-54,-48],[0,-42],[58,-46],[84,-52]];
  const HP=new Path2D();HP.moveTo(-140,-92);for(const q of top.slice(1))HP.lineTo(q[0],q[1]);[[92,-40],[82,-34],[98,-24],[88,-16],[102,-6],[94,12]].forEach(q=>HP.lineTo(q[0],q[1]));HP.lineTo(-112,12);HP.quadraticCurveTo(-134,-30,-140,-92);HP.closePath();
  c.fillStyle=pal[0];c.fill(HP);c.save();c.clip(HP);
  const yT=x=>{for(let i=1;i<top.length;i++)if(x<=top[i][0])return L(top[i-1][1],top[i][1],(x-top[i-1][0])/(top[i][0]-top[i-1][0]));return -52};
  for(let k=0;k<9;k++){let x=-146;while(x<112){const l=26+r()*50,j=(r()-.5)*.24,Y=(x,q)=>{const a=-58+Math.pow((x-10)/150,2)*-34;return L(a,16,q/7)};const f=cl(.42+s*x/330-k*.035+j);c.fillStyle=ton(pal,f);poly(c,[[x+.7,Y(x,k)+.8],[x+l/2,Y(x+l/2,k)+.8],[x+l-.7,Y(x+l,k)+.8],[x+l-.7,Y(x+l,k+1)-.5],[x+l/2,Y(x+l/2,k+1)-.5],[x+.7,Y(x,k+1)-.5]],c.fillStyle);
      line(c,[[x+1,Y(x,k)+1.4],[x+l/2,Y(x+l/2,k)+1.4],[x+l-1,Y(x+l,k)+1.4]],'rgba('+o.lis+','+(.05+f*.32)+')',1);x+=l}}
  poly(c,[[-142,-94],[-100,-88],[-98,-64],[-138,-66]],ton(pal,.36));for(let i=0;i<3;i++){c.fillStyle='#050d13';c.fillRect(-131+i*11,-82+i*.8,7,10);c.fillStyle='rgba('+o.lis+',.35)';c.fillRect(-131+i*11,-72+i*.8,7,1.2)}
  for(let i=0;i<4;i++){const x=-70+i*36;c.fillStyle='#050d13';c.fillRect(x,-30+i*1.2,11,9);c.fillStyle='rgba('+o.lis+',.4)';c.fillRect(x-1,-21+i*1.2,13,1.4)}
  B(c,null,[-146,-20,260,34],60,'rgba(38,104,90,.34)',11,1.4,18,4);B(c,null,[-146,-96,260,110],60,'rgba(3,12,18,.2)',13,.1,46,3.4);c.restore();
  line(c,top,ton(pal,.95),2.6);line(c,top.map(([a,b])=>[a,b+3.4]),'rgba(3,12,18,.5)',1.6);
  for(let i=0;i<9;i++){const x=-52+i*14,y=yT(x);c.fillStyle=ton(pal,.45);if(i!==4&&i!==5)c.fillRect(x,y-9,2.4,9)}line(c,[[-54,-57],[-2,-51]],ton(pal,.8),1.8);line(c,[[30,-53],[62,-55]],ton(pal,.85),1.8);
  /* membrures à nu, près : courbes à trois tons */
  for(let i=0;i<5;i++){const x=104+i*19,h=70-i*11+r()*8;c.strokeStyle=pal[0];c.lineWidth=8;c.beginPath();c.moveTo(x,12);c.quadraticCurveTo(x+14,-h*.5,x-2,-h);c.stroke();c.strokeStyle=ton(pal,.55);c.lineWidth=4.6;c.stroke();c.strokeStyle='rgba('+o.lis+',.75)';c.lineWidth=1.3;c.beginPath();c.moveTo(x+s*3,12);c.quadraticCurveTo(x+14+s*3,-h*.5,x-2+s*3,-h);c.stroke()}
  line(c,[[92,-8],[196,2]],pal[0],7);line(c,[[92,-10],[196,0]],ton(pal,.7),1.8);
  c.restore()};
/* grand récif : facettes prises par la lumière, pied mouillé ; (x, y) milieu du pied */
/* crete : points du haut imposés (8), pour un rocher qui porte une tour */
PL.recif=(c,x,y,w,h,seed,pal,lis,s,sec,crete)=>{const {rn,pp,poly,line,ton,B,rect}=PL,r=rn(seed),n=7,T=crete||[];if(!crete)for(let i=0;i<=n;i++){const u=i/n;T.push([x-w+2*w*u+(i&&i<n?(r()-.5)*w*.16:0),i===0||i===n?y:y-h*Math.pow(Math.sin(Math.PI*(u*.86+.07)),1.2)*(.5+r()*.75)])}
  c.save();const F=pp(T);c.fillStyle=pal[0];c.fill(F);c.clip(F);
  for(let i=0;i<n;i++){const [a,b]=T[i],[d,e]=T[i+1],up=(e-b)*s<0,mx=(a+d)/2+(r()-.5)*w*.12,my=(b+e)/2+h*(.24+r()*.2);poly(c,[[a,b],[d,e],[mx,my]],ton(pal,up?.5+r()*.16:.86+r()*.14));poly(c,[[a,b],[mx,my],[a+(r()-.5)*w*.1,y+2],[a-w*.05,y+2]],ton(pal,up?.12:.34+r()*.1));poly(c,[[d,e],[mx,my],[a+(r()-.5)*w*.1,y+2],[d,y+2]],ton(pal,up?.3+r()*.1:.55+r()*.12))}
  B(c,null,[x-w,y-h,2*w,h],Math.round(w*.7),'rgba(2,10,16,.24)',seed+2,1.1,h*.34,3);B(c,null,[x-w,y-h,2*w,h],Math.round(w*.4),'rgba('+lis+',.12)',seed+4,1.1,h*.26,2.4);if(!sec)rect(c,x-w,y-h*.13,2*w,h*.14,'rgba(2,14,20,.42)');c.restore();
  c.lineCap='round';for(let i=0;i<n;i++)if((T[i+1][1]-T[i][1])*s>0||i%3===0)line(c,[T[i],T[i+1]],'rgba('+lis+',.7)',1.5)};
