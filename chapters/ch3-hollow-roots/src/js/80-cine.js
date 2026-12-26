/* ---------- intro et outro du Chapitre III (cadre commun LB.cine, shared/js/24-cine.js, comme aux Chapitres I et II) ----------
   Dessin : planche validée le 22 déc. 2026 (docs/planches/c3-fonds-cines.html, décision docs/decisions/2026-12-22-c3-fonds-cines.md) ; plans, caméras, durées,
   légendes et musique du 8 déc. 2026, inchangés. Le perdu (intro, plan D) et la tour (outro, plan 3) : 80-cine-spectacle.js, planche du 25 déc. 2026. Intro : 5 plans, le dernier porte le titre (LB.title). Outro : 6 plans, de la nuit de la phase III à l'aube
   (plan 2), puis le nord (plan 5) et le carton « à suivre » (LB.nextCard). Une légende par plan (HTML sous l'image), les paroles de la berceuse en graphie
   de chanson (song:true). Durées dans CINE3_D, autres temps dans CT (les sons de 84-sfx.js les lisent). Décor : DEC (13-decor.js) ; villageois et Sonneur :
   PERSO (14-villageois.js) ; repères : SC3 (60-da-scenes.js). Aucun Math.random.
   Drapeaux « vue » : lb-ch3-intro (écrit à la fin ou au passage) ; l'outro n'a pas de drapeau (rejouable depuis le menu). */
