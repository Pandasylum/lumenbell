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
  const nuit=(c,a)=>{if(a>0){c.fillStyle='rgba(6,20,34,'+a+')';c.fillRect(0,0,W,H)}},chaud=(c,a)=>{if(a>0){c.fillStyle='rgba(255,224,160,'+a*LB.access.voile()+')';c.fillRect(0,0,W,H)}};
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
  /* ---- lanterne du pied de la tour : socle de pierre pris dans les dalles, fer forgé, laiton riveté, verre à pans ---- */
  const LP=SC3.LP,FL=[LP.x,LP.y+18*LP.s];
  /* le socle, l'ombre, la mousse : cuits, un par palette */
  const SOC=new Map(),socle=c=>{const C=DV.pal();let m=SOC.get(C);if(!m){if(SOC.size>3)SOC.clear();m=LB.cacheLayer(96,46,q=>{q.translate(48-LP.x,30-472);const pi=DV.outils.pi,X=LP.x,mx=DV.mix;
      f(q,[[X-17,474],[X+17,474],[X+6,481],[X-40,481],[X-34,476]],C.omb);
      /* la terre du creux, les dalles qui serrent la pierre */f(q,[[X-23,474],[X-17,469],[X+20,468],[X+26,473],[X+20,478],[X-18,478]],mx(C.terre,'#050d12',.55));
      const rt=DV.outils.rn;f(q,[[X-15.2,475.6],[X+13,475.6],[X+19,471.4],[X+19,462],[X-9.4,462],[X-15.2,465.6]],pi.ton(.05));pi.taille(q,[[X+13.2,475.4],[X+18.8,471.2],[X+18.8,462.2],[X+13.2,465.8]],.62,rt(416),4);pi.taille(q,[[X-15,475.4],[X+13,475.4],[X+13,465.8],[X-15,465.8]],.4,rt(417),4);pi.taille(q,[[X-15,465.6],[X+13,465.6],[X+18.6,462],[X-9.2,462]],.76,rt(418),4);
      pi.taille(q,[[X-34,480],[X-14,480.5],[X-16,475.5],[X-31,475]],.5,DV.outils.rn(419),3);pi.taille(q,[[X+9,481],[X+31,479.5],[X+27,474.5],[X+12,476]],.56,DV.outils.rn(420),3);
      pi.plaque(q,[[X-16,473],[X-13,476],[X-4,476.4]],2.6,421);pi.plaque(q,[[X+13,467],[X+15,472],[X+20,472.5]],2.2,422);
      /* l'ombre du pied de fer sur la pierre */f(q,[[X-13,465],[X+7,465.4],[X+4,463.4],[X-9,463]],'rgba(4,14,20,.5)')},{k:5});SOC.set(C,m)}c.drawImage(m,LP.x-48,442,96,46)};
  /* choc : l'élan que prend la cage quand la flamme s'allume ; le pied ne bouge pas */
  function lanterne(c,lit,t,choc){const s=LP.s,q=Math.sin(t*1.1)*.03+(choc||0);socle(c);c.save();c.translate(LP.x,LP.y);c.scale(s,s);
    const Fe=['#2b4047','#16252b','#6d8b86','#a9c0b6'],La=['#a5783a','#5f4220','#d9ab5c','#f6dc9a'],riv=(x,y,r)=>{el(c,x+.25,y+.35,r,r,'rgba(20,14,8,.6)');el(c,x,y,r,r,La[2]);el(c,x+.2*r,y-.3*r,r*.45,r*.45,La[3])};
    /* le pied : platine boulonnée sur la pierre, balustre, tige à pans */
    f(c,[[-11,66],[-9,63.4],[10,63.4],[12,66],[11.6,68],[-10.6,68]],Fe[0]);f(c,[[-9,63.4],[10,63.4],[12,66],[-11,66]],Fe[2]);f(c,[[-11,66],[-3,66],[-3,68],[-10.6,68]],Fe[1]);for(const x of[-7.6,8.4]){el(c,x,64.8,1.3,.9,Fe[1]);el(c,x+.2,64.3,.9,.6,Fe[3])}
    f(c,[[-6,64.4],[-5.6,61,-2.6,59.6],[2.6,59.6],[5.6,61,6,64.4],[0,66,-6,64.4]],Fe[0]);f(c,[[1,59.6],[2.6,59.6],[5.6,61,6,64.4],[3.6,65.1,2.4,65.2],[2.6,61,1,59.6]],Fe[2]);f(c,[[-6,64.4],[-5.6,61,-2.6,59.6],[-1.4,59.6],[-4,61.4,-3.4,65.1]],Fe[1]);
    f(c,[[-2.5,60],[-2,42],[2,42],[2.5,60]],Fe[0]);f(c,[[-2.5,60],[-2,42],[-.9,42],[-1.1,60]],Fe[1]);f(c,[[.6,60],[.5,42],[1.5,42],[1.8,60]],Fe[2]);
    /* la bague : trois gorges serrées sur la tige, son ombre dessous */f(c,[[-2.4,55.4],[2.4,55.4],[2.4,57.6],[-2.4,56.8]],'rgba(8,16,20,.6)');
    for(const [y,w_,h]of[[49.4,3.1,1.5],[50.9,4.1,3],[53.9,3.3,1.6]]){f(c,[[-w_,y],[0,y+.7,w_,y],[w_,y+h],[0,y+h+.8,-w_,y+h]],La[0]);f(c,[[-w_,y],[-w_*.45,y+.35],[-w_*.45,y+h+.35],[-w_,y+h]],La[1]);f(c,[[w_*.2,y+.4],[w_*.72,y+.2],[w_*.72,y+h+.2],[w_*.2,y+h+.4]],La[2]);tr(c,[[w_*.1,y+.5],[w_*.8,y+.2]],La[3],.4)}
    /* les deux bras forgés, du haut de la tige au bord du plateau */
    for(const g of[-1,1]){tr(c,[[g*.6,46.4],[g*6,47.4,g*9.6,43.6],[g*11.4,41.6,g*11.6,38.4]],Fe[1],3.1);tr(c,[[g*.6,46],[g*6,47,g*9.4,43.3],[g*11.2,41.4,g*11.4,38.4]],g>0?Fe[2]:Fe[0],1.8);tr(c,[[g*1.6,47.4],[g*5.4,50.4,g*4.4,52.6]],Fe[1],1.2)}
    f(c,[[-3,47.6],[-3.4,44],[-1.6,42],[1.6,42],[3.4,44],[3,47.6]],Fe[0]);f(c,[[.6,47.6],[.8,42],[1.6,42],[3.4,44],[3,47.6]],Fe[2]);
    c.translate(0,38);c.rotate(q);c.translate(0,-38);
    if(lit>0)lum(c,0,20,46,.5*lit);
    /* le plateau */f(c,[[-13,38],[13,38],[9,41.6],[4,43],[-4,43],[-9,41.6]],La[1]);f(c,[[3,38],[13,38],[9,41.6],[4,43]],La[0]);f(c,[[-13.4,36],[13.4,36],[13,38.4],[-13,38.4]],La[0]);f(c,[[5,36],[13.4,36],[13,38.4],[5,38.4]],La[2]);f(c,[[-11,33.6],[11,33.6],[13.4,36],[-13.4,36]],La[2]);tr(c,[[-13,36],[13,36]],La[3],.5);
    /* le fond de la cage, puis la flamme, puis les vitres devant */
    const V0=lit>0?DV.mix('#13242b','#8a4f22',Math.min(1,lit)):'#13242b';f(c,[[-9.8,34],[-12,6],[12,6],[9.8,34]],V0);tr(c,[[-3.6,33],[-4.6,7]],La[1],.9);tr(c,[[7.4,33],[8.8,7]],La[1],.8);
    f(c,[[-3,34],[-2.4,32.4],[2.4,32.4],[3,34]],La[1]);el(c,0,32.4,2.4,.7,La[0]);
    if(lit>0){const g=c.createRadialGradient(0,24,1,0,22,17);g.addColorStop(0,'rgba(255,232,160,.95)');g.addColorStop(.45,'rgba(250,186,92,.6)');g.addColorStop(1,'rgba(230,130,50,0)');c.save();c.globalAlpha*=Math.min(1,lit);c.fillStyle=g;c.fillRect(-12,6,24,28);DV.flamme(c,0,32.4,19*Math.min(1,.25+lit*.75),t*1.1,1);c.restore()}
    else{tr(c,[[0,32],[.2,29.6]],'#0c0f10',.9);el(c,.2,29.4,.6,.6,'#3a3129')}
    /* les vitres : le pan de face et le pan fuyant, un voile, un reflet de biais, la crasse au bas */
    const vit=(a,b,d,e,k)=>{f(c,[a,b,d,e],lit>0?'rgba(255,214,140,'+.1*k+')':'rgba(150,190,190,'+.13*k+')');const p=(u,v)=>[lerp(lerp(a[0],b[0],u),lerp(e[0],d[0],u),v),lerp(lerp(a[1],b[1],u),lerp(e[1],d[1],u),v)];f(c,[p(.14,.96),p(.4,.96),p(.72,.42),p(.46,.42)],'rgba(226,240,226,'+.3*k+')');f(c,[p(.5,.96),p(.58,.96),p(.9,.42),p(.82,.42)],'rgba(226,240,226,'+.2*k+')');f(c,[p(0,0),p(1,0),p(1,.1),p(.5,.05),p(0,.16)],'rgba(16,14,10,.4)')};
    vit([-9.6,34],[4.2,34],[5.2,6],[-11.8,6],1);vit([4.8,34],[9.8,34],[12,6],[6,6],.7);
    /* les montants : une face à l'ombre, une au jour, un rivet à chaque bout */
    for(const [x0,x1,w_,k] of[[-10.4,-12.6,1.9,0],[4.6,5.6,1.9,1],[10.2,12.4,1.5,1]]){f(c,[[x0-w_*.5,34.4],[x0+w_*.5,34.4],[x1+w_*.5,5.6],[x1-w_*.5,5.6]],La[k?0:1]);f(c,[[x0,34.4],[x0+w_*.5,34.4],[x1+w_*.5,5.6],[x1,5.6]],La[k?2:0]);riv(x0,32.6,.62);riv(x1,8,.62)}
    f(c,[[-11.5,21],[-11.3,19.9],[5,19.9],[4.9,21]],La[1]);tr(c,[[-11.3,20],[5,20]],La[2],.45);f(c,[[5,21],[5,19.9],[11.2,19.9],[11.1,21]],La[0]);
    /* la corniche et le chapeau : trois pans, leurs arêtes, la cheminée, l'anneau */
    f(c,[[-15,7],[-13.4,3.4],[13.4,3.4],[15,7],[14,8.2],[-14,8.2]],La[0]);f(c,[[-15,7],[-5,7],[-5,8.2],[-14,8.2]],La[1]);f(c,[[-15,7],[15,7],[14,8.2],[-14,8.2]],'rgba(50,30,12,.45)');f(c,[[5.6,3.4],[13.4,3.4],[15,7],[6.4,7]],La[2]);tr(c,[[-13.4,3.5],[13.4,3.5]],La[3],.5);for(const x of[-10.4,-4.6,1.2,9.8])riv(x,5.4,.58);
    f(c,[[-13,3.2],[-6.4,-1.6,-4.2,-7.6],[4.2,-7.6],[6.4,-1.6,13,3.2]],La[0]);f(c,[[-13,3.2],[-6.4,-1.6,-4.2,-7.6],[-2.6,-7.6],[-4.4,-1.6,-8,3.2]],La[1]);f(c,[[5.6,3.2],[3,-2,2,-7.6],[4.2,-7.6],[6.4,-1.6,13,3.2]],La[2]);tr(c,[[5.6,3],[3,-2,2,-7.4]],La[3],.55);tr(c,[[-8,3],[-4.4,-1.6,-2.6,-7.4]],'rgba(40,24,10,.6)',.5);
    f(c,[[-4.6,-7.4],[4.6,-7.4],[4,-9.2],[-4,-9.2]],La[1]);f(c,[[.8,-7.4],[4.6,-7.4],[4,-9.2],[.8,-9.2]],La[2]);tr(c,[[-3.8,-9.1],[3.8,-9.1]],La[3],.4);
    c.strokeStyle=La[1];c.lineWidth=1.7;c.beginPath();c.arc(0,-11.6,2.5,0,TAU);c.stroke();c.strokeStyle=La[2];c.lineWidth=.8;c.beginPath();c.arc(.1,-11.7,2.5,-2.2,1);c.stroke();
    c.restore()}
  const napL=a=>['nL2',LP.x,466,190,46,['rgba(255,206,122,.5)','rgba(248,184,108,.32)','rgba(226,156,96,.17)'],a];
  /* ---- racines qui bâillonnent la cloche (planche validée c3-visibles) ---- */
  /* bride : les racines qui étranglent la cloche ont un avant et un après. g : 0 absentes, 1 serrées ; elles descendent de la voûte, puis s'y retirent */
  /* la voûte ne bouge pas quand la cloche tire : on découpe avant de tirer (nu : déjà découpé) */
  const voute=c=>{const q=DV.baie(),a=TP(TX,-128)[1];q.rect(TX-46,a-30,92,126);c.clip(q)};
  const racine=(c,W,sd)=>LB.matiere.ronce(c,DV.outils.cour(W,16),W[0][2]*.5,{w1:Math.max(.8,W[W.length-1][2]*.5),ton:RACT,seed:sd,nu:1,nu2:1}),RACT=['#0a0c0a','#1e2018','#3d3926','#665b3a','#978a5c','#cfc594'];
  const bride=(c,t,g,peur,nu)=>{if(g<=0)return;c.save();if(!nu)voute(c);const C=DV.pal(),p=TP(TX,-150),y0=p[1]-22,s=Math.sin(t*.7)*1.2;
    /* elles la ceinturent (à la taille, sous la lèvre) et l'une se recroqueville dessous : la cloche reste lisible derrière */
    const L=[[[-48,-20,8],[-27,12,7.4],[-17,27,6.4],[-2,37,5.4],[15,40,4.2],[23,50,2.8],[17,61,1]],[[46,-24,9],[26,8,8],[19,24,7],[13,41,6],[-4,50,5],[-20,56,3.6],[-29,72,2.2],[-25,85,.9]],[[-10,-14,5.4],[-13,8,5.2],[-17,24,4.6],[-19,42,3.8],[-12,55,2.8],[-1,59,1.8],[4,52,.8]],[[12,-14,4.8],[15,8,4.6],[12,22,3.9],[16,38,3.2],[13,56,2.4],[18,72,1.6],[14,83,.8]]],av=i=>sm(clp(g*1.45-[0,.12,.3,.42][i],0,1));
    /* peintes trois fois plus grand puis réduites : l'écorce, les nœuds et les fibres des autres racines. D'abord leur ombre sur la cloche et la pierre, puis les radicelles, puis le corps */
    const Z=3,M=[];L.forEach((K,i)=>{const e=av(i);if(e<=.03)return;const n=K.length-1,m=e*n,k=Math.min(n-1,Math.floor(m)),h=m-k,Q=K.slice(0,k+1);if(e<1)Q.push([lerp(K[k][0],K[k+1][0],h),lerp(K[k][1],K[k+1][1],h),1]);else Q.push(K[n]);const z=1-e,
        W=Q.map((q,j)=>{const d=e<1?(Q.length-1-j):9;return[(TX+q[0]+s*j*.18*(i%2?1:-1)+z*7*Math.sin(t*9+j*1.3+i)*(j/n)+(peur||0)*Math.sin(t*38+i)*.9)*Z,(y0+q[1])*Z,q[2]*Z*(.86+.36*((j*7+i*5)%4)/3)*Math.min(1,d?.55+.45*Math.min(1,d/1.5):1)]});if(W.length<2)return;if(W.length===2)W.splice(1,0,[(W[0][0]+W[1][0])/2+1,(W[0][1]+W[1][1])/2,(W[0][2]+W[1][2])/2]);M.push([W,i])});
    c.save();c.scale(1/Z,1/Z);const omb=i=>{const [W]=M[i],P=DV.outils.cour(W,16),a=[],b=[];P.forEach(p=>{a.push([p[0]-p[2]*.5-7,p[1]+9]);b.unshift([p[0]+p[2]*.45-7,p[1]+9])});f(c,a.concat(b),'rgba(4,12,18,.42)')};
    M.forEach(([W,i],j)=>{omb(j);for(let k=2;k<W.length-1;k++){const p=W[k],g=(k+i)%2?1:-1,l=(16+9*((k*3+i)%3))*Math.min(1,p[2]/9);racine(c,[[p[0],p[1],p[2]*.42],[p[0]+g*l*.6,p[1]+l*.35,p[2]*.24],[p[0]+g*l*(.8+.1*k),p[1]+l*1.15,.8]],i*9+k)}
      racine(c,W,30+i)});c.restore();
    /* quelques feuilles et une mousse mince, tenues aux racines */const r=rn(44),pi=DV.outils.pi;for(let i=0;i<9;i++){const y=y0+4+r()*66,a=r()*TAU,z=(5+r()*3.4)*sm(clp((g*1.45-.45-(y-y0)/160)*4,0,1)),q=M[i%4];if(z<.6||!q)continue;const p=q[0][Math.min(q[0].length-1,1+i%4)];pi.feuille(c,p[0]/Z,p[1]/Z,a,z,[C.mousse[i%2],C.mousse[1+i%2]],i%2?1:-1)}c.restore()};
  /* leurs prises : la voûte s'est ouverte, chaque racine sort d'un joint élargi, l'ombre et la mousse autour */
  const prises=(c,g)=>{const a=sm(clp(g*2,0,1));if(a<=0)return;const [bx,by]=TP(TX-11,-150),hw=TX-bx,top=TP(TX,-166)[1],C=DV.pal(),q=rn(52);c.save();c.globalAlpha*=a;for(const x of[-17,-4,11,20]){const u=(x/hw+1)/2,y=by-2*u*(1-u)*(by-top),dy=-2*(1-2*u)*(by-top)/(2*hw),n=Math.hypot(1,dy),nx=dy/n*(1),ny=-1/n,tx=1/n,ty=dy/n,P=(s_,d)=>[TX+x+tx*s_+nx*d,y+ty*s_+ny*d],w_=2.9+q();
      f(c,[P(-w_,-.6),P(-w_*.75,1),P(-1.1,1.5),P(-.35,3.4+1.6*q()),P(.4,1.7),P(w_*.8,1.1),P(w_,-.6)],DV.mix(C.st[0],'#050f14',.55));DV.outils.line(c,[P(.5,2.6),P(.8,1.8),P(w_*.85,1.3)],DV.mix(C.st[1],C.st[2],.4),.5);
      pi_(c,[P(-w_*1.3,.8),P(-w_*.4,1.6)],1.3,60+x)}c.restore()},pi_=(c,P,w_,sd)=>DV.outils.pi.plaque(c,[P[0],[(P[0][0]+P[1][0])/2,(P[0][1]+P[1][1])/2],P[1]],w_,sd);
  /* plan E : la lumière du Veilleur leur fait lâcher prise ; leurs feuilles tombent le long de la tour */
  const lacher=(c,t,v)=>{/* la lumière de la lanterne monte sur la pierre, sous le titre */{const f=sm(clp((v+.25)/.35,0,1))*(1-sm(clp((v-.9)/1.3,0,1)));if(f>.01){const y0=TP(TX,-150)[1];c.save();c.beginPath();c.moveTo(TX-52,y0);c.lineTo(TX+50,y0);c.lineTo(TX+62,434);c.lineTo(TX-64,434);c.clip();c.globalCompositeOperation='lighter';const y=y0+lerp(300,120,sm(clp((v+.25)/.6,0,1))),g=c.createRadialGradient(TX-20,y,4,TX-20,y,150);g.addColorStop(0,'rgba(255,190,90,'+.5*f+')');g.addColorStop(.5,'rgba(255,160,60,'+.22*f+')');g.addColorStop(1,'rgba(255,150,50,0)');c.fillStyle=g;c.fillRect(TX-70,y0,140,440);c.restore()}}
    /* le titre cache la cloche à cet instant : les bouts cassés tombent le long de la tour, où on les voit */
    if(v>.15&&v<2.2){const T=['#3a3320','#6d5f38','#c2ae6c'],y0=TP(TX,-150)[1],sol=434;[[-24,58,.12,48,-.5,-16],[20,62,.26,40,.6,14],[-4,70,.4,54,.2,-6],[13,54,.58,36,-.8,22]].forEach(([dx,dy,d,l,a0,vx],i)=>{const q=v-d;if(q<=0)return;const h=sol-(y0+dy),T1=Math.sqrt(2*h/620),u=Math.min(q,T1),x=TX+dx+vx*u,y=y0+dy+310*u*u,e=q-T1;if(e<0){const a=a0+(i%2?3.2:-2.7)*u,W=[];for(let j=0;j<=4;j++){const p=(j/4-.5)*l,k=Math.sin(j/4*Math.PI)*8;W.push([x+Math.sin(a)*p+Math.cos(a)*k,y+Math.cos(a)*p-Math.sin(a)*k,[4,8,7,5,1.5][j]])}DV.bois(c,W,18,T,{seed:320+i,rim:.75,vei:2,w:1.1,s:1})}else if(e<.7){c.save();c.globalAlpha=1-e/.7;c.fillStyle=T[1];for(let j=0;j<6;j++){const an=-Math.PI*(.12+.76*j/5),r_=26*(1-Math.exp(-5*e));c.beginPath();c.ellipse(x+Math.cos(an)*r_,sol+Math.sin(an)*r_*.8+60*e*e,3.2-j%3*.7,1.5,an,0,TAU);c.fill()}c.restore()}})}
    prises(c,1);bride(c,t,1-sm(clp(v/.95,0,1)),v>0?bmp(v+.12,.12,.5):0);if(v>.1&&v<3){const y0=TP(TX,-150)[1],r=rn(91);for(let i=0;i<13;i++){const a=r(),b=r(),q=v-.1-a*.7;if(q<=0)continue;const x=TX-30+60*b+Math.sin(q*3.4+i)*13,y=y0+10+20*a+36*q+22*q*q;if(y>436)continue;c.save();c.globalAlpha=1-sm(clp((v-2.3)/.7,0,1));c.translate(x,y);c.rotate(Math.sin(q*4+i)*1.1);c.scale(1.35,1.35*(.35+.65*Math.abs(Math.cos(q*5+i))));c.fillStyle=['#7c8a46','#4d6a3a','#8a6a34'][i%3];c.beginPath();c.moveTo(-4.6,0);c.quadraticCurveTo(0,-3.4,4.6,0);c.quadraticCurveTo(0,3.4,-4.6,0);c.fill();c.restore()}}};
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
function poudre(c,x,y,v,s,sd,col){LB.matiere.poussiere(c,x,y+3,v,(s||1)*140,(s||1)*56,(sd|0)%50,{dur:1.5,v:.55,g:14,n:col&&LB.matiere.rampe('rgba('+col+',1)')})}
const eclat=(c,x,y,v,n,cols,V,sd,gy)=>{if(v<=0||v>1.1)return;const r=rn(sd);for(let i=0;i<n;i++){const a=-Math.PI*(.12+.76*r()),q=V*(.4+.7*r()),z=1+r()*2.2,px=x+Math.cos(a)*q*v,py=Math.min(gy,y+Math.sin(a)*q*v+300*v*v);c.save();c.globalAlpha=1-sm(w(v,.7,1.1));c.translate(px,py);c.rotate(v*9+i);/* une esquille : le bois ou la pierre en long, une face au jour */const l=z*1.5,e=z*.55;f(c,[[-l,e*.1],[-l*.35,-e],[l*.7,-e*.6],[l,e*.2],[l*.1,e],[-l*.6,e*.7]],cols[i%cols.length]);f(c,[[-l*.35,-e],[l*.7,-e*.6],[l*.3,e*.05],[-l*.5,-e*.1]],'rgba(255,240,200,.22)');c.restore()}};
/* bougie tombée : elle roule et fume */
const bougieSol=(c,x,y,s,u,t)=>{if(u<0)return;const q=av(u/.6),h=Math.abs(Math.sin(clp(u/.5,0,1)*Math.PI))*7*s;c.save();c.translate(x-14*s*q,y-h);c.rotate(-1.5*q);c.fillStyle='#e9dcb6';c.fillRect(-2.4*s,-12*s,4.8*s,12*s);c.fillStyle='#b9a77f';c.fillRect(.6*s,-12*s,1.8*s,12*s);c.restore();for(let i=0;i<3;i++){const v=(u*.5+i/3)%1;c.globalAlpha=.35*(1-v)*(1-w(u,2,3));el(c,x-22*s+Math.sin(t*1.4+i)*3*v,y-4*s-v*20*s,(1+v*3)*s,(1+v*2)*s,'#c6cdb8')}c.globalAlpha=1};

