/* Phase III : pièces cuites du Phare (repère local de chaque pièce) et ses lampes vivantes. La tour assemblée : 48-p3-tour.js.
   Un mécanisme : rien ne respire. Les étages avancent d'un cran comme une horloge, le haut pivote, les clous et les fenêtres passent de face puis de dos. */
(function(){
const{TAU,PI,cl,lp,RAD,ENC,BRZ,BRF,LAI,FER,rev,membre,chaine,filet,rivets,plaque,cuire}=NV;
const LUM='#a9fbff',LUV='#eafeff',CY='111,240,255';
/* une cloche-étage : bouche en y = 0, rayon R, hauteur h ; e : aplatissement signé */
const A=ANCIEN.o,AP=(c,n)=>ANCIEN.PIECES[n][1](c,A.LUM);
const PROF=(R,h)=>[0,.04,.1,.17,.24,.4,.6,.78,.9,1].map(v=>[-h+h*v,R*A.prof(v)]);
const rayon=(P,y)=>{for(let i=1;i<P.length;i++)if(y<=P[i][0]){const[a,b]=P[i-1],[d,f]=P[i];return lp(b,f,(y-a)/(d-a))}return P[P.length-1][1]};
function creux(c,R,e,chaud){const h=Math.abs(e)*R;c.fillStyle=BRZ.encre;c.beginPath();c.ellipse(0,0,R+1.2,h+1.3,0,0,TAU);c.fill();c.fillStyle=BRF.nuit;c.beginPath();c.ellipse(0,0,R-1,h-.6,0,0,TAU);c.fill();
  c.save();c.beginPath();c.ellipse(0,0,R-1,h-.6,0,0,TAU);c.clip();c.fillStyle=chaud?'#4a3226':'#12323c';c.beginPath();c.ellipse(-R*.06,h*.35,R*.8,h*.9,0,0,TAU);c.fill();c.fillStyle=chaud?'#a87844':'#1f6572';c.beginPath();c.ellipse(-R*.08,h*.55,R*.55,h*.62,0,0,TAU);c.fill();if(chaud){c.fillStyle='#f4d79a';c.beginPath();c.ellipse(-R*.08,h*.62,R*.34,h*.36,0,0,TAU);c.fill()}c.restore();
  c.strokeStyle=chaud?LAI.clair:'#7fc4b6';c.lineWidth=1.3;c.beginPath();c.ellipse(0,0,R-1.5,h-1,0,PI*.12,PI*.88);c.stroke()}
/* ébréchures de la lèvre : [angle°, largeur, hauteur] */
function breches(c,R,e,L){for(const[d,w,h]of L){const a=d*RAD,x=R*Math.sin(a),y=e*R*Math.cos(a);c.fillStyle=ENC;c.beginPath();c.moveTo(x-w,y+3);c.lineTo(x-w*.45,y-h*.55);c.lineTo(x-w*.1,y-h*.35);c.lineTo(x+w*.25,y-h);c.lineTo(x+w,y+3);c.closePath();c.fill();c.strokeStyle=LAI.vif;c.lineWidth=1.1;c.beginPath();c.moveTo(x+w*.25,y-h);c.lineTo(x+w*.95,y+1);c.stroke()}}
/* les trois étages : jupe, taille et buste de l'Ancien, même cloche ébréchée, mêmes coulures */
const mel=(k)=>A.BR.map((h,i)=>{const p=x=>parseInt(x,16),b=A.BL[i],m=(j)=>Math.round(p(h.substr(j,2))*(1-k)+p(b.substr(j,2))*k).toString(16).padStart(2,'0');return'#'+m(1)+m(3)+m(5)});
const TIER={t0:{T:mel(.32),R:121,h:66,e:-.055,seed:11,cordons:[.8]},t1:{T:mel(.28),R:119,h:64,e:-.10,seed:19,cordons:[.8]},t2:{T:mel(.24),R:118,h:96,e:-.15,seed:27,cordons:[.3,.9]}};
for(const k in TIER)TIER[k].P=PROF(TIER[k].R,TIER[k].h);
const cl_=(T,o)=>({R:T.R,y0:-T.h,y1:0,e0:-T.e*1.1,e1:-T.e,seed:T.seed,T:T.T||A.BR,dent:.12,cordons:T.cordons,ao:[.22,.5],aoF:.62,us:1,dedans:'#0b0f1a',lueur:['47,150,176',0,.8,.4],bordCreux:'rgba(207,131,90,.55)',...o});
/* pièce entière (en vol), face seule et bouche seule : dans la tour, l'anneau passe entre les deux */
/* le col : un bout de fût sombre à fentes, pour que l'étage du dessus ne flotte jamais */
const col=(c,T)=>{rev(c,[[-T.h-15,48],[-T.h+10,52]],-.12,{t:{...BRF,base:'#41222a',clair:'#5a2e30',vif:'#743c34',ombre:'#2a1624',nuit:'#170d19',refl:'#2c3440'}});for(let i=-2;i<=2;i++){const x=Math.sin(i*.52)*44;c.fillStyle='#0b3b48';c.fillRect(x-3,-T.h-11,6,10);c.fillStyle='#6fe6f4';c.fillRect(x-1.2,-T.h-10,2.4,7)}};
const etage=(c,T)=>{if(T.seed<27)col(c,T);A.cloche(c,cl_(T))},face=(c,T)=>A.cloche(c,cl_(T,{creux:0}));
function bouche(c,T){const e=-T.e*.95;c.beginPath();c.ellipse(0,0,T.R,T.R*e,0,0,PI*2);c.fillStyle='#0b0f1a';c.fill();const g=c.createRadialGradient(0,2,4,0,2,T.R);g.addColorStop(0,'rgba(47,150,176,.5)');g.addColorStop(1,'rgba(47,150,176,0)');c.fillStyle=g;c.fill();c.beginPath();c.ellipse(0,0,T.R,T.R*e,0,.05,PI-.05);c.strokeStyle='#1b0e19';c.lineWidth=5;c.stroke();c.strokeStyle=A.BR[3];c.lineWidth=3;c.stroke();c.translate(-.4,-.7);c.strokeStyle=A.BR[4];c.lineWidth=1;c.stroke()}
/* l'anneau : baril court entre deux étages (repère resserré : 30 de demi-largeur) */
function anneau(c){c.save();c.scale(.5,1.25);rev(c,[[-8,56],[-6,60],[6,60],[8,57]],-.12,{enc:2,t:BRF});filet(c,-6.4,59,-.12,2.2);filet(c,6.2,59.5,-.12,2.2);c.restore()}
/* la jambe, ouverte par la dernière rage : tibia en cloche et pied de fonte */
function pied(c){c.translate(0,4.5);c.scale(.86,.86);AP(c,'piedN');c.translate(0,-12);AP(c,'tibiaNB')}
/* une pièce de l'Ancien posée entre deux points de notre repère */
const pose_=(c,x,y,a,s,f)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);f(c);c.restore()};
function brasLH(c,k){pose_(c,25,-15,Math.atan2(37.4,-41.5)-PI/2,.92,c=>{AP(c,k==='c'?'hautNc':'hautN');A.disque(c,21,A.BR,A.LUM)})}
function brasLB(c){pose_(c,8,-50,2.387-PI/2,.92,c=>{AP(c,'basB');c.save();c.translate(0,99);c.rotate(PI/2);c.scale(1.18,1.18);AP(c,'poingL');c.restore()})}
function brasRH(c,k){pose_(c,-14,-30,Math.atan2(41,35)-PI/2,1.02,c=>{AP(c,k==='c'?'hautBc':'hautB');A.disque(c,24,A.BR,A.LUM)})}
/* avant-bras, paume, trois doigts refermés, chaîne du nom effacé au poignet */
function poing(c){pose_(c,-2,-74,0,.84,c=>{AP(c,'basB');c.translate(0,100);const d=(x,y,a,b,s)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);c.save();c.translate(0,17);c.rotate(b);AP(c,'ph2');c.restore();AP(c,'ph1');c.restore()};
    d(-20,-2,.5,-.8,.92);AP(c,'paumeN');[[-15,8],[0,11],[15,8]].forEach(([x,y],i)=>d(x,y,(i-1)*-.12+.2,.5,1));c.translate(0,-100);chaine(c,[[-36,84],[-14,99],[14,99],[36,84]],8,7)})}
