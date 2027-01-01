/* ---------- VI : le villageois (même planche, même outil que les égarés : c'est de lui qu'ils naissent). Pieds en 0, environ 100 de haut, tourné vers la gauche.
   Sert aux égarés qui arrivent et à leur entrée (29-egares-bande.js) et à la fin du cerf (48-p3-fx.js) ; le cortège du décor et les cinématiques ont PERSO (14-villageois.js). ---------- */
let VI_RAC=null;const VI=(()=>{const {vol,trait,plein,DRAP,BOIS,membre,ligne,plie,main,prof,jupe,mix,sm,cl,pose,cr,rubanP}=EG,TA=6.2832;
const CH=[['#4a3322','#8a5c3e','#cf9a72','#f0c79a'],['#4a3626','#8c654a','#d3a582','#f3cfa8'],['#43301f','#7f5a3c','#c08e66','#e6ba8c']],CUIR=['#130c07','#241810','#3f2b1b','#62462c'];
const HAB=[{drap:'brun',cape:'olive',coif:0,l:1,barbe:1},{drap:'ardoise',cape:'lin',coif:1,l:1.06},{drap:'rouille',cape:'brun',coif:2,l:.98}];
/* capuche : commune au villageois et à l'égaré qui naît de lui (elle glisse de sa tête) ; repère : la nuque */
const CAP='M-17 -31 C-10 -44 10 -45 19 -32 C26 -20 24 -4 17 8 C10 14 0 13 -6 9 C0 3 3 -6 1 -15 C-2 -25 -10 -30 -17 -31Z';
const capD=(c,P)=>plein(c,'M-15 -32 C-4 -36 12 -26 12 -10 C12 2 4 9 -8 8 C-14 4 -16 -20 -15 -32Z',P[0]),cap=(c,P)=>{vol(c,CAP,P,{s:8,l:3.4,r:1.6,ra:.7,wa:.5,det:c=>{trait(c,'M-8 -38 C6 -40 16 -26 14 -4 C13 2 10 6 7 9',P[0],1.7,.7)}})};
/* visage : trois quarts, yeux clos, éclairé d'en bas par la bougie */
const visage=(c,k,rt)=>{const P=CH[k%3];vol(c,'M4 4 C8 -2 8 -16 5 -24 C-1 -31 -13 -31 -17 -24 C-18 -21 -17 -18 -18 -16 C-20 -13 -22 -11 -21 -9 C-20 -8 -19 -8 -18 -7 C-18 -3 -17 2 -12 4 C-7 6 0 8 4 4Z',P,{s:8,l:5,r:0,wa:.9,w:1.4,det:c=>{plein(c,'M8 -34 H-22 V-22 C-12 -25 -2 -24 2 -14 C4 -6 3 2 2 8 H10Z',P[0],.72);trait(c,'M-15 -2 C-12 -1 -10 -1 -8 -2',P[0],1.1,.8)}});
  if(!rt){trait(c,'M-17 -16 C-15 -14 -13 -14 -11 -16','#2c180c',1.3);trait(c,'M-7 -16.5 C-5 -14 -1 -14 1 -17','#2c180c',1.5);trait(c,'M-18 -20 C-15 -22 -12 -21 -11 -20','#3a2415',1.6,.9);trait(c,'M-7 -21 C-4 -23 0 -22 2 -20','#3a2415',1.7,.9)}
  else plein(c,'M-8 -18 C-4 -21 2 -20 3 -16 C1 -13 -5 -12 -8 -18Z M-18 -18 C-15 -20 -12 -18 -12 -15 C-14 -13 -17 -13 -18 -18Z','#060302')};
const TC=[(c)=>cap(c,DRAP.olive),
  c=>{const P=DRAP.lin;vol(c,'M-18 -24 C-15 -40 8 -44 17 -30 C24 -18 21 -2 12 6 C6 12 -3 13 -9 10 C-6 6 0 4 3 -4 C5 -14 0 -23 -8 -24 C-12 -24 -15 -22 -18 -24Z',P,{s:7,l:3.4,r:1.6,ra:.7,wa:.5,det:c=>{trait(c,'M-10 -34 C4 -36 14 -22 12 -6 C10 2 4 7 -1 9',P[0],1.5,.6);trait(c,'M-17 -26 C-6 -32 6 -28 9 -14',DRAP.rouille[2],2.2,.85)}})},
  /* chapeau de feutre : calotte enfoncée sur le front, bord qui fait le tour de la tête, dessous dans l'ombre */
  c=>{c.translate(0,-3.5);c.scale(.89,.9);const P=['#17120d','#2c2319','#473a29','#6b5940'];plein(c,'M-33 -19 C-24 -25 18 -26 32 -15 C22 -14 8 -17 -6 -17 C-18 -17 -26 -17 -33 -19Z','#100a06');
    vol(c,'M-18 -24 C-20 -38 -12 -47 -3 -47 C1 -44 5 -48 10 -46 C18 -42 21 -33 20 -22 C8 -18 -8 -19 -18 -24Z',P,{s:7,l:3.2,r:1.5,ra:.7,wa:.6,det:c=>{trait(c,'M-2 -46 C1 -41 2 -37 0 -33',P[0],1.6,.8);trait(c,'M-19 -26 C-6 -22 10 -22 21 -25',DRAP.rouille[2],3.4,.95);trait(c,'M-19 -23.6 C-6 -19.6 10 -19.6 21 -22.6',DRAP.rouille[0],1.1,.8)}});
    vol(c,'M-34 -19 C-29 -24 -24 -26 -18 -26 C-8 -21 10 -21 20 -25 C27 -24 32 -20 34 -14 C24 -18 12 -19 0 -19 C-12 -19 -24 -18 -34 -19Z',P,{s:4,l:2,r:1.4,ra:.75,wa:.7,det:c=>trait(c,'M-30 -20 C-14 -20 14 -21 30 -17',P[0],.9,.6)})}];
/* cheveux sous le chapeau : des mèches qui finissent en pointe sur le col, l'ombre du bord sur le front */
const chev=c=>{const P=['#140c07','#241810','#3d2919','#5d4129'];vol(c,'M0 -25 C10 -25 14 -14 13 -4 C13 2 15 6 17 10 C12 10 9 9 7 7 C7 10 6 12 4 14 C2 11 1 8 1 5 C-1 6 -2 6 -4 6 C0 0 3 -12 0 -25Z',P,{s:4,l:2,r:1.1,ra:.5,det:c=>{trait(c,'M4 -22 C8 -12 6 -2 4 9',P[0],1.1,.7);trait(c,'M8 -20 C11 -10 10 0 12 8',P[0],1.1,.7)}});plein(c,'M-20 -21 C-8 -20 8 -20 14 -18 L13 -13 C4 -17 -10 -16 -20 -16Z','#0d0704',.5)};
/* le couvre-chef seul (repère : la nuque) : le même objet sur le villageois, sur l'égaré qui naît de lui, puis au sol */
const coiffe=(k,drap)=>pose('vh'+(k%3)+(drap||''),[-40,-56,84,80],c=>{if(drap&&k%3===0)cap(c,DRAP[drap]);else TC[k%3](c)});EG.coiffe=coiffe;
const barbe=c=>pose('vba',[-26,-20,36,34],c=>vol(c,'M-18 -5 C-12 -1 -4 -3 1 -9 C3 0 0 9 -7 13 C-14 12 -18 3 -18 -5Z',['#2a1d12','#4d3826','#7c5f43','#a98660'],{s:4,l:2.4,r:0,wa:.8}));
const jambe=prof([[0,7,6.5],[.5,5.4,5],[1,4.6,4.6]]),manche=prof([[0,3,3],[.14,6.6,6.4],[.5,6.6,6.4],[.86,6.4,7],[1,6.6,7.6]]);
const botte=c=>vol(c,'M-4 -13 C0 -15 4 -15 6 -13 L6.5 -5 C7 -2 7 0 6 1 L-14 1 C-16 -1 -14 -4 -10 -5 C-6 -6 -4 -9 -4 -13Z',CUIR,{s:5,l:2.4,r:1.2,ra:.6,det:c=>{trait(c,'M-14 -.6 H7','#0b0603',1.8);trait(c,'M-4 -9 L6 -8',CUIR[0],1.1,.8)}});
/* bougie : coupelle à anse, cire qui coule, mèche ; fl = taille de la flamme (0 : éteinte, un filet de fumée), pen = penché de la flamme aspirée [dx,dy] */
function bougie(c,x,y,t,fl,lit,k,pen,s){c.save();c.translate(x,y);s=s||1;c.scale(s,s);
  pose('vbg',[-14,-22,30,32],c=>{vol(c,'M-9 -1 C-5 3 6 3 10 -1 L8 2.6 C4 5 -4 5 -7 2.6Z',['#3a2610','#6b4a1c','#a87c34','#e0b860'],{s:4,l:2,r:.9,wa:.7});trait(c,'M9 0 C14 -1 14 4 8.6 3','#a87c34',1.5);vol(c,'M-3 0 L-3 -13 C-2 -14.6 2 -14.6 3 -13 L3 0 C1 1 -1 1 -3 0Z',['#7a6a4c','#b3a27e','#e6dabb','#fff6dc'],{s:2.4,l:1.2,r:0,wa:.8});trait(c,'M-2.6 -11 C-3.6 -8 -3.4 -6 -3.3 -4.4','#fff6dc',1.3);trait(c,'M0 -14 V-16.4','#2a1a0c',1)});
  if(fl>.02){const px=pen?pen[0]:0,py=pen?pen[1]:0,f=1+.1*Math.sin(t*11+k*2)+.05*Math.sin(t*23),h=(11+3.4*(lit||0))*fl*f,sx=Math.sin(t*3.1+k)*1.1;
    const o=c.globalAlpha;c.globalAlpha=o*Math.min(1,fl)*(.5+.25*(lit||0));const L=EG.halo();c.drawImage(L.e,-24,-42,48,48);c.globalAlpha=o;
    for(const [w,q,col]of[[3.6,1,'#e8791f'],[2.5,.76,'#ffb648'],[1.3,.5,'#fff3c4']]){const hh=h*q,ww=w*(.55+.45*fl),ex=sx*q+px*q,ey=-15-hh+py*q;c.fillStyle=col;c.beginPath();c.moveTo(ex,ey);c.quadraticCurveTo(ww*1.05+px*.25,-15-hh*.34,ww*.62,-14.6);c.quadraticCurveTo(0,-12.8,-ww*.62,-14.6);c.quadraticCurveTo(-ww*1.05+px*.25,-15-hh*.34,ex,ey);c.fill()}}
  else{c.strokeStyle='rgba(168,172,160,.4)';c.lineWidth=1.4;c.lineCap='round';c.beginPath();for(let i=0;i<=7;i++){const u=i/7,xx=Math.sin(t*2.2-u*5+k)*3.4*u,yy=-17-u*20;i?c.lineTo(xx,yy):c.moveTo(xx,yy)}c.stroke()}
  c.restore()}
EG.halo=()=>EG.cuit('halo',[-26,-26,52,52],c=>{const g=c.createRadialGradient(0,0,0,0,0,25);g.addColorStop(0,'rgba(255,206,116,.7)');g.addColorStop(.35,'rgba(255,190,96,.26)');g.addColorStop(1,'rgba(255,180,80,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,25,0,TA);c.fill()},1);
EG.haloS=()=>EG.cuit('haloS',[-26,-26,52,52],c=>{const g=c.createRadialGradient(0,0,0,0,0,25);g.addColorStop(0,'rgba(226,246,150,.62)');g.addColorStop(.4,'rgba(185,207,90,.22)');g.addColorStop(1,'rgba(185,207,90,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,25,0,TA);c.fill()},1);
/* cycle de marche : pied posé qui recule au rythme du sol, pied levé qui passe (deux pas égaux) */
const pied=(u,p)=>{u-=Math.floor(u);const D=.6;if(u<D)return[mix(-p,p,u/D),0,u<.1?.22*(1-u/.1):u>.46?-.42*sm((u-.46)/.14):0];const w=(u-D)/(1-D);return[mix(p,-p,sm(w)),5.5*Math.sin(Math.PI*w),mix(-.42,.22,sm(w))]};
const RV=new Map();
/* main humaine : celle du Veilleur (LB.mains), à sa peau et dans sa brume ; ou 0 refermée sous la coupelle, 1 ouverte ; f 1 : la main du fond */
const TM=new Set(),demi=(a,b)=>'#'+[1,3,5].map(i=>((parseInt(a.substr(i,2),16)+parseInt(b.substr(i,2),16))>>1).toString(16).padStart(2,'0')).join('');
function tonH(P,f){const n=f?1:2,ton='c3'+mx(P[n]);if(!TM.has(ton)){TM.add(ton);LB.mains.ton(ton,{bord:mx(demi(P[0],P[1])),ombre:mx(P[1]),peau:mx(P[n]),jour:mx(P[f?2:3])})}return ton}
function mainH(c,h,an,z,P,ou,f){const ton=tonH(P,f);
  const u=[Math.cos(an),Math.sin(an)],k=z/8.6*.82;c.save();c.translate(h[0],h[1]);c.scale(k,k);LB.mains.libre(c,[u[0]*3,u[1]*3],u,.62-.5*ou,{ton,mir:u[0]<0,loin:f});c.restore()}
/* la lumière de la bougie dans la nuit des rages : posée sur le visage et le devant du manteau, elle vient d'en bas à gauche, là où est la flamme */
const FACE='M4 4 C8 -2 8 -16 5 -24 C-1 -31 -13 -31 -17 -24 C-18 -21 -17 -18 -18 -16 C-20 -13 -22 -11 -21 -9 C-20 -8 -19 -8 -18 -7 C-18 -3 -17 2 -12 4 C-7 6 0 8 4 4Z',BUSTE='M-9 -40 C-16 -36 -18 -26 -16 -16 C-15 -9 -15 -4 -15 4 C-6 7 8 7 16 4 C16 -8 19 -18 18 -28 C17 -38 6 -44 -9 -40Z';
const chaud=(d,x,y,r,k)=>c=>{c.save();c.clip(new Path2D(d));const g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,'rgba(255,214,132,'+.95*k+')');g.addColorStop(.42,'rgba(255,178,84,'+.6*k+')');g.addColorStop(.78,'rgba(226,120,44,'+.2*k+')');g.addColorStop(1,'rgba(200,90,30,0)');c.fillStyle=g;c.fillRect(-60,-60,120,120);c.restore()};
/* ---- étendu sur la mousse ---- dessiné couché, jamais sa figure debout tournée à plat. Repère du villageois : les pieds vers 10, la tête vers 105, le sol en 0. Il dort sur le dos, le manteau étalé, les pieds tombés vers le dehors, une main sur le ventre ; son chapeau a roulé */
const dort=(c,k,H,P,drap,SK,br)=>{const Q=DRAP[H.cape],b=1+.03*br,pz=(n,bb,f)=>pose('vz'+n,bb,f);c.fillStyle='rgba(0,0,0,.34)';c.beginPath();c.ellipse(56,2.6,56,4.4,0,0,7);c.fill();
  for(const [x,y,r,q,f] of [[17,-9,1.62,1,1],[13,-3.6,1.4,.84,0]]){c.save();c.translate(x,y);c.rotate(r);c.scale(q,1);pose(f?'vb2':'vb',[-22,-20,36,26],botte);c.restore()}
  /* le manteau : posé sur les jambes, un creux entre elles, il s'étale du côté proche */
  pz('r'+drap,[8,-28,50,40],c=>vol(c,'M20 -14 C29 -17 39 -19 52 -20 L52 4 C41 7 28 7.500 17 5.500 C14.500 4 18 2 16 -.5 C19 -3 15.500 -5 18.500 -7.500 C17 -10 18 -13 20 -14Z',P,{s:8,l:3.4,r:1.5,ra:.65,wa:.55,det:c=>{plein(c,'M17 -4 C28 -8 40 -8 52 -8 C41 -5 28 -4 17 -1.500Z',P[0],.5);for(const d of ['M19 -11 C30 -14 40 -15 51 -15','M18 1.500 C29 0 40 -1 51 -1','M20 4.600 C31 4.500 41 3.600 51 3'])trait(c,d,P[0],1.3,.6)}}));
  c.save();c.translate(0,3);c.scale(1,b);c.translate(0,-3);
  /* l'avant-bras du fond, la main sur le ventre */membre(c,ligne([76,-17],[66,-22],[57,-22],.3),manche,P,{f:1,r:.8});mainH(c,[57,-22.500],Math.PI-.15,8,SK,0,1);
  pz('b'+drap,[40,-30,50,40],c=>vol(c,'M48 -20 C56 -25 69 -25.500 79 -21 C85 -14 85 -4 81 2.500 C70 5.500 57 5.500 48 4 C45 -4 45 -13 48 -20Z',P,{s:9,l:3.6,r:1.5,ra:.65,wa:.55,det:c=>{trait(c,'M58 -23 C61 -12 60 -3 63 5',P[0],1.6,.6);trait(c,'M69 -24 C71 -14 70 -5 74 4',P[0],1.6,.6)}}));
  pz('c',[42,-26,20,34],c=>{vol(c,'M47.500 -20.500 L53 -22 C56 -13 56 -4 53 4.600 L47.500 4.400 C50.500 -4 50.500 -13 47.500 -20.500Z',CUIR,{s:5,l:2.6,r:.9});vol(c,'M50 -4 C56 -5.500 60 -3 59 2 C58 6.500 51 6.500 49 3 C48 0 48 -3 50 -4Z',CUIR,{s:3,l:2,r:1})});
  /* le bras proche : le coude dans la mousse */{const e=[66,-1],h=[59,-15];membre(c,ligne([80,-9],e,h,.34),manche,P,{r:1.3});mainH(c,h,Math.PI+.3,8.4,SK,0,1)}
  pz('p'+H.cape,[58,-34,46,46],c=>vol(c,'M69 -22 C76 -28 86 -27 92 -21 C98 -13 99 -3 95 3.600 C87 7 76 7 70 3.500 C75 -4 75 -14 69 -22Z',Q,{s:9,l:3.4,r:1.6,ra:.7,wa:.6,det:c=>{trait(c,'M79 -26 C84 -16 83 -6 79 5',Q[0],1.6,.6);trait(c,'M88 -24 C92 -14 91 -4 88 5',Q[0],1.5,.6)}}));c.restore();
  /* la tête, au creux de la mousse, un peu tournée vers nous */
  c.save();c.translate(91,-11.500);c.rotate(1.44);c.scale(.96,.96);
  if(k%3===2){pose('vfz',[-30,-40,50,56],c=>visage(c,k,0));pz('h',[-26,-46,56,70],c=>{const h=['#140c07','#241810','#3d2919','#5d4129'];vol(c,'M-16 -23 C-18 -33 -4 -40 7 -35 C16 -32 18 -22 17 -12 C19 -4 17 2 18 8 C13 6 11 2 10 -3 C8 2 6 4 4 6 C5 -2 3 -10 1 -15 C-4 -21 -10 -23 -16 -23Z',h,{s:5,l:2.4,r:1.1,ra:.5,det:c=>{trait(c,'M-10 -30 C2 -34 11 -26 12 -8',h[0],1.2,.7);trait(c,'M-6 -26 C4 -26 8 -16 7 -2',h[0],1.1,.7)}})})}
  else{pose('vd'+(k%3),[-24,-44,44,60],c=>k%3?plein(c,'M-13 -30 C-2 -33 11 -24 11 -10 C11 0 4 8 -6 8Z','#1c130c'):capD(c,DRAP.olive));pose('vf'+(k%3),[-30,-40,50,56],c=>visage(c,k,0));if(H.barbe)barbe(c);c.save();c.scale(.9,1);coiffe(k);c.restore()}c.restore();
  if(k%3===2){c.fillStyle='rgba(0,0,0,.34)';c.beginPath();c.ellipse(146,2.5,27,3.6,0,0,7);c.fill();c.save();c.translate(146,18.500);c.rotate(.07);coiffe(2);c.restore()}};
/* o : comme villageois() (ph, lit, lie, fall, roots, out, grab, noCandle, still, a) + drap, fl (flamme 0 à 1), pen, id */
function racV(c,rt,t){for(let i=0;i<4;i++){const g=cl(rt*1.5-i*.16);if(g<=0)continue;c.save();c.rotate(-.05+i*.36-.5+Math.sin(t*26+i*2)*.02*rt);c.scale(g,g*(.9+.1*rt));pose('vr'+i,[-24,-96,70,110],c=>{const p=new Path2D(),L=cr([[0,4],[6,-24],[2+i*3,-52],[12+i*2,-78-(i%2)*8]],7);rubanP(p,L,12,1.2,.06);rubanP(p,cr([L[11],[L[11][0]+12,L[11][1]-10],[L[11][0]+17,L[11][1]-26]],5),6.5,1);rubanP(p,cr([L[14],[L[14][0]-9,L[14][1]-9],[L[14][0]-10,L[14][1]-20]],5),5,1);vol(c,p,BOIS,{s:3.4,l:1.8,r:1.5,ra:.8});c.strokeStyle='#b9cf5a';c.globalAlpha=.8;c.lineWidth=1.1;c.beginPath();L.forEach((q,j)=>j?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()});c.restore()}}VI_RAC=racV;
function villageois2(c,px,py,s,t,o){o=o||{};const k=o.k||0,H=HAB[((k%3)+3)%3],P=DRAP[o.drap||H.drap],SK=CH[k%3],rt=o.roots||0,gb=o.grab||0,lit=o.lit||0,lie=o.lie||0,fall=o.fall||0,still=o.still?1:0,m=c.getTransform(),X0=X;X=c;
  EG.ctx(c,Math.min(LB.lowMem?1.6:2.6,Math.ceil(Math.hypot(m.a,m.b)*1.3*2)/2));const HZ0=HZ;HZ=Math.round(HZ*16)/16;   /* brume par paliers : ses pièces se cuisent par brume, une valeur qui glisse (sortie de la masse, phase II) en cuirait à chaque image */
  c.save();if(o.a!=null)c.globalAlpha*=o.a;c.translate(px,py);c.scale(s,s);
  const l=sm(lie),fa=sm(fall),lz=fa?0:sm((l-.8)/.17),ga=c.globalAlpha;
  /* sa bougie : couché, il l'a posée droite à ses pieds ; il la reprend en se levant */const bs=o.noCandle||gb>=.3||fall?0:l,sol=()=>{if(bs>.02){const h=mix(-26,-16,l),v=mix(-48,1.5,l*l);bougie(c,h,v,t,o.fl!=null?o.fl:o.out?0:1,lit,k)}},fini=()=>{sol();c.restore();HZ=HZ0;X=X0};
  if(lz>=1){dort(c,((k%3)+3)%3,H,P,o.drap||H.drap,SK,.5+.5*Math.sin(t*1.7+k*1.3));fini();return{b:[px-16*s,py-13.5*s]}}
  c.save();c.fillStyle='rgba(0,0,0,.36)';c.beginPath();c.ellipse(2+l*46-fa*42,1.5,23+(l+fa)*32,4.6,0,0,7);c.fill();
  /* couché : il plie les genoux, s'assoit puis s'étend ; tombé : il bascule en avant sur ses mains */
  if(l>0){{const q=sm((l-.55)/.4);c.translate(8*l-7*q,-11*l+4.5*q)}c.rotate(1.5*l*l*(3-2*l))}if(fa>0){c.translate(-6*fa,-9*fa);c.rotate(-1.42*fa*fa)}
  const u=(o.ph==null?t*5:o.ph)/TA,W=(1-still)*(1-l),A=pied(u,13),B=pied(u+.5,13),pli=Math.sin(Math.PI*l)*13+Math.sin(Math.PI*fa)*8+(o.crouch||0)*9,
    sa=o.saut||0,f1=[-3+A[0]*W+17*sa,-A[1]*W-5*sa],f2=[5+B[0]*W+27*sa,-2-B[1]*W-13*sa],br=Math.sin(t*(l>.8?1.7:2.4)+k*1.3),hy=-42+pli-1.4*W*Math.abs(Math.cos(u*TA)),hx=1+Math.sin(u*TA)*.8*W,lean=(.07+.05*W+gb*.3-rt*.02+.2*sa)*(1-l)+fa*.25+(o.lp||0);
  /* ressort du manteau */
  const id=o.id==null?'v'+k:o.id;let R=RV.get(id);if(!R||t<R.t||t-R.t>.4){R={t,x:px,a:0,v:0};if(!LB.prep.actif()){if(RV.size>60)RV.clear();RV.set(id,R)}}{const dt=t-R.t;if(dt>0){const vx=(px-R.x)/dt;R.x=px;R.t=t;const n=Math.ceil(dt/.017),h=dt/n;for(let i=0;i<n;i++){R.v+=(-R.a*70-R.v*8-cl(vx,-260,260)*2.4)*h;R.a+=R.v*h}R.a=cl(R.a,-12,12)}}
  const vent=R.a*(1-l)+Math.sin(u*TA*2)*1.4*W+13*sa;
  /* jambes et bottes */
  for(const [f,j,F]of[[f2,[hx+5,hy],B],[f1,[hx-4,hy],A]]){const a=[f[0],f[1]-10],g=plie(j,a,18,18,1);membre(c,ligne(j,g,a,.3),jambe,CUIR,{f:f===f2,r:.8});c.save();c.translate(f[0],f[1]);c.rotate(F[2]*W+.75*sa);pose(f===f2?'vb2':'vb',[-22,-20,36,26],botte);c.restore()}
  /* racines de l'égaré caché : elles percent le manteau */
  const an=-lean,Lc=p=>{const C=Math.cos(an),Q=Math.sin(an);return[hx+p[0]*C-p[1]*Q,hy+p[0]*Q+p[1]*C]};if(rt>0){c.save();if(o.lp!=null){const q=Lc([8,-22]);c.translate(q[0],q[1]);c.rotate(an)}else c.translate(hx+7,hy-22);racV(c,rt,t);c.restore()}
  
  /* bras du fond */
  const cr2=l*(1-gb),mP=(z,x,y)=>z?[mix(x,z[0],z[2]),mix(y,z[1],z[2])]:[x,y],hb=Lc(mP(o.mN,mix(mix(-23,-42,gb),-8,cr2),mix(mix(-9,-30,gb),-17,cr2)+br*.5)),sf=Lc([7,-32]),sn=Lc([-3,-32]);
  {/* une seule main porte le bougeoir : l'autre reste contre lui, derrière le manteau, et n'en sort que pour saisir */const po=o.noCandle||fall?0:(1-gb)*(1-l),h=Lc(mP(o.mF,mix(mix(-19,-39,gb)+13*po,-6,cr2),mix(mix(-6,-38,gb)-6*po,-14,cr2)+br*.5)),e=plie(sf,h,17,17,-1);membre(c,ligne(sf,e,h,.34),manche,P,{f:1,r:.8});if(rt>.3)main(c,h,Math.PI+.2-gb*.2,16,EG.PEAU[1],.2+.6*gb,.65*(1-gb),1,t+k);else mainH(c,h,Math.PI+.2,8,SK,gb,1)}
  /* robe : longue, elle suit le pas */
  jupe(c,{k:k%3,A:Lc([-14,1]),B:Lc([15,1]),y:-8+pli*.4,x0:Math.min(-17,f1[0]-9)-W*1,x1:Math.max(20,f2[0]+11),n:8,sx:vent,v:Math.abs(R.v)*.006,P,dech:2.6},t);
  c.save();c.translate(hx,hy);c.rotate(an);
  pose('vt'+(o.drap||H.drap),[-32,-50,64,66],c=>{vol(c,'M-9 -40 C-16 -36 -18 -26 -16 -16 C-15 -9 -15 -4 -15 4 C-6 7 8 7 16 4 C16 -8 19 -18 18 -28 C17 -38 6 -44 -9 -40Z',P,{s:9,l:3.6,r:1.5,ra:.65,wa:.55,det:c=>{trait(c,'M0 -38 C3 -24 0 -10 2 5',P[0],1.8,.6);trait(c,'M-9 -36 C-6 -22 -9 -10 -8 5',P[1],2,.8)}});
    vol(c,'M-16 -3 C-6 0 8 0 17 -4 L17 1 C8 5 -6 5 -16 2Z',CUIR,{s:6,l:3,r:.9});vol(c,'M5 -1 C11 -2 14 1 13 8 C12 14 5 14 3 9 C2 5 2 0 5 -1Z',CUIR,{s:3,l:2,r:1});trait(c,'M4 4 C7 6 10 6 13 4',CUIR[0],1.1,.8)});
  pose('vc'+H.cape,[-34,-58,70,50],c=>{const Q=DRAP[H.cape];vol(c,'M-12 -46 C-19 -40 -21 -30 -17 -23 C-10 -20 -4 -22 1 -19 C8 -22 14 -20 21 -23 C24 -34 19 -46 8 -49 C1 -50 -7 -49 -12 -46Z',Q,{s:9,l:3.4,r:1.6,ra:.7,wa:.6,det:c=>{trait(c,'M0 -48 C2 -38 0 -30 1 -20',Q[0],1.7,.6);trait(c,'M10 -47 C14 -38 13 -30 13 -22',Q[0],1.5,.6)}})});
  if(o.nuit>.02){c.save();c.globalCompositeOperation='soft-light';c.globalAlpha*=Math.min(1,o.nuit);pose('vtL',[-32,-50,64,66],chaud(BUSTE,-22,-16,38,1));c.restore();c.save();c.globalAlpha*=.42*o.nuit;pose('vtL',[-32,-50,64,66],chaud(BUSTE,-22,-16,38,1));c.restore()}
  /* tête */
  c.save();c.translate(-1+gb*-3,-45+br*.4);c.rotate(-.16+(o.tt||0)-gb*.1+.03*Math.sin(t*1.3+k)+.25*l);
  pose('vd'+(k%3)+(o.drap||''),[-24,-44,44,60],c=>k%3===1?plein(c,'M-13 -30 C-2 -33 11 -24 11 -10 C11 0 4 8 -6 8Z','#1c130c'):k%3?0:capD(c,o.drap?P:DRAP.olive));pose('vf'+(k%3)+(rt>.3?'r':''),[-30,-40,50,56],c=>visage(c,k,rt>.3));
  if(o.nuit>.02&&rt<.3){c.save();c.globalAlpha*=.62*o.nuit*(1+.08*Math.sin(t*11+k*2));pose('vfL',[-30,-40,50,56],chaud(FACE,-22,6,34,1));c.restore()}
  if(H.barbe&&rt<.3)barbe(c);
  if(k%3===2)pose('vk',[-30,-40,60,64],chev);if(o.hM)o.hM.m=c.getTransform();else coiffe(k,o.drap)
  if(o.seve>.3){const L=EG.haloS(),g=c.globalAlpha;c.globalAlpha=g*.75*o.seve;c.drawImage(L.e,-46,-54,76,76);c.globalAlpha=g}
  if(rt>.3){EG.oeil(-2.6,-16.4,3.6,2.3,rt,0,1);EG.oeil(-15,-16.4,2,1.8,rt,0,1)}
  c.restore();c.restore();
  /* bras de devant, main sous la coupelle ; les deux mains se tendent pour saisir */
  const porte=!o.noCandle&&bs<=.02&&gb<.3&&!fall&&rt<=.3,pq=part=>{c.save();c.translate(hb[0]-3,hb[1]+.6);c.scale(.82,.82);LB.mains.porte(c,[0,0],[-1,.1],{ton:tonH(SK),mir:1,part});c.restore()};if(porte)pq(1);
  const e=plie(sn,hb,18,17.5,-1);membre(c,ligne(sn,e,hb,.34),manche,P,{r:1.3});if(rt>.3)main(c,[hb[0]-1,hb[1]],Math.PI-.25+gb*.1,19,EG.PEAU[1],.45+.5*gb,.5*(1-gb),0,t+k);else if(!porte)mainH(c,[hb[0]-1,hb[1]],Math.PI-.15+gb*.1+.9*cr2,8.6,SK,gb,0);
  const bg=[hb[0]-3,hb[1]-3];
  if(bs<=.02&&!o.noCandle&&gb<.3&&!fall)bougie(c,bg[0],bg[1],t,o.fl!=null?o.fl:o.out?0:1,lit,k,o.pen);
  if(porte)pq(2);
  c.restore();if(lz>0){c.globalAlpha=ga*lz;dort(c,((k%3)+3)%3,H,P,o.drap||H.drap,SK,.5);c.globalAlpha=ga}
  fini();
  return{b:[px+s*bg[0],py+s*(bg[1]-15)]}}
return{villageois:villageois2,bougie}})();
const villageois=VI.villageois;