/* A · la forêt : on part du village et de ses trois bougies qui montent vers la tour ; un coup de vent, des feuilles, puis la tour entière */
const HZ_V=418;   /* ligne d'horizon du décor : les villageois du premier plan marchent sur le sentier, taille selon la profondeur */
intro[0]=(p,t,lt,st,c)=>{cam(c,[[0,1.75,640,352],[.9,1.72,632,350],[4.1,1.12,500,276],[6,1.03,484,270]],lt);
  scene(c,t,{cov:.9*sm(p),avantDeb:(c,t)=>{for(let i=0;i<3;i++){const d=lt*15+i*2,x=742+i*40-d,y=438+(i%2)*2,s=.4*(y-HZ_V)/(434-HZ_V);PERSO.vill(c,x,y,s,t,{k:i,ph:foulee(d,s)+i*2,gris:.18,P:{lean:.1+.03*Math.sin(t*2+i),k:0,g:[-28,-56+Math.sin(t*3+i)*1.5]}})}}});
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
  prises(c,clp((lt+.06)/CT.c.prend,0,1));c.save();voute(c);c.translate(TX+(vb*1.4+ti*3)*(lt>1.7&&lt<2.25?-1:1),cy);c.scale(1-.05*ti,1+.035*ti);c.rotate(ti*.05*(lt>1.7&&lt<2.25?-1:1));c.translate(-TX,-cy);bride(c,t,clp((lt+.06)/CT.c.prend,0,1),ti*.8,1);c.restore();
  CT.c.tir.forEach((a,i)=>{const k=[1,.8,.4][i];/* des lanières d'écorce sautent des racines tendues */eclat(c,TX+(i%2?-22:22),cy+38,lt-a-.04,6*k|0,['#3a2f22','#6d5236','#4d6a3a'],60*k,71+i,cy+190)});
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
  const r=veil(c,x,u<1?'walk':k>.02?'raise':'idle',lt,u<1?{}:{k,glow:1});if(k>0&&r)lum(c,r.lx,r.ly,70+60*k,.45*k);c.restore();nuit(c,.08-.06*sm(lt/3));DEC.front(c);/* la tour passe derrière le titre : le ciel s'assombrit autour des lettres, fondu */{const a=sm(clp((lt-E.titre)/.7,0,1));if(a>.01){c.save();c.translate(480,140);c.scale(1,.34);const g=c.createRadialGradient(0,0,40,0,0,440);g.addColorStop(0,'rgba(8,8,22,'+.66*a+')');g.addColorStop(.6,'rgba(8,8,22,'+.42*a+')');g.addColorStop(1,'rgba(8,8,22,0)');c.fillStyle=g;c.fillRect(-440,-440,880,880);c.restore()}}LB.title(c,lt,E.titre,{col:LB.CH_COL[3],sub:_('Chapter III · Hollow Roots','Chapitre III · Hollow Roots')})};