/* le harpon : hampe de bois, crochets de fer pâle */
function harpon(c){pose_(c,-65+Math.sin(.527)*133,104-Math.cos(.527)*133,PI/2+.527,.89,c=>AP(c,'harpon'));}
/* le harpon tenu : où sont son anneau et sa pointe à l'écran, pour une pose donnée */
const HL=[-65+Math.sin(.527)*133,104-Math.cos(.527)*133],HX=(q,x)=>{const a=PI/2+.527,X=(HL[0]+Math.cos(a)*x*.89)*q.sx,Y=(HL[1]+Math.sin(a)*x*.89)*q.sy,C=Math.cos(q.r||0),S_=Math.sin(q.r||0);return[q.x+X*C-Y*S_,q.y+X*S_+Y*C]};
NV.harponAnneau=q=>HX(q,-114);
/* le côté de l'anneau qui repasse devant le bras ; a0, a1 : le secteur, à l'écran */
NV.harponDevant=(c,q,a0,a1)=>{const[x,y]=HX(q,-114);c.save();c.beginPath();c.moveTo(x,y);c.arc(x,y,24*q.sy,a0,a1);c.closePath();c.clip();c.translate(q.x,q.y);c.rotate(q.r||0);c.scale(q.sx,q.sy);pose_(c,HL[0],HL[1],PI/2+.527,.89,c=>AP(c,'anneauH'));c.restore()};
/* planté : la pointe est dans le plancher, le bois a éclaté autour */
NV.harponPlante=(c,q)=>{const[x,y]=HX(q,150),k=q.sy,L=(a,o)=>{c.beginPath();a.forEach(([u,v],i)=>c[i?'lineTo':'moveTo'](x+u*k,y+v*k));if(o)c.closePath()},f=(a,col)=>{L(a,1);c.fillStyle=col;c.fill()},t=(a,col,w)=>{L(a);c.strokeStyle=col;c.lineWidth=w*k;c.stroke()};c.save();c.lineJoin=c.lineCap='round';
  /* le trou, long dans le fil des planches */f([[-13,-11],[-6,-11],[3,-7],[9,-1],[14,8],[8,7],[0,4],[-8,-2]],'#050b0f');t([[-12,-10],[-19,-19]],'#0a151a',1.1);t([[13,7],[20,17]],'#0a151a',1.1);
  /* les échardes : [pied, pied, bout, bout], couchées dans le fil ou soulevées vers la pointe, bouts arrachés ; le bois du plancher, sa veine, à peine d'arête */
  for(const[A_,B_,Y_,Z,h]of[[[-11,-12],[-5,-12],[-15,-22],[-19,-21],0],[[5,-6],[10,0],[13,-8],[10,-11],1],[[-13,-9],[-8,-2],[-17,-8],[-18,-12],0],[[-8,-3],[-2,2],[-5,-8],[-8,-9],1],[[10,3],[14,8],[22,17],[19,17],0],[[-1,3],[6,6],[7,-2],[4,-4],1],[[4,6],[9,8],[14,17],[11,18],0]]){
    const T=[A_,Z,[(Y_[0]+Z[0])/2+.8,(Y_[1]+Z[1])/2+1.8],Y_,B_],M_=(a,b,u)=>[lp(a[0],b[0],u),lp(a[1],b[1],u)];
    L(T,1);c.strokeStyle='#0c181d';c.lineWidth=1.3*k;c.stroke();c.fillStyle=h?'#3a5052':'#2f4448';c.fill();f([M_(A_,B_,.6),M_(Z,Y_,.6),Y_,B_],h?'#2a3d41':'#24373b');for(const u of[.3,.75])t([M_(A_,B_,u),M_(M_(A_,B_,u),M_(Z,Y_,u),.8)],'#1a2a2f',.5);t([A_,Z],h?'#64807e':'#4a6365',.6)}
  c.restore()};