const CINE3_D={intro:[6,7,7,7,6],outro:[6,7,6,7,7,7]};
const CT={
  a:{nuit:[.02,.26]},                                                                  /* A : la forêt ; trois bougies montent vers la tour */
  b:{arrive:[1.5,2.55,3.6],pose:1.05,leve:5.05},                                       /* B : chacun arrive, s'agenouille et pose sa gerbe (pose : secondes après l'arrivée) ; ils lèvent leur bougie */
  c:{tir:[.85,1.75,2.3],feuille:[2.35,5.2],chime:5.95,prend:.84},                                /* C : la cloche tire trois fois sur ses racines, une feuille tombe, la clochette du Sonneur */
  d:{souffle:1.35,tombe:2.25,perce:2.95,tire:[3.35,4.45],noir:[4.35,4.75],yeux:5.15,autres:5.75,mort:6.45,fin:7},   /* D : sa bougie soufflée, il tombe, les racines le prennent, le tirent dans le noir ; deux yeux, puis tous les autres ; la dernière bougie meurt */
  e:{walk:3.1,from:-70,titre:.6,yeux:[1.1,.26,.7],leve:3.45,lache:.25},                          /* E : le Veilleur entre à sa place de combat, lève sa lanterne */
  o1:{fy:340,spark:2.4,ig:3.1,clochette:[3.6,1.2],baisse:4.6},                       /* outro 1 : la lanterne */
  o2:{x:[470,560,640],leve:[2.55,.6,2.5],part:[3.35,4.1,4.25]},                        /* outro 2 : le matin, trois se relèvent et rentrent, d'autres au loin */
  o3:{mont:[.5,3],cercle:[2.75,.13],n:14,rx:196,ry:10,cy:442,                          /* outro 3 : la tour, le cercle de bougies (temps de la montée, u) */
    film:{u:[.5,2.98,4.9],bougies:[.12,.75],monte:[.35,2.45],retient:2.45,eclat:2.72,plaine:4.2,recul:3.55,fin:6}},   /* secondes du plan : la montée, le souffle retenu, l'éclat, l'onde qui gagne la plaine, le recul */
  o4:{glas:[.9,3.2],reponse:5.2,oiseaux:.98,duree:1.6},                                /* outro 4 : la cloche, le Sonneur répond */
  o5:{rafale:1.9,vitre:[2.2,3.4],neige:5.3},                                           /* outro 5 : le nord */
  o6:{montee:2.5},                                                                     /* outro 6 : carton */
  tel:{o1fy:368,o2:18,bas:40}   /* téléphone en paysage : la légende est posée sur l'image (dès y 468) ; le cadre remonte pour garder les pieds du Veilleur au-dessus */
};
const CINE3=(()=>{
  const {VX,TX,TP,sm,pv,SON}=SC3,TAU=Math.PI*2,B=LB.da.brush,lin=LB.da.lg,poly=LB.da.poly,rn=LB.da.rn,{f,tr,el}=PERSO;
  const lum=(c,x,y,r,a)=>{if(a<=0)return;c.save();c.globalAlpha*=Math.min(1,a);c.drawImage(DEC.warm(),x-r,y-r,2*r,2*r);c.restore()};
  const nuit=(c,a)=>{if(a>0){c.fillStyle='rgba(6,20,34,'+a+')';c.fillRect(0,0,W,H)}},chaud=(c,a)=>{if(a>0){c.fillStyle='rgba(255,224,160,'+a+')';c.fillRect(0,0,W,H)}};
  const camS=SC3.cam;
  /* le Veilleur des cinés : même appui (HYF) et même taille (HS) qu'en combat, sur les dalles du premier plan ; à GY il marchait au bord du fond, trop haut pour sa taille */
  const veil=(c,x,pose,t,o)=>{c.save();c.translate(x,HYF);c.scale(HS,HS);LB.watcherShadow(c,0,0);const r=LB.drawWatcher(c,0,0,pose,t,o||{});c.restore();return r&&r.lx!=null?{lx:x+r.lx*HS,ly:HYF+r.ly*HS}:null};
  /* lieu : l'état du décor (12-lieu.js), intact avant le combat, tour éventrée et sol marqué après */
  const ABIME={deg:3,marq:2,get mur(){return S&&S.wd&&S.wd.mur?2:0},get arbre(){return !!S&&S.dk==='hard'&&S.ph===3}},scene=(c,t,o)=>DEC.draw(c,t,Object.assign({noCortege:true,noVig:true,calme:true,lan:0,ph:1,cine:true,K:LB.coarse?1:LB.dpr},o||{}));
  const mur=(c,x,y,s,t,o,flip)=>{c.save();c.translate(x,0);if(flip)c.scale(-1,1);PERSO.vill(c,0,y,s,t,o);c.restore()};
  const TEL=CT.tel,tel=()=>LB.cine.wing()>0;
  /* cadre remonté de dy sans zoom : les derniers TEL.bas du sol s'étirent jusqu'au bas de l'image, sans couture */
  const monteCadre=(c,dy,fn)=>{if(!tel()){fn();return}c.save();c.translate(0,-dy);fn();c.restore();const k=c.canvas.height/H,y=Math.round((H-dy-TEL.bas)*k),w=c.canvas.width,h=Math.round(TEL.bas*k);c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.drawImage(c.canvas,0,y,w,h,0,y,w,c.canvas.height-y);c.restore()};
  /* regards du bois : deux amandes qui s'ouvrent, clignent et suivent ; aucune lueur ronde */
  const yeux=(c,x,y,s,a,t,i)=>{if(a<=.02)return;const cl=((t*.9+i*1.7)%3.7)<.14?.12:1,h=Math.min(1,a*1.4)*cl;c.save();c.translate(x+Math.sin(t*.6+i)*1.4,y);c.scale(s,s);
    for(const g of[-1,1]){c.save();c.translate(g*11,0);c.scale(g,h);c.rotate(.2);f(c,[[-9,3],[-1,-8,10,-4],[4,6,-9,3]],'#7f9a3e');f(c,[[-6.5,2],[0,-5.4,7.5,-3],[2.6,3.6,-6.5,2]],'#cfe06a');f(c,[[-2,.6],[1,-3.4,3.8,-1.8],[2,1.8,-2,.6]],'#f8ffd2');c.restore()}c.restore()};
  /* anneau d'onde : trait effilé, plus fin en haut */
  /* onde de cloche, en coups de pinceau (LB.fx.onde) : r rayon, a force restante, w épaisseur */
  const onde=(c,x,y,r,rgb,a,w,sy)=>{if(a<=.01)return;const g=c.globalAlpha;c.globalAlpha=g*Math.min(1,a*1.3);LB.fx.onde(c,x,y,r,r*(sy||1),.3,w*2.4,['rgb('+rgb+')','#fff6dc'],r*.012);c.globalAlpha=g};
  /* ---- lanterne du pied de la tour : potence de fer forgé, laiton, verre à quatre pans ---- */
  const LP=SC3.LP,FL=[LP.x,LP.y+18*LP.s];
  function lanterne(c,lit,t){const s=LP.s,q=Math.sin(t*1.1)*.03;c.save();c.translate(LP.x,LP.y);c.scale(s,s);
    el(c,-6,72,20,4,'rgba(8,26,34,.42)');const Fe=['#24363c','#142329','#5f7f7a'],La=['#a87c3a','#6a4a22','#f0cf85'];
    f(c,[[-12,72],[-9,66],[9,66],[12,72]],Fe[0]);f(c,[[2,66],[9,66],[12,72],[2,72]],Fe[2]);f(c,[[-7,66],[-4,60],[4,60],[7,66]],Fe[1]);
    f(c,[[-3,62],[-2.2,40],[2.2,40],[3,62]],Fe[0]);f(c,[[.8,62],[.8,40],[2.2,40],[3,62]],Fe[2]);f(c,[[-4.4,52],[4.4,52],[4.4,55.4],[-4.4,55.4]],La[0]);f(c,[[-4.4,52],[4.4,52],[4.4,53],[-4.4,53]],La[2]);
    /* volutes */
    tr(c,[[-2,44],[-13,45,-13,37]],Fe[0],2.6);tr(c,[[2,44],[13,45,13,37]],Fe[2],2);
    c.translate(0,38);c.rotate(q);c.translate(0,-38);
    if(lit>0)lum(c,0,20,46,.5*lit);
    f(c,[[-13,38],[-11,34],[11,34],[13,38],[8,42],[-8,42]],La[0]);f(c,[[-13,38],[13,38],[8,42],[-8,42]],La[1]);f(c,[[-11,34],[11,34],[11.6,35.2],[-11.6,35.2]],La[2]);
    f(c,[[-9.6,34],[-12,6],[12,6],[9.6,34]],lit>0?DV.mix('#1c3038','#b87a34',Math.min(1,lit)):'#1c3038');
    if(lit>0){c.globalAlpha=Math.min(1,lit);f(c,[[-6.6,34],[-8.4,8],[3,8],[2,34]],'#f2b85c');f(c,[[-5,34],[-5,14],[2,14],[2,34]],'#ffd98e');c.globalAlpha=1;DV.flamme(c,0,33,19*Math.min(1,.25+lit*.75),t*1.1,1)}
    else{f(c,[[-6.4,32],[-8,9],[-4.6,9],[-3.6,32]],'rgba(190,214,200,.26)');c.fillStyle='#3a2a18';c.fillRect(-.6,28,1.2,5)}
    for(const [x0,x1,w,k] of[[-9.6,-12,2.2,0],[-2.6,-3.4,1.6,0],[4,5,1.6,1],[9.6,12,2.4,2]])tr(c,[[x0,34],[x1,6]],La[k],w);
    f(c,[[-15,7],[-12,2],[12,2],[15,7]],La[0]);f(c,[[4,2],[12,2],[15,7],[5,7]],La[2]);f(c,[[-12,2],[-5,-3,-4,-9],[4,-9],[5,-3,12,2]],La[1]);f(c,[[0,2],[1,-4,1,-9],[4,-9],[5,-3,12,2]],La[0]);tr(c,[[4.4,-8],[6,-3,12,1.6]],La[2],1.2);el(c,0,-11,3,2.6,La[0]);el(c,.8,-11.8,1.4,1.1,La[2]);
    c.restore()}
  const napL=a=>['nL2',LP.x,466,190,46,['rgba(255,206,122,.5)','rgba(248,184,108,.32)','rgba(226,156,96,.17)'],a];
  /* ---- racines qui bâillonnent la cloche (planche validée c3-visibles) ---- */
  /* bride : les racines qui étranglent la cloche ont un avant et un après. g : 0 absentes, 1 serrées ; elles descendent de la voûte, puis s'y retirent */
  const bride=(c,t,g,peur)=>{if(g<=0)return;c.save();{const q=DV.baie(),a=TP(TX,-128)[1];q.rect(TX-46,a-14,92,110);c.clip(q)}const C=DV.pal(),T=[C.mid[0],C.fg[1],C.mid[2]],p=TP(TX,-150),y0=p[1]-22,s=Math.sin(t*.7)*1.2;
    const L=[[[-30,-8,7],[-24,14,8],[-12,34,7],[6,44,6],[22,58,4],[27,76,1]],[[26,-12,8],[24,10,8],[16,28,7],[-2,40,6],[-20,54,4.4],[-28,74,2.6],[-26,92,1]],[[-10,-14,6],[-8,8,6],[-3,26,5],[-8,48,4],[2,68,3],[-3,92,1]],[[12,-14,5],[10,6,5],[14,26,4.4],[9,50,3.4],[15,70,2.4],[11,86,1]]],av=i=>sm(clp(g*1.45-[0,.12,.3,.42][i],0,1));
    L.forEach((K,i)=>{const e=av(i);if(e<=.03)return;const n=K.length-1,m=e*n,k=Math.min(n-1,Math.floor(m)),f=m-k,Q=K.slice(0,k+1);if(e<1)Q.push([lerp(K[k][0],K[k+1][0],f),lerp(K[k][1],K[k+1][1],f),1]);else Q.push(K[n]);const z=1-e,
        W=Q.map((q,j)=>{const d=e<1?(Q.length-1-j):9;return[TX+q[0]+s*j*.18*(i%2?1:-1)+z*7*Math.sin(t*9+j*1.3+i)*(j/n)+(peur||0)*Math.sin(t*38+i)*.9,y0+q[1],q[2]*Math.min(1,d?.55+.45*Math.min(1,d/1.5):1)]});if(W.length<2)return;if(W.length===2)W.splice(1,0,[(W[0][0]+W[1][0])/2+1,(W[0][1]+W[1][1])/2,(W[0][2]+W[1][2])/2]);DV.bois(c,W,18,T,{seed:300+i,rim:.75,vei:3,w:1.1,s:1})});
    const r=rn(44);for(let i=0;i<9;i++){const x=TX-26+r()*52,y=y0+4+r()*66,a=r()*TAU,z=(4+r()*3)*sm(clp((g*1.45-.45-(y-y0)/160)*4,0,1));if(z<.4)continue;c.fillStyle=C.mousse[i%3];c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a-.8)*z,y+Math.sin(a-.8)*z,x+Math.cos(a)*z*1.5,y+Math.sin(a)*z*1.5);c.quadraticCurveTo(x+Math.cos(a+.8)*z,y+Math.sin(a+.8)*z,x,y);c.fill()}c.restore()};
  /* plan E : la lumière du Veilleur leur fait lâcher prise ; leurs feuilles tombent le long de la tour */
  const lacher=(c,t,v)=>{/* la lumière de la lanterne monte sur la pierre, sous le titre */{const f=sm(clp((v+.25)/.35,0,1))*(1-sm(clp((v-.9)/1.3,0,1)));if(f>.01){const y0=TP(TX,-150)[1];c.save();c.beginPath();c.moveTo(TX-52,y0);c.lineTo(TX+50,y0);c.lineTo(TX+62,434);c.lineTo(TX-64,434);c.clip();c.globalCompositeOperation='lighter';const y=y0+lerp(300,120,sm(clp((v+.25)/.6,0,1))),g=c.createRadialGradient(TX-20,y,4,TX-20,y,150);g.addColorStop(0,'rgba(255,190,90,'+.5*f+')');g.addColorStop(.5,'rgba(255,160,60,'+.22*f+')');g.addColorStop(1,'rgba(255,150,50,0)');c.fillStyle=g;c.fillRect(TX-70,y0,140,440);c.restore()}}
    /* le titre cache la cloche à cet instant : les bouts cassés tombent le long de la tour, où on les voit */
    if(v>.15&&v<2.2){const T=['#3a3320','#6d5f38','#c2ae6c'],y0=TP(TX,-150)[1],sol=434;[[-24,58,.12,48,-.5,-16],[20,62,.26,40,.6,14],[-4,70,.4,54,.2,-6],[13,54,.58,36,-.8,22]].forEach(([dx,dy,d,l,a0,vx],i)=>{const q=v-d;if(q<=0)return;const h=sol-(y0+dy),T1=Math.sqrt(2*h/620),u=Math.min(q,T1),x=TX+dx+vx*u,y=y0+dy+310*u*u,e=q-T1;if(e<0){const a=a0+(i%2?3.2:-2.7)*u,W=[];for(let j=0;j<=4;j++){const p=(j/4-.5)*l,k=Math.sin(j/4*Math.PI)*8;W.push([x+Math.sin(a)*p+Math.cos(a)*k,y+Math.cos(a)*p-Math.sin(a)*k,[4,8,7,5,1.5][j]])}DV.bois(c,W,18,T,{seed:320+i,rim:.75,vei:2,w:1.1,s:1})}else if(e<.7){c.save();c.globalAlpha=1-e/.7;c.fillStyle=T[1];for(let j=0;j<6;j++){const an=-Math.PI*(.12+.76*j/5),r_=26*(1-Math.exp(-5*e));c.beginPath();c.ellipse(x+Math.cos(an)*r_,sol+Math.sin(an)*r_*.8+60*e*e,3.2-j%3*.7,1.5,an,0,TAU);c.fill()}c.restore()}})}
    bride(c,t,1-sm(clp(v/.95,0,1)),v>0?bmp(v+.12,.12,.5):0);if(v>.1&&v<3){const y0=TP(TX,-150)[1],r=rn(91);for(let i=0;i<13;i++){const a=r(),b=r(),q=v-.1-a*.7;if(q<=0)continue;const x=TX-30+60*b+Math.sin(q*3.4+i)*13,y=y0+10+20*a+36*q+22*q*q;if(y>436)continue;c.save();c.globalAlpha=1-sm(clp((v-2.3)/.7,0,1));c.translate(x,y);c.rotate(Math.sin(q*4+i)*1.1);c.scale(1.35,1.35*(.35+.65*Math.abs(Math.cos(q*5+i))));c.fillStyle=['#7c8a46','#4d6a3a','#8a6a34'][i%3];c.beginPath();c.moveTo(-4.6,0);c.quadraticCurveTo(0,-3.4,4.6,0);c.quadraticCurveTo(0,3.4,-4.6,0);c.fill();c.restore()}}};
  /* baie du clocher : grise éteinte, chaude allumée (jamais de lueur à la pointe) */
  const baie=(c,k)=>{if(k<=0)return;const p=DV.baie(),y=TP(TX,-150)[1];c.save();c.clip(p);c.globalAlpha=k;c.fillStyle='#8a5a2a';c.fillRect(TX-40,y-60,80,130);c.fillStyle='#c98a3e';c.beginPath();c.ellipse(TX,y+26,26,40,0,0,TAU);c.fill();c.fillStyle='#f0c272';c.beginPath();c.ellipse(TX,y+36,16,26,0,0,TAU);c.fill();c.restore()};
  /* la lumière qui monte sur la pierre : trois pans, front en flammèches douces */
  function monte(c,up,t){if(up<=0)return;const yT=lerp(436,72,up),k=Math.min(1,up*3),hw=y=>57+27*(y-115)/315;c.save();const p=new Path2D();p.moveTo(TX-100,440);p.lineTo(TX-100,yT+10);for(let i=0;i<=40;i++)p.lineTo(TX-100+i*5,yT+Math.sin(i*.35+t*1.7)*3+Math.sin(i*.13-t)*3);p.lineTo(TX+100,440);p.closePath();c.clip(p);DV.reste(c);   /* seulement sur la pierre qui reste */
    c.globalCompositeOperation='overlay';const pan=(a,b,col)=>poly(c,[[TX+a*hw(430),430],[TX+a*hw(115),115],[TX+a*66,115],[TX+a*66,92],[TX+b*66,92],[TX+b*66,115],[TX+b*hw(115),115],[TX+b*hw(430),430]],col);
    pan(-1,-.4,'rgba(232,140,60,'+.42*k+')');pan(-.4,.4,'rgba(255,176,84,'+.6*k+')');pan(.4,1,'rgba(255,206,120,'+.66*k+')');c.globalCompositeOperation='source-over';
    c.strokeStyle='rgba(255,232,178,'+.85*k+')';c.lineWidth=2;c.beginPath();c.moveTo(TX+hw(430),430);c.lineTo(TX+hw(115),115);c.moveTo(TX+66,115);c.lineTo(TX+66,92);c.stroke();c.lineWidth=1.2;c.globalAlpha=.6;c.beginPath();c.moveTo(TX+.4*hw(430),430);c.lineTo(TX+.4*hw(115),115);c.stroke();c.restore()}
  /* ---- les plans, animés (planche validée le 23 déc. 2026 : docs/planches/c3-cines.html) : chaque personnage a un geste, un poids et une réaction. lt : temps dans le plan ---- */
  const intro=[],outro=[],w=(u,a,b)=>clp((u-a)/(b-a),0,1),bmp=(v,a,b)=>v<=0||v>=a+b?0:v<a?sm(v/a):1-sm((v-a)/b),av=x=>1-Math.pow(1-clp(x,0,1),2.6),ac=x=>Math.pow(clp(x,0,1),2.2);
