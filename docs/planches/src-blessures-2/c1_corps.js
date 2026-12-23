  /* ==== blessures des rages, refaites (planche c1-blessures-2) ====
     Quatre crans, un par rage, qui s'ajoutent : 1 l'épaulière et la jambière éclatent, 2 le flanc s'ouvre, une corne et la lanière partent, 3 les brassards brûlent et la croûte des avant-bras éclate d'un côté, 4 les cuirs, la cuisse et les ailes.
     Une cassure part toujours d'un bord et change la silhouette ; dessous, la croûte est épaisse, puis des côtes de basalte, puis la braise. */
  const PLC=(()=>{
    const poly=(c,L,col)=>{c.fillStyle=col;c.beginPath();L.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()},
      tr=(c,L)=>{c.beginPath();L.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath()},cen=L=>[L.reduce((a,p)=>a+p[0],0)/L.length,L.reduce((a,p)=>a+p[1],0)/L.length],dv=L=>'M'+L.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')+'Z';
    const ligne=(c,L,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();L.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()};
    /* fêlure : large au départ de la plaie, elle s'amincit et meurt ; lit creusé, braise, cœur */
    function fente(c,L,w){const n=L.length-1,N=L.map((p,i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(n,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[-(b[1]-a[1])/l,(b[0]-a[0])/l]}),W=L.map((_,i)=>Math.pow(1-i/n,.7)*w*(i%2?1.15:.85)+.12),
        bd=(k,dx,dy,col)=>poly(c,L.map((p,i)=>[p[0]+N[i][0]*W[i]*k+dx,p[1]+N[i][1]*W[i]*k+dy]).concat(L.map((p,i)=>[p[0]-N[i][0]*W[i]*k+dx,p[1]-N[i][1]*W[i]*k+dy]).reverse()),col);
      bd(1.5,.5,.8,'rgba(8,0,14,.82)');bd(1.2,-.5,-.7,'rgba(255,196,160,.22)');bd(1.15,0,0,'#22060f');bd(.78,0,0,'#c63d17');bd(.46,0,0,'#ff8b35');bd(.2,0,0,'#ffdc93')}
    /* côte de basalte à contre-jour : corps sombre, arête claire dessus, dessous rougi par la braise */
    function cote(c,P0,w,v){const N=12,q=u=>[0,1].map(k=>(1-u)*(1-u)*P0[0][k]+2*u*(1-u)*P0[1][k]+u*u*P0[2][k]),S=[];for(let i=0;i<=N;i++){const u=i/N,p=q(u),a=q(Math.max(0,u-.03)),b=q(Math.min(1,u+.03)),l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;let n=[(b[1]-a[1])/l,-(b[0]-a[0])/l];if(n[1]>0)n=[-n[0],-n[1]];S.push([p,n,w*(.78+.42*Math.abs(u-.4))])}
      const bd=(a,b,col)=>poly(c,S.map(([p,n,z])=>[p[0]+n[0]*z*a,p[1]+n[1]*z*a]).concat(S.map(([p,n,z])=>[p[0]+n[0]*z*b,p[1]+n[1]*z*b]).reverse()),col);
      bd(1.35,-1.5,'rgba(10,0,14,.85)');bd(1,-1,v||'#2a1130');bd(1,.2,'#4a2444');bd(1,.62,'#8a5a72');bd(-.35,-1,'#7c1f16');bd(-.68,-1.05,'#ff8b35')}
    /* plaie : L contour (repère de la pièce), o : m le cœur de la braise, ep épaisseur de la croûte, n [tranche sombre, moyenne, claire], cotes, fentes, hors la partie qui quitte la silhouette, feu 0 à 1 */
    function breche(c,L,o){const m=o.m||cen(L),ce=o.ce||cen(L),ep=o.ep||6,n=L.length,q=LB.da.rn(o.s||5),R=Math.max(...L.map(p=>Math.hypot(p[0]-m[0],p[1]-m[1]))),F=o.feu==null?1:o.feu,T=o.n||['#2c1230','#6d3a50','#a06a78'];
      /* la plaie éclaire la pierre autour */
      c.save();c.globalCompositeOperation='source-atop';{const g=c.createRadialGradient(m[0],m[1],R*.35,m[0],m[1],R*1.45);g.addColorStop(0,'rgba(255,110,40,'+(o.hal||.3)*F+')');g.addColorStop(.6,'rgba(216,64,30,'+(o.hal||.3)*.25*F+')');g.addColorStop(1,'rgba(216,64,30,0)');DF.set.call(c,g);c.fillRect(m[0]-R*2,m[1]-R*2,R*4,R*4)}
      for(const f of o.fentes||[])fente(c,f[0],f[1]);
      tr(c,L);c.clip();c.fillStyle='#12030e';c.fillRect(m[0]-R*2,m[1]-R*2,R*4,R*4);
      /* la braise, en aplats qui se resserrent vers le cœur */
      [[1,'#3a0c18'],[.78,'#7c1f16'],[.56,'#c63d17'],[.38,'#ff8b35'],[.2,'#ffd98c']].forEach(([k,col],j)=>{const P_=L.map((p,i)=>{const z=k*F*(.8+.34*q())*(i%2?1.1:.84);return[m[0]+(p[0]-m[0])*z,m[1]+(p[1]-m[1])*z]});if(F>.05)poly(c,P_,col)});
      for(const [P0,w,v] of o.cotes||[])cote(c,P0,w,v);
      /* le bord du haut fait de l'ombre dans le creux */
      c.save();c.translate(1.5,2.5);tr(c,L);c.restore();c.lineJoin='round';c.strokeStyle='rgba(8,0,16,.5)';c.lineWidth=ep*2.7;c.stroke();c.restore();
      /* tranche de la croûte : épaisse là où elle regarde la lumière */
      c.save();if(o.libre)0;else c.globalCompositeOperation='source-atop';
      const I=L.map((p,i)=>{const d=Math.hypot(p[0]-ce[0],p[1]-ce[1])||1,fa=((p[0]-ce[0])*.5+(p[1]-ce[1])*.86)/d,e=Math.min(d*.6,ep*(.8+.7*fa)*(.75+.55*q())+1.2);return[p[0]+(ce[0]-p[0])/d*e,p[1]+(ce[1]-p[1])/d*e]});
      for(let i=0;i<n;i++){const A=L[i],B=L[(i+1)%n],a=I[i],b=I[(i+1)%n],mx=(A[0]+B[0])/2-ce[0],my=(A[1]+B[1])/2-ce[1],f=(mx*.5+my*.86)/(Math.hypot(mx,my)||1);poly(c,[A,B,b,a],f>.45?T[2]:f>-.1?T[1]:T[0]);
        const u=.6;poly(c,[[lp(A[0],a[0],u),lp(A[1],a[1],u)],[lp(B[0],b[0],u),lp(B[1],b[1],u)],b,a],f>.45?'#e9641f':'#9c2a16');ligne(c,[a,b],f>.2?'#ffb45c':'#d9481a',.9)}
      for(let i=0;i<n;i++){const A=L[i],B=L[(i+1)%n],mx=(A[0]+B[0])/2-ce[0],my=(A[1]+B[1])/2-ce[1],f=(mx*.5+my*.86)/(Math.hypot(mx,my)||1);if(f>.1)ligne(c,[A,B],'rgba(255,220,196,.6)',.8);else ligne(c,[A,B],'rgba(10,0,16,.85)',1.7)}
      c.restore();
      if(o.hors){c.save();c.globalCompositeOperation='destination-out';poly(c,o.hors,'#000');c.restore();
        /* là où la croûte manque jusqu'au bord, la paroi du fond garde une arête chauffée */
        if(o.paroi){c.save();c.globalCompositeOperation='source-atop';ligne(c,o.paroi,'#1a0612',5);ligne(c,o.paroi,'#d9481a',2);ligne(c,o.paroi,'#ffb45c',.8);c.restore()}}
    }
    const bloc=(c,L,T,o)=>pc(c,dv(L),T[1],[[dv([L[0],L[1],L[2],cen(L)]),T[3]],[dv([cen(L),...L.slice(-3)]),T[0]]],Object.assign({ao:4,e:1.1,mat:0},o||{}));
    return{poly,tr,ligne,fente,cote,breche,bloc,cen,dv}})();
  const {breche,fente,cote:coteB,bloc:blocB,poly:polyB,ligne:ligneB,dv}=PLC;
  const ouvreP=(c,L)=>{c.save();c.globalCompositeOperation='destination-out';PLC.tr(c,L);c.fillStyle='#000';c.fill();c.restore()};
  /* tranche de fer arraché le long d'une ligne : sombre, puis rouge, puis un fil clair ; d = vers l'intérieur de la plaque */
  function arrache(c,L,d){c.save();c.globalCompositeOperation='source-atop';const O=(k,z)=>L.map((p,i)=>[p[0]+d[0]*k*(i%2?1:.55)+(z||0),p[1]+d[1]*k]);polyB(c,[...L,...O(8).reverse()],'#1c0a16');polyB(c,[...L,...O(5.6).reverse()],'#6a4a5e');polyB(c,[...L,...O(3.2).reverse()],'#c9a9ae');ligneB(c,O(6.4),'#d9481a',1.5);ligneB(c,L,'rgba(255,236,216,.85)',1.1);c.restore()}

  /* ---- cran 1 ---- */
  const EP_L=[[-107,-270],[-99,-251],[-108,-243],[-95,-229],[-102,-218],[-94,-207],[-98,-192]];
  function paulL1(c){paulL(c);ouvreP(c,[...EP_L,[-150,-190],[-150,-270]]);arrache(c,EP_L,[1,.15]);
    c.save();c.globalCompositeOperation='source-atop';fente(c,[[-99,-251],[-91,-247],[-85,-251],[-74,-247]],1.9);fente(c,[[-95,-229],[-88,-232],[-84,-225],[-74,-222]],2.3);c.restore();
    /* une lame de la plaque tient encore par un rivet, pliée vers le bas */
    fer(c,'M-88 -216L-101 -212L-113 -200L-121 -181L-114 -183L-113 -173L-105 -181L-100 -192L-88 -202Z',FE.f,[['M-88 -216L-101 -212L-113 -200L-121 -181L-113 -188L-104 -200L-88 -209Z',FE.f[3]],['M-113 -173L-105 -181L-100 -192L-88 -202L-89 -206L-103 -197L-110 -184Z',FE.f[0]]],{ao:7,e:1.3});rivet(c,-95,-208,2)}
  /* l'épaule de pierre, à nu : la croûte a sauté avec le fer */
  function bras1F(c){bras1(c,1);const L=[[-30,-20],[-12,-24],[-3,-16],[9,-19],[19,-8],[14,1],[21,9],[8,17],[-4,12],[-12,22],[-30,16]];
    breche(c,L,{m:[-3,-2],ep:5.5,s:8,cotes:[[[[-20,-14],[-2,-10],[8,14]],2.9],[[[-22,2],[-8,4],[0,18]],2.6]],fentes:[[[[19,-8],[31,-13],[38,-6],[52,-10],[60,-5]],2.3],[[[21,9],[33,8],[42,15]],1.9]]})}
  /* genouillère arrachée : la rotule de basalte, fendue, une moitié de plaque pend encore au bord */
  function genou1(c){const T=TP.n,F=FE.n;
    pc(c,'M-19 -10C-15 -20 6 -20 14 -9L15 6C9 15 -10 17 -17 9Z',T[1],[['M-19 -10C-15 -20 -4 -19 -2 -14L-6 12L-17 9Z',T[2]]],{ao:7});
    breche(c,[[-26,-8],[-14,-11],[-9,-4],[-2,-10],[5,-2],[-1,4],[2,12],[-8,9],[-14,16],[-26,8]],{m:[-9,1],ep:3.6,s:3,ce:[-10,1],cotes:[[[[-17,-4],[-9,0],[-10,11]],2]],fentes:[[[[5,-2],[10,-4],[13,-10]],1.6]],hors:[[-30,-3],[-17,-4],[-13,1],[-18,6],[-30,7]]});
    fer(c,'M3 -17L13 -12L17 -4L15 8L8 14L10 6L4 3L9 -4L2 -9Z',F,[['M3 -17L13 -12L10 -4L2 -9Z',F[3]],['M9 -4L17 -4L15 8L8 14L10 6L4 3Z',F[0]]],{ao:5,e:1.3});rivet(c,11,-6,1.8);rivet(c,12,4,1.6)}
  /* le tibia : la jambière a lâché, il en reste le bas tordu ; la croûte s'écaille sur la braise */
  function tibia1(c){const T=TP.n,F=FE.n;pc(c,'M-15 -9C-19 6 -18 20 -14 32C-12 38 -14 42 -13 48C-11 60 11 60 13 48C14 43 12 40 13 36C24 26 27 6 17 -9C9 -18 -8 -18 -15 -9Z',T[1],[['M-15 -9C-19 6 -18 20 -14 32L-7 40C-9 20 -8 4 -4 -14Z',T[2]],['M6 -14C2 8 4 30 2 58L30 58V-14Z',T[0]],['M8 -10C20 0 20 22 11 34C12 20 12 4 8 -10Z',T[2]]],{ao:7});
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
  function tete2(c,b){BLF=BASE[3];tete(c,b);BLF=null;
    breche(c,[[-100,-284],[-66,-290],[-52,-280],[-57,-271],[-46,-265],[-53,-258],[-62,-261],[-66,-252],[-75,-256],[-82,-247],[-100,-250]],{hal:.16,m:[-72,-265],ce:[-72,-266],ep:4.6,s:31,cotes:[],fentes:[[[[-46,-265],[-37,-260],[-33,-250],[-24,-246]],2.1],[[[-52,-280],[-42,-278],[-36,-271],[-27,-272]],1.8]],hors:[[-104,-290],[-60,-290],[-64,-275],[-71,-270],[-70,-262],[-79,-259],[-84,-252],[-104,-248]]})}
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
  function cuisse4(c){cuisse(c,TP.n);breche(c,[[-46,-10],[-28,-14],[-18,-6],[-24,3],[-11,8],[-17,18],[-6,26],[-13,34],[-5,43],[-18,44],[-26,52],[-46,48]],{m:[-24,20],ce:[-24,19],ep:6,s:52,cotes:[[[[-34,0],[-22,4],[-13,16]],3.4],[[[-36,16],[-24,20],[-12,30]],3.6],[[[-32,32],[-22,34],[-13,42]],3]],fentes:[[[[-11,8],[0,4],[7,11],[17,6]],2.4],[[[-6,26],[4,29],[9,38]],2]],hors:[[-48,-6],[-31,-5],[-29,6],[-32,15],[-29,25],[-31,34],[-27,42],[-48,44]]})}
  function bassin4(c){bassin(c);ouvreP(c,[[20,-160],[23,-141],[29,-136],[24,-130],[31,-126],[26,-120],[33,-108],[70,-100],[70,-160]]);const N=['#16080f','#2c121a'];
    ligneB(c,[[23,-143],[29,-136],[24,-130],[31,-126],[26,-119]],'#120509',3);ligneB(c,[[22.4,-143],[28,-136],[23,-130],[30,-126],[25,-119]],'rgba(214,134,88,.85)',1);
    /* le bout de ceinture pend */
    cuir(c,'M24 -130C30 -122 33 -114 31 -104L36 -96L29 -98L26 -90L22 -99C24 -110 22 -120 16 -126Z',CU.n,[['M24 -130C27 -120 29 -110 27 -98L22 -99C24 -110 22 -120 16 -126Z',CU.n[2]]],{ao:4,e:1});couture(c,'M22 -124C27 -116 28 -108 26 -100',.8)}
  function pagne4(c){pagne(c);ouvreP(c,[[20,-10],[7,-6],[9,8],[3,14],[6,22],[0,27],[2,60],[24,60]]);ligneB(c,[[7,-6],[9,8],[3,14],[6,22],[0,27],[1,36]],'#e2591f',1.1)}
  /* ---- le jeu de pièces d'un cran : celui de la phase, avec les pièces blessées à la place ---- */
  let NB=0;
  const CRAN=o=>{if(!window.__AV)return 0;const b=o.bl||{};return PH===1?(b.s?2:b.g?1:0):PH===2?(b.t?4:b.b?3:2):4};
  const FR='rgba(255,170,104,.9)';
  function jeu(n){const S=SP,V=S.V||(S.V={});if(V[n])return V[n];const p=S.VP||(S.VP={}),cu=(k,box,fn,deb,lux)=>{if(p[k])return p[k];const L0=LUX;LUX=lux||[-.72,-.7];BLF=BASE[1];const b=bake(box,fn);BLF=null;LUX=L0;if(deb)lave(b);return p[k]=b};
    const BR=[.12,.99],X=Object.assign(Object.create(S),{V,VP:p});S.bl=S.bl||{};
    /* surcouche de braise : elle s'arrête au bord de la plaie */
    const sans=(k,b,L)=>{if(p[k])return p[k];const e=mk(b.e.width,b.e.height),x=e.getContext('2d'),R=b.e.width/b.box[2];x.drawImage(b.e,0,0);x.setTransform(R,0,0,R,-b.box[0]*R,-b.box[1]*R);ouvreP(x,L);return p[k]={e,box:b.box}};
    if(n>=1){X.paulL=cu('paulL1',[-146,-262,110,98],paulL1,1);X.paulLC=sans('plc',S.paulLC,[...EP_L,[-150,-190],[-150,-270]]);X.br1=[S.br1[0],cu('br1F',[-32,-38,122,76],bras1F,0,BR)];X.gen=[cu('gen1',[-50,-24,70,48],genou1,1),S.gen[1]];X.tib=[cu('tib1',[-30,-22,64,82],tibia1,1),S.tib[1]]}
    if(n>=2){X.poi=cu('poi2',[-96,-270,198,122],poi2,1);const c=X.poi;if(!c.om){c.om=1;tache(c,-44,-212,74,46,.72)}X.ven=cu('ven2',[-68,-196,150,82],ventre2,1);X.poiC=sans('poc',S.poiC,FL);X.poiR=sans('por',S.poiR,FL);X.venC=sans('vec',S.venC,FL);X.corL=cu('corL2',[-124,-326,84,84],corneL2);
      X.tet=cu('tet2',[-94,-336,174,144],x=>tete2(x),1);X.tetB=cu('tetB2',[-94,-336,174,144],x=>tete2(x,true),1);X.mac=cu('mac2',[-92,-232,84,60],machoire2)}
    if(n>=3){X.br2=[0,1].map(f=>cu('br3'+f,[-26,-34,108,80],x=>bras3(x,f),0,BR));X.br2C=[0,1].map(f=>sans('b2c'+f,S.br2C[f],[[8,-3],[8,40],[62,40],[62,2],[40,-8]]))}
    if(n>=4){X.cui=[cu('cui4',[-48,-36,88,110],cuisse4,1),S.cui[1]];X.bas=cu('bas4',[-60,-160,122,76],bassin4,1);X.pag=cu('pag4',[-22,-10,42,66],pagne4,1);BLF=BASE[3];X.tasN=p.tn4||(p.tn4=lave(bake([-28,-8,56,64],x=>tassette(x,44,50,CU.n,1))));X.tasF=p.tf4||(p.tf4=lave(bake([-24,-8,48,58],x=>tassette(x,36,46,CU.f,-1))));BLF=null}
    return V[n]=X}