/* outro 1 · il marche jusqu'à la lanterne morte, tend la sienne, l'étincelle passe et la flamme prend d'un coup */
outro[0]=(p,t,lt,st,c)=>{const O=CT.o1,x=lerp(VX-40,VX+92,sm(w(lt,0,1.75))),fy=tel()?TEL.o1fy:O.fy,ig=sm(w(lt,O.ig,O.ig+.22))*(1+.35*bmp(lt-O.ig,.16,.7));
  cam(c,[[0,1.75,330,fy],[1.7,2,420,fy+24],[3,2.12,440,fy+30],[3.3,1.98,440,fy+24],[6,1.55,440,fy-26]],lt);scene(c,t,{lieu:ABIME,ph:3,lan:1,nappes:[napL(ig*(.94+.06*Math.sin(t*6)))]});
  lanterne(c,Math.min(1.25,ig),t,.05*bmp(lt-O.ig,.06,.5)*Math.sin(lt*22));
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
  /* un pic : une arête qui zigzague, un versant à la lune (à gauche) et un versant d'ombre, chacun en pans de roche ; la neige tient au sommet et dans les couloirs. T : rampe du sombre au clair */
  const V3=LB.vol,lp=V3.lp,tn=(T,v,a)=>V3.css(V3.ramp(T,v),a==null?1:a);
  const pic=(c,x,y,w,h,q,T,m)=>{const n=5,A=[[x,y-h]],G=[[x,y-h]],D=[[x,y-h]];for(let i=1;i<=n;i++){const u=i/n,Y=y-h*(1-u);A.push([x+w*.13*Math.sin(i*2.4+x)*u+(q()-.5)*w*.06,Y]);G.push([x-w*.52*Math.pow(u,1.1)*(1+(q()-.5)*.24),Y+(q()-.5)*h*.07]);D.push([x+w*.56*Math.pow(u,1.06)*(1+(q()-.5)*.24),Y+(q()-.5)*h*.07])}G[n][1]=D[n][1]=A[n][1]=y;
    poly(c,G.concat(A.slice(1).reverse()),tn(T,m+.16));poly(c,D.concat(A.slice(1).reverse()),tn(T,m-.12));
    for(let i=0;i<n;i++)for(const [B_,g] of [[G,1],[D,-1]]){const a=A[i],b=A[i+1],d=B_[i+1],e=B_[i],k=.25+.4*q(),M=[lp(b[0],d[0],k),lp(b[1],d[1],k)-h*.03*q()];poly(c,[a,b,M],tn(T,m+g*(.1+.16*q())));poly(c,[a,M,d,e],tn(T,m+g*(.2+.14*q())));if(i>1)poly(c,[b,M,[lp(b[0],d[0],k*.5),b[1]+h*.09]],tn(T,m+g*.05))}
    /* neige : la calotte, sa lèvre découpée, puis des langues dans les couloirs */
    const sn=(B_,v,al)=>{const E=B_,p=[A[0],E[1],[lp(A[1][0],E[1][0],.86),E[1][1]+h*.07],[lp(A[1][0],E[1][0],.7),E[1][1]+h*.01],[lp(A[2][0],E[2][0],.5),lp(A[1][1],A[2][1],.55)],[lp(A[1][0],E[1][0],.36),A[1][1]+h*.02],[lp(A[2][0],E[2][0],.12),lp(A[1][1],A[2][1],.72)],A[1]];poly(c,p,tn(T,v,al));for(let i=0;i<4;i++){const u=.16+.2*i+.12*q(),j=2+(i%3),X=lp(A[j-1][0],E[j-1][0],u),Y=A[j-1][1]+h*(.04+.1*q()),d=(E[j][0]-A[j][0])*u*.55,l=h*(.1+.12*q()),z=w*(.008+.012*q());poly(c,[[X,Y],[X+d*.45+z,Y+l*.4],[X+d*.7+z*.4,Y+l*.62],[X+d+z*.6,Y+l],[X+d*.62-z*.5,Y+l*.7],[X+d*.5-z*.2,Y+l*.52],[X+d*.3-z,Y+l*.36]],tn(T,v-.08,al*.55))}};sn(D,m+.2,.9);sn(G,.98,.95)};
  const pics=(c,base,h,seed,T,pas,m)=>{const q=rn(seed),S=[];let x=-250;while(x<W+260){const w=pas*(.8+q()*.75);S.push([x+w/2,w*1.25,h*(.5+q()*.62)]);x+=w*.66}S.sort((a,b)=>b[2]-a[2]).forEach(k=>pic(c,k[0],base+30,k[1],k[2]+30,q,T,m))};
  /* un sapin sous la neige : des étages de branches qui retombent, la neige du côté de la lune */
  const sapin=(c,x,y,h,q,T)=>{poly(c,[[x-h*.03,y],[x+h*.03,y],[x+h*.02,y-h*.3],[x-h*.02,y-h*.3]],tn(T,.05));for(let k=0;k<5;k++){const Y=y-h*(.12+k*.17),w=h*(.27-k*.045)*(.9+.2*q()),e=h*.24;poly(c,[[x,Y-e],[x+w*.5,Y-e*.3],[x+w,Y+h*.03],[x+w*.45,Y-h*.01],[x+w*.1,Y+h*.035],[x-w*.4,Y-h*.008],[x-w,Y+h*.03],[x-w*.5,Y-e*.32]],tn(T,.1+k*.02));poly(c,[[x-w*.02,Y-e*.98],[x-w*.42,Y-e*.36],[x-w*.96,Y+h*.018],[x-w*.5,Y-e*.12],[x-w*.18,Y-e*.02],[x-w*.12,Y-e*.4]],tn(T,.8+.14*q()));if(q()<.7)poly(c,[[x+w*.12,Y-e*.7],[x+w*.6,Y-e*.12],[x+w*.24,Y-e*.2]],tn(T,.42))}};
  /* une nappe de neige : le dos au jour, le creux bleu dessous, le grain du vent ; le bord se fond, sans trait */
  const neige=(c,pts,T,h,sd,k)=>{k=k||1;const p=new Path2D();DV.suite(p,pts,true);p.lineTo(W+240,H+40);p.lineTo(-240,H+40);p.closePath();const y0=Math.min(...pts.map(q=>q[1]));c.fillStyle=lin(c,0,y0,0,y0+h*17,[[0,T[0]],[.42,T[1]],[1,T[2]]]);c.fill(p);c.save();c.clip(p);
    const q=rn(sd);for(let i=0;i<pts.length-1;i++){const [a,b]=[pts[i],pts[i+1]],x=lp(a[0],b[0],.5),y=(a[1]+b[1])/2,w=(b[0]-a[0])*.75,g=b[1]>a[1];c.save();c.translate(x,y+h*(1.2+q()));c.rotate(Math.atan2(b[1]-a[1],b[0]-a[0]));const z=c.createRadialGradient(0,0,0,0,0,w);z.addColorStop(0,g?'rgba(38,66,90,'+.34*k+')':'rgba(236,246,252,'+.34*k+')');z.addColorStop(1,g?'rgba(38,66,90,0)':'rgba(236,246,252,0)');c.scale(1,.09+h*.006);c.fillStyle=z;c.fillRect(-w,-w,2*w,2*w);c.restore()}
    B(c,null,[-230,y0,W+460,h*14],46,'rgba(236,246,252,'+.16*k+')',sd+1,.03,86,2.4);B(c,null,[-230,y0+h*3,W+460,h*14],40,'rgba(34,60,84,'+.13*k+')',sd+2,.02,90,3);c.restore()};
  /* la tour de l'ordre, pas encore découverte : des pierres sombres sur un fût rond, la lune en prend le flanc gauche. Même silhouette que LB.da.fleche */
  const TP_=['#060c15','#0c1724','#152535','#24394c','#3f5a6f','#6f8ea2','#b4cbd8'];
  function tourN(c){const s=270/186,L=(k,b)=>a=>b+.06*Math.cos(a)+k*Math.pow(Math.max(0,(-Math.sin(a)-.05)/.95),1.4),R=(prof,y0,y1,hh,sw,sd,l,o)=>V3.revol(c,{eye:-60,D:420,side:-1,R:TP_,prof,y0,y1,hh,sw,seed:sd,lum:l,...o});c.save();c.translate(640,391-8*s);c.scale(s,s);
    R(y=>27-(8-y)*.08,8,-6,4.6,8,3,L(.5,.14));R(y=>15+(y+80)/76*6.5,-5,-85.5,5.2,7.6,13,L(.56,.12));let v=R(()=>22,-84,-92,4,6,23,L(.5,.18));V3.arete(c,v,-92,TP_,-1,.95,1);R(()=>14.8,-92,-123,4.4,6,33,L(.56,.13));
    const A=[[-10.6,-95],[-10.6,-111],[-9.6,-117],[-6,-121.6],[0,-123.4],[6,-121.6],[9.6,-117],[10.6,-111],[10.6,-95]],I=[[-7.8,-95],[-7.8,-111],[-7,-115.6],[-4.4,-119],[0,-120.4],[4.4,-119],[7,-115.6],[7.8,-111],[7.8,-95]];for(let i=0;i<8;i++)poly(c,[[A[i][0],A[i][1]-.3],[A[i+1][0],A[i+1][1]+.3],I[i+1],I[i]],tn(TP_,.5-i*.045));poly(c,[[-12,-95],[12,-95],[11,-92.6],[-11,-92.6]],tn(TP_,.56));
    v=R(()=>20,-124,-128,4,5,43,L(.5,.12));V3.arete(c,v,-124,TP_,-1,.6,.7);R(y=>{const u=(-127-y)/49;return Math.max(.8,20*(1-u)*(1-.42*Math.sin(Math.PI*u)*.55))},-127,-176,3.4,3.8,53,L(.5,.08),{j:.35,bruit:.14,ecaille:1});
    /* neige au vent : sur le flanc du toit, la collerette, l'appui de la baie */const q=rn(77);for(const [x,y,w,h] of [[-13.5,-128.4,7,1.3],[-4,-127.6,6,.9],[-16,-92.6,6,1.4],[-7,-91.8,7,1],[9,-92,7,.8],[-22,-6,5,1.2],[0,-95.4,8,1]]){c.fillStyle=tn(TP_,.94);c.beginPath();c.moveTo(x-w,y+.4);for(let i=0;i<=5;i++)c.lineTo(x-w+w*2*i/5,y-h*Math.sin(Math.PI*(i+.4)/5.8)*(.7+.5*q()));c.lineTo(x+w,y+.5);c.closePath();c.fill()}
    for(const [y,x] of [[-138,-13],[-146,-9.6],[-154,-6.4]])poly(c,[[x-1.4,y+3],[x+1,y-4],[x+2.6,y-3],[x+1.4,y+2.6]],tn(TP_,.9,.8));c.restore()}
  /* l'éperon : des pans de roche qui montent jusqu'au plateau ; clair à gauche, noir à droite ; la neige tient sur les replats */
  function eperon(c){const q=rn(61),H_=[[586,391],[606,391],[630,391],[656,391],[678,391],[694,391]],M=[[561,412],[590,414],[620,411],[652,414],[688,412],[717,408]],B1=[[538,440],[574,438],[610,441],[650,438],[700,441],[740,432]],B2=[[522,476],[566,476],[608,476],[654,476],[706,476],[752,476]],T=['#0a141f','#14222f','#213546','#365064','#5c7a8f','#9ab4c4'],lv=i=>.62-.115*i;
    /* le corps d'abord, d'un ton : aucun jour entre les pans */for(let i=0;i<5;i++)poly(c,[H_[i],H_[i+1],M[i+1],B1[i+1],B2[i+1],B2[i],B1[i],M[i]],tn(T,lv(i)));
    [[H_,M],[M,B1],[B1,B2]].forEach(([a,b],j)=>{for(let i=0;i<5;i++){const v=lv(i)-j*.03,m=[lp(a[i][0],b[i+1][0],.5)+(q()-.5)*10,lp(a[i][1],b[i+1][1],.5)+(q()-.5)*6];poly(c,[a[i],a[i+1],m],tn(T,v+.07));poly(c,[a[i],m,b[i]],tn(T,v+.02+.08*q()));poly(c,[b[i],m,b[i+1]],tn(T,v-.07));poly(c,[a[i+1],m,b[i+1]],tn(T,v-.1));for(let k=0;k<2;k++){const x=lp(b[i][0],b[i+1][0],q()),y=lp(a[i][1],b[i][1],.35+.5*q());poly(c,[[x-5,y+2],[x+3,y-1],[x+6,y+1.4],[x,y+3.4]],tn(T,v+(k?.13:-.13),.6))}}
      if(j)a.forEach(([x,y],i)=>{if(i>4)return;const X=a[i+1][0],n=6,p=[];for(let k=0;k<=n;k++)p.push([lp(x,X,k/n)-(k?0:3),lp(y,a[i+1][1],k/n)-(2.6+2*q())*Math.sin(Math.PI*(k+.5)/(n+1))]);for(let k=n;k>=0;k--)p.push([lp(x,X,k/n),lp(y,a[i+1][1],k/n)+1+4.6*q()*(1-i*.12)]);poly(c,p,tn(T,.98-i*.1))})});
    const p=[];for(let k=0;k<=12;k++)p.push([lp(581,699,k/12),391-(2+1.8*q())*Math.pow(Math.sin(Math.PI*(k+.5)/13),.5)]);for(let k=12;k>=0;k--)p.push([lp(582,698,k/12),392.4+3.6*q()]);poly(c,p,'#b4c9d5')}
  function bakeN(){if(NL)return;const k=1.5,lay=fn=>LB.cacheLayer(W+400,H,c=>{c.translate(200,0);fn(c)},{k});NL={
    fond:lay(c=>{c.fillStyle=lin(c,0,0,0,H,[[0,'#0b1522'],[.36,'#1c3247'],[.62,'#3d5a70'],[.8,'#7b95a5']]);c.fillRect(-200,0,W+400,H);B(c,null,[-200,20,W+400,200],40,'rgba(150,186,214,.05)',5,-.05,280,16);const r=rn(12);for(let i=0;i<150;i++){c.fillStyle='rgba(232,242,250,'+(.1+r()*.5)+')';c.fillRect(-200+r()*(W+400),r()*r()*240,1.2,1.2)}
      LB.da.glow(c,300,170,170,'170,196,214',.2);LB.vol.lune(c,300,170,84,['#eef4f6','#dbe6ea','#b4c7d2','#7f98a8'],9);
      const nu=(x,y,w,h,sd,a,b,al)=>LB.vol.nues(c,x-w/2,y-h*.95,w,h*1.15,sd,a,b,al,1);nu(-30,266,380,92,31,'150,176,192','62,86,106',.9);nu(250,326,480,104,11,'150,176,192','62,86,106',.9);nu(780,286,470,104,23,'112,138,156','38,58,78',.92);nu(1080,320,340,80,41,'112,138,156','44,66,86',.9);
      const bru=(y0,y1,a)=>{c.fillStyle=lin(c,0,y0,0,y1,[[0,'rgba(150,176,192,0)'],[1,'rgba(164,188,203,'+a+')']]);c.fillRect(-200,y0,W+400,y1-y0)};
      pics(c,384,118,15,['#5a7789','#6f8b9c','#8aa3b2','#a5bac6','#c3d2da','#dce7ec'],104,.34);bru(290,400,.62);pics(c,398,138,5,['#33495b','#486274','#617d8f','#829dad','#b0c5d0','#dfeaf0'],150,.36);bru(300,414,.66);pics(c,420,84,9,['#1f3445','#2f4759','#466072','#67839a','#9db5c3','#d6e4ec'],122,.36);bru(350,432,.6)}),
    sol:lay(c=>{const s=rn(21);
      /* sapins noirs sous la neige, au pied des pics */
      {const F=[];for(let i=0;i<54;i++){const x=-206+i*26+s()*22,h=18+s()*s()*40,y=413+s()*9;if(Math.abs(x-640)>78)F.push([x,y,h])}F.sort((a,b)=>a[1]-b[1]).forEach(q=>sapin(c,...q,s,['#14222f','#223646','#3b5365','#6d8798','#a9c0cd','#d9e6ed']))}
      neige(c,[[-240,432],[-60,414],[120,426],[330,404],[480,420],[640,398],[800,420],[980,408],[1200,428]],['#b3c8d4','#86a2b3','#668497'],5,71);
      eperon(c);tourN(c);
      neige(c,[[-240,462],[-40,448],[180,464],[400,440],[610,422],[760,440],[960,430],[1200,452]],['#c9dae3','#96b0bf','#7793a5'],6,72);
      /* la route perdue : poteaux que la neige avale, de moins en moins hauts */
      [[118,520,62],[250,486,42],[356,462,29],[440,446,20],[506,435,14],[556,427,10]].forEach(([x,y,h],i)=>{poly(c,[[x-h*.6,y+h*.1],[x,y-1],[x+h*.1,y+1],[x-h*.5,y+h*.18]],'rgba(38,60,78,.35)');c.save();c.translate(x,y);c.rotate((i%2?.1:-.08));const e=h*.05,g=c.createLinearGradient(-e,0,e,0);g.addColorStop(0,'#8aa3b2');g.addColorStop(.35,'#4a6071');g.addColorStop(1,'#14202b');
        if(i<4){/* la planche : son épaisseur dessous, son fil, son bout rompu, sa neige */poly(c,[[-h*.09,-h*.86],[h*.38,-h*.87],[h*.44,-h*.83],[h*.39,-h*.765],[-h*.09,-h*.76]],'#3a4f5f');poly(c,[[-h*.09,-h*.775],[h*.39,-h*.78],[h*.39,-h*.75],[-h*.09,-h*.745]],'#101b25');for(const k of [.83,.8]){c.strokeStyle='rgba(16,28,38,.6)';c.lineWidth=h*.01;c.beginPath();c.moveTo(-h*.07,-h*k);c.lineTo(h*.36,-h*(k+.004));c.stroke()}poly(c,[[-h*.09,-h*.855],[-h*.02,-h*.895],[h*.14,-h*.885],[h*.3,-h*.9],[h*.385,-h*.862]],'#dbe7ee')}
        c.fillStyle=g;c.fillRect(-e,-h,2*e,h*1.02);for(let k=0;k<5;k++){c.strokeStyle='rgba(10,20,30,.5)';c.lineWidth=h*.008;c.beginPath();const u=(-.7+k*.35)*e;c.moveTo(u,-h*(.94-.1*(k%3)));c.lineTo(u+e*.1,-h*(.3+.12*(k%2)));c.stroke()}
        poly(c,[[-e*1.5,-h*.985],[-e*1.1,-h*1.05],[-e*.1,-h*1.085],[e*1.1,-h*1.045],[e*1.5,-h*.99],[e*.7,-h*.965],[0,-h*.985],[-e*.7,-h*.96]],'#e3edf2');c.restore();poly(c,[[x-h*.26,y+3],[x-h*.12,y-h*.05],[x,y-h*.075],[x+h*.14,y-h*.03],[x+h*.3,y+3]],'#c4d5df');poly(c,[[x+h*.02,y-h*.07],[x+h*.14,y-h*.03],[x+h*.3,y+3],[x+h*.06,y+3]],'#8fa9b9')});
      neige(c,[[-240,510],[-40,520],[150,502],[380,524],[600,500],[820,516],[1010,496],[1200,506]],['#a9c0cd','#7391a3','#4f6c80'],8,73)}),
    table:lay(c=>neige(c,[[-240,480],[-20,466],[220,452],[480,446],[740,452],[980,468],[1200,482]],['#54768c','#375668','#24404f'],7,74,.45)),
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
    c.drawImage(NL.table,-200,0,W+400,H);
    const al=sm(lt/CT.o6.montee),bob=Math.sin(t*.9)*4,by=352+bob;c.save();c.globalAlpha=al;
    /* son ombre sur la neige : dense dessous, elle se perd vers les bords */{const r=196-bob*3,g=c.createRadialGradient(0,0,0,0,0,r);[[0,.62],[.45,.46],[.78,.14],[1,0]].forEach(([u,a])=>g.addColorStop(u,'rgba(5,14,24,'+a+')'));c.save();c.translate(480,457);c.scale(1,.105);c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()}
    /* couverture : cuir pris dans la glace, coins de métal */
    f(c,[[480,by+66],[380,by+41,289,by+57],[284,by+30],[676,by+30],[671,by+57],[580,by+41,480,by+66]],'#060f19');f(c,[[480,by+58],[380,by+34,288,by+50],[270,by-36],[360,by-60,480,by-26],[600,by-60,690,by-36],[672,by+50],[580,by+34,480,by+58]],'#0c1c2b');f(c,[[480,by+52],[382,by+29,294,by+43],[277,by-34],[362,by-56,480,by-22],[598,by-56,683,by-34],[666,by+43],[578,by+29,480,by+52]],lin(c,270,0,690,0,[[0,'#2c526c'],[.3,'#1b374c'],[.5,'#0e2030'],[.7,'#1b374c'],[1,'#34607c']]));
    for(const s of[-1,1]){poly(c,[[480+s*203,by-34],[480+s*180,by-41],[480+s*184,by-27],[480+s*200,by-18]],'#7d9fb4');poly(c,[[480+s*186,by+43],[480+s*166,by+38],[480+s*170,by+27],[480+s*190,by+27]],'#5d7f95')}
    /* pages : tranches, puis page du dessus, bombée ; elles respirent */
    const res=Math.sin(t*1.1)*2;
    for(const s of[-1,1]){for(let k=4;k>=0;k--){const d=k*2.4,o=k*1.7;f(c,[[480,by-18+d],[480+s*70,by-70+d+(s>0?res:-res*.5),480+s*(184+o),by-48+d],[480+s*(178+o),by+32+d],[480+s*76,by+8+d,480,by+42+d]],k?['#a9c6d6','#7fa2b7','#9dbccd','#6f93a9'][k-1]:s<0?'#c3d9e4':'#dcebf2')}
      c.save();const p=new Path2D();p.moveTo(480,by-18);p.quadraticCurveTo(480+s*70,by-70+(s>0?res:-res*.5),480+s*184,by-48);p.lineTo(480+s*178,by+32);p.quadraticCurveTo(480+s*76,by+8,480,by+42);p.closePath();c.clip(p);
      /* la page est bombée : elle plonge dans la reliure, prend le jour sur son dos, retombe au bord */
      c.fillStyle=lin(c,480,0,480+s*184,0,[[0,'rgba(22,52,78,.86)'],[.1,'rgba(48,86,114,.6)'],[.27,'rgba(96,136,162,.16)'],[.42,s<0?'rgba(255,255,255,.3)':'rgba(255,255,255,.62)'],[.62,'rgba(170,200,218,.12)'],[1,s<0?'rgba(56,94,122,.5)':'rgba(84,124,152,.4)']]);c.fillRect(480-(s<0?190:0),by-90,190,150);c.fillStyle=lin(c,0,by-60,0,by+42,[[0,'rgba(255,255,255,.16)'],[.5,'rgba(120,160,186,0)'],[1,'rgba(40,78,106,.3)']]);c.fillRect(290,by-90,380,150);
      B(c,null,[480+(s<0?-184:0),by-70,184,120],16,'rgba(90,128,152,.16)',31+s,.2*s,60,5);c.restore()}
    /* écriture à demi effacée, flocon gravé */
    c.lineCap='round';const Lg=(s,v,u0,u1,a)=>{c.strokeStyle='rgba(46,82,110,'+a+')';c.lineWidth=1.6;c.beginPath();for(let i=0;i<=10;i++){const u=u0+(u1-u0)*i/10,x=480+s*u*178,yt=by-18-Math.sin(u*2.2)*36+u*0,y=yt+v*62+u*2;i?c.lineTo(x,y+Math.sin(i*2.1+v*9)*.7):c.moveTo(x,y)}c.stroke()};
    for(let k=0;k<6;k++)Lg(-1,.2+k*.12,.16,[.88,.8,.9,.7,.84,.5][k],.62-k*.07);for(let k=0;k<2;k++)Lg(1,.84+k*.1,.2,.66-k*.2,.4);
    c.save();c.translate(576,by-16);c.scale(1,.86);c.rotate(-.06);c.strokeStyle='#2f6488';c.lineWidth=2;for(let k=0;k<6;k++){c.save();c.rotate(k*Math.PI/3);c.beginPath();c.moveTo(0,-3);c.lineTo(0,-25);c.moveTo(0,-11);c.lineTo(-6,-17);c.moveTo(0,-11);c.lineTo(6,-17);c.moveTo(0,-18);c.lineTo(-4,-22);c.moveTo(0,-18);c.lineTo(4,-22);c.stroke();c.restore()}c.restore();
    /* cristaux de givre sur la tranche haute et la reliure */
    const r=rn(33);for(let i=0;i<22;i++){const s=i%2?1:-1,u=.1+r()*.88,x=480+s*u*184,y=by-18-Math.sin(u*2.4)*38+u*4-(u>.8?(u-.8)*10:0),h=9+r()*20,w=2.4+r()*3,l=(r()-.5)*9;poly(c,[[x-w,y+3],[x+l,y-h],[x+w,y+3]],'#a9cde0');poly(c,[[x+l,y-h],[x+w,y+3],[x+w*.1,y+3]],'#eefaff')}
    /* une page se soulève et retombe, sans se tourner */
    {const q=Math.pow(Math.max(0,Math.sin(t*.55)),2),a=q*.9,x1=480+Math.cos(a)*182,y1=by-48-Math.sin(a)*84,x2=480+Math.cos(a)*176,y2=by+32-Math.sin(a)*80;if(q>.01){/* son ombre sur la page de dessous */f(c,[[480,by-10],[lerp(560,540,q),by-50-q*6,lerp(664,560,q),by-40+q*10],[lerp(658,566,q),by+30],[560,by+12,480,by+42]],'rgba(28,62,90,'+.24*Math.min(1,q*3)+')');const lum=lin(c,480,0,x1,0,[[0,'#6f98b1'],[.2,'#a9c8d8'],[.5,'#e9f4f9'],[.8,'#cfe2ec'],[1,'#a3c1d2']]);f(c,[[480,by-18],[lerp(550,520,q),by-70-q*58,x1,y1],[x2,y2],[lerp(556,526,q),by+8-q*50,480,by+42]],lum);f(c,[[480,by-18],[lerp(550,520,q),by-70-q*58,x1,y1],[x1-1,y1+2.4],[lerp(550,520,q),by-67-q*57,480,by-15]],'#f6fcff');tr(c,[[x1,y1],[x2,y2]],'#8fb2c6',1.4)}}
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
    intro:LB.cine.create({key:'intro',amorce:[0,1,2,3,4].flatMap(i=>[[i,0],[i,1.5],[i,3],[i,5.5]]).concat([[3,1.45],[3,2.95]]),scenes:mkScenes('intro',intro)}),
    outro:LB.cine.create({tale:'outro',amorce:[0,1,2,3,4].flatMap(i=>[[i,0],[i,1.5],[i,3.2],[i,5.5]]).concat([[0,3.6],[2,2.75],[2,3.55],[5,0],[5,1]]),scenes:mkScenes('outro',outro)})}   /* tale : « Toute l'histoire » (shared/js/31-feats.js), l'outro n'a pas de clé de vue */
})();
const INTRO3=CINE3.intro,OUTRO3=CINE3.outro;