/* suite de poses : [instant, valeurs, allure (0 douce, 1 chute, 2 élan)] */
const EA=[sm,ac,av],suite=(T,u)=>{if(u<=T[0][0])return Object.assign({},T[0][1]);let n=1;while(n<T.length-1&&T[n][0]<u)n++;const a=T[n-1],b=T[n],q=EA[b[2]||0](w(u,a[0],b[0])),r={};for(const k in a[1]){const x=a[1][k],y=b[1][k]==null?x:b[1][k];r[k]=Array.isArray(x)?x.map((v,i)=>lerp(v,y[i],q)):lerp(x,y,q)}return r};
const cam=(c,K,u,fin)=>{let n=1;while(n<K.length-1&&K[n][0]<u)n++;const a=K[n-1],b=K[n],q=sm(w(u,a[0],b[0]));camS(c,lerp(a[1],b[1],q),lerp(a[2],b[2],q),lerp(a[3],b[3],q))};
/* pas : la distance commande les jambes (40 unités par foulée), le pied posé ne glisse pas */
const foulee=(d,s)=>d/(40*s)*TAU;
/* feuilles poussées par un coup de vent */
const FE=['#4d6a3a','#7c8a46','#8a6a34','#35502f'];
function vent(c,u,d,n,sd,y0,y1,v){if(u<0||u>d)return;const r=rn(sd);for(let i=0;i<n;i++){const a=r(),b=r(),e=r(),z=.7+r()*.9,q=u-a*d*.45;if(q<=0)continue;const x=1010-q*(v||520)*(.7+.6*e),y=lerp(y0,y1,b)+Math.sin(q*4+i)*16*z+q*18;if(x<-60)continue;c.save();c.translate(x,y);c.rotate(q*6+i);c.scale(1,Math.cos(q*7+i*2)*.8);c.fillStyle=FE[i%4];c.beginPath();c.moveTo(-5*z,0);c.quadraticCurveTo(0,-3.4*z,5*z,0);c.quadraticCurveTo(0,3.4*z,-5*z,0);c.fill();c.restore()}}
let PSP=null;function poudre(c,x,y,v,s,sd,col){if(v<=0||v>=1.5)return;if(!PSP){PSP={};}const k=col||'150,156,126';if(!PSP[k]){const q=PSP[k]=document.createElement('canvas');q.width=q.height=64;const g=q.getContext('2d'),h=g.createRadialGradient(32,32,2,32,32,32);h.addColorStop(0,'rgba('+k+',.6)');h.addColorStop(.5,'rgba('+k+',.3)');h.addColorStop(1,'rgba('+k+',0)');g.fillStyle=h;g.fillRect(0,0,64,64)}
  const r=rn(sd);c.save();for(let i=0;i<9;i++){const a=r(),b=r(),e=1-Math.pow(1-v/1.5,3),R=(10+30*e*(.6+.6*b))*s;c.globalAlpha=.75*(1-v/1.5)*Math.min(1,v/.06);c.drawImage(PSP[k],x+(i%2?1:-1)*(12+90*a)*s*e-R*1.3,y-(5+28*b)*s*e-R*.7,R*2.6,R*1.4)}c.restore()}
const eclat=(c,x,y,v,n,cols,V,sd,gy)=>{if(v<=0||v>1.1)return;const r=rn(sd);for(let i=0;i<n;i++){const a=-Math.PI*(.12+.76*r()),q=V*(.4+.7*r()),z=1+r()*2.2,px=x+Math.cos(a)*q*v,py=Math.min(gy,y+Math.sin(a)*q*v+300*v*v);c.save();c.globalAlpha=1-sm(w(v,.7,1.1));c.translate(px,py);c.rotate(v*9+i);c.fillStyle=cols[i%cols.length];c.fillRect(-z,-z*.5,z*2,z);c.restore()}};
/* bougie tombée : elle roule et fume */
const bougieSol=(c,x,y,s,u,t)=>{if(u<0)return;const q=av(u/.6),h=Math.abs(Math.sin(clp(u/.5,0,1)*Math.PI))*7*s;c.save();c.translate(x-14*s*q,y-h);c.rotate(-1.5*q);c.fillStyle='#e9dcb6';c.fillRect(-2.4*s,-12*s,4.8*s,12*s);c.fillStyle='#b9a77f';c.fillRect(.6*s,-12*s,1.8*s,12*s);c.restore();for(let i=0;i<3;i++){const v=(u*.5+i/3)%1;c.globalAlpha=.35*(1-v)*(1-w(u,2,3));el(c,x-22*s+Math.sin(t*1.4+i)*3*v,y-4*s-v*20*s,(1+v*3)*s,(1+v*2)*s,'#c6cdb8')}c.globalAlpha=1};

/* A · la forêt : on part du village et de ses trois bougies qui montent vers la tour ; un coup de vent, des feuilles, puis la tour entière */
intro[0]=(p,t,lt,st,c)=>{cam(c,[[0,1.75,640,352],[.9,1.72,632,350],[4.1,1.12,500,276],[6,1.03,484,270]],lt);
  scene(c,t,{cov:.9*sm(p),back:(c,t)=>{for(let i=0;i<3;i++){const d=lt*15+i*2,x=742+i*40-d,s=.4;PERSO.vill(c,x,434+(i%2),s,t,{k:i,ph:foulee(d,s)+i*2,gris:.18,P:{lean:.1+.03*Math.sin(t*2+i),k:0,g:[-28,-56+Math.sin(t*3+i)*1.5]}})}}});
  vent(c,lt-1.6,3,26,31,150,470,430);c.restore();nuit(c,CT.a.nuit[0]+CT.a.nuit[1]*sm(p));vent(c,lt-2.2,2.6,9,33,300,540,820);DEC.front(c)};

