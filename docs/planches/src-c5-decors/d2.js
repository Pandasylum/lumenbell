/* Phase II, l'escalier. Le puits de la tour : l'escalier s'enroule le long du mur rond, le combat se tient sur un palier au bord du vide.
   Indices : marches creusées au milieu, mur éraflé très haut, corde de cloche coupée et nouée hors de portée. */
const S2=(()=>{const {T,TAU,cl,lp,rn,lg,poly,B,lisse,ligne,brise,depot,piece}=K5,D=D5,{W,H,GY,AI}=D,V=[470,300];let F=null,P=null,A=null;
/* mur rond : th angle (0 au fond), h hauteur (négatif vers le haut), k rayon (1 mur, moins : vers le vide) */
const pt=(th,h,k)=>{k=k||1;const Z=.92+1.3*Math.cos(th)*k;return[V[0]+980*Math.sin(th)*k/Z,V[1]+h/Z]};
const NM=17,TH=i=>-1.06+i*.1,HM=i=>206-i*31,FEN=[[-.62,-300,-90],[-.06,-520,-250],[.3,-330,-60]];
function fond(c){c.fillStyle='#0d0e14';c.fillRect(-AI,0,1300,H);const r=rn(3),dt=.082;
  const lum=(th,h)=>{let v=.25+.4*Math.exp(-Math.pow((th-.16)/.5,2))*Math.exp(-Math.pow((h+150)/420,2))+.2*cl((-h-330)/500);for(const [f,a,b] of FEN)v+=.2*Math.exp(-Math.pow((th-f)/.17,2))*Math.exp(-Math.pow((h-(a+b)/2)/190,2));return v-.2*cl((h-60)/280)};
  for(let j=0,h=-760;h<470;j++){const hh=38;for(let th=-1.36+(j%2)*dt*.5;th<1.36;){const w=dt*(.75+r()*.5),e=.0022,q=[pt(th+e,h+1.6),pt(th+w-e,h+1.6),pt(th+w-e,h+hh-1.6),pt(th+e,h+hh-1.6)],v=lum(th+w/2,h+hh/2)+(r()-.5)*.09;poly(c,q,T('pierre',v));brise(c,[q[0],q[1]],T('pierre',v+.2,.6),1);if(r()<.3){const u=.2+r()*.4;poly(c,[D.bil(q,u,.3),D.bil(q,u+.3,.25),D.bil(q,u+.25,.7),D.bil(q,u-.04,.6)],T('pierre',v+(r()<.5?.09:-.09),.6))}th+=w}h+=hh}
  B(c,null,[-AI,0,1300,H],260,T('pierre',.9,.1),7,-.3,52,5);B(c,null,[-AI,0,1300,H],220,T('pierre',0,.2),8,-.3,60,6);
  /* bandeaux de pierre */for(const h of [-560,-250]){const a=[],b=[];for(let i=0;i<=30;i++){const th=-1.34+i*2.68/30;a.push(pt(th,h,.985));b.push(pt(th,h+17,.985))}poly(c,[...a,...b.slice().reverse()],T('pierre',.5));brise(c,a,T('pierre',.86,.8),1.6);brise(c,b,T('pierre',.03),2.4)}
  /* fenêtres hautes : ébrasement, jour gris, croisée */
  for(const [f,a,b] of FEN){const w=.075,q=(u,v,k)=>pt(f+u*w,lp(a,b,v),k),O=[];O.push([-1,1]);for(let i=0;i<=14;i++){const e=Math.PI*i/14;O.push([-Math.cos(e)*Math.pow(Math.abs(Math.cos(e))+.001,-.06),.27-.27*Math.pow(Math.sin(e),.85)])}O.push([1,1]);const S=s=>O.map(([u,v])=>q(u*s,.5+(v-.5)*(1+(s-1)*.3)));poly(c,S(1.5),T('pierre',.05));poly(c,S(1.42),T('pierre',.56));brise(c,S(1.42),T('pierre',.92,.9),1.7);poly(c,S(1.08),T('pierre',.2));const G=S(.96);c.save();c.beginPath();G.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.clip();const ys=G.map(p=>p[1]);c.fillStyle=lg(c,0,Math.min(...ys),0,Math.max(...ys),[[0,'#e8ebec'],[.6,'#c3c8cb'],[1,'#94999d']]);c.fillRect(-AI,-50,1300,600);const xs=G.map(p=>p[0]);B(c,null,[Math.min(...xs),Math.min(...ys),60,200],12,'rgba(255,255,255,.5)',f*99|0,-.4,50,8);c.restore();brise(c,[q(0,0),q(0,1)],T('fer',.1),3.4);for(const v of [.3,.55,.8])brise(c,[q(-1,v),q(1,v)],T('fer',.1),2.4);const s0=q(-1.5,1.03),s1=q(1.5,1.03);depot(c,s0[0],s1[0],(s0[1]+s1[1])/2,8,f*50|0)}
  /* le vide : l'ombre monte du bas */c.fillStyle=lg(c,0,330,0,430,[[0,'rgba(8,8,13,0)'],[1,'rgba(6,6,11,.97)']]);c.fillRect(-AI,330,1300,120);
  /* ---- escalier : volée qui monte de gauche à droite ---- */
  const ki=.8;for(let i=0;i<=NM;i++){const a=TH(i),b=TH(i+1),h=HM(i),g=(th,y,k)=>pt(th,y,k),v=lum((a+b)/2,h)+.08;
    /* encorbellement sous la marche */poly(c,[g(a,h+30,ki),g(b,h+30,ki),g(b,h+98,1),g(a,h+98,1)],T('pierre',.09+.04*(i%2)));
    /* dessous, ou dessus selon l'œil */if(h>0){poly(c,[g(a,h,1),g(b,h,1),g(b,h,ki),g(a,h,ki)],T('pierre',v+.2));poly(c,[g((a*.8+b*.2),h,.95),g((a*.2+b*.8),h,.95),g((a*.2+b*.8),h,.85),g((a*.8+b*.2),h,.85)],T('pierre',v+.36,.7))}else poly(c,[g(a,h+30,1),g(b,h+30,1),g(b,h+30,ki),g(a,h+30,ki)],T('pierre',.07));
    /* contremarche */poly(c,[g(a,h,1),g(a,h,ki),g(a,h+31,ki),g(a,h+31,1)],T('pierre',.2));
    /* face vers nous */const q=[g(a,h,ki),g(b,h,ki),g(b,h+32,ki),g(a,h+32,ki)];poly(c,q,T('pierre',v+.02+.05*(i%2)));brise(c,[q[0],q[1]],T('pierre',Math.min(1,v+.42)),2);brise(c,[q[3],q[2]],T('pierre',.02),2);brise(c,[q[1],q[2]],T('pierre',.03),1.6);
    if(i%3===1){const m=(q[0][0]+q[1][0])/2;depot(c,q[0][0],q[1][0],(q[0][1]+q[1][1])/2,5,i)}
    /* corbeau */if(i%2===0){const m=[g(a+.02,h+32,ki),g(a+.06,h+32,ki),g(a+.055,h+62,.9),g(a+.025,h+62,.9)];poly(c,m,T('pierre',v-.02));brise(c,[m[0],m[3]],T('pierre',v+.3,.8),1.2)}}
  /* au bout de la volée : la porte qui mène au sommet */{const a=.74,h=-321,q=(u,v)=>pt(a+u,h+v),O=s=>{const L=[q(-.075*s,30)];for(let i=0;i<=14;i++){const e=Math.PI*i/14;L.push(q(-.075*s*Math.cos(e),-74-48*s*Math.pow(Math.sin(e),.9)))}return[...L,q(.075*s,30)]};poly(c,O(1.32),T('pierre',.05));poly(c,O(1.26),T('pierre',.58));brise(c,O(1.26),T('pierre',.94,.9),1.6);poly(c,O(1),T('pierre',.03));poly(c,[q(-.075,30),q(-.075,-78),q(-.05,-100),q(-.03,-96),q(-.03,30)],T('pierre',.24));const L=[q(-.17,30),q(.2,30),pt(a+.2,h+30,.8),pt(a-.17,h+30,.8)];poly(c,L,T('pierre',.08));poly(c,[pt(a-.17,h+30,.8),pt(a+.2,h+30,.8),pt(a+.2,h+58,.8),pt(a-.17,h+58,.8)],T('pierre',.46));brise(c,[pt(a-.17,h+30,.8),pt(a+.2,h+30,.8)],T('pierre',.95),2);const x=pt(a-.12,h+30,.8),z=pt(a+.12,h+30,.8);depot(c,x[0],z[0],(x[1]+z[1])/2,6,77)}
  /* mur éraflé très haut : l'épaule du géant est passée là */{const r=rn(9);for(let j=0;j<4;j++){const P=[],h0=-372+j*17+r()*6,n=6+(j%2)*2;for(let i=0;i<=n;i++)P.push(pt(.4+i*.021+j*.006,h0-i*9+(r()-.5)*4));brise(c,P,T('pierre',.04,.85),3.4-r()*1.4);brise(c,P.map(p=>[p[0]-.4,p[1]+2]),T('cendre',.95,.6),1)}}
  /* corbeille de jour en haut : trémie de la cloche */
  D.brume(c,470,-20,420,210,.55,'228,232,234');D.brume(c,620,210,270,220,.44,'212,217,220');
  c.fillStyle=lg(c,-AI,0,120,0,[[0,'rgba(7,7,12,.75)'],[1,'rgba(7,7,12,0)']]);c.fillRect(-AI,0,300,H);c.fillStyle=lg(c,W+AI,0,860,0,[[0,'rgba(7,7,12,.7)'],[1,'rgba(7,7,12,0)']]);c.fillRect(850,0,290,H)}
/* palier : bord rongé, tranche de pierre, dalles ; à droite, la volée qui reprend, creusée au milieu */
function palier(c){const r=rn(17),E=[];for(let x=-AI;x<=W+AI;x+=34)E.push([x,417+Math.sin(x*.013)*3+(r()<.3?r()*11:r()*3)]);c.save();const p=new Path2D();E.forEach((q,i)=>i?p.lineTo(...q):p.moveTo(...q));p.lineTo(W+AI,H);p.lineTo(-AI,H);p.closePath();c.clip(p);
  D.dalles(c,V,413,(x,y)=>.3+.42*Math.max(0,1-Math.hypot((x-590)/360,(y-440)/120))+.06*Math.max(0,1-Math.abs(x-250)/200),25,{w:112});
  /* usure : passage clair au milieu */D.brume(c,590,452,330,26,.3,'222,226,228');c.restore();brise(c,E,T('pierre',.95,.85),2.2);brise(c,E.map(q=>[q[0],q[1]-2.4]),T('pierre',.02),2);
  /* petits bris au bord */for(let i=0;i<15;i++){const x=-140+i*86+r()*40,y=421+r()*8,z=4+r()*7;poly(c,[[x-z,y],[x-z*.4,y-z],[x+z*.6,y-z*.8],[x+z,y]],T('pierre',.3));poly(c,[[x-z,y],[x-z*.4,y-z],[x+z*.1,y-z*.3]],T('pierre',.75))}
  /* volée de droite, de profil : giron vers le point de fuite, contremarche éclairée, face en pierre */
  const n=8,k=.8;for(let i=n-1;i>=0;i--){const x=800+i*47,y=476-(i+1)*25,xr=W+AI+20,R=q=>D.rec(V,q,k),a=[x,y],b=[xr,y],d=[xr,y+25],e=[x,y+25];
    if(y>V[1]){poly(c,[a,[x+60,y],R([x+60,y]),R(a)],T('pierre',.62-.03*i));
      /* creux de l'usure */const m=D.bil([a,[x+47,y],R([x+47,y]),R(a)],.4,.5);c.fillStyle=T('pierre',.84-.03*i,.8);c.beginPath();c.ellipse(m[0],m[1],19,3.4,-.12,0,TAU);c.fill()}
    poly(c,[a,R(a),R(e),e],T('pierre',.66-.03*i));brise(c,[a,R(a)],T('pierre',.98,.9),1.8);
    D.pan(c,[a,b,d,e],Math.max(2,(xr-x)/62),1,u=>.42-.03*i-.12*u,90+i,{an:-.1,b:0,bruit:.07});brise(c,[a,[x+47,y]],T('pierre',.95,.85),1.8);if(i%2)depot(c,x+2,x+40,y+1,5,40+i)}
  B(c,null,[800,300,340,180],60,T('pierre',0,.16),5,-.2,40,4);c.fillStyle=lg(c,W+AI,0,900,0,[[0,'rgba(7,7,12,.62)'],[1,'rgba(7,7,12,0)']]);c.fillRect(900,250,240,300);
  depot(c,-AI,70,424,15,31);depot(c,330,470,416,7,32);depot(c,760,850,480,9,33)}
function avant(c){D.masse(c,[[-AI,210],[-120,196],[-92,240],[-100,350],[-70,430],[-84,540],[-AI,540]],.045);brise(c,[[-120,196],[-92,240],[-100,350],[-70,430],[-84,540]],T('pierre',.5,.7),2);D.talus(c,-AI-60,140,48,71);D.talus(c,820,W+AI+80,44,72);for(const [x,y,z] of [[40,532,20],[84,538,12],[850,536,17]]){poly(c,[[x-z,y+8],[x-z*.7,y-z*.7],[x+z*.3,y-z],[x+z,y-z*.2],[x+z*.9,y+8]],T('pierre',.1));brise(c,[[x-z,y+8],[x-z*.7,y-z*.7],[x+z*.3,y-z]],T('pierre',.6,.8),1.8)}}
/* corde de la cloche : tranchée net, puis nouée court, bien trop haut */
function corde(c,t){const w=Math.sin(t*.55)*9,L=[];for(let i=0;i<=16;i++){const u=i/16;L.push([404+w*u*u+Math.sin(t*1.1-u*3)*1.6*u,-10+u*142])}ligne(c,L,T('cuir',.05),8.4);ligne(c,L,T('cuir',.56),5.8);for(let i=1;i<16;i++){const p=L[i];brise(c,[[p[0]-2.6,p[1]+2.6],[p[0]+2.6,p[1]-2.6]],T('cuir',.16),1.5);brise(c,[[p[0]-2.4,p[1]+4.4],[p[0]+1,p[1]+1]],T('lin',.8,.7),1)}
  c.save();c.translate(...L[16]);c.rotate(-w*.014);for(const [d,wd,v] of [['M-3 -12C-17 -6 -15 13 0 12C15 12 15 -6 2 -8',8.6,.05],['M-3 -12C-17 -6 -15 13 0 12C15 12 15 -6 2 -8',5.8,.6],['M-13 -2C-4 6 6 6 13 -3',8.4,.05],['M-13 -2C-4 6 6 6 13 -3',5.6,.74],['M2 10L4 30',7.4,.05],['M2 10L4 30',5,.54]]){c.strokeStyle=T('cuir',v);c.lineWidth=wd;c.lineCap='butt';c.stroke(new Path2D(d))}
  /* bout tranché : brins clairs, coupe droite */poly(c,[[.6,29],[7.2,28],[7.4,31.5],[1,32.5]],T('lin',.98));for(let i=0;i<4;i++)brise(c,[[1.8+i*1.5,32],[1+i*2,37+i%2*3]],T('lin',.8),.9);c.restore()}
function init(){F=D.cuire(fond);P=D.cuire(palier);A=D.cuire(avant,1)}
function arriere(c,t){D.poser(c,F);const nu=.72+.28*Math.sin(t*.23);  /* un nuage passe devant les fenêtres */
  D.rai(c,[[250,-10],[690,-10],[880,470],[330,470]],.26*nu,t,6,5);{const f=(i,q,a,s)=>D.rai(c,q,a*nu,t,3,s);f(0,[[612,150],[668,150],[560,470],[360,470]],.3,4);f(1,[[118,120],[168,120],[330,460],[170,460]],.2,6)}
  /* cendre qui descend le puits, lente au loin */D.cendres(c,t,{n:90,z:1.5,vy:15,vx:-3,v:.98,a:.7,seed:3,b:[60,-10,820,430]});
  /* souffle du vide */D.bancs(c,t,402,.3,14,7);D.bancs(c,-t*.7+90,376,.1,19,4);corde(c,t);
  D.coulee(c,176,268,150,t,1,1);D.coulee(c,726,120,290,t,3,1.1);D.coulee(c,866,60,250,t,5,.8);D.poser(c,P);devale(c,t);D.bancs(c,t*.8,470,.06,23,3)}
function devale(c,t){/* la cendre dévale les marches */for(let i=0;i<5;i++){const u=(t*.2+i*.2)%1,j=Math.floor(u*7),f=u*7-j,x=1100-(j+f)*47,y=476-(8-j)*25+(f>.6?(f-.6)*62:0);c.fillStyle=T('cendre',.88,.7*Math.sin(Math.PI*u));for(let q=0;q<12;q++){const z=1.6*Math.abs(Math.sin(q*2.7+1));c.fillRect(x+Math.sin(q*5.3+i)*17,y-1-Math.pow(Math.abs(Math.sin(q*1.7+t*2.2+i)),2)*8,1+z,.8+z*.6)}}}
function devant(c,t){
  D.cendres(c,t,{n:44,z:2.5,vy:20,vx:-7,v:.82,a:.78,seed:18});D.poser(c,A);D.cendres(c,t*1.3,{n:12,z:5,vy:34,vx:-14,v:.5,a:.5,seed:22})}
return{init,arriere,avant:devant}})();
