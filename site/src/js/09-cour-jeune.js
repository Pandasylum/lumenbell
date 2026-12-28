/* ---------- le Veilleur novice (cour d'entraînement ; docs/planches/entrainement.html) ----------
   Même squelette, mêmes poses, mêmes temps que le Veilleur (shared/js/20-watcher.js, option jeune:1) : seules les pièces dessinées changent.
   Plus petit, la tête plus grosse pour son corps, une capuche trop grande, une cape courte ; ni acier, ni laiton, ni emblème. Bandes de lin, ceinture de corde, bâton de noisetier.
   NOVICE.plisse : ses yeux se plissent sous un coup (0 à 1) ; NOVICE.main(c, main, sens) : ce qu'il tient dans sa main libre, ou null. */
const NOVICE={plisse:0,main:null};
LB.JEUNE=({KP,Pd,pc,tr,lin,grad,ez,nr,mixA,rgbOf,still,W,PI,clk})=>{const LIN='#d3ba95',LINS='#94735c',LINC='#ead7b4';   /* le lin des bords est peint dans le drap : sous les ombres et les plis, en pointe aux deux bouts */
  function teteJ(c,rim,cl,fl){c.scale(1.13,1.13);
    /* capuche trop grande : elle plisse derrière et sa pointe retombe */
    const ho=Pd('M-15 7C-21 -4 -22.4 -20 -17.4 -30C-21 -29.6 -25.4 -26.6 -29 -20.6C-30.6 -29 -26 -38 -16.4 -40.6C-10 -45.6 2 -47.4 10 -45C17 -43.6 21.6 -39.4 22 -33.4C23.6 -21 21.4 -7 15 3C7 9.6 -7 11 -15 7Z');
    c.fillStyle='#2b3986';c.fill(ho);c.save();c.clip(ho);
    c.fillStyle='#41549f';c.fill(Pd('M-14 9C-20 -6 -20 -26 -9 -38C0 -47 14 -47 23 -38C12 -41 4 -38 0 -31C-5 -20 -4 -4 2 8Z'));
    c.fillStyle='rgba(150,170,250,.42)';c.fill(Pd('M-16 -4C-20 -22 -14 -36 -3 -42.6C6 -47 16 -46 21 -40C11 -42.6 2 -39.6 -4 -31C-9 -22 -10 -12 -8.6 0Z'));
    c.fillStyle='rgba(8,10,42,.34)';c.fill(Pd('M-31 -20C-26 -28 -21 -31 -16.6 -31C-19 -24 -19.6 -14 -17.4 -4L-24 -4Z'));
    /* bord de lin, sous le creux qui le recouvre */
    c.fillStyle=grad(c,'linT',()=>lin(c,21,-38,0,4,[[0,LINC],[.4,LIN],[1,LINS]]));c.fill(Pd('M.8 -36.6C8 -41.8 17.4 -41.4 21.4 -35.8L20.4 -34C23 -24 21.4 -8 15 1.4C7 6.4 -2.4 2.4 -4 -8C-6 -19.4 -4.8 -30.4 .8 -36.6Z'));
    c.lineCap='round';c.strokeStyle='rgba(8,10,42,.5)';c.lineWidth=2.4;c.stroke(Pd('M-16 -38C-14 -28 -13.6 -12 -9 5M-1 -42C-8 -32 -9 -18 -5 -4'));c.strokeStyle='rgba(168,186,255,.5)';c.lineWidth=1;c.stroke(Pd('M-17.6 -38C-15.6 -28 -15.2 -12 -10.6 5M-2.4 -42C-9.6 -32 -10.6 -18 -6.6 -4'));
    /* une pièce cousue */
    c.fillStyle='#5b6fc0';c.fill(Pd('M-13.6 -17L-6.4 -19L-5 -11.4L-12 -9.6Z'));c.setLineDash([1.7,1.7]);c.strokeStyle=LIN;c.lineWidth=.9;c.stroke(Pd('M-13.6 -17L-6.4 -19L-5 -11.4L-12 -9.6Z'));c.setLineDash([]);c.restore();
    /* dedans : la nuit, un heaume uni sans gravure, un peu grand, et la même fente allumée */
    c.fillStyle=KP.nuit;c.fill(Pd('M2 -34.6C8.6 -39.4 17 -39 20.4 -34.6C23 -24 21.4 -8 15 1.4C7 4.4 -.4 0 -1.8 -8.6C-3.8 -19 -2.4 -29.6 2 -34.6Z'));
    const hm=Pd('M4.8 -30.4C10 -34 16.6 -33.6 19.4 -30.2C21.6 -21 20 -9 14.2 -.8C8.4 .4 3.2 -2.8 2 -9.4C.4 -18 1.2 -26.4 4.8 -30.4Z');c.fillStyle=grad(c,'heaumeJ',()=>lin(c,1,-30,19,-6,[[0,'#1b2150'],[.55,'#37427c'],[1,'#56659e']]));c.fill(hm);
    c.save();c.clip(hm);c.fillStyle='rgba(6,7,28,.5)';c.fill(Pd('M-1 -16L6 -16C6 -8 8 -3 11 1L-1 3Z'));c.fillStyle='rgba(150,168,232,.55)';c.fill(Pd('M12 -35L23 -32C23 -28 22.6 -26 22 -24.6L14.6 -26Z'));
    c.globalAlpha*=.75+.25*fl;c.fillStyle=grad(c,'lueurJ',()=>{const g=c.createRadialGradient(12,-16,1,12,-15,16);g.addColorStop(0,'rgba(255,212,120,.7)');g.addColorStop(.5,'rgba(255,186,96,.24)');g.addColorStop(1,'rgba(255,170,80,0)');return g});c.fillRect(-4,-36,30,40);c.restore();
    const ou=NOVICE.plisse||0;c.save();if(ou>.01){c.translate(12,-17.6+1.500*ou);c.rotate(.1*ou);c.scale(1-.12*ou,1-.8*ou);c.translate(-12,17.6)}
    const f0=Pd('M2.6 -21.6Q12 -23 21.4 -20.2L20.6 -13.6L15.8 -13.8L14.8 -4.6L11.4 -4.6L10.6 -14.2L3.4 -14.8Z');c.fillStyle='#f6b64e';c.fill(f0);c.fillStyle='#fff4c6';c.fill(Pd('M4.2 -20Q12 -21.2 20.2 -18.8L19.6 -15.2L14.4 -15.4L13.5 -6.2L12.6 -6.2L11.8 -15.8L4.8 -16.4Z'));if(cl>.01){c.save();c.globalAlpha*=cl;c.fillStyle='#fffef0';c.fill(f0);c.restore()}c.restore();
    c.fillStyle='rgba(255,222,150,'+(.5+.5*rim)+')';c.fill(Pd('M3 -45.8Q15.8 -46 22 -35.8Q14.4 -43.8 3 -45.8Z'));tr(c,'M-17.4 -8C-19.4 -18 -19.4 -26 -16.4 -31.4M-28.6 -22.4C-29.6 -31 -24 -38.6 -15 -40.6C-10 -44.6 -4 -46.4 2 -46.4','rgba(184,200,255,.85)',1.3)}
  /* bâton de noisetier : écorce, nœuds, une fourche où pend une petite lanterne ; deux vraies feuilles */
  /* petite lanterne de novice : bois et corde, la même que celles pendues sous la grange. Elle ne porte qu'une part du Lumen :
     petite flamme au fond, verre sombre, halo court ; elle grandit un peu quand il s'en sert */
  function lantJ(c,x,y,g,col,an,lamp){
    const q=Math.max(0,Math.min(1,g)),lp=lamp==null?1:Math.max(0,Math.min(1,lamp)),A=rgbOf(col||W.lantern.idle),t=still()?0:clk(),rg=(r,s)=>c.createRadialGradient(0,4,r,0,3,s),al=(a,v)=>'rgba('+a.map(Math.round).join(',')+','+v+')';
    c.save();c.translate(x,y);c.rotate(an);
    if(lp>0){const R=24+30*q,h=rg(1,R);h.addColorStop(0,al(mixA(A,[255,214,150],.5),(.3+.24*q)*lp));h.addColorStop(.4,al(mixA(A,[255,190,110],.5),(.09+.14*q)*lp));h.addColorStop(1,'rgba(255,190,100,0)');c.fillStyle=h;c.beginPath();c.arc(0,3,R,0,6.283);c.fill()}
    /* corde, nouée à la branche */
    tr(c,'M-.6 -28.6Q1.4 -23 0 -17.4','#6b5140',1.9);tr(c,'M-.6 -28.6Q1.4 -23 0 -17.4',LIN,1.1);c.strokeStyle=LIN;c.lineWidth=1.3;c.beginPath();c.moveTo(-2.4,-27.4);c.lineTo(2.2,-29);c.moveTo(-2.2,-25.6);c.lineTo(2.4,-27.2);c.stroke();
    c.scale(.86,.86);c.strokeStyle='#8a5f40';c.lineWidth=1.8;c.beginPath();c.arc(0,-22,2.8,0,6.283);c.stroke();
    /* verre dépoli, sombre, éclairé d'en bas par la flamme */
    const v=rg(1,17),D=[58,34,40];v.addColorStop(0,al(mixA(D,mixA(A,[255,196,110],.6),(.72+.2*q)*lp),1));v.addColorStop(.5,al(mixA(D,mixA(A,[226,130,64],.7),(.42+.26*q)*lp),1));v.addColorStop(1,al(mixA(D,mixA(A,[150,70,50],.8),(.2+.2*q)*lp),1));c.fillStyle=v;c.fill(Pd('M-9 -10H9L7 11H-7Z'));
    if(lp>.05){const z=(.74+.28*q)*lp,w=Math.sin(t*9)*.9+Math.sin(t*15.7)*.4,h=1+.1*Math.sin(t*23),fl=(a,b,cc)=>{c.fillStyle=cc;c.beginPath();c.moveTo(w*b*z,10-19*h*b*z);c.bezierCurveTo(1.8*a*z,10-12*b*z,5*a*z,10-7*b*z,4*a*z,10-2*b*z);c.quadraticCurveTo(0,11.4,-4*a*z,10-2*b*z);c.bezierCurveTo(-5*a*z,10-6.4*b*z,-1.6*a*z,10-10*b*z,w*b*z,10-19*h*b*z);c.fill()};fl(1.1,1,al(mixA(A,[255,160,70],.5),.8));fl(.75,.72,al(mixA(A,[255,236,180],.7),1));fl(.38,.4,'#fffaf0')}
    /* bois : montants, toit de planches, socle */
    for(const [d,f] of[['M-9.6 -11H-6.6L-5 12H-7.6Z','#a87850'],['M6.6 -11H9.6L7.6 12H5Z','#5c3a30'],['M-3 -20H3L12.6 -10.4H-12.6Z','#94683f'],['M.8 -20H3L12.6 -10.4H4Z','#63422f'],['M-9.4 10.4H9.4L10.4 15H-10.4Z','#8a5f40'],['M3 10.4H9.4L10.4 15H4Z','#583a2c']]){c.fillStyle=f;c.fill(Pd(d))}
    tr(c,'M-12 -10.6H12','#e8c08a',1.1);tr(c,'M-9.2 10.6H8.8','rgba(232,192,138,.75)',.8);tr(c,'M-2.6 -19.6L-11 -11.4','rgba(232,192,138,.6)',.9);tr(c,'M-6.4 -14.6L-4.8 -18','rgba(50,24,22,.5)',.8);
    c.restore()}
  function hampeJ(c,sb,st,gl,col,sw,lamp){
    const a=Math.atan2(st[1]-sb[1],st[0]-sb[0]),L=Math.hypot(st[0]-sb[0],st[1]-sb[1]),lp=lamp==null?1:Math.min(1,lamp);c.save();c.translate(st[0],st[1]);c.rotate(a+PI/2);c.lineCap='round';c.lineJoin='round';
    /* bâton de novice : une branche fourchue, coupée court, sans crosse */
    const cr='M0 50C1 40 -5 34 -8.6 26C-13 16 -13.4 2 -11.6 -12L-9.6 -25',br='M-12.6 4C-12 -10 -6 -19 1.4 -24.4';
    c.fillStyle=grad(c,'boisJ',()=>lin(c,-3,0,3,0,[[0,'#3d2622'],[.45,'#8a5f40'],[.8,'#c0905f'],[1,'#7a4f36']]));c.beginPath();c.moveTo(-2.9,L-1);c.quadraticCurveTo(-1.4,L*.62,-2.7,L*.45);c.quadraticCurveTo(-1.6,70,-2.2,46);c.lineTo(2.2,46);c.quadraticCurveTo(3.2,72,2.3,L*.45);c.quadraticCurveTo(3.4,L*.6,2.7,L-1);c.quadraticCurveTo(0,L+1.6,-2.9,L-1);c.fill();
    c.strokeStyle='rgba(50,24,22,.6)';c.lineWidth=1;c.beginPath();for(const y of[60,L*.45,L-24]){c.moveTo(-2.6,y-2);c.quadraticCurveTo(0,y+1.4,2.6,y-1)}c.stroke();c.fillStyle='rgba(50,24,22,.7)';c.beginPath();c.ellipse(-.4,L-34,1.2,2,0,0,6.283);c.ellipse(.5,66,1.1,1.8,0,0,6.283);c.fill();
    /* prise : une bande de lin */
    const g0=L-46,g1=L-100;c.fillStyle=LIN;c.fillRect(-3.2,g1,6.4,g0-g1);c.fillStyle='rgba(120,86,66,.4)';c.fillRect(-3.2,g1,2.4,g0-g1);c.strokeStyle=LINS;c.lineWidth=1;c.beginPath();for(let y=g0-3;y>g1+3;y-=6){c.moveTo(-3.1,y);c.lineTo(3.1,y-4)}c.stroke();
    c.save();c.scale(-1+2*ez((Math.abs(nr(a+PI/2))-.55)/.6),1);tr(c,cr,'#3d2622',5.6);tr(c,br,'#3d2622',4.4);tr(c,cr,'#94683f',3.8);tr(c,br,'#94683f',2.8);
    c.fillStyle='#d9ac74';c.beginPath();c.ellipse(-9.5,-25.4,2.5,1.3,.14,0,6.283);c.fill();c.strokeStyle='#3d2622';c.lineWidth=.8;c.stroke();          /* le bout, coupé net */
    c.save();c.translate(.9,.5);tr(c,cr,'rgba(255,214,156,.4)',1);tr(c,br,'rgba(255,214,156,.55)',1);c.restore();
    c.strokeStyle=LIN;c.lineWidth=1.5;c.beginPath();for(const [x,y] of[[-13.8,1],[-13.4,4],[-13,7]]){c.moveTo(x-2.6,y+1);c.lineTo(x+4.6,y-1.6)}c.stroke();          /* la fourche a été liée */
    tr(c,'M-10.4 22Q-17 21 -20 14','#3d2622',3);tr(c,'M-10.4 22Q-17 21 -20 14','#94683f',1.7);const v=still()?0:Math.sin(clk()*3.1)*.6;
    for(const [d,f] of[['M-20 14Q-28 '+(12+v)+' -29 '+(3+v)+'Q-21 '+(4+v)+' -20 14Z','#7f8f4a'],['M-20 14Q-23 '+(23+v)+' -30 '+(23-v)+'Q-28 '+(15-v)+' -20 14Z','#5f7440']]){const p=new Path2D(d);c.fillStyle=f;c.fill(p);c.strokeStyle='rgba(40,46,30,.6)';c.lineWidth=.7;c.stroke(p)}c.restore();c.restore();
    const ti=nr(a+PI/2),k=.45+.55*ez((Math.abs(ti)-.4)/.6),an=ti*k+sw*1.3,H=[st[0]+Math.sin(ti)*24,st[1]-Math.cos(ti)*24],C=[H[0]-Math.sin(an)*27,H[1]+Math.cos(an)*27];
    lantJ(c,C[0],C[1],gl,col,an,lamp);return C}
  /* grand col de lin bleu, trop large : il tombe en plis sur les épaules */
  function mantJ(c,rim){pc(c,'M-22 -26C-24 -40 -11 -49 3 -49C15 -49.4 24.6 -42 25 -31C22.6 -25.4 18.6 -24.6 14.4 -26.6C9.6 -18.6 -1 -15.4 -9.6 -17.4C-17 -18.4 -21.4 -21 -22 -26Z','#3d50a8',['M-22 -27.2C-19 -22.2 -15 -20.2 -9 -19.2C-1 -17.4 8 -20.6 13.8 -28.6C18.6 -26.4 22.4 -27.4 25 -32.6C22.6 -29.4 18.6 -28.4 13.4 -30.6C8 -22.8 -1 -19.4 -8.6 -21C-15 -22 -19.4 -24 -22 -27.2Z',LIN,'M-23 -26C-23 -41 -10 -50 3 -50L5 -45C-7 -45 -15 -38 -16 -24Z','rgba(160,178,255,.4)','M12 -50L27 -49V-26L14 -27C16 -34 16 -43 12 -50Z','rgba(8,10,42,.36)','M-10 -16C-5 -25 -4 -33 -5 -41L1 -41C3 -31 1 -23 -3 -16Z','rgba(8,10,42,.32)']);
    tr(c,'M-15 -40Q-4 -31 12 -33M-19 -32Q-6 -23 9 -26','rgba(8,10,42,.42)',2.2);tr(c,'M-15 -41.6Q-4 -32.8 12 -34.8M-19 -33.6Q-6 -24.8 9 -27.8','rgba(176,192,255,.45)',1);
    c.fillStyle='rgba(255,222,150,'+(.35+.5*rim)+')';c.fill(Pd('M14 -47.6C22 -44.4 25.6 -38.6 25 -30.8C23.8 -38 20.6 -43.4 14 -47.6Z'))}
  /* ceinture de corde, nouée, ses deux bouts pendent */
  function cordeJ(c){tr(c,'M-13.4 -5.6Q2 -.6 16.2 -5.6',LINS,5);tr(c,'M-13.4 -6.2Q2 -1.2 16.2 -6.2',LIN,3.2);c.save();c.setLineDash([1.2,3]);tr(c,'M-13.4 -6.2Q2 -1.2 16.2 -6.2',LINS,3.2);c.restore();const v=still()?0:Math.sin(clk()*2.3)*1.2;for(const [x,y] of[[5,13],[10.6,9.6]]){const p=new Path2D('M8 -3Q'+(x+1)+' 4 '+(x+v)+' '+y);c.lineCap='round';c.strokeStyle=LINS;c.lineWidth=3;c.stroke(p);c.strokeStyle=LIN;c.lineWidth=1.8;c.stroke(p)}c.fillStyle=LINS;c.beginPath();c.ellipse(8,-3.4,4.2,3.4,.2,0,6.283);c.fill();c.fillStyle=LIN;c.beginPath();c.ellipse(7.8,-3.9,3.3,2.5,.2,0,6.283);c.fill()}
  /* haut de manche : de la toile, pas d'acier */
  function epJ(c,rim){pc(c,'M-9.6 4C-11 -6 -5 -10.6 1 -10.4C8 -10 10.6 -4 9.4 4C5 9 -5 9.6 -9.6 4Z','#4257b2',['M-10 2C-11 -7 -5 -11 1 -10.8C4 -10.6 6 -9.4 7.4 -7.6C0 -8.6 -5.4 -5.4 -6.4 4Z','rgba(176,192,255,.42)','M-9 5C-3 6 5 4 10 -2L11 10H-9Z','rgba(8,10,42,.34)','M-9.8 3.2C-5 7.4 5 7.2 9.6 2.4C5.4 9.6 -5.6 9.8 -9.8 3.2Z',grad(c,'linE',()=>lin(c,-9,0,9,0,[[0,LINC],[.5,LIN],[1,LINS]]))])}
  return{KP:{cape0:'#5c74d6',cape1:'#1d2766',capeL:'#8296ea',rob:'#3a4fa8',braie:'#2a2c50',laiton:'#d8bf94',laitonL:'#fff0cf',laitonS:'#8a6a50',cuir:'#6e4a36',cuirS:'#3a251f'},CL:[12.4,11.6,10],
    tete:teteJ,hampe:hampeJ,mant:mantJ,corde:cordeJ,ep:epJ,doublure:'#33449c',ourlet:[[0,LINC],[.5,LIN],[1,LINS]],jupe:'#cdb083',lin:LIN,linS:LINS,linL:'#8d7464',tours:[.4,.58,.76,.93],
    botte:'M-5.4 -.6L-6.2 3Q-7 6 -6 7.6L13.6 7.6Q15 3.4 8.6 1.6Q4.8 .6 4.6 -2.4Q0 .6 -5.4 -.6Z',get main(){return NOVICE.main}}};