/* B · les offrandes : ils arrivent chargés, s'agenouillent l'un après l'autre, posent leur gerbe, puis lèvent leur bougie vers la tour */
const VB=[{k:0,x:436,y:450,d0:120},{k:1,x:492,y:452,d0:190},{k:2,x:552,y:470,d0:270}];
intro[1]=(p,t,lt,st,c)=>{cam(c,[[0,1.9,590,400],[1.5,2.15,500,408],[2.9,2.2,496,410],[4.5,2.15,508,410],[5.3,2.1,496,402],[7,1.62,470,346]],lt);
  const lum_=VB.map((V,i)=>sm(w(lt,CT.b.leve+i*.16,CT.b.leve+.55+i*.16)));
  const pose=(c,V,i)=>{const s=pv(V.y)*1.12,u=lt-CT.b.arrive[i],q=w(u,-V.d0/74,0),d=V.d0*(1-(q<.85?q*1.081:1-Math.pow((1-q)/.15,2)*.0811)),x=V.x+Math.max(0,d),va=q<1;
    const porteG=[[-9,{lean:.14,k:0,g:[-26,-52],b:[13,-62],a:.55}],[0,{lean:.16,k:0,g:[-26,-52],b:[12,-60],a:.5}],[.16,{lean:.04,k:0,g:[-27,-55],b:[4,-46],a:.3}],[.32,{lean:.12,k:.2,g:[-26,-52],b:[-8,-34],a:.05}],[.62,{lean:.36,k:.9,g:[-22,-38],b:[-22,-14],a:-.2},1],[.72,{lean:.42,k:1,g:[-22,-34],b:[-25,-10],a:-.25}],[CT.b.pose,{lean:.78,k:1,g:[-22,-34],b:[-38,2],a:0}],[1.3,{lean:.82,k:1,g:[-22,-30],b:[-38,2],a:0}],[1.9,{lean:.3,k:1,g:[-24,-40],b:[-38,2],a:0}],[1e3,{lean:.3,k:1,g:[-24,-40],b:[-38,2],a:0}]],P=suite(porteG,u);
    const L=lum_[i];P.lean=lerp(P.lean,-.1,L);P.g=[lerp(P.g[0],-20,L),lerp(P.g[1],-74,L)];P.lean+=va?.03*Math.sin(foulee(d,s)*2):.012*Math.sin(t*1.8+i);
    const ch=bmp(u-.6,.05,.3);const gb=()=>{c.save();c.translate(x+P.b[0]*s,V.y+P.b[1]*s);c.rotate(P.a+(va?Math.sin(foulee(d,s)*2)*.04:0));DV.gerbe(c,0,0,s*1.15);c.restore()};
    if(u<.35)gb();PERSO.vill(c,x,V.y+ch*1.5,s,t,{k:V.k,ph:foulee(d,s),still:!va,tete:-.25*L+.2*bmp(u-.9,.3,.7),P});if(u>=.35)gb();
    if(L>0)lum(c,x+P.g[0]*s,V.y+(P.g[1]-14)*s,34*s,.55*L);poudre(c,x-6,V.y+1,(u-.6)*1.3,.3,41+i);poudre(c,x-38*s,V.y+2,(u-CT.b.pose)*1.3,.22,51+i)};
  /* les deux premiers sont derrière les bornes du chemin, le dernier devant */
  scene(c,t,{perso:c=>{pose(c,VB[0],0);pose(c,VB[1],1)}});pose(c,VB[2],2);
  vent(c,lt-5,2,12,37,300,470,300);c.restore();nuit(c,.06);DEC.front(c)};

/* C · la cloche veut sonner, les racines la retiennent ; la poussière tombe, et l'on descend jusqu'au Sonneur, qui chante seul */
intro[2]=(p,t,lt,st,c)=>{cam(c,[[0,2.75,TX+4,136],[.8,2.95,TX,132],[2.6,3.1,TX,134],[4.3,1.9,600,300],[5.4,1.85,700,372],[7,2.05,712,392]],lt);
  const ti=CT.c.tir.reduce((z,a,i)=>z+bmp(lt-a,.09,.5)*[1,.8,.45][i],0),vb=CT.c.tir.reduce((z,a)=>z+(lt>a&&lt<a+.45?Math.sin((lt-a)*70)*(1-(lt-a)/.45):0),0),cy=TP(TX,-150)[1];
  scene(c,t,{noSonneur:true});
  /* la cloche tire d'un côté, puis de l'autre ; les racines se tendent */
  c.save();c.translate(TX+(vb*1.4+ti*3)*(lt>1.7&&lt<2.25?-1:1),cy);c.scale(1-.05*ti,1+.035*ti);c.rotate(ti*.05*(lt>1.7&&lt<2.25?-1:1));c.translate(-TX,-cy);bride(c,t,clp((lt+.06)/CT.c.prend,0,1),ti*.8);c.restore();
  CT.c.tir.forEach((a,i)=>{const k=[1,.8,.4][i];poudre(c,TX,cy+44,(lt-a-.05)*1.1,.36*k,61+i,'120,130,120');eclat(c,TX+(i%2?-22:22),cy+38,lt-a-.04,6*k|0,['#3a2f22','#6d5236','#4d6a3a'],60*k,71+i,cy+190)});
  /* une feuille arrachée tombe de la baie jusqu'au Sonneur : la caméra la suit */
  {const u=w(lt,...CT.c.feuille);if(u>0&&u<1){const x=lerp(TX+14,SON.x-120,sm(u))+Math.sin(u*13)*16,y=lerp(cy+34,SON.y-6,Math.pow(u,1.25));c.save();c.translate(x,y);c.rotate(Math.sin(u*13)*.9);c.scale(1,.5+.5*Math.abs(Math.cos(u*10)));f(c,[[-6,0],[0,-4.4,6,0],[0,4.4,-6,0]],'#7c8a46');tr(c,[[-6,0],[5,0]],'#4d6a3a',.9);c.restore()}}
  const e=bmp(lt-4.9,.5,1.3);PERSO.sonneur(c,SON.x,SON.y-2,1.05,t,{lean:-.05*e+.03*Math.sin(t*1.7),tete:.16*e,leve:.9*sm(w(lt,5.5,5.9))*(1-.4*sm(w(lt,6.3,6.8))),chime:lt<CT.c.chime+.95?w(lt,CT.c.chime,CT.c.chime+.95):0});PERSO.notes(c,SON.x-26,SON.y-84,t,.9);c.restore();nuit(c,.03);DEC.front(c)};

/* D · le perdu : le vent souffle sa bougie, il tombe à genoux, les racines le prennent et le traînent dans le noir ; des yeux s'ouvrent (80-cine-spectacle.js) */
const FS=FILMS3({scene,suite,pv,foulee,mur,bougieSol,vent,eclat,poudre,bmp,nuit},CT.d,CT.o3.film);
intro[3]=(p,t,lt,st,c)=>FS.perdu(c,lt,t);

/* E · le Veilleur entre, les yeux du bois s'ouvrent, il lève sa lanterne : ils reculent */
intro[4]=(p,t,lt,st,c)=>{const E=CT.e,u=clp(lt/E.walk,0,1),x=lerp(E.from,VX,sm(u)),k=sm(w(lt,E.leve,E.leve+.5))*(1-.35*sm(w(lt,5.2,5.9))),z=1.1-.1*sm(w(lt,.2,3.2));camS(c,z,lerp(400,480,sm(w(lt,.2,3.2))),lerp(300,270,sm(w(lt,.2,3.2))));
  scene(c,t,{lieu:{marq:1},lan:sm((x-40)/170)*(.7+.5*k),back:(c,t)=>SC3.WOOD.forEach((e,i)=>{const pr=Math.abs(e[0]-VX)/700,fe=sm(w(lt,E.leve+.3+pr*.8,E.leve+.6+pr*.8));yeux(c,e[0]+(e[0]<VX?-8:10)*fe,e[1]-6,e[2]*(1.15-.15*fe),.95*sm((lt-E.yeux[0]-i*E.yeux[1])/E.yeux[2])*(1-(i%3===2?.5:.92)*fe),t,i)})});
  lacher(c,t,lt-E.leve-E.lache);
  const r=veil(c,x,u<1?'walk':k>.02?'raise':'idle',lt,u<1?{}:{k,glow:1});if(k>0&&r)lum(c,r.lx,r.ly,70+60*k,.45*k);c.restore();nuit(c,.08-.06*sm(lt/3));DEC.front(c);LB.title(c,lt,E.titre,{col:LB.CH_COL[3],sub:_('Chapter III · Hollow Roots','Chapitre III · Hollow Roots')})};
/* outro 1 · il marche jusqu'à la lanterne morte, tend la sienne, l'étincelle passe et la flamme prend d'un coup */
outro[0]=(p,t,lt,st,c)=>{const O=CT.o1,x=lerp(VX-40,VX+92,sm(w(lt,0,1.75))),fy=tel()?TEL.o1fy:O.fy,ig=sm(w(lt,O.ig,O.ig+.22))*(1+.35*bmp(lt-O.ig,.16,.7));
  cam(c,[[0,1.75,330,fy],[1.7,2,420,fy+24],[3,2.12,440,fy+30],[3.3,1.98,440,fy+24],[6,1.55,440,fy-26]],lt);scene(c,t,{lieu:ABIME,ph:3,lan:1,nappes:[napL(ig*(.94+.06*Math.sin(t*6)))]});
  c.save();c.translate(LP.x,LP.y+38*LP.s);c.rotate(.05*bmp(lt-O.ig,.06,.5)*Math.sin(lt*22));c.translate(-LP.x,-LP.y-38*LP.s);lanterne(c,Math.min(1.25,ig),t);c.restore();
  const k=sm(w(lt,1.7,2.2))*(1-sm(w(lt,O.baisse,O.baisse+1))),r=veil(c,x,lt<1.75?'walk':'raise',t,lt<1.75?{}:{k,glow:1}),L=r&&r.lx!=null?[r.lx,r.ly]:[x+60,HYF-150],u=w(lt,O.spark,O.ig),at=v=>[lerp(L[0],FL[0],v),lerp(L[1],FL[1],v)-Math.sin(v*Math.PI)*34];
  if(u>0&&u<1){const e=u*u*(1.6-.6*u);LB.fx.ruban(c,v=>at(v)[0],v=>at(v)[1],Math.max(0,e-.38),e,.62,t,LB.fx.RUBAN.or);const q=at(e);lum(c,q[0],q[1],16,.9);el(c,q[0],q[1],3,3,'#fff6d6')}
  const z=lt-O.ig;if(z>0){lum(c,FL[0],FL[1],60+90*bmp(z,.1,.9),.75*bmp(z,.08,1.1));if(z<1.4)onde(c,FL[0],FL[1]+30,12+z*150,'255,222,150',(1-z/1.4)*.55,1.8,.16);const q=rn(17);for(let i=0;i<16;i++){const a=q(),b=q(),T=.7+q()*1.1,v=z/T;if(v>=1)continue;c.globalAlpha=1-v;el(c,FL[0]+(a-.5)*70*v+Math.sin(z*6+i)*4,FL[1]-v*(40+60*b)+v*v*14,1.7*(1-v*.5),1.7*(1-v*.5),i%3?'#ffd98e':'#fff3c4')}c.globalAlpha=1}
  const cw=w(lt,O.clochette[0],O.clochette[0]+O.clochette[1]);if(cw>0&&cw<1)for(let i=0;i<2;i++)onde(c,L[0]-4,L[1]+26,6+cw*22+i*8,'246,232,180',(1-cw)*.55,1.2);
  c.restore();nuit(c,.14*(1-Math.min(1,ig)));DEC.front(c)};