const ancre=c=>pose_(c,80,-122,ANCIEN.PHI,1,c=>AP(c,'ancre'));
/* le battant : son anneau, sa tige, sa boule de fer martelée ; une poire se lisait comme une bouteille (la Direction, 29 déc. 2026) */
function poire(c){c.lineJoin=c.lineCap='round';const F=(d,col)=>{const p=new Path2D(d);if(col){c.fillStyle=col;c.fill(p)}else{c.strokeStyle=ENC;c.lineWidth=2.8;c.stroke(p)}};
  for(const[col,w]of[[ENC,5.4],['#675e76',2.8]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(0,-8,5.4,5.8,0,0,TAU);c.stroke()}
  const T='M-2.6 -5Q0 -7.4 2.6 -5L2.2 21L-2.2 21Z',V='M-5 17.5L5 17.5L5.8 21.5L-5.8 21.5Z';F(T);F(T,'#423a52');F('M-2.6 -5Q-1 -6.8 -.4 -6L-.6 21L-2.2 21Z','#675e76');
  c.fillStyle=ENC;c.beginPath();c.arc(0,31,12.4,0,TAU);c.fill();c.save();c.beginPath();c.arc(0,31,11,0,TAU);c.clip();c.fillStyle='#272138';c.fillRect(-12,18,24,26);F('M-12 18L7 18L8.5 27L4 36L-5 41L-12 40Z','#423a52');F('M-9 22L1 20.5L3.5 27L-2 33.5L-9.5 32Z','#675e76');F('M-7 24L-2 22.4L-1 26.4L-5.6 28.6Z','#9c92a6');c.restore();
  F(V);F(V,'#423a52');F('M-5 17.5L-.5 17.5L-.7 21.5L-5.8 21.5Z','#675e76')}
/* la cloche de tête : bouche en y = 30, l'ambre volée au fond, anse forgée */
const PT=PROF(60,88).map(([y,r])=>[y+30,r]);const ET=-.3;
/* la tête de l'Ancien, redressée : sa lampe est morte, il n'en reste que la cloche */
function tete(c){c.save();c.translate(0,26);c.rotate(.3);for(const n of['teteA','levre']){c.save();AP(c,n);c.restore()}c.restore();couronne(c)}
/* la couronne forgée qui pose l'anse sur le dôme : ses deux bouts s'arrêtaient en l'air, au-dessus du bronze */
function couronne(c){c.save();c.lineJoin='round';
  const f=(d,col)=>{c.fillStyle=col;c.fill(new Path2D(d))},B='M-25 -51.6L-23.4 -58Q-22 -62.6 -17 -63.4Q0 -66 17 -63.4Q22 -62.6 23.4 -58L25 -51.6Q12 -55.6 0 -56.2Q-12 -55.6 -25 -51.6Z',b=new Path2D(B);
  c.strokeStyle='#22101c';c.lineWidth=2;c.stroke(b);c.fillStyle=A.BR[2];c.fill(b);c.save();c.clip(b);
  f('M-27 -50L-24 -66L-7 -66L-8 -50Z',A.BR[3]);f('M-22 -50L-19.5 -66L-14 -66L-16 -50Z',A.BR[4]);f('M8 -50L7 -66L27 -66L27 -50Z','#4c2229');f('M-27 -50Q0 -60.4 27 -50L27 -48L-27 -48Z','rgba(26,10,20,.45)');c.restore();
  c.lineCap='round';c.lineWidth=1.2;c.strokeStyle=A.BR[5];c.stroke(new Path2D('M-22 -59.6Q-20.8 -62 -16.6 -62.6Q-6 -64.2 3 -64.1'));c.strokeStyle='#a4e6d0';c.stroke(new Path2D('M8 -63.7Q19.6 -62.8 21.8 -59.4L23.6 -53.4'));
  for(const x of[-15,0,15]){c.fillStyle='#22101c';c.beginPath();c.arc(x,-59.4+x*x*.004,2.5,0,TAU);c.fill();c.fillStyle=x>9?A.BL[3]:A.BR[3];c.beginPath();c.arc(x,-59.6+x*x*.004,1.8,0,TAU);c.fill();c.fillStyle=x>9?A.BL[5]:A.BR[5];c.beginPath();c.arc(x-.6,-60.2+x*x*.004,.7,0,TAU);c.fill()}
  c.restore()}
/* la cage de verre : fond (verre, colonnes du dos) ; la face vit (colonnes tournantes) */
/* la brèche du cœur devient la lanterne : ses rouages derrière le verre, ses barreaux autour, sa tôle arrachée en haut et en bas */
function cageFond(c){c.fillStyle='#062430';c.fillRect(-40,-36,80,70);const g=c.createRadialGradient(-2,0,3,-2,0,52);g.addColorStop(0,'#7fe6f6');g.addColorStop(.35,'#2aa6c2');g.addColorStop(.75,'#0f5a74');g.addColorStop(1,'rgba(6,48,63,0)');c.fillStyle=g;c.fillRect(-40,-36,80,70);
  c.save();c.beginPath();c.rect(-40,-36,80,70);c.clip();for(const[x,y,k]of[[24,-20,.62],[-28,18,.7],[27,24,.5]]){c.save();c.translate(x,y);c.scale(k,k);AP(c,'roue');c.restore()}c.restore()}
/* les montants : fers plats de cuivre à arêtes, pris dans les deux cercles, sans boule (« les deux tubes gris moche », Kevin, 29 déc. 2026) */
function colonnes(c,th,face){for(let k=0;k<6;k++){const a=th+PI/6+k*PI/3,z=Math.cos(a);if(face?z<=.02:z>.02)continue;const x=39*Math.sin(a),w=face?2+2.4*z:2,o=x>16,F=(x0,x1,col)=>{c.fillStyle=col;c.fillRect(x+x0*w,-42,(x1-x0)*w,84)};
    c.fillStyle=ENC;c.fillRect(x-w*.5-1,-42,w+2,84);if(!face){F(-.5,.5,'#241a2c');continue}
    F(-.5,.5,A.BR[o?1:2]);F(-.5,.12,A.BR[o?2:3]);F(-.5,-.24,A.BR[o?3:5])}}
/* hauteur d'un bord arraché à l'abscisse x */
const HAUT_=[[-49,40],[-47,25],[-41,23],[-36,29],[-28,32],[-21,30],[-17,22],[-9,20],[-4,27],[4,35],[14,34],[19,27],[25,26],[30,32],[38,30],[42,22],[47,24],[49,40]],BAS_=[[-48,-34],[-41,-30],[-37,-22],[-29,-23],[-24,-31],[-15,-34],[-4,-31],[1,-22],[10,-21],[14,-28],[21,-35],[32,-31],[37,-24],[44,-27],[48,-36]],
  aBord=(L,x)=>{for(let i=1;i<L.length;i++)if(x<=L[i][0])return lp(L[i-1][1],L[i][1],(x-L[i-1][0])/(L[i][0]-L[i-1][0]));return L[L.length-1][1]};
/* les bagues : chaque montant entre dans les deux cercles par une bride rivetée */
function bagues(c,th){for(let k=0;k<6;k++){const a=th+PI/6+k*PI/3,z=Math.cos(a);if(z<=.02)continue;const x=39*Math.sin(a),w=(2+2.4*z)*.5+2.6*(.45+.55*z),o=x>16;for(const y of[aBord(BAS_,x)-2,aBord(HAUT_,x)+2]){
    c.fillStyle='rgba(10,5,16,.5)';c.fillRect(x-w,y+3,w*2+1.4,2.6);c.fillStyle=ENC;c.fillRect(x-w-1,y-4.6,w*2+2,9.2);c.fillStyle=A.BR[o?2:3];c.fillRect(x-w,y-3.6,w*2,7.2);c.fillStyle=A.BR[o?3:4];c.fillRect(x-w,y-3.6,w*2,1.8);c.fillStyle=A.BR[1];c.fillRect(x-w,y+2.2,w*2,1.4);A.rivet(c,x,y+.2,1.1+.5*z)}}}
/* le bord du verre, et l'ombre des deux tôles dessus */
function bordVerre(c){const f=(L,dy,y)=>{c.beginPath();L.forEach(([x,Y],i)=>c[i?'lineTo':'moveTo'](x+1.5,Y+dy));c.lineTo(50,y);c.lineTo(-50,y);c.closePath()};c.save();c.beginPath();c.rect(-40,-44,80,88);c.clip();c.fillStyle='rgba(4,16,30,.5)';f(BAS_,6,-60);c.fill();f(HAUT_,-2.5,60);c.fill();c.restore();
  for(const[x,o]of[[-39.4,0],[39.4,1]]){c.fillStyle=ENC;c.fillRect(x-1.7,-42,3.4,84);c.fillStyle=o?'#1d5a6c':'#7fdcea';c.fillRect(x-(o?.9:.7),-42,1.6,84)}}
/* toute la face, d'une pièce : verre, montants, cercles, brides */
function cageAvant(c,th,cuit){bordVerre(c);colonnes(c,th,true);if(cuit){SOC(c);COR_(c)}else{socleCage(c);corniche(c)}bagues(c,th)}
/* l'épaisseur de la tôle : le même bord, décalé vers le vide, à l'ombre, avec son arête */
const chant=(c,L,dy)=>{for(const[w,k]of[[5,-1],[3,1]]){c.lineJoin='round';c.lineCap='butt';c.strokeStyle=k<0?ENC:A.BR[1];c.lineWidth=w;c.beginPath();L.slice(1,-1).forEach(([x,y],i)=>c[i?'lineTo':'moveTo'](x,y+dy));c.stroke()}};
const SOC=c=>{chant(c,HAUT_,-1.6);A.vol(c,'M-49 40L-47 25L-41 23L-36 29L-28 32L-21 30L-17 22L-9 20L-4 27L4 35L14 34L19 27L25 26L30 32L38 30L42 22L47 24L49 40Q46 48 40 50Q0 60 -40 50Q-46 48 -49 40Z',A.BR,A.LUM,{m:40});for(const x of[-38,-20,0,20,38])A.rivet(c,x,46+4.5*(1-x*x/1500),2.4)},
  COR_=c=>{chant(c,BAS_,1.8);A.vol(c,'M-46 -46Q0 -56 46 -46L48 -36L44 -27L37 -24L32 -31L21 -35L14 -28L10 -21L1 -22L-4 -31L-15 -34L-24 -31L-29 -23L-37 -22L-41 -30L-48 -34Z',A.BR,A.LUM,{m:36});for(const x of[-37,-19,0,19,37])A.rivet(c,x,-42-3*(1-x*x/1400),2.2)};
const poseP=(c,n)=>{const b=NV.piece(n);c.drawImage(b.img,b.ox,b.oy,b.w,b.h)},socleCage=c=>poseP(c,'socle'),corniche=c=>poseP(c,'corniche');
function cageFace(c){cageAvant(c,0,1)}
/* bras de lampe : console de fonte entre le collier tournant et l'œillet de la lampe */
function console_(c,x0,y0,x1,y1,z){const f=1+.12*z;membre(c,x0,y0,x1,y1,[[0,13*f],[.2,9*f],[.55,8*f],[.82,9*f],[1,12*f]],{e:.2,peint:1,apres:(c,L)=>{if(L>16){filet(c,L*.12,12*f,.2,3);filet(c,L*.86,9.6*f,.2,2.4)}}});}
/* la lampe : cloche couchée, dessinée vivante ; al = lacet (0 : de face, ±90° : de profil, 180° : de dos), ouv = iris, feu = lumière */
const PL=[.012,.05,.11,.18,.25,.45,.65,.8,.92,1].map(v=>[v,A.prof(v)]);
/* dedans des lampes, cuit par pas (ouverture, feu, angle) : une copie par image au lieu de cent tracés */
const VC=NV.reserve(new Map());function VERRE(ouv_,feu_,b_,pr_){const q=(v,n)=>Math.round(cl(v)*n)/n,ouv=q(ouv_,14),feu=feu_>0?Math.max(.17,q(feu_,6)):0,b=Math.max(.25,q(b_,10)),k=ouv+'|'+feu+'|'+b;let v=VC.get(k);if(v)return v;if(VC.size>=36){const p=VC.keys().next().value;VC.get(p).e.width=0;VC.delete(p)}
  const e=NV.toile(216,216),c=e.getContext('2d'),R=60,rb=R*b,pr=Math.sqrt(Math.max(0,1-Math.pow((b-.26)/.6,2)));c.setTransform(1.8,0,0,1.8,108,108);
    /* dedans : la paroi de bronze qui s'enfonce, le réflecteur à pans, la lentille en gradins, l'iris, et le battant de la cloche */
    const y=0,s=60/37,E=(k,d=0)=>{c.beginPath();c.ellipse(0,y-d*pr*R*.5,R*k,rb*k*.97,0,0,TAU)},w=feu>0?feu:0;
    E(.88);c.fillStyle=ENC;c.fill();c.save();E(.85);c.clip();
    const g=c.createLinearGradient(-R,y-rb,R*.6,y+rb);g.addColorStop(0,'#1b0e19');g.addColorStop(.5,'#45222c');g.addColorStop(1,'#a85a3c');c.fillStyle=g;c.fillRect(-R,y-R,2*R,2*R);
    E(.76,.10);c.fillStyle='#160a16';c.fill();E(.73,.12);c.fillStyle='#5a3038';c.fill();E(.69,.16);c.fillStyle='#0b2b38';c.fill();
    const pt=(a,k,d)=>[Math.cos(a)*R*k,y-d*pr*R*.5+Math.sin(a)*rb*k*.97];
    /* seize pans de réflecteur, clairs du côté opposé à la lune */
    for(const m of[0,1,2]){c.beginPath();for(let i=0;i<16;i++){const a=i*TAU/16+.1,cl_=Math.sin(a+.6);if((cl_>.35?2:cl_>-.35?1:0)!==m)continue;c.moveTo(...pt(a+.03,.68,.16));c.lineTo(...pt(a+TAU/16-.03,.68,.16));c.lineTo(...pt(a+TAU/16-.05,.44,.34));c.lineTo(...pt(a+.05,.44,.34))}c.fillStyle=['#114453','#1b6677','#2f93a4'][m];c.fill();if(w>0){c.globalAlpha=w*(.25+.55*ouv);c.fillStyle=['#2a95ad','#5fd0e2','#b9f5fb'][m];c.fill();c.globalAlpha=1}}
    /* lentille : gradins de verre */
    for(const[k,d,a,b]of[[.47,.32,'#0d3b4a','#36b6cf'],[.39,.35,'#17586a','#7fe4f2'],[.29,.38,'#0f4657','#aef3fb'],[.19,.41,'#2a8296','#f4ffff']]){E(k,d);c.fillStyle=a;c.fill();if(w>0){c.globalAlpha=w*(.45+.55*ouv);c.fillStyle=b;c.fill();c.globalAlpha=1}}
    c.strokeStyle='rgba(8,38,50,.55)';c.lineWidth=.8*s;c.beginPath();for(let i=0;i<8;i++){const a=i*TAU/8+.2;c.moveTo(...pt(a,.21,.41));c.lineTo(...pt(a,.46,.33))}c.stroke();
    /* iris : huit lames ; même grand ouvert, leurs pointes restent en couronne */
    {const o=.24+.66*ouv,q=(f,k)=>pt(f,k,.06),lame=i=>{const a=i*TAU/8+ouv*1.5;c.moveTo(...q(a,.8*o));c.lineTo(...q(a+TAU/8,.8*o));c.lineTo(...q(a+TAU/8+.25,1.1));c.lineTo(...q(a-.05,1.1));c.closePath()};
      for(const k of[0,1]){c.beginPath();for(let i=k;i<8;i+=2)lame(i);c.fillStyle=k?'#332b45':'#4a4060';c.fill()}c.beginPath();for(let i=0;i<8;i++){const a=i*TAU/8+ouv*1.5;c.moveTo(...q(a-.05,1.1));c.lineTo(...q(a,.8*o));c.lineTo(...q(a+TAU/8,.8*o))}c.lineJoin='bevel';c.strokeStyle='#130f1b';c.lineWidth=1.1*s;c.stroke();c.save();c.translate(-.5*s,-.7*s);c.strokeStyle='rgba(221,211,221,.5)';c.lineWidth=.7*s;c.beginPath();for(let i=0;i<8;i++){const a=i*TAU/8+ouv*1.5;c.moveTo(...q(a,.8*o));c.lineTo(...q(a+TAU/8,.8*o))}c.stroke();c.restore()}
    c.restore();v={e,b:1};VC.set(k,v);return v}
function lampe(c,q,ouv=.5,feu=1){const al=q.al??(q.r<0?PI/2:-PI/2),z=Math.cos(al),pr=Math.abs(Math.sin(al)),s=(q.sx+q.sy)/2,R=37*s,L=66*s*(.42+.58*pr),b=(.26+.6*Math.abs(z)),e=(z>=-.12?-1:1)*(.2+.42*Math.abs(z)),my=27*q.sy,
    lx=-.55*Math.cos(q.r)-.83*Math.sin(q.r),l=Math.asin(cl(lx*.5+.5)*2-1)/RAD*.72,avant=z>=-.12;
  c.save();c.translate(q.x,q.y);c.rotate(q.r);c.translate(0,my-L);
  /* anse */
  c.strokeStyle=BRZ.encre;c.lineWidth=8*s;c.beginPath();c.arc(0,-5*s,8*s,0,TAU);c.stroke();c.strokeStyle=BRZ.base;c.lineWidth=6*s;c.stroke();c.strokeStyle=BRZ.vif;c.lineWidth=1.8*s;c.beginPath();c.arc(0,-5*s,9.4*s,PI,PI*1.6);c.stroke();
  const P=PL.map(([u,r])=>[u*L,r*R]),vit=()=>{const y=L,rb=b*R;
    c.fillStyle=LAI.encre;c.beginPath();c.ellipse(0,y,R+1.3*s,rb+1.3*s,0,0,TAU);c.fill();c.fillStyle=LAI.base;c.beginPath();c.ellipse(0,y,R,rb,0,0,TAU);c.fill();
    c.strokeStyle=LAI.vif;c.lineWidth=1.6*s;c.beginPath();c.ellipse(0,y,R-1.4*s,rb-1.2*s,0,PI*(l<25?.75:1.5),PI*(l<25?1.5:2.25));c.stroke();
    const o=VERRE(ouv,feu,b,pr);{const k=R*1.0/60;c.save();c.translate(0,y);c.scale(k,k);c.drawImage(o.e,-60,-60,120,120);c.restore()}
    c.save();c.beginPath();c.ellipse(0,y,R*.85,rb*.85,0,0,TAU);c.clip();
    /* le battant : il pend toujours vers le sol, en retard sur la lampe */
    {const z=NV.piece('battant'),f=.62*s*(.55+.45*Math.min(1,b*1.6));c.save();c.translate(0,y-rb*.66);c.rotate(-q.r*.85+(q.bat||0));c.scale(f,f);c.drawImage(z.img,z.ox,z.oy,z.w,z.h);c.restore()}
    /* reflet de verre */
    c.fillStyle='rgba(234,254,255,.42)';c.beginPath();c.ellipse(-R*.42,y-rb*.42,R*.17,rb*.08,-.6,0,TAU);c.fill();c.restore()};
  if(!avant)vit();
  rev(c,P,e,{l,enc:2.2,lw:1.4,peint:1});
  filet(c,L*.36,R*A.prof(.36),e,2.6*s);filet(c,L*.8,R*A.prof(.8),e,2.6*s);rivets(c,L*.9,R*A.prof(.9),e,10,al*1,1.8*s);
  /* la lèvre ébréchée de l'épaule, qui tourne avec elle */c.save();c.translate(0,L);breches(c,R,e,[-2.3,-.7,.5,1.9].map((a,i)=>[a+al,i]).filter(([a])=>Math.cos(a)>.3).map(([a,i])=>[Math.atan2(Math.sin(a),Math.cos(a))/RAD,(5+i%2*3)*s,(8+i%3*3)*s]));c.restore();
  if(avant)vit();c.restore()}
/* veilleuse : la petite lanterne du quai, sœur de celle du Veilleur, éteinte */
function veilleuse(c){chaine(c,[[0,-40],[1,-32],[-1,-24],[0,-14]],3,4.4);c.translate(0,10);AP(c,'lant')}
/* le lambeau de cape : bleu du Veilleur, galon doré arraché, sa fibule */
function cape(c){plaque(c,'M-12 -60C-20 -32 -14 4 -24 48L-15 38L-10 56L-1 40L7 58L11 36L18 44C12 0 16 -36 20 -58Z','#212a68',[['M-12 -60C-20 -32 -14 4 -24 48L-16 40C-10 0 -8 -28 0 -60Z','#3b478e'],['M12 -60L22 -58C16 -36 12 0 18 44L11 36C6 0 8 -34 12 -60Z','#12163c'],['M2 -58C-2 -20 -2 10 -1 40','#0c0f34',4]],'M-13 -58C-20 -32 -14 4 -23 45',2,'#a8b8ff');c.strokeStyle='#d6ac60';c.lineWidth=2;c.beginPath();c.moveTo(-23,45);c.lineTo(-15,35);c.lineTo(-10,52);c.lineTo(-1,37);c.lineTo(7,54);c.stroke();c.translate(4,-60);AP(c,'fibule')}
/* table des pièces cuites (paresseuse) : même taille de boîte que PC */
const B={ancre:[500,520,ancre,1.35],socle:[120,120,SOC],corniche:[120,120,COR_],battant:[60,90,poire],roue:[80,80,c=>AP(c,'roue')],pied:[190,200,pied],anneau:[90,60,anneau,3.4],t0:[290,200,c=>etage(c,TIER.t0)],t1:[290,200,c=>etage(c,TIER.t1)],t2:[290,240,c=>etage(c,TIER.t2)],t0f:[290,170,c=>face(c,TIER.t0)],t0d:[260,50,c=>bouche(c,TIER.t0)],t1f:[290,170,c=>face(c,TIER.t1)],t1d:[260,50,c=>bouche(c,TIER.t1)],t2f:[290,240,c=>face(c,TIER.t2)],t2d:[260,50,c=>bouche(c,TIER.t2)],cageFond:[110,110,cageFond],cageFace:[120,120,cageFace],tete:[190,210,tete],
  brasLH:[200,200,brasLH],brasLHc:[200,200,c=>brasLH(c,'c')],brasRHc:[190,200,c=>brasRH(c,'c')],brasLB:[260,220,brasLB],harpon:[260,320,harpon],brasRH:[190,200,brasRH],poing:[170,240,poing],cape:[90,170,cape],veilleuse:[70,120,veilleuse]};
const CU=NV.reserve(new Map());
NV.piece=nom=>{const pn_=RIP.phn(nom),cf_=pn_&&pn_[1],k_=pn_?nom+pn_[0]:nom;if(CU.has(k_))return CU.get(k_);const b_=B[nom],d=cf_?[b_[0],b_[1],c=>cf_(c,b_[2]),b_[3]]:b_;if(!d)return null;const[w,h,fn,s]=d,b=cuire(-w/2,-h/2,w,h,fn,s||1.9);const p={img:b.e,ox:b.ox,oy:b.oy,w:b.w,h:b.h,nom};CU.set(k_,p);return p};
/* noms des pièces, pour mettre() de 42 et 45 */
NV.PC={};for(const n of[...Object.keys(B),'yL','yR','epL','epR'])NV.PC[n]={nom:n};
/* silhouette claire d'une pièce (coup reçu) : petit calque, jamais de filtre plein cadre */
const BL=NV.reserve(new Map());NV.blanc=(c,n,q,a)=>{const b=NV.piece(n);if(!b)return;let e=BL.get(n);if(!e){BL.set(n,e=NV.toile(b.w*.7,b.h*.7));const x=e.getContext('2d');x.drawImage(b.img,0,0,e.width,e.height);x.globalCompositeOperation='source-in';x.fillStyle='#fff3cf';x.fillRect(0,0,e.width,e.height)}
  c.save();c.globalAlpha*=a;c.translate(q.x,q.y);c.rotate(q.r||0);c.scale(q.sx??1,q.sy??1);c.drawImage(e,b.ox,b.oy,b.w,b.h);c.restore()};
Object.assign(NV,{TIER,rayon,lampe,console_,colonnes,cageAvant,socleCage,corniche,creux,LUM,LUV,CY,PT,ET});
/* mettre : la pièce neuve à la place de l'ancienne ; les lampes sont vivantes */
const FEU={};NV.allume=(n,k)=>{const f=FEU[n]||(FEU[n]={k:0,t:0});f.k=Math.max(k,f.k*Math.exp(-Math.max(0,rt-f.t)*7));f.t=rt};const feuDe=n=>{const f=FEU[n];return f?cl(f.k*Math.exp(-Math.max(0,rt-f.t)*7)):0};
NV.mettre=(c,p,q)=>{NV.vive();const n=p.nom;q.nom=n;if(n==='yL'||n==='yR'){const d=n==='yL'?-1:1;c.save();c.translate(q.x,q.y);c.rotate(q.r||0);c.scale(Math.abs(q.sx),q.sy);NV.consP(c,d);c.restore();return true}
  if(n==='epL'||n==='epR'){const o=c.globalAlpha;if(q.a!=null)c.globalAlpha*=q.a;lampe(c,q.al!=null?q:{...q,al:n==='epL'?-PI/2:PI/2},q.ouv??(.22+.74*feuDe(n)),q.feu??feuDe(n));c.globalAlpha=o;return true}
  const b=NV.piece(n);if(!b)return false;NV.rouesP(c,p,q);c.save();c.translate(q.x,q.y);c.rotate(q.r||0);c.scale(q.sx??q.s??1,q.sy??q.s??1);if(q.a!=null)c.globalAlpha*=q.a;c.drawImage(b.img,b.ox,b.oy,b.w,b.h);c.restore();NV.vifP(c,p,q);if(NV.flash2>0)NV.blanc(c,n,q,.55*NV.flash2);return true};
})();
