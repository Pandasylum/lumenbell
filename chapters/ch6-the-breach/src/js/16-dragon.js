/* ================= Le corps de Nocthrys, avec sa masse =================
   (Kevin, 25 déc., 11 h 11 : « pareil pour le dragon, une vraie consistance »)
   Même obsidienne, mêmes éclats que src-c6-persos/nocthrys.js. Ce qui change : le poitrail est profond, la taille se creuse, la croupe est haute ; l'omoplate glisse sous la cuirasse ;
   quatre vraies pattes, celles de derrière pliées comme un ressort (cuisse, jambe, canon, pied). Lumière d'en haut à gauche, reflet violet de la brèche sous le ventre. */
const DN=(()=>{const {cale,poly,eclat,coude,lp,cl,T}=K6,Q={},pose=K6.pose,PI=Math.PI;
/* clarté d'un volume rond : u de 0 (dos) à 1 (ventre) */
const rond=u=>.56-.46*Math.pow(cl(u),.8)+.17*Math.pow(cl((u-.74)/.26),1.6);
const suitL=(L,x)=>{for(let i=1;i<L.length;i++)if(x<=L[i][0])return lp(L[i-1][1],L[i][1],cl((x-L[i-1][0])/(L[i][0]-L[i-1][0])));return L[L.length-1][1]};
const DOS=[[-92,-170],[-62,-218],[-20,-250],[50,-264],[130,-243],[206,-220],[256,-196],[290,-136]],VEN=[[-92,-160],[-74,-104],[-30,-62],[36,-50],[104,-72],[172,-98],[226,-88],[290,-120]];
const terni=(c,far,x,y,w,h)=>{if(!far)return;c.save();c.globalCompositeOperation='source-atop';c.fillStyle='rgba(10,7,20,.5)';c.fillRect(x,y,w,h);c.restore()};
const reflet=(c,L,w,a)=>{c.save();c.globalCompositeOperation='source-atop';c.lineJoin='round';c.strokeStyle=T('lum',.3,a);c.lineWidth=w;c.beginPath();L.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke();c.restore()};
const corps=()=>cale(420,290,115,280,c=>{NO.plaques(c,[...DOS,...VEN.slice().reverse()],[-100,-275,400,235],25,.42,(x,y)=>{const a=suitL(DOS,x),b=suitL(VEN,x),u=(y-a)/(b-a),co=x>34&&x<200?.055*Math.sin(x*.105+y*.035)*(1-Math.abs(u-.5)*1.6):0;return rond(u)-.00042*(x+90)+co},41,{luit:1});
  /* ventre : lames larges, elles suivent le poitrail puis remontent vers la taille */for(let i=0;i<9;i++){const u=i/8,x=lp(-76,186,u),y=suitL(VEN,x)-6;eclat(c,[[x-17,y-24],[x+17,y-17],[x+20,y+7],[x-1,y+11],[x-20,y-2]],[x-2,y-6],.33-.1*u,{ar:1.2})}
  /* crête, la place de la selle laissée */for(let i=0;i<9;i++){if(i===1||i===2)continue;const u=i/8,x=lp(-10,262,u),y=suitL(DOS,x)+8;NO.corne(c,x,y,-1.25+u*.62,54-26*Math.abs(u-.35),10.5,.2,.38-.1*u)}
  /* le jour tombe sur le dos, le bas du flanc rentre dans l'ombre */c.save();c.globalCompositeOperation='source-atop';const g=c.createLinearGradient(20,-262,60,-60);g.addColorStop(0,'rgba(176,182,238,.2)');g.addColorStop(.3,'rgba(120,120,190,.05)');g.addColorStop(.62,'rgba(6,4,14,.3)');g.addColorStop(1,'rgba(6,4,14,.5)');c.fillStyle=g;c.fillRect(-115,-280,420,290);c.restore();reflet(c,VEN.map(p=>[p[0],p[1]+3]),7,.35)},2);
/* l'épaule : une masse de muscle sous les écailles, qui avance et recule avec la patte. Origine à l'articulation */
const epaule=()=>cale(170,180,80,100,c=>NO.plaques(c,[[-52,-46],[-20,-82],[22,-78],[56,-44],[60,8],[38,54],[-10,58],[-50,28],[-62,-8]],[-66,-88,132,152],23,1.35,(x,y)=>.62-.0036*(y+70)-.0018*(x+50),71),2);
/* racine de l'aile proche, couchée le long de l'os (+x) : large sur le dos, elle s'affine jusqu'à disparaître sous lui */
const racine=()=>cale(170,130,80,65,c=>NO.plaques(c,[[-64,2],[-44,-22],[-8,-25],[30,-20],[62,-13],[74,-2],[56,12],[24,20],[-4,36],[-38,42],[-62,26]],[-70,-32,152,82],25,.42,(x,y)=>.47-.0052*(y+22)-.0008*Math.abs(x),53),2);
/* cuisse et jambe, cuites couchées de l'articulation (0,0) vers (L,0). Le côté +y regarde la lumière */
const cuisse=far=>cale(230,170,80,85,c=>{NO.plaques(c,[[-60,-26],[-34,-62],[14,-62],[58,-36],[94,-19],[98,14],[62,34],[16,62],[-36,60],[-64,22]],[-70,-68,175,136],24,.3,(x,y)=>.33+.0046*y-.0009*x,far?83:81);terni(c,far,-80,-85,230,170)},2);
const jambe=far=>cale(140,90,34,45,c=>{NO.plaques(c,[[-20,-22],[22,-27],[78,-14],[84,11],[40,25],[-12,24]],[-26,-32,116,62],18,.4,(x,y)=>.27+.006*y,far?87:85);terni(c,far,-34,-45,140,90)},2);
const canon=far=>cale(110,70,26,35,c=>{NO.plaques(c,[[-14,-14],[20,-15],[60,-12],[62,12],[18,14],[-14,15]],[-18,-20,86,40],14,.4,(x,y)=>.28+.008*y,far?91:89);/* éperon */NO.corne(c,-6,-8,-2.5,24,7,.2,far?.16:.34);terni(c,far,-26,-35,110,70)},2);
const rotule=far=>cale(80,70,40,35,c=>{eclat(c,[[-24,-16],[2,-24],[24,-10],[20,14],[-6,22],[-26,8]],[-4,-2],far?.24:.42,{ar:1.5});terni(c,far,-40,-35,80,70)},2);
const pied=far=>cale(150,60,100,42,c=>{for(const [x,l,w] of [[16,40,10],[-4,56,11],[-22,58,11]]){eclat(c,[[x+10,-14],[x+8,2],[x-l*.52,5],[x-l*.5,-8],[x-12,-17]],[x-l*.12,-7],far?.22:.36,{ar:1.3});NO.corne(c,x-l*.46,-3,2.95,l*.62,6.5,-.3,far?.36:.56)}eclat(c,[[-26,-20],[14,-24],[28,-6],[6,4],[-30,0]],[-4,-12],far?.24:.42,{ar:1.3});terni(c,far,-100,-42,150,60)},2);
const LC=88,LJ=74;
/* patte arrière. H hanche, F pointe du pied, au (x, y) du corps ; le genou part vers l'avant, le jarret vers l'arrière ; r : pied en l'air */
function arriere(c,H,F,far,air){const k=far?2:'',J=[F[0]+lp(30,34,air),F[1]-lp(42,24,air)],d=Math.hypot(J[0]-H[0],J[1]-H[1]),m=Math.min(1,(LC+LJ-1)/d),Z=[H[0]+(J[0]-H[0])*m,H[1]+(J[1]-H[1])*m],A=coude(H,Z,LC,LJ,1),B=coude(H,Z,LC,LJ,-1),G=A[0]<B[0]?A:B,an=(p,q)=>Math.atan2(q[1]-p[1],q[0]-p[0]),P=[Z[0]+F[0]-J[0],Z[1]+F[1]-J[1]];
  pose(c,Q['pied'+k],P[0],P[1],air*-.55);pose(c,Q['canon'+k],Z[0],Z[1],an(Z,[P[0]+4,P[1]-8]));pose(c,Q['jambe'+k],G[0],G[1],an(G,Z));pose(c,Q['cuisse'+k],H[0],H[1],an(H,G));pose(c,Q['rotule'+k],G[0]-2,G[1],.2)}
/* la gueule ouverte : la joue se tend entre les mâchoires et s'arrête net derrière les crocs ; au fond la braise, une langue, jamais un pan plein jusqu'au museau */
function face(c,p,a,s,t,o){const g=o.g||0,N=NO.Q;if(g<=.12||N.mach===RIEN)return face0(c,p,a,s,t,o);const w=.34*g,m=(x,y)=>{const X=x+0,Y=y;return[-6+X*Math.cos(w)+Y*Math.sin(w),20-X*Math.sin(w)+Y*Math.cos(w)]},e=S(g,.12,.4);
  c.save();c.translate(p[0],p[1]);c.rotate(a);c.scale(s,s);const J0=m(-14,14),J1=m(-66,13),J2=m(-104,12);
  /* gencive du haut, fond de gorge, joue tendue */const jo=()=>{c.beginPath();c.moveTo(-6,14);c.lineTo(-74,15);c.quadraticCurveTo(-52,(15+J1[1])/2,J1[0],J1[1]);c.lineTo(...J0);c.closePath()};jo();const gr=c.createLinearGradient(-8,0,-70,0);gr.addColorStop(0,T('lum',.06));gr.addColorStop(.55,T('lum',.2));gr.addColorStop(1,T('ombre',.04));c.fillStyle=gr;c.fill();
  for(let i=0;i<4;i++){const u=.2+.2*i,x=lp(-10,-66,u);c.strokeStyle=T('lum',.42,.5*e);c.lineWidth=1.4;c.beginPath();c.moveTo(x,17);c.quadraticCurveTo(x+7,(17+J1[1])/2,lp(J0[0],J1[0],u),lp(J0[1],J1[1],u));c.stroke()}
  /* langue */{const L=[m(-20,10),m(-54,2-5*e),m(-84,3-9*e+3*Math.sin(t*5)),m(-112,8-6*e)];c.lineCap='round';for(const [q,v] of [[11,.04],[7.5,.22],[2.4,.46]]){c.strokeStyle=T('lum',v);c.lineWidth=q;c.beginPath();c.moveTo(...L[0]);c.bezierCurveTo(...L[1],...L[2],...L[3]);c.stroke()}}
  K6.lueur(c,-34,24,44*g,.75*g);pose(c,N.mach,-6,20,-w);c.restore();
  /* la tête est celle de src-c6-persos ; sa mâchoire est déjà posée, on la lui retire le temps du tracé */const M=N.mach;N.mach=RIEN;face0(c,p,a,s,t,{...o,g:0});N.mach=M}
let face0,RIEN;
/* l'aile part de l'épaule : la racine d'écailles enveloppe le pied de l'os, a : son angle. Repliée vers l'avant, elle se retourne pour garder le jour en haut */
const attache=(c,x,y,a)=>{const h=cl((.25-Math.cos(a))/.5),q=s=>{c.save();c.translate(x,y);c.rotate(a);c.scale(1,s);pose(c,Q.racine);c.restore()};if(h<1)q(1);if(h>0){const g=c.globalAlpha;c.globalAlpha=g*h;q(-1);c.globalAlpha=g}};
function init(){if(Q.corps)return;if(!face0){face0=NO.face;NO.face=face;RIEN=cale(2,2,0,0,()=>{})}Q.corps=corps();Q.epaule=epaule();Q.racine=racine();for(const [f,k] of [[0,''],[1,2]]){Q['cuisse'+k]=cuisse(f);Q['jambe'+k]=jambe(f);Q['canon'+k]=canon(f);Q['rotule'+k]=rotule(f);Q['pied'+k]=pied(f)}}
return{attache,Q,init,arriere,HA:[226,-150],HL:[182,-158]}})();