/* outro 2 · au matin, les perdus rouvrent les yeux : l'un regarde ses mains, un autre aide le dernier à se lever, puis ils rentrent */
const M_=(...K)=>K.map(k=>[k[0],{lean:k[1],k:k[2],g:k[3],r:0,te:k[4]||0},k[5]||0]);
const REV=[{k:0,x:560,y:449,T:M_([0,.78,1,[-24,-6],.3],[.9,.8,1,[-24,-6],.3],[1.4,.24,1,[-22,-30],-.1],[1.7,.2,1,[-25,-48],.22],[2.35,.2,1,[-26,-50],.26],[2.55,.44,1,[-24,-24],.1],[3,.02,0,[-20,-40],-.1,2],[3.35,.08,0,[-22,-36],0],[99,.08,0,[-22,-36],0])},
 {k:1,x:668,y:455,f:1,T:M_([0,.3,1,[-20,-26],.25],[.55,.3,1,[-20,-26],.25],[1.05,.02,0,[-20,-44],0,2],[1.6,.1,0,[-24,-46],.1],[2.1,.5,.15,[-34,-34],.05],[2.45,.52,.2,[-36,-32],.05],[2.95,-.06,0,[-30,-52],0,2],[3.5,.04,0,[-28,-50],0],[99,.06,0,[-22,-38],0])},
 {k:2,x:726,y:455,T:M_([0,.86,1,[-24,-5],.35],[1.5,.86,1,[-24,-5],.35],[1.95,.4,1,[-26,-24],-.05],[2.4,.36,1,[-26,-33],-.1],[2.95,.0,0,[-29,-51],-.05,2],[3.5,.06,0,[-28,-50],0],[99,.08,0,[-22,-38],0])}];
outro[1]=(p,t,lt,st,c)=>{const O=CT.o2;monteCadre(c,TEL.o2,()=>{cam(c,[[0,2.05,640,400],[1.3,2.15,640,404],[3,2.05,632,400],[4.3,1.6,560,370],[7,1.08,450,286]],lt);
  scene(c,t,{lieu:ABIME,ph:4,lan:.35,luc:0,nappes:[napL(.35)],back:(c,t)=>O.x.forEach((x0,i)=>{const d=Math.max(0,lt-1-i*.5)*22,x=x0-90-d;PERSO.vill(c,x,433+i%3,.44+(i%3)*.03,t,{k:i%3,ph:foulee(d,.44)+i*1.9,still:d<=0,out:true,vide:true,fume:0,gris:.32,P:{lean:.1,k:0,g:[-20,-36]}})}),perso:c=>{
  REV.forEach((V,i)=>{const s=pv(V.y)*1.18,P=suite(V.T,lt),u=lt-O.part[i],d=u<=0?0:58*(u<.6?u*u/1.2:u-.3),tour=V.f?sm(w(lt,3.55,4.05)):1,x=V.x-d,y=V.y-(V.y>452?3:0)*sm(w(u,0,1.5)),mv=d>0,q=Math.sin(foulee(d,s)*2);if(mv){P.lean+=.03*q;P.g=[P.g[0]+3*q,P.g[1]]}P.lean+=.015*Math.sin(t*1.9+i);
    const o={k:V.k,still:!mv,ph:foulee(d,s),out:true,vide:true,fume:0,tete:P.te,yeux:lt<[.9,.4,1.6][i]?0:1,P};
    /* il se retourne en passant par le dos : jamais un corps écrasé */
    if(V.f&&tour<1)tour<.5?(tour<.25?mur(c,x,y,s,t,o,true):PERSO.vill(c,x,y,s,t,Object.assign({},o,{dos:1,still:true,P:null}))):(tour<.75?PERSO.vill(c,x,y,s,t,Object.assign({},o,{dos:1,still:true,P:null})):PERSO.vill(c,x,y,s,t,o));else PERSO.vill(c,x,y,s,t,o);
    const lv=O.leve[i];eclat(c,V.x+4,V.y-34*s,lt-lv,14,['#5a4128','#7a5a36','#35251a','#a08455'],70,90+i,V.y+4);poudre(c,V.x,V.y+2,(lt-lv)*1.1,.35,95+i,'196,186,150')});}});
  lanterne(c,.9,t);
  veil(c,VX,'idle',t);c.restore()});nuit(c,.2*(1-sm(p*1.6)));chaud(c,.07*sm(p));c.save();c.globalAlpha=.4;DEC.front(c);c.restore()};

/* outro 3 · la lumière grimpe la tour, la caméra monte avec elle ; puis une étincelle court et allume le cercle, bougie après bougie */
outro[2]=(p,t,lt,st,c)=>FS.tour(c,lt,u=>montee(u,t,c));
function montee(lt,t,c){const O=CT.o3,up=Math.pow(sm(w(lt,...O.mont)),.9),N=O.n,b=sm((up-.7)/.3),[T0,DT]=O.cercle,fin=T0+N*DT;let tot=0;
  const pos=i=>{const a=i/N*TAU+Math.PI*.5;return[TX+Math.cos(a)*O.rx,O.cy+Math.sin(a)*O.ry,Math.sin(a)]},al=i=>sm(w(lt,T0+i*DT,T0+i*DT+.22));
  const cand=(c,i)=>{const [x,y]=pos(i),u=al(i),z=lt-T0-i*DT;c.save();c.translate(x,y);c.scale(1.45,1.45);el(c,-2,0,6,1.6,'rgba(8,26,34,.4)');c.fillStyle='#cbb98c';c.fillRect(-2.4,-9,4.8,9);c.fillStyle='#efe3bd';c.fillRect(-1,-8.4,2,8);if(u>0){const f_=1+.7*bmp(z,.1,.4);lum(c,0,-13,17*f_,.5*u*f_);DV.flamme(c,0,-9,11*u*f_,t,i)}c.restore()};
  const court=(c,av)=>{const v=(lt-T0)/DT;if(v<-1||v>N)return;const q=pos(v);if((q[2]>=0)!==av)return;for(let j=6;j>=0;j--){const e=pos(v-j*.16);c.globalAlpha=1-j/7;el(c,e[0],e[1]-16-Math.abs(Math.sin(v*Math.PI))*5,2.6-j*.3,2.6-j*.3,j?'#ffcf7a':'#fffbe0')}c.globalAlpha=1;lum(c,q[0],q[1]-16,22,.8)};
  for(let i=0;i<N;i++)tot+=al(i)/N;
  scene(c,t,{lieu:ABIME,nappes:[napL(1),['nC',TX,444,250,36,['rgba(255,206,122,.34)','rgba(248,184,108,.24)','rgba(226,156,96,.13)'],tot]],back:c=>{for(let i=0;i<N;i++)if(pos(i)[2]<0)cand(c,i);court(c,false)},baie:c=>{monte(c,up,t);baie(c,b*(1+.25*bmp(lt-T0+.05,.1,.8)))}});
  /* le front de lumière soulève feuilles et poussière d'or le long de la pierre */
  if(up>0&&up<1){const yT=lerp(436,72,up),q=rn(5);for(let i=0;i<14;i++){const v=(lt*1.3+q())%1;c.globalAlpha=(1-v)*.9;el(c,TX+(q()-.5)*140,yT+10-v*46+q()*16,1.6,1.6,i%3?'#ffd98e':'#fff3c4')}c.globalAlpha=1}
  for(let i=0;i<N;i++)if(pos(i)[2]>=0)cand(c,i);court(c,true);
  const rr=w(lt,fin,fin+1.1);if(rr>0&&rr<1){onde(c,TX,O.cy,O.rx*(1+rr*.5),'255,222,150',.7*(1-rr),2.2,O.ry/O.rx);const q=rn(8);for(let i=0;i<22;i++){const a=q()*TAU,h=q();c.globalAlpha=1-rr;el(c,TX+Math.cos(a)*O.rx*(1+rr*.12),O.cy+Math.sin(a)*O.ry-rr*(30+60*h),1.6,1.6,'#ffd98e')}c.globalAlpha=1}
  lanterne(c,1,t);return up}

/* outro 4 · la cloche sonne à toute volée, la poussière tombe, les oiseaux partent ; le Sonneur s'arrête, écoute, et répond */
outro[3]=(p,t,lt,st,c)=>{const O=CT.o4,bell=[TX,TP(TX,-140)[1]];cam(c,[[0,2.7,TX,140],[.88,2.9,TX,138],[1.02,2.66,TX,141],[2,2.6,TX+6,144],[3.9,1.75,650,320],[4.6,1.9,724,386],[7,2.1,732,408]],lt);
  let ec=0;O.glas.forEach(n=>{const d=lt-n;if(d>0&&d<O.duree)ec=Math.max(ec,1-d/O.duree)});
  scene(c,t,{lieu:ABIME,noSonneur:true,nappes:[napL(1)],baie:c=>{monte(c,1,t);baie(c,.8+.2*ec)}});lanterne(c,1,t);DEC.ringBell(O.glas.map(n=>lt-n));
  O.glas.forEach((n,j)=>{const d=lt-n;eclat(c,TX-14,bell[1]+36,d-.03,7,['#7f8c74','#4d6a3a','#c9a869'],70,104+j,bell[1]+230);if(d>0&&d<2.2){const b=d/2.2;for(let i=0;i<3;i++)onde(c,bell[0],bell[1],30+av(b)*(230+i*40)-i*22,'255,230,166',(1-b)*(.7-i*.18),2.8*(1-b)+.5-i*.1,.92)}});
  /* oiseaux surpris par le premier coup */
  {const u=lt-O.oiseaux;if(u>0&&u<2.6){const q=rn(23);for(let i=0;i<7;i++){const a=q(),b=q(),e=q(),v=u-a*.18;if(v<=0)continue;const x=TX+(a-.5)*70+(b-.35)*230*v,y=bell[1]-34-v*(70+50*e)+Math.sin(v*5+i)*5,z=3.6+2.4*e,h=Math.sin(v*19+i*2)*z*.9;c.strokeStyle='#0d1f26';c.lineWidth=1.5;c.lineCap='round';c.beginPath();c.moveTo(x-z*1.5,y-h);c.quadraticCurveTo(x-z*.5,y-h*.5-1,x,y);c.quadraticCurveTo(x+z*.5,y-h*.5-1,x+z*1.5,y-h);c.stroke()}}}
  const ec2=sm(w(lt,3.35,3.75))*(1-sm(w(lt,4.7,5.1))),rep=sm(w(lt,5,5.22));let ch=-1;const d5=lt-O.reponse;if(d5>0&&d5<1.1)ch=d5/1.1;
  PERSO.sonneur(c,SON.x+8,SON.y+4,1.26,t,{chime:ch,lean:.07*ec2-.05*rep,tete:.24*ec2+.08*rep,leve:-.25*ec2+rep*(1+.14*Math.sin(Math.max(0,d5)*15)*Math.exp(-Math.max(0,d5)*1.6))});if(lt<3.3||lt>5.1){c.save();c.globalAlpha=lt<3.3?1-sm(w(lt,2.9,3.3)):sm(w(lt,5.1,5.6));PERSO.notes(c,SON.x-28,SON.y-100,t,.9);c.restore()}
  c.restore();nuit(c,.02);DEC.front(c)};

/* outro 5 · le nord : une rafale traverse la plaine, la fenêtre lutte, la neige glisse du rocher, la lumière meurt */
outro[4]=(p,t,lt,st,c)=>{const Q=CT.o5;cam(c,[[0,1,480,270],[1.6,1.03,490,270],[5.3,1.42,622,270],[5.62,1.44,624,268],[7,1.3,590,268]],lt);nord(c,lt,t);
  {const u=lt-Q.rafale;if(u>0&&u<3.4){const q=rn(41);c.lineCap='round';for(let i=0;i<46;i++){const a=q(),b=q(),e=q(),v=u-a*1.7;if(v<=0||v>1.5)continue;const x=-120+v*(760+380*e),y=210+b*300+Math.sin(v*4+i)*18,l=40+70*e;c.globalAlpha=.55*Math.sin(v/1.5*Math.PI);c.strokeStyle='#eef6fb';c.lineWidth=.8+1.6*e;c.beginPath();c.moveTo(x-l,y+6);c.quadraticCurveTo(x-l*.4,y-7,x,y+Math.sin(v*6)*4);c.stroke()}c.globalAlpha=1;for(let i=0;i<4;i++)poudre(c,80+u*330+i*70-120,456+i*8,.12+((u*.6+i*.23)%1),1.5,111+i,'214,228,238')}}
  {const u=lt-Q.neige;poudre(c,700,442,u*.9,.8,121,'214,228,238');eclat(c,706,408,u,12,['#d3e0e7','#a9c0cd','#eef6fb'],46,122,446)}
  c.restore();vnord(c)};
/* outro 6 · le carton « à suivre » */
outro[5]=(p,t,lt,st,c)=>{LB.nextCard(c,lt,{n:4,name:'Frostbound',col:LB.CH_COL[4],decor:c=>livre2(c,lt,t)})};

  /* ---- outro 5, le nord : même monde que le C4 (gris-bleu d'acier, pics, grande lune derrière les nuages) ; la tour, pas encore découverte, reste une silhouette sombre ; sa fenêtre s'éteint au gris ---- */
  let NL=null;LB.mem.set('c3-nord',{uses:['intro','outro'],free:()=>{if(NL)for(const k in NL)LB.mem.zero(NL[k]);NL=null}});
  const pics=(c,base,h,seed,T,pas)=>{const r=rn(seed),X0=-220,X1=W+220,S=[];let x=X0;while(x<X1){const w=pas*(.7+r()*.8),hh=h*(.45+r()*.7);S.push([x,w,hh]);x+=w*.62}
    S.forEach(([x,w,hh],i)=>{const y=base,sx=x+w*(.46+((i*7)%5)*.03),top=y-hh,k=n=>((i*13+n*7)%10)/10;poly(c,[[x-w*.12,y+60],[x+w*.14,y-hh*.3],[x+w*.24,y-hh*.46],[sx-w*.08,y-hh*.84],[sx,top],[sx+w*.1,y-hh*.8],[x+w*.76,y-hh*.42],[x+w*.9,y-hh*.2],[x+w*1.14,y+60]],T[0]);
      poly(c,[[sx,top],[sx+w*.1,y-hh*.8],[x+w*.76,y-hh*.42],[x+w*.9,y-hh*.2],[x+w*1.14,y+60],[sx+w*.06,y+60],[sx-w*.04,y-hh*.3],[sx+w*.05,y-hh*.55]],T[1]);
      poly(c,[[sx,top],[sx+w*.1,y-hh*.8],[sx+w*(.17+k(1)*.06),y-hh*.62],[sx+w*.09,y-hh*.66],[sx+w*.05,y-hh*.52],[sx-w*.01,y-hh*.68],[sx-w*.07,y-hh*.62],[sx-w*.08,y-hh*.84]],T[2])})};
  const neige=(c,pts,T,h)=>{const p=new Path2D();DV.suite(p,pts,true);p.lineTo(W+240,H+40);p.lineTo(-240,H+40);p.closePath();c.fillStyle=T[0];c.fill(p);c.save();c.clip(p);c.translate(0,h);c.fillStyle=T[1];c.fill(p);c.translate(0,h*2.2);c.fillStyle=T[2];c.fill(p);c.restore();c.strokeStyle='rgba(226,240,250,.55)';c.lineWidth=1.4;const q=new Path2D();DV.suite(q,pts,true);c.stroke(q)};
  function bakeN(){if(NL)return;const k=1.5,lay=fn=>LB.cacheLayer(W+400,H,c=>{c.translate(200,0);fn(c)},{k});NL={
    fond:lay(c=>{c.fillStyle=lin(c,0,0,0,H,[[0,'#0b1522'],[.36,'#1c3247'],[.62,'#3d5a70'],[.8,'#7b95a5']]);c.fillRect(-200,0,W+400,H);B(c,null,[-200,20,W+400,200],40,'rgba(150,186,214,.05)',5,-.05,280,16);const r=rn(12);for(let i=0;i<150;i++){c.fillStyle='rgba(232,242,250,'+(.1+r()*.5)+')';c.fillRect(-200+r()*(W+400),r()*r()*240,1.2,1.2)}
      const m=new Path2D(),M=[300,170,84];m.arc(...M,0,TAU);LB.da.glow(c,300,170,170,'170,196,214',.2);c.fillStyle=lin(c,0,86,0,254,[[0,'#dbe6ea'],[1,'#8fa7b5']]);c.fill(m);c.save();c.clip(m);[[-.3,-.3,.34,.22,.3],[.3,.1,.26,.3,.6],[-.25,.45,.3,.16,0]].forEach(q=>el(c,300+q[0]*84,170+q[1]*84,q[2]*84,q[3]*84,'rgba(120,146,164,.34)',q[4]));B(c,null,[216,86,168,168],40,'rgba(240,248,252,.12)',9,-.35,50,8);c.restore();
      const L=[300,170];LB.da.banc(c,250,318,460,96,11,'#4a6579','#a9bfcb','rgba(30,50,68,.42)',L);LB.da.banc(c,760,276,440,90,23,'#33495c','#7b94a4','rgba(20,36,52,.45)',L);LB.da.banc(c,-30,262,360,80,31,'#54707f','#a9bfcb','rgba(36,56,72,.4)',L);
      pics(c,392,150,5,['#6f8a9a','#5b7687','#b9cbd4'],150);c.fillStyle=lin(c,0,290,0,410,[[0,'rgba(150,176,192,0)'],[1,'rgba(168,192,206,.75)']]);c.fillRect(-200,290,W+400,120);pics(c,418,104,9,['#4b6678','#3a5467','#93abb9'],128);c.fillStyle=lin(c,0,340,0,430,[[0,'rgba(150,176,192,0)'],[1,'rgba(160,186,202,.7)']]);c.fillRect(-200,340,W+400,90)}),
    sol:lay(c=>{const s=rn(21);
      /* sapins noirs sous la neige, au pied des pics */
      for(let i=0;i<46;i++){const x=-200+i*30+s()*18,h=20+s()*26,y=414+s()*6;if(Math.abs(x-640)<74)continue;poly(c,[[x-h*.24,y],[x,y-h],[x+h*.24,y]],'#2c4456');poly(c,[[x,y-h],[x+h*.24,y],[x+h*.1,y],[x+h*.02,y-h*.6]],'#7d97a6')}
      neige(c,[[-240,432],[-60,414],[120,426],[330,404],[480,420],[640,398],[800,420],[980,408],[1200,428]],['#a5bcca','#7f9bac','#668497'],5);
      /* rocher et tour : silhouette commune de la tour du hub, sombre et sans matière */
      /* l'éperon rocheux : il sort de la neige (sa base est enfouie), plateau plat plus large que le socle de la tour, pans côté lune à gauche, neige sur les replats */
      poly(c,[[528,472],[540,436],[556,424],[562,410],[580,404],[586,391],[694,391],[702,402],[716,406],[724,420],[738,430],[748,472]],'#1a2a38');
      poly(c,[[528,472],[540,436],[556,424],[562,410],[580,404],[586,391],[600,391],[596,408],[582,418],[578,434],[562,446],[556,472]],'#3a5568');poly(c,[[612,391],[640,391],[632,410],[618,420],[614,440],[600,440],[606,414]],'#26394a');poly(c,[[694,391],[702,402],[716,406],[724,420],[738,430],[748,472],[700,472],[690,430],[678,412],[676,391]],'#121f2b');
      [[[554,425],[561,410.5],[580,404],[587,409],[572,416],[566,424]],[[534,446],[541,435],[556,424],[566,431],[552,440],[544,452]],[[698,404],[703,401.6],[716,405.6],[724,417],[712,412]]].forEach((q,i)=>poly(c,q,i<2?'#a9c0cd':'#7f9aaa'));
      poly(c,[[584,392],[588,387.6],[692,387.6],[697,392],[688,394.6],[664,393],[640,395],[612,393],[596,395.4]],'#9db6c4');LB.da.fleche(c,640,391,122,'#111d2a','#0b141e');
      /* congère contre le socle */
      f(c,[[590,391.6],[598,386,606,389.4],[622,392.4,640,390.4],[660,388.4,676,390],[686,387.6,692,391.6],[640,396,590,391.6]],'#b7ccd7');
      neige(c,[[-240,462],[-40,448],[180,464],[400,440],[610,422],[760,440],[960,430],[1200,452]],['#bccfd9','#93adbc','#7793a5'],6);
      /* la route perdue : poteaux que la neige avale, de moins en moins hauts */
      [[118,520,62],[250,486,42],[356,462,29],[440,446,20],[506,435,14],[556,427,10]].forEach(([x,y,h],i)=>{poly(c,[[x-h*.6,y+h*.1],[x,y-1],[x+h*.1,y+1],[x-h*.5,y+h*.18]],'rgba(38,60,78,.35)');c.save();c.translate(x,y);c.rotate((i%2?.1:-.08));c.fillStyle='#22333f';c.fillRect(-h*.05,-h,h*.1,h*1.02);c.fillStyle='#6d8798';c.fillRect(-h*.05,-h,h*.03,h);if(i<4){c.fillStyle='#22333f';c.fillRect(-h*.05,-h*.84,h*.42,h*.07)}c.fillStyle='#e3edf2';c.beginPath();c.ellipse(0,-h,h*.1,h*.05,0,0,TAU);c.fill();c.restore();c.fillStyle='#d3e0e7';c.beginPath();c.ellipse(x,y+1,h*.2,h*.06,0,0,TAU);c.fill()});
      neige(c,[[-240,510],[-40,520],[150,502],[380,524],[600,500],[820,516],[1010,496],[1200,506]],['#9db5c3','#7391a3','#587589'],8)}),
    brume:LB.cacheLayer(320,70,c=>{const r=rn(3);for(let i=0;i<9;i++){c.save();c.translate(60+r()*200,35+(r()-.5)*12);c.scale(1,.24);const w=50+r()*40,g=c.createRadialGradient(0,0,0,0,0,w);g.addColorStop(0,'rgba(206,222,232,.5)');g.addColorStop(1,'rgba(206,222,232,0)');c.fillStyle=g;c.fillRect(-w,-w,2*w,2*w);c.restore()}},{k:1})}}
  const N_R=rn(4711),N_S=Array.from({length:120},(_,i)=>{const q=N_R;return[q(),q(),q(),q(),i%3]});
  function flocons(c,t,n,vx,col){c.fillStyle=col||'#eef6fb';const E=W+360;for(let i=0;i<n;i++){const s=N_S[i],z=s[4]+1,x=((s[0]*E+t*vx*(z*.5+.3)+Math.sin(t*(.8+s[2])+i)*10)%E+E)%E-180,y=(s[1]*(H+20)+t*(26+z*20))%(H+20)-10,r=.7+z*.55+s[3]*.5;c.globalAlpha=.25+z*.2;c.beginPath();c.ellipse(x,y,r*1.25,r,.4,0,TAU);c.fill()}c.globalAlpha=1}
  function nord(c,lt,t){LB.mem.use('c3-nord');bakeN();c.drawImage(NL.fond,-200,0,W+400,H);
    const br=(y,n,sd,a,v)=>{for(let i=0;i<n;i++){const r=rn(sd+i*5),w=300+r()*260,S=W+800,x=((r()*S+t*v*(.7+r()*.6))%S)-600;c.globalAlpha=a*(.7+r()*.5);c.drawImage(NL.brume,x,y+r()*26-w*.12,w,w*.24)}c.globalAlpha=1};
    br(368,5,40,.6,9);c.drawImage(NL.sol,-200,0,W+400,H);
    /* la fenêtre du clocher : bleue, elle vacille, puis il ne reste que le gris de la vitre */
    const s=270/186,yb=391-8*s,v=clp(1-sm((lt-CT.o5.vitre[0])/CT.o5.vitre[1]),0,1),fv=v*(.72+.28*Math.sin(t*7.1)*Math.sin(t*2.7+1));c.save();c.translate(640,yb);c.scale(s,s);const w=new Path2D('M-7.4 -96V-111Q-7.4 -120 0 -120Q7.4 -120 7.4 -111V-96Z');c.fillStyle='#66737c';c.fill(w);c.globalAlpha=fv;c.fillStyle='#8fc8ea';c.fill(w);c.fillStyle='#e4f5ff';c.beginPath();c.ellipse(0,-104,3,7*(.6+.4*fv),0,0,TAU);c.fill();c.globalAlpha=1;c.strokeStyle='#111d2a';c.lineWidth=1.4;c.beginPath();c.moveTo(0,-121);c.lineTo(0,-96);c.moveTo(-8,-107);c.lineTo(8,-107);c.stroke();c.restore();
    br(414,4,70,.5,-13);
    /* neige soulevée au ras du sol */
    c.lineCap='round';for(let i=0;i<9;i++){const u=((t*.16+i*.37)%1),x=-160+u*(W+320),y=452+((i*37)%70),l=60+((i*23)%60);c.globalAlpha=.5*Math.sin(u*Math.PI);c.strokeStyle='#e6f0f6';c.lineWidth=1.3;c.beginPath();c.moveTo(x-l,y+3);c.quadraticCurveTo(x-l*.4,y-5,x,y+Math.sin(t*2+i)*2);c.stroke()}c.globalAlpha=1;
    flocons(c,t,LB.lowMem?60:120,34)}
  let vn=null;const vnord=c=>{if(!vn)vn=LB.cacheLayer(W,H,q=>{const g=q.createRadialGradient(W*.52,H*.5,H*.5,W*.5,H*.5,H*1.05);g.addColorStop(0,'rgba(6,12,22,0)');g.addColorStop(1,'rgba(6,12,22,.62)');q.fillStyle=g;q.fillRect(0,0,W,H)},{k:.5});c.drawImage(vn,0,0,W,H)};
  /* ---- outro 6 : le livre de glace, seul dans la nuit du nord ---- */
  function livre2(c,lt,t){LB.mem.use('c3-nord');bakeN();c.fillStyle=lin(c,0,0,0,H,[[0,'#060c15'],[.55,'#0e2233'],[1,'#23445a']]);c.fillRect(0,0,W,H);
    c.save();c.globalAlpha=.16;c.drawImage(NL.fond,-200,60,W+400,H);c.restore();
    /* table de neige */
    const E=LB.ailes.X+220;f(c,[[-E,H+20],[-E,470],[200,440,480,446],[760,440,W+E,474],[W+E,H+20]],'#3c5b70');f(c,[[-E,H+20],[-E,486],[200,456,480,462],[760,456,W+E,490],[W+E,H+20]],'#2c485c');tr(c,[[-E,470],[200,440,480,446],[760,440,W+E,474]],'rgba(200,224,238,.5)',1.4);
    const al=sm(lt/CT.o6.montee),bob=Math.sin(t*.9)*4,by=352+bob;c.save();c.globalAlpha=al;
    el(c,480,456,176-bob*3,13,'rgba(8,18,28,.5)');
    /* couverture : cuir pris dans la glace, coins de métal */
    f(c,[[480,by+58],[380,by+34,288,by+50],[270,by-36],[360,by-60,480,by-26],[600,by-60,690,by-36],[672,by+50],[580,by+34,480,by+58]],'#0c1c2b');f(c,[[480,by+52],[382,by+29,294,by+43],[277,by-34],[362,by-56,480,by-22],[598,by-56,683,by-34],[666,by+43],[578,by+29,480,by+52]],'#1d3a50');
    for(const s of[-1,1]){poly(c,[[480+s*203,by-34],[480+s*180,by-41],[480+s*184,by-27],[480+s*200,by-18]],'#7d9fb4');poly(c,[[480+s*186,by+43],[480+s*166,by+38],[480+s*170,by+27],[480+s*190,by+27]],'#5d7f95')}
    /* pages : tranches, puis page du dessus, bombée ; elles respirent */
    const res=Math.sin(t*1.1)*2;
    for(const s of[-1,1]){for(let k=4;k>=0;k--){const d=k*2.4,o=k*1.7;f(c,[[480,by-18+d],[480+s*70,by-70+d+(s>0?res:-res*.5),480+s*(184+o),by-48+d],[480+s*(178+o),by+32+d],[480+s*76,by+8+d,480,by+42+d]],k?['#a9c6d6','#7fa2b7','#9dbccd','#6f93a9'][k-1]:s<0?'#c3d9e4':'#dcebf2')}
      c.save();const p=new Path2D();p.moveTo(480,by-18);p.quadraticCurveTo(480+s*70,by-70+(s>0?res:-res*.5),480+s*184,by-48);p.lineTo(480+s*178,by+32);p.quadraticCurveTo(480+s*76,by+8,480,by+42);p.closePath();c.clip(p);
      f(c,[[480,by-24],[480+s*34,by-54],[480+s*30,by+30],[480,by+46]],s<0?'rgba(70,104,128,.5)':'rgba(96,132,156,.42)');f(c,[[480+s*96,by-80],[480+s*126,by-80],[480+s*88,by+50],[480+s*66,by+50]],'rgba(255,255,255,.3)');f(c,[[480+s*140,by-80],[480+s*148,by-80],[480+s*116,by+50],[480+s*108,by+50]],'rgba(255,255,255,.22)');
      B(c,null,[480+(s<0?-184:0),by-70,184,120],16,'rgba(90,128,152,.16)',31+s,.2*s,60,5);c.restore()}
    /* écriture à demi effacée, flocon gravé */
    c.lineCap='round';const Lg=(s,v,u0,u1,a)=>{c.strokeStyle='rgba(46,82,110,'+a+')';c.lineWidth=1.6;c.beginPath();for(let i=0;i<=10;i++){const u=u0+(u1-u0)*i/10,x=480+s*u*178,yt=by-18-Math.sin(u*2.2)*36+u*0,y=yt+v*62+u*2;i?c.lineTo(x,y+Math.sin(i*2.1+v*9)*.7):c.moveTo(x,y)}c.stroke()};
    for(let k=0;k<6;k++)Lg(-1,.2+k*.12,.16,[.88,.8,.9,.7,.84,.5][k],.62-k*.07);for(let k=0;k<2;k++)Lg(1,.84+k*.1,.2,.66-k*.2,.4);
    c.save();c.translate(576,by-16);c.scale(1,.86);c.rotate(-.06);c.strokeStyle='#2f6488';c.lineWidth=2;for(let k=0;k<6;k++){c.save();c.rotate(k*Math.PI/3);c.beginPath();c.moveTo(0,-3);c.lineTo(0,-25);c.moveTo(0,-11);c.lineTo(-6,-17);c.moveTo(0,-11);c.lineTo(6,-17);c.moveTo(0,-18);c.lineTo(-4,-22);c.moveTo(0,-18);c.lineTo(4,-22);c.stroke();c.restore()}c.restore();
    /* une page se soulève et retombe, sans se tourner */
    {const q=Math.pow(Math.max(0,Math.sin(t*.55)),2),a=q*.9,x1=480+Math.cos(a)*182,y1=by-48-Math.sin(a)*84,x2=480+Math.cos(a)*176,y2=by+32-Math.sin(a)*80;if(q>.01){f(c,[[480,by-18],[lerp(550,520,q),by-70-q*58,x1,y1],[x2,y2],[lerp(556,526,q),by+8-q*50,480,by+42]],'rgba(226,240,247,.94)');f(c,[[480,by-18],[lerp(550,520,q),by-70-q*58,x1,y1],[x1-10,y1+4],[lerp(550,520,q),by-58-q*54,480,by-10]],'#ffffff');tr(c,[[x1,y1],[x2,y2]],'#8fb2c6',1.4)}}
    /* cristaux de givre sur la tranche haute et la reliure */
    const r=rn(33);for(let i=0;i<22;i++){const s=i%2?1:-1,u=.1+r()*.88,x=480+s*u*184,y=by-18-Math.sin(u*2.4)*38+u*4-(u>.8?(u-.8)*10:0),h=9+r()*20,w=2.4+r()*3,l=(r()-.5)*9;poly(c,[[x-w,y+3],[x+l,y-h],[x+w,y+3]],'#a9cde0');poly(c,[[x+l,y-h],[x+w,y+3],[x+w*.1,y+3]],'#eefaff')}
    [[288,by+48,14],[318,by+44,9],[352,by+40,18],[640,by+42,12],[664,by+48,17],[604,by+38,10]].forEach(([x,y,h])=>{poly(c,[[x-3,y],[x+3,y],[x+.4,y+h]],'#9fc4d8');poly(c,[[x,y],[x+3,y],[x+.4,y+h]],'#e2f3fb')});
    /* signet */
    f(c,[[484,by+40],[500,by+58,490,by+82],[496,by+90],[486,by+87],[480,by+94],[480,by+80],[488,by+58,476,by+42]],'#4f86a8');tr(c,[[484,by+41],[499,by+58,489,by+82]],'#a9d6ee',1.2);
    c.restore();
    flocons(c,t,LB.lowMem?40:80,12);
    vnord(c)}
  /* légendes : les paroles de la berceuse (song) sont les 1re et 2e parties du chant du village ; formulations proposées, à confirmer par le projet Lore */
  const CAP={
   intro:[["Deep in the forest, a village looks after a tower. No one remembers why. People only say that it brings good luck, and that leaving it would bring bad luck.","Au cœur de la forêt, un village garde une tour. Personne ne sait plus pourquoi. On dit seulement qu'elle porte chance et que l'abandonner porterait malheur."],
     ['Seven brave souls stood united against adversity.',"Sept vaillants s'unirent contre l'adversité.",1],
     ['And the six followed the strongest, forever.','Et les six suivirent le plus fort, à jamais.',1],
     ["Every evening, the tower bell called the villagers home. But one night, it went silent. Some of them were in the forest. They never found their way back.","Chaque soir, la cloche de la tour appelait les villageois à rentrer. Mais une nuit, elle s'est tue. Certains étaient dans la forêt. Ils n'ont pas retrouvé leur chemin."],
     ['','']],
   outro:[["The Watcher relights the tower's lantern with the flame from his own. The same flame now burns in both.","Le Veilleur rallume la lanterne éteinte de la tour avec la flamme de sa propre lanterne. Les deux brûlent de la même flamme."],
     ["By morning, the lost ones have their light back. They remember nothing and go home to the village. There, people will say the tower brought them good luck.","Au matin, la lumière est revenue aux égarés. Ils ne se souviennent de rien et rentrent au village. Là-bas, on dira que la tour leur a porté chance."],
     ['They closed a ring around the enemy, so that it would never flee.',"Ils firent cercle autour de l'ennemi, pour qu'il ne s'enfuie jamais.",1],
     ["The man who was singing was a Bellringer. He rings the tower bell and sings the words the village repeats without understanding them. He will never leave it again.","Celui qui chantait était un Sonneur. Il fait sonner la cloche de la tour et chante ce que le village répète sans le comprendre. Il ne la quittera plus."],
     ["Far to the north, in a land cut off from the world by the cold, the light of another tower is fading. No one goes up to keep watch anymore. People have forgotten why it is there.","Loin au nord, dans une contrée que le froid a coupée du monde, une autre tour faiblit. Plus personne ne monte la garder. On a oublié pourquoi elle est là."],
     ['Chapter IV · Frostbound. To be continued.','Chapitre IV · Frostbound. À suivre.']]};
  const mkScenes=(k,sh)=>()=>CINE3_D[k].map((d,i)=>({d,en:CAP[k][i][0],fr:CAP[k][i][1],song:!!CAP[k][i][2],col:k==='outro'&&i===5?LB.CH_COL[4]:'',draw:sh[i],cue:cues3(k,i)}));
  return{plan3:FS.plan,
    intro:LB.cine.create({key:'intro',scenes:mkScenes('intro',intro)}),
    outro:LB.cine.create({tale:'outro',scenes:mkScenes('outro',outro)})}   /* tale : « Toute l'histoire » (shared/js/31-feats.js), l'outro n'a pas de clé de vue */
})();
const INTRO3=CINE3.intro,OUTRO3=CINE3.outro;
