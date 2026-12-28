/* ---------- FO : les cinq plans de l'outro (planche docs/planches/c4-films.html, bouton Après) ; temps et cadrages dans CT4 ---------- */
const FO=(()=>{
const {R,T,TAU,cl,ez,lp,rn,lg,poly,css,ramp,lisse,ligne,brise,forme,cristal,voile}=K4,{E,Q,piece,kM,PT,EN,ecrit,vig4,VG,planTour,B4,D,cadre,rafale,bosse4}=CI;
/* ---------- outro 1 : il offre sa flamme ; la lanterne du Scribe ne prend pas ; il s'en va avec la lumière ---------- */
const o1=(p,t,lt,st,c)=>{const O=CT4.o1,xa=O.x,x=lt<O.part?lp(P3.VX,xa,O.va(lt)):xa-(lt-O.part)*O.vit*avancee(lt,O.part-.1,.5),mar=lt<1.92&&lt>.12||lt>O.part,offre=es(avancee(lt,...O.offre))*(1-es(avancee(lt,...O.baisse))),gauche=lt>O.tour+.45;
  const lx=x+(gauche?-44:44),pres=cl(1.25-Math.abs(lx-640)/260)*(gauche?.35:1),w=Math.max(0,pres*(.5+.5*offre));
  c.save();cadre(c,O.cam,lt);P3.SALLE.fond(c,t,{vx:x-P3.VX-(gauche?92:0),lan:1});P3.SALLE.pupitre(c);P3.SALLE.scribe(c,t,{slump:.45,quill:false,warm:w,vein:0,face:1,hand:[604,326],tete:-O.tete(lt)*.5});P3.SALLE.buee(c,t,true);
  const L=P3.SALLE.lanterne;fanalMort(c,L[0]+3,L[1],.62,t,w);
  /* la glace pleure un instant, puis reprend */
  for(let i=0;i<4;i++){const d=lt-O.pleure-i*.34;if(d>0&&d<.62){const gx=L[0]-12+i*7,gy=L[1]+62+260*d*d;if(gy<436){c.fillStyle=i%2?'#ffe2b0':T('glace',.95);c.beginPath();c.ellipse(gx,gy,1.3,2.6,0,0,TAU);c.fill()}}}
  {const g=avancee(lt,...O.reprend);if(g>0&&g<1.01)for(let i=0;i<5;i++)cristal(c,L[0]-13+i*7.5,L[1]+63,Math.PI+(i-2)*.12,(4+((i*5)%4)*2.4)*g,1.8,.14)}
  const N=LB.watcherTour(1),T0=t-lt;if(lt>=O.tour)N.va(-1,T0+O.tour);
  LB.drawWatcherTour(c,x,P3.HY,1,N,mar?'walk':offre>.02?'raise':'idle',t,{id:gauche?42:4,lamp:1,glow:.6,k:offre,vit:lt>O.part?O.vit:undefined});
  P3.SALLE.devant(c,t);c.restore();vig4(c)};
function fanalMort(c,x,y,s,t,ch){/* le bras de la hampe, prolongé jusque dans l'anneau */for(const [d,w,k] of [[0,3.4,'#4a3020'],[-.5,1.9,'#8a5a34'],[-1.1,.7,'#c98f56']]){c.strokeStyle=k;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x-1.5,y-13.6+d);c.lineTo(x+17,y-13+d);c.stroke()}c.save();c.translate(x,y);c.rotate(.03*Math.sin(t*1.1));c.scale(s,s);P1D.chaine(c,[0,-34],[0,-22],0,.4);c.drawImage(Q.fmort,-48,-34,96,150);
  if(ch>.02){c.globalAlpha=ch;c.fillStyle='rgba(255,186,104,.34)';poly(c,[[-26,21],[-3,21],[-3,87],[-22,87]],c.fillStyle);brise(c,[[-28,20],[-24,88]],'#ffcf8a',2.2);brise(c,[[-31,15],[-8,-7]],'#ffcf8a',1.8);poly(c,[[-22,28],[-15,26],[-18,58],[-20,62]],'rgba(255,240,200,.85)');c.globalAlpha=1}c.restore()}
/* ---------- outro 2 : une seule ligne a survécu ---------- */
const page4=()=>LB.cacheLayer(1300,560,c=>{c.translate(E,10);const w=v=>T('bois',v);c.fillStyle=w(.12);c.fillRect(-E,-10,1300,560);for(let i=0;i<7;i++){const y=-10+i*84,P=[[-E,y+22],[1130,y-20],[1130,y+62],[-E,y+104]];poly(c,P,w(.13+.05*((i*3)%4)));c.save();c.clip(forme(P));B4(c,null,[-E,y-20,1300,124],40,w(.7).replace(',1)',',.13)'),i+1,-.03,160,3);B4(c,null,[-E,y-20,1300,124],34,w(0).replace(',1)',',.4)'),i+9,-.03,180,3);c.restore();brise(c,[P[0],P[1]],w(.46),1.3);brise(c,[P[3],P[2]],w(0),2.4)}
  c.save();c.translate(480,280);c.rotate(-.03);const p=new Path2D('M-380 -238L-120 -243L110 -239L382 -244Q388 -120 380 20L383 150L372 226L340 244L60 240L-200 245L-378 241Q-386 120 -379 10L-384 -110Z');c.save();c.translate(12,14);c.fillStyle='rgba(2,8,24,.55)';c.fill(p);c.restore();
  /* feuilles dessous */for(const [a,v] of [[.026,.44],[.012,.58]]){c.save();c.rotate(a);c.fillStyle=PT(v);c.fill(p);c.strokeStyle=PT(v+.2);c.lineWidth=1.2;c.stroke(p);c.restore()}
  c.fillStyle=lg(c,380,-240,-380,240,[[0,PT(.98)],[.5,PT(.88)],[1,PT(.68)]]);c.fill(p);c.save();c.clip(p);B4(c,null,[-380,-244,760,488],90,PT(1).replace(',1)',',.22)'),61,-.03,110,9);B4(c,null,[-380,-244,760,488],80,'rgba(70,118,150,.09)',63,.06,90,12);c.fillStyle='rgba(47,80,118,.22)';c.fillRect(-384,-250,24,500);c.fillStyle='rgba(47,80,118,.12)';c.fillRect(-360,-250,14,500);
  /* taches et pliures */for(const [x,y,q] of [[250,150,46],[-260,-150,34],[120,-190,26]]){c.strokeStyle='rgba(120,150,164,.3)';c.lineWidth=3;c.beginPath();c.ellipse(x,y,q,q*.8,.4,.3,5.4);c.stroke()}brise(c,[[-380,4],[-100,1],[140,5],[380,2]],'rgba(47,80,118,.24)',2);brise(c,[[-380,6],[-100,3],[140,7],[380,4]],'rgba(255,255,248,.8)',1.6);
  /* les lignes mangées par le gel : l'encre s'arrête, pâlit, se noie */
  const r=rn(62);for(let i=0;i<15;i++){const y=-204+i*30;if(i<2||i>12||i===5||i===6||i===7||i===8)continue;let x=-318;while(x<290){const l=70+r()*190,v=.16+r()*.44;if(r()<.74)ecrit(c,x-34,y,Math.min(l,316-x)+34,1,24,'rgba(58,100,136,'+v+')',i*13+(x|0)+400,1,1.9);x+=l+10+r()*50}}
  for(let i=0;i<16;i++){const x=(r()-.5)*640,y=(r()<.5?-1:1)*(70+r()*140),q=10+r()*26;lisse(c,[[x-q*1.6,y],[x-q*.4,y-q*.4],[x+q,y-q*.3],[x+q*1.7,y+2],[x+q*.3,y+q*.45]],1);c.fillStyle='rgba(228,244,242,.6)';c.fill();c.strokeStyle='rgba(120,178,204,.5)';c.lineWidth=1.2;c.stroke()}c.restore();
  {const K='#14243f',L='rgba(20,36,63,.75)';c.save();c.translate(0,-184);
    c.fillStyle=K;c.fill(new Path2D('M-44 -22H30Q38 -12 62 -12Q46 -2 28 -2L16 -2Q10 6 16 16H28V26H-30V16H-18Q-12 6 -18 -2H-28Q-44 -6 -44 -22Z'));
    c.strokeStyle=K;c.lineWidth=3.4;for(const d of [-1,1])for(let i=0;i<5;i++){c.beginPath();c.ellipse(d*(76+i*17),6,11,i%2?2.2:6.5,0,0,Math.PI*2);c.stroke()}
    c.restore();
    const G=['M-4 8L0 -8L4 8M-3 3H3','M-3 8V-8L4 -2L-2 1','M-4 -7L4 7M4 -7L-1 1','M-3 8V-7H3L0 -1','M0 -8L5 0L0 8L-5 0Z','M-4 7L-1 -8L2 2L5 -7','M-4 -6H4M0 -6V8M-4 3L4 1'];
    c.save();c.translate(150,168);c.scale(1.45,1.45);c.strokeStyle=K;c.lineWidth=2.1;c.lineCap='round';c.lineJoin='round';[5,3,6,2,1,5].forEach((g,i)=>{c.save();c.translate(i*13,0);c.stroke(new Path2D(G[g]));c.restore()});c.strokeStyle=L;c.lineWidth=1.2;c.beginPath();c.moveTo(-6,15);c.quadraticCurveTo(34,11,76,13);c.stroke();c.restore()}
  c.strokeStyle=PT(1);c.lineWidth=2;c.stroke(p);c.restore()},{jet:true,k:kM(1.3)});
/* fougère de givre : nervure et folioles effilées, deux tons ; elle pousse vers le haut depuis son pied */
const fougere=(s)=>LB.cacheLayer(150,250,c=>{c.translate(75,244);const r=rn(s),f=(x,y,a,l,w,k)=>{c.save();c.translate(x,y);c.rotate(a);c.fillStyle=T('glace',.5,.9);c.beginPath();c.moveTo(-w,0);c.quadraticCurveTo(-w*.9,-l*.5,0,-l);c.lineTo(0,0);c.fill();c.fillStyle=T('neige',1,.96);c.beginPath();c.moveTo(w,0);c.quadraticCurveTo(w*.8,-l*.5,0,-l);c.lineTo(0,0);c.fill();if(k)for(let i=1;i<7;i++){const u=i/7.5,q=l*.34*(1-u*.8);for(const d of [-1,1])f(0,-l*u,d*(.95-.1*u),q*(.8+.4*r()),w*.7,0)}c.restore()};
  const L=226,bend=(u)=>[(s%2?1:-1)*u*u*20,-L*u];let P=[];for(let i=0;i<=8;i++)P.push(bend(i/8));ligne(c,P,T('glace',.6),5);ligne(c,P,T('neige',1),2.4);for(let i=1;i<9;i++){const u=i/9.2,[x,y]=bend(u),l=78*(1-u*.78)*(.55+.6*r());for(const d of [-1,1])f(x,y,d*(.86-.2*u+.2*r()),l,2.5*(1-u*.5),1)}f(...bend(.98),.1,26,3,0)},{jet:true,k:kM(1)});
/* le gel gagne depuis les bords : bourrelet de glace dentelé, fougères */
const FOU=(()=>{const r=rn(71),A=[];for(let i=0;i<36;i++){const u=(i+.5+r()*.5)/36*2*(1300+560);let x,y;if(u<1300)[x,y]=[-E+u,-6];else if(u<1860)[x,y]=[1130-50,u-1300];else if(u<3160)[x,y]=[1130-(u-1860),546];else[x,y]=[-E+50,546-(u-3160)];const lg9=x>90&&x<640;A.push({x,y,a:Math.atan2(300-y,(480-x)*.62)+Math.PI/2+(r()-.5)*.8,s:lg9?.42+r()*.42:.55+r()*.8,d:r()*.42,i:i%2})}return A})();
function gel4(c,k,t){for(const [q,col] of [[0,T('glace',.62,.5)],[.05,T('glace',.8,.6)],[.11,T('neige',1,.72)]]){const m=k*1.05-q;if(m<=0)continue;const r=rn(33),n=44,P=[];for(let i=0;i<n;i++){const a=i/n*TAU,w=(i%2?.74:1)+.2*(r()-.5),cx=Math.cos(a),sy_=Math.sin(a),R1=1/Math.max(Math.abs(cx)/640,Math.abs(sy_)/292),e=(150*m*w+16*Math.sin(a*5+1)*m)*(Math.abs(cx)>.8?1.5:1);P.push([480+cx*Math.max(40,R1-e),270+sy_*Math.max(40,R1-e)])}c.fillStyle=col;c.beginPath();c.rect(-E-10,-20,1320,590);P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill('evenodd')}
  for(const f of FOU){const g=ez(cl((k*1.7-f.d)/.8));if(g<=.03)continue;const s=f.s*(.25+.75*g);c.save();c.translate(f.x,f.y);c.rotate(f.a);c.scale(s,s*g);c.drawImage(Q.fou[f.i],-75,-244,150,250);c.restore()}}
const LINE=()=>_('"...seven Sealed beneath seven towers. They also call themselves the Bound."','« …sept Scellés sous sept tours. Ils se disent aussi les Liés. »').split(/(?<=\w\.) /);   /* une phrase par ligne */
/* ---------- outro 2 : la page entière, encore noire ; le gel boit les lignes une à une ; une seule tient ---------- */
const encre2=()=>LB.cacheLayer(760,488,c=>{c.translate(380,244);const r=rn(62);for(let i=0;i<15;i++){const y=-204+i*30;if(i<2||i>12||i===5||i===6||i===7||i===8)continue;let x=-318;while(x<290){const l=70+r()*190;r();r();const bord=i===12?116:316;/* la signature reste libre */if(x<bord-40)ecrit(c,x-34,y,Math.min(l,bord-x)+34,1,24,EN(.22),i*13+(x|0)+400,1,2);x+=l+10+r()*50}}},{jet:true,k:kM(1.4,1.35)});
const o2=(p,t,lt,st,c)=>{const O=CT4.o2;c.save();cadre(c,O.cam,lt);c.drawImage(Q.page,-E,-10,1300,560);
  c.save();c.translate(480,280);c.rotate(-.03);
  /* chaque ligne : le givre la traverse depuis le bord, l'encre se noie derrière lui */
  const I=Q.encre2,k=I.width/760;for(const [i,t0] of O.rangs){const u=avancee(lt,t0,O.boit),y=-204+i*30-20,sens=i%2,dx=lp(-345,345,u);if(u<1){const a=sens?-380:dx,b=sens?-dx:380;c.drawImage(I,(a+380)*k,(y+244)*k,(b-a)*k,30*k,a,y,b-a,30)}
    if(u>0&&u<1){const x=sens?-dx:dx,s=sens?-1:1,q=rn(i*7+3);for(let j=0;j<7;j++){const d=j*9,h=(15-j*1.7)*(.7+.5*q());cristal(c,x-s*d,y+24-j%2*7,s*(.9+.5*q())*(j%2?1:.7),h,1.9,.12)}c.fillStyle=T('neige',1,.8);c.beginPath();c.ellipse(x-s*18,y+20,30,5,0,0,TAU);c.fill()}
    if(u>0){const w=690*Math.min(1,u);c.save();c.globalAlpha=.34*Math.min(1,u*3);c.fillStyle=T('glace',.93);const x0=sens?345-w:-345;lisse(c,[[x0,y+21],[x0+w*.25,y+11],[x0+w*.55,y+15],[x0+w*.85,y+10],[x0+w,y+20],[x0+w*.7,y+29],[x0+w*.3,y+26]],1);c.fill();c.restore()}}
  c.fillStyle=EN(.03);c.font='italic 700 33px "Alegreya Sans",Georgia,serif';c.textAlign='left';c.textBaseline='alphabetic';const L=LINE();c.fillText(L[0],-318,-16);c.fillText(L[1],-318,24);
  /* le givre tente la ligne, et recule */
  for(let i=0;i<12;i++){const g=bosse4(lt,O.tente[0]+((i*5)%12)*.05,O.tente[1]);if(g<=.02)continue;const h=i%2,x=-312+i*51+((i*7)%5)*5,k=(.24+.1*((i*3)%4)/3)*(.35+.65*g);c.save();c.globalAlpha=Math.min(1,g*2);c.translate(x,h?84:-88);c.rotate(h?0:Math.PI);c.scale(k*(i%4<2?1:-1),k*g);c.drawImage(Q.fou[i%2],-75,-244,150,250);c.restore()}
  c.restore();
  gel4(c,.05+.62*Math.pow(avancee(lt,...O.gel),1.1),t);
  /* la lanterne du Veilleur s'éloigne : sa lumière glisse hors de la page */
  {const a=1-es(avancee(lt,O.lampe+.3,3)),x=lp(700,1240,es(avancee(lt,O.lampe,3)));if(a>.01){c.save();c.globalAlpha=a;const g=c.createRadialGradient(x,280,20,x,280,470);g.addColorStop(0,'rgba(255,178,96,.36)');g.addColorStop(.45,'rgba(255,170,88,.22)');g.addColorStop(1,'rgba(255,160,80,0)');c.fillStyle=g;c.fillRect(x-470,-190,940,940);c.restore()}}
  c.restore();G4.neigeAir(c,t*.35,0);vig4(c)};
piece('encre2',encre2,['o2']);
piece('page',page4,['o2']);piece('fou',()=>[fougere(1),fougere(2)],['o2']);
/* ---------- outro 3 : le givre monte, et nous avec lui ; la cloche se tait ; puis tout le pays, blanc ---------- */
const o3=(p,t,lt,st,c)=>{const O=CT4.o3,[tx,tby,ts]=CT4.i1.tw,u=avancee(lt,...O.monte),r=u*u*(3-2*u)*.45+u*.55,y=lp(tby+22,tby-392*ts,r);
  const fy=O.large(lt),cam={z:O.z,x:()=>lp(tx+Math.sin(lt*.7)*10,480,fy),y:()=>lp(Math.max(112,y-16),262,fy)};   /* le cadre suit le front, puis s'ouvre */
  c.save();cadre(c,cam,lt);
  planTour(c,t,r);
  {const d=lt-O.cloche;if(d>0&&d<1.5){c.save();c.translate(tx,tby-180*ts);c.scale(.5,.5);G4.paquets(c,-42,0,d,60,75);G4.paquets(c,40,0,d-.12,60,76);G4.paquets(c,0,-150,d-.3,90,77);c.restore()}}
  rafale(c,t,.2+.8*avancee(lt,...O.vent),40,470,97);G4.neigeAir(c,t*1.2,0);G4.tempete(c,t*.5,.3+.55*p);c.restore();vig4(c)};
/* ---------- outro 4 : la tour V ; la cendre se mêle à la neige ---------- */
const CE=(v,a)=>css(ramp(R.cendre,v),a==null?1:a),SU=(v,a)=>css(ramp(R.suie,v),a==null?1:a);
/* la plaine de la tour V : la même qu'au premier plan du Chapitre V (shared/js/33-lointains.js) */
const {ciel5,sol5,combler}=LB.vol.plaine5(CT4.o4.tw,E);
/* la tour V, la même qu'au Chapitre V (shared/js/33-tour5.js), à la taille de ce plan : elle y tient 201 de haut */
const TV=LB.vol.tour5((n,f)=>piece(n,f,['o4']),Q,kM(3,2.6)),EV=.46;
/* cendre : écailles sombres et claires, un tracé par ton */
function cendre4(c,t,n){for(let j=0;j<3;j++){const r=rn(13+j);c.fillStyle=[SU(.14,.9),SU(.5,.8),CE(.95,.75)][j];c.beginPath();for(let i=0;i<n;i++){const s=.8+r()*1.5,x0=r()*1300,y=(r()*560+t*(9+r()*15)*s)%560-10,x=-E+((x0+Math.sin(t*.9+i)*20*s+t*14*s)%1300+1300)%1300,a=t*(1+r()*2)+i,f=.35+.65*Math.abs(Math.sin(a*1.3));LB.vol.eclat(c,x,y,2.3*s,a,f,i*3+j)}c.fill()}}
/* ---------- outro 4 : les pas qui s'éloignent, la cendre qui les comble ; on remonte jusqu'à la fenêtre, qui faiblit ---------- */
const o4=(p,t,lt,st,c)=>{const O=CT4.o4,[tx,tby]=O.tw;c.save();cadre(c,O.cam,lt);c.drawImage(Q.ciel5,-E,0,1300,430);
  const fl=cl(O.lueur(lt)+.05*Math.sin(t*11)*Math.sin(t*7)),dans=f=>{c.save();c.translate(tx,tby+4);c.scale(EV,EV);f();c.restore()};dans(()=>{TV.derriere(c,.8*fl,1.1*fl,t);TV.pose(c);TV.devant(c,fl,0)});
  c.drawImage(Q.sol5c,-E,290,1300,270);
  /* la cendre comble les pas, les plus proches d'abord */
  combler(c,u=>es(avancee(lt,O.comble[0]+(1-u)*O.comble[1],1.7)));
  /* d'abord la neige seule ; la cendre s'y mêle, et l'emporte */
  c.save();c.globalAlpha=.25+.75*avancee(lt,...O.neige);cendre4(c,t,14);c.globalAlpha=avancee(lt,...O.cendre);if(lt>O.cendre[0])cendre4(c,t*1.15+40,30);c.restore();c.restore();c.save();c.globalAlpha=1-.65*avancee(lt,1,5);G4.neigeAir(c,t*.6,0);c.restore();vig4(c)};
/* ---------- outro 5 : à suivre ; le tas de cendre, froid (lore du Chapitre V : ni braise ni fumée) ---------- */
const tas5=()=>LB.cacheLayer(1300,560,c=>{c.translate(E,0);c.fillStyle=lg(c,0,0,0,540,[[0,'#07070b'],[.5,'#121117'],[1,'#26222a']]);c.fillRect(-E,0,1300,560);B4(c,null,[-E,20,1300,300],50,'rgba(120,118,132,.05)',3,-.08,240,16);
  const r=rn(9);/* sol de cendre et tas : rangs de morceaux charbonnés, cendre claire dessus */const ta=(cx,cy,w,h,n,v,s)=>{const q=rn(s),P=[[cx-w,cy]];for(let i=1;i<14;i++){const u=i/14*2-1;P.push([cx+u*w,cy-h*Math.pow(1-u*u,.8)*(.86+.24*q())])}P.push([cx+w,cy],[cx+w+420,cy+90]);P.unshift([cx-w-420,cy+90]);const p=new Path2D();p.moveTo(cx-w-420,600);P.forEach((a,i)=>{const b=P[i+1];b?(i?p.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2):p.lineTo(a[0],a[1])):p.lineTo(a[0],a[1])});p.lineTo(cx+w+420,600);p.closePath();c.fillStyle=lg(c,cx-w,cy-h,cx+w*.4,cy+30,[[0,SU(v+.26)],[.5,SU(v+.06)],[1,SU(v-.1)]]);c.fill(p);c.save();c.clip(p);
    for(let i=0;i<n;i++){const u=q()*2-1,x=cx+u*w*.96,y=cy-h*Math.pow(1-u*u,.8)*q()+q()*40,l=8+q()*26,a=(q()-.5)*1.4+u*.5,z=4+q()*8;c.save();c.translate(x,y);c.rotate(a);poly(c,[[-l,0],[-l*.5,-z],[l*.7,-z*.8],[l,0],[l*.4,z*.7],[-l*.7,z*.6]],SU(v+.02+.1*q()));poly(c,[[-l,0],[-l*.5,-z],[l*.7,-z*.8],[l*.4,-z*.2]],SU(v+.24+.16*q()));c.restore()}B4(c,null,[cx-w,cy-h,w*2,h+60],Math.round(w/3),CE(.9,.13),s+1,-.1,46,5);c.save();c.translate(-5,7);c.strokeStyle=CE(.8,.2);c.lineWidth=16;c.stroke(p);c.restore();c.restore();c.strokeStyle=CE(.92,.34);c.lineWidth=1.3;c.stroke(p)};
  ta(60,560,420,64,60,.16,5);ta(930,556,400,70,60,.16,7);ta(486,492,330,128,170,.2,11);
  /* bout de bois consumé, fendu en écailles */for(const [x,y,a,l] of [[356,440,-.34,58],[628,434,.42,52],[548,476,-.12,46]]){c.save();c.translate(x,y);c.rotate(a);poly(c,[[-l,-7],[l*.9,-11],[l,-2],[l*.92,9],[-l,10],[-l*1.04,2]],SU(.06));poly(c,[[-l,-7],[l*.9,-11],[l,-2],[-l*1.02,0]],SU(.3));for(let i=-4;i<5;i++)brise(c,[[i*l/5,-9],[i*l/5+4,-1],[i*l/5-1,9]],SU(0),2);brise(c,[[-l,-7],[l*.9,-11]],SU(.8),1.2);c.restore()}
  /* le creux où le feu a été */c.fillStyle='#050406';lisse(c,[[430,398],[456,382],[490,378],[524,384],[546,396],[520,410],[484,414],[450,410]],1);c.fill();for(const [x,y,w,h] of [[446,402,18,10],[474,406,20,11],[504,405,19,11],[530,399,14,8],[488,392,17,8]])poly(c,[[x-w,y],[x-w*.4,y-h],[x+w*.6,y-h*.8],[x+w,y+2],[x+w*.2,y+h*.7]],SU(.1))},{jet:true,k:kM(1.2)});
/* ---------- outro 5 : le tas s'affaisse une dernière fois ; la cendre retombe ; plus rien ne bouge ---------- */
const CR=(()=>{const r=rn(141);return Array.from({length:54},(_,i)=>({s:i<30?-1:1,d:r()*.9,v:.7+r()*.8,z:2.5+r()*6.5,o:(r()-.5)*26,w:(r()-.5)*9,k:r(),b:i%9===0}))})();
const pente=(x)=>{const u=(x-486)/330;return Math.abs(u)>=1?492:492-128*Math.pow(1-u*u,.8)};
const eboule=(c,lt,t0,n0,n1,F)=>{for(let i=n0;i<n1;i++){const q=CR[i],d=lt-t0-q.d*.8;if(d<0)continue;const m=1-Math.exp(-d*1.5*q.v),x=486+q.s*(38+q.k*30)+q.s*m*(120+q.k*150)*F+q.o*.4,y=pente(x)+2+q.k*10-Math.abs(Math.sin(d*7*q.v))*9*Math.exp(-d*2.2),z=q.z*(q.b?1.8:1),a=q.k*6+q.w*m;c.save();c.translate(x,y);c.rotate(a);poly(c,[[-z,0],[-z*.4,-z*.55],[z*.7,-z*.5],[z,.1*z],[z*.3,z*.5],[-z*.7,z*.4]],SU(.16+.3*q.k));poly(c,[[-z,0],[-z*.4,-z*.55],[z*.7,-z*.5],[z*.3,-z*.1]],SU(.5+.34*q.k));c.restore()}};
/* la cendre soulevée par le choc : des écailles, ni fumée ni lueur ; elles retombent aussitôt */
const souleve=(c,d,D1,F)=>{if(d<0||d>D1)return;const r=rn(151);for(let i=0;i<70;i++){const x0=(r()-.5)*150,v=(60+r()*120)*F,a=(r()-.5)*1.5+x0*.006,w=r()*6,z=1+r()*2.6,k=r(),e=d-r()*.25;if(e<=0)continue;const m=(1-Math.exp(-e*1.9))/1.9,x=486+x0+Math.sin(a)*v*m*1.5+Math.sin(e*2+w)*5,y=392-Math.cos(a)*v*m+46*e*e;if(y>pente(x)+4)continue;c.save();c.translate(x,y);c.rotate(w+e*(3+w));c.scale(1,.35+.65*Math.abs(Math.sin(w+e*4)));poly(c,[[-z*1.6,0],[-z*.3,-z*.8],[z*1.5,-z*.2],[z*.2,z*.8]],k<.5?SU(.4+.4*k):CE(.45+.4*k));c.restore()}};
const o5=(p,t,lt,st,c)=>LB.nextCard(c,lt,{n:5,name:'Ashen Vigil',col:LB.CH_COL[5],decor:c=>{const O=CT4.o5,s=secousse(lt,O.choc[0]+.02,2.2,46,4)+secousse(lt,O.choc[1],1,46,5);c.save();cadre(c,{z:O.z,x:()=>480,y:t=>O.y(t)+s},lt);decor5(c,lt,t);c.restore();vig4(c)}});
const decor5=(c,lt,t)=>{c.drawImage(Q.tas,-E,0,1300,560);
  /* la bûche du creux bascule et s'enfonce */
  const O=CT4.o5,b=O.buche(lt);c.save();c.beginPath();c.rect(300,250,380,160);c.clip();c.translate(498,390+5*b);c.rotate(-.66+.44*b);const l=50;poly(c,[[-l,-7],[l*.9,-10],[l,-2],[l*.92,9],[-l,10]],SU(.07));poly(c,[[-l,-7],[l*.9,-10],[l,-2],[-l*1.02,0]],SU(.26));for(let i=-4;i<5;i++)brise(c,[[i*l/5,-9],[i*l/5+4,-1],[i*l/5-1,9]],SU(0),2);brise(c,[[-l,-7],[l*.9,-10]],SU(.62),1.1);c.restore();
  /* bord du creux, devant la bûche */lisse(c,[[424,404],[452,406],[486,410],[520,407],[552,402],[566,420],[500,436],[420,424]],1);c.fillStyle=SU(.24);c.fill();for(let i=0;i<13;i++){const q=CR[i];c.save();c.translate(430+i*10.6,408+q.k*12);c.rotate(q.w*.3);poly(c,[[-9,0],[-4,-5],[7,-4],[9,2],[-6,4]],SU(.18+.26*q.k));poly(c,[[-9,0],[-4,-5],[7,-4],[2,-1]],SU(.46+.26*q.k));c.restore()}
  eboule(c,lt,O.choc[0]+.02,0,30,1);eboule(c,lt,O.choc[0]+.15,30,44,.8);eboule(c,lt,O.choc[1],44,54,.6);souleve(c,lt-O.choc[0]-.06,3,1);souleve(c,lt-O.choc[1]-.02,2.4,.55);
  const r=rn(121);c.save();c.globalAlpha=ez(cl(lt/O.montee));c.fillStyle=CE(.8,.6);c.beginPath();for(let i=0;i<O.flocons;i++){const u=(r()+t*(O.chute[0]+r()*O.chute[1]))%1,x=-E+r()*1300+Math.sin(t*.7+i)*14,y=u*580-20,z=2.4*Math.sin(u*Math.PI),a=t*.8+i;LB.vol.eclat(c,x,y,z,a,.4+.6*Math.abs(Math.sin(a*1.3)),i)}c.fill();c.restore()};
piece('ciel5',()=>ciel5(kM(1.2)),['o4']);piece('sol5c',()=>sol5(kM(1.3,2.3)),['o4']);piece('tas',tas5,['o5']);
/* ---------- outro, version spectacle (dans FO) : mêmes plans, mêmes durées, mêmes légendes, mêmes gestes ---------- */
const NO=(()=>{const {pis,S01:S1,H:h2,nuit,lueur,rayons,flash,secoue,objectif}=LUX,{tourContre,avec,bo,q01}=FI.NF,PI=Math.PI;
/* ---- 1 : sa flamme passe à la lanterne morte ; toute la salle s'éclaire une seconde ; puis la glace la reprend ---- */
const C1=cam4([[0,1.5],[1.5,1.7],[2.5,2.35],[3.5,2.2],[3.95,2.1],[5.0,1.6],[7,3.1]],[[0,430],[1.5,500],[2.5,612],[3.95,630],[5,610],[7,694]],[[0,330],[1.5,326],[2.5,340],[3.95,330],[5,330],[7,384]]);
const m1=(p,t,lt,st,c)=>{const O=CT4.o1,xa=O.x,x=lt<O.part?lp(P3.VX,xa,O.va(lt)):xa-(lt-O.part)*O.vit*avancee(lt,O.part-.1,.5),of=es(avancee(lt,...O.offre))*(1-es(avancee(lt,...O.baisse))),gau=q01(lt,O.tour,O.tour+.45),lx=x+lp(46,-46,gau),ly=P3.HY-128-26*of,L=P3.SALLE.lanterne,fx=L[0]+3,fy=L[1]+36;
  const pr=q01(lt,2.55,3.15)*(1-S1(lt,3.62,.12));                      /* la flamme prend... et meurt d'un coup */
  avec(O,'cam',C1,()=>{P3.NV.mot=true;try{avec(VG,'tu',true,()=>o1(p,t,lt,st,c))}finally{P3.NV.mot=false}});c.save();cadre(c,C1,lt);
  if(pr>0){const b=pr*(.88+.12*Math.sin(t*23));/* elle éclaire le Scribe par-dessous, plis et ailes */lueur(c,fx,fy,420*b,.62*b,'255,180,96');rayons(c,fx,fy,[-2.7,-2.3,-1.9,-1.55,-1.2,-.85,-.4],t*2,520,.42*b,'255,204,130',.08);c.save();c.translate(fx,fy+16);c.scale(.62*b,.62*b);for(const [d,col] of [['M0 0Q-17 -20 -6 -36Q-3 -42 1 -52Q3 -38 10 -30Q17 -16 0 0Z','#f08a34'],['M1 -2Q-9 -16 -2 -28Q1 -34 3 -42Q4 -32 8 -26Q12 -14 1 -2Z','#ffc45c'],['M2 -6Q-3 -14 2 -24Q7 -16 2 -6Z','#fff3c4']]){c.fillStyle=col;c.fill(new Path2D(d))}c.restore()}
  /* le feu qui passe d'une lanterne à l'autre */
  if(lt>2.15&&lt<3.75)for(let i=0;i<46;i++){const u=((t*.95+h2(i,1))%1),k=q01(lt,2.15,2.5)*(1-q01(lt,3.4,3.62)),e=u*u*(3-2*u),X=lp(lx,fx,e)+Math.sin(u*9+i)*5,Y=lp(ly+16,fy,e)-Math.sin(u*PI)*(26+20*h2(i,2)),r=(1+2.3*h2(i,3))*Math.sin(u*PI);c.globalAlpha=k;c.fillStyle=i%3?'#ffc45c':'#fff3c4';c.beginPath();c.arc(X,Y,Math.max(.1,r),0,TAU);c.fill()}c.globalAlpha=1;
  /* la glace se referme : éclats, souffle blanc */
  {const e=lt-3.62;if(e>0&&e<1.5){lueur(c,fx,fy,190,.8*(1-S1(e,0,.5)),'206,240,250');for(let i=0;i<46;i++){const an=h2(i,5)*TAU,v=50+170*h2(i,6),X=fx+Math.cos(an)*v*e*.8,Y=fy+Math.sin(an)*v*e*.7+190*e*e,s=(1.4+4*h2(i,7))*(1-e/1.5);if(Y>P3.HY+20)continue;c.save();c.translate(X,Y);c.rotate(i+e*8);poly(c,[[-s,-s*.4],[s*1.3,0],[-s*.5,s*.6]],i%3?'#f4fdfb':'#8fd0e6');c.restore()}for(let i=0;i<7;i++){const an=PI*(.14+i*.12),g=Math.min(1,e*7)*(1-.3*q01(e,.8,1.5));cristal(c,fx+Math.cos(an)*13,fy+10+Math.sin(an)*20,an+PI/2,(7+9*h2(i,8))*g,2.6,.12)}}}
  const no=lp(.66,.8,q01(lt,1,2.2))*(1-.72*pr);nuit(c,lp(no,.94,q01(lt,4.7,6.6)),[[lx,ly+30,225+8*Math.sin(t*9),.97],[480,150,210,.55*(1-q01(lt,4.6,6))],[fx,fy,lp(120,95,q01(lt,5,6.6)),.35+.55*q01(lt,5.2,6.4)],[fx+60,fy-90,240,.6*pr]],'#020a22',P1D.Q.vig);
  if(lt>5){/* il ne reste qu'un reflet de lune sur le verre */const a=q01(lt,5.2,6.4);lueur(c,fx,fy,90,.32*a,'186,228,244')}c.restore()};
/* ---- 2 : le gel dévore la page ; la lumière se resserre sur la ligne ---- */
const C2=cam4([[0,1.02],[1.6,1.22],[4.2,1.42],[8,1.78]],[[0,480],[1.6,500],[4.2,446],[8,424]],[[0,280],[1.6,250],[4.2,284],[8,276]]);
const m2=(p,t,lt,st,c)=>{const O=CT4.o2;avec(O,'cam',C2,()=>avec(VG,'tu',true,()=>o2(p,t,lt,st,c)));c.save();cadre(c,C2,lt);c.save();c.translate(480,280);c.rotate(-.03);
  /* l'encre est arrachée : elle s'envole en écailles derrière le front de gel */
  for(const [i,t0] of O.rangs){const y=-204+i*30,sens=i%2,u=avancee(lt,t0,O.boit);if(u>0&&u<1){const x=sens?lp(345,-345,u):lp(-345,345,u);lueur(c,x,y-6,70,.85,'196,236,250')}for(let j=0;j<34;j++){const v=h2(j,i+11),e=lt-t0-v*O.boit;if(e<0||e>1.15)continue;const X=(sens?lp(345,-345,v):lp(-345,345,v))+(sens?70:-70)*e*(.4+h2(j,i+12)),Y=y-8-70*e*(h2(j,i+13)-.2)-30*e*e,s=(1.4+3*h2(j,i+14))*(1-e/1.15);c.save();c.globalAlpha=1-e/1.15;c.translate(X,Y);c.rotate(j+e*7);if(j%2)poly(c,[[-s*1.5,-s*.4],[s*1.5,-s*.2],[-s*.4,s*.6]],'#0b1a38');else poly(c,[[-s,-s*.4],[s*1.4,0],[-s*.6,s*.6]],'#e6fbff');c.restore()}}
  /* la ligne tient : quand le givre l'attaque, elle s'éclaire */
  const g=bo(lt,O.tente[0]+.3,.9,1.2);if(g>0){c.save();c.globalCompositeOperation='multiply';c.restore();lueur(c,-60,0,430,.3*g,'255,214,150')}c.restore();
  const k=q01(lt,1.2,6.4);nuit(c,lp(.35,.86,k),[[lp(760,470,q01(lt,.2,3)),276,lp(520,330,k),.98],[250,270,lp(420,250,k),.97],[620,272,lp(420,240,k),.97]],'#020918',P1D.Q.vig);c.restore()};
/* ---- 3 : le givre explose le long de la tour ; la cloche se fige ; l'onde blanchit le pays ---- */
const Z3=pis([[0,2.3],[3.2,1.9],[4.0,2.15],[4.35,2.2],[5.4,1.12],[8,1.0]]),X3=pis([[0,520],[4.35,520],[8,490]]),RI3=pis([[.3,0],[1.4,.16],[1.7,.2],[2.6,.42],[2.9,.46],[4.0,.66],[4.5,.7],[5.1,1,'a']]);
const m3=(p,t,lt,st,c)=>{const r=RI3(lt),yf=lp(510,50,r),k=q01(lt,4.4,5.5),[sx,sy]=secoue(lt,[[1.4,4,.4],[2.6,4,.4],[4.0,9,.7],[5.1,15,1]]),on=q01(lt,5.15,7.2);c.save();c.translate(sx,sy);
  tourContre(c,t,{z:Z3(lt),x:X3(lt),y:lp(Math.max(150,Math.min(405,yf-10)),262,k),rime:Math.max(.001,r),onde:on,apres:c=>{const e=lt-4.0;if(e>0&&e<1.2){/* la cloche se tait */const y=486-215*1.12;/* le dernier souffle de la cloche : une couronne de givre qui s'ouvre à plat autour de la tour, et passe derrière elle */for(let i=0;i<96;i++){const an=h2(i,61)*TAU,q=e-.16*h2(i,62);if(q<=0)continue;const R=(230+90*h2(i,63))*(1-Math.exp(-q*2.6)),X=Math.cos(an)*R,Y=Math.sin(an)*R*.26;if(Y<0&&Math.abs(X)<54)continue;const s=(2+5.5*h2(i,64))*(1+.35*Math.sin(an))*(1-.5*q);c.globalAlpha=(1-e/1.2)*(Y<0?.55:.95);LB.matiere.eclat(c,'givre',i&7,520+X,y+Y+26*q*q-10*Math.sin(PI*Math.min(1,q)),i+q*5,s*.075,LB.matiere.culbute(i,q,h2(i,65)))}c.globalAlpha=1;for(let i=0;i<12;i++)G4.poudre(c,520+Math.cos(i/12*TAU)*230*(1-Math.exp(-e*2.6)),y+Math.sin(i/12*TAU)*60*(1-Math.exp(-e*2.6)),e*.6,30,18,i,.6);lueur(c,520,y,180,.7*(1-e/1.2),'214,244,252')}}});c.restore();
  /* l'onde : un mur de givre qui court sur les nuages */
  if(lt>5.1){const e=lt-5.1,R=1200*(1-Math.exp(-e*1.5));const M=LB.matiere,L=[],N=[],G=[];/* des touffes à leur place dans la neige : l'onde les lève en passant, plus hautes devant, puis elles cassent et retombent en poudre */for(let i=0;i<34;i++){const z=Math.pow((i+h2(i,21))/34,1.35),y=480+96*z,x=520+((i*.618)%1*2-1)*(330+330*z)+(h2(i,22)-.5)*60,D=Math.hypot(x-520,(y-486)/.2),b=e+Math.log(Math.max(.02,1-D/1200))/1.5;if(D<70||b<0)continue;L.push([x,y,(26+64*Math.pow(h2(i,23),1.6))*(.5+.75*z),ez(cl(b/.13))*(1-ez(cl((b-.42-.5*h2(i,24))/.3))),Math.max(-.8,Math.min(.8,(x-520)/520))+(h2(i,25)-.5)*.4,i,b,z])}
    for(const[x,y,l,g,a,i,b,z]of L){M.touffe(c,x,y+4,a,l,g,i+50,.14);const d=b-.42-.5*h2(i,24);if(d>0)for(let j=0;j<4;j++){const m=i*4+j;M.eclat(c,'givre',m&7,x+Math.sin(a)*l*.5+(h2(m,26)-.5)*150*d,y-l*(.2+.6*h2(m,27))-70*d+330*d*d,m+d*7,.012*l*(.4+.6*h2(m,28))*cl(1-d/.7),M.culbute(m,d,h2(m,29)))}const u=cl(b/.95);if(u<1)N.push([x,y-l*.3*u,l*(.3+.4*u)*Math.sin(PI*Math.min(1,.12+.88*u)),i])}
    /* le front lui-même : la neige qu'il soulève */for(let i=0;i<30;i++){const an=(i+.7*h2(i,30))/30*TAU,x=520+Math.cos(an)*R,y=486+Math.sin(an)*R*.2;if(x<-220||x>1180||y>610||y<476)continue;N.push([x,y-8*h2(i,31),(16+22*h2(i,32))*(.6+.6*cl((y-476)/100))*cl(1.6-e),i+40])}M.paquets(c,'glacee',N,.78,.8,2);flash(c,.8*Math.exp(-e*5))}
  G4.tempete(c,t*.6,.3+.55*p);rafale(c,t*1.4,.3+.7*q01(lt,4.6,7),40,470,97);objectif(c,t,.5+.4*on,-380,120,28);c.fillStyle='rgba(236,248,250,'+.2*q01(lt,6,8)+')';c.fillRect(-300,-100,1600,800);vig4(c)};
/* ---- 4 : la cendre avale les pas ; la fenêtre bat, et chaque battement éteint le pays ---- */
const C4_=cam4([[0,2.7],[1.3,2.5],[3.3,1.95],[4.6,2.3],[5.6,2.2],[7,1.15]],[[0,280],[1.3,320],[3.3,548],[4.6,562],[7,520]],[[0,478],[1.3,462],[3.3,270],[4.6,262],[7,266]]);
const cendre=(c,t,a,n)=>{if(a<=0)return;for(let i=0;i<n;i++){const z=1+3*h2(i,31)*h2(i,37),x=((h2(i,32)*1300-150*z*t)%1300+1300)%1300-170,y=((h2(i,33)*700+70*z*t)%700)-80,an=t*(1+2*h2(i,34))+i;c.fillStyle=i%3?SU(.16+.34*h2(i,36),a*(.35+.45*h2(i,35))):CE(.5+.3*h2(i,36),a*(.35+.4*h2(i,35)));c.beginPath();LB.vol.eclat(c,x,y,1.9*z,an,.35+.65*Math.abs(Math.sin(an*1.4)),i);c.fill()}};
const m4=(p,t,lt,st,c)=>{const O=CT4.o4,[tx,tby]=O.tw,fl=cl(O.lueur(lt)+.05*Math.sin(t*11)*Math.sin(t*7)),wx=tx,wy=tby-129;avec(O,'cam',C4_,()=>avec(VG,'tu',true,()=>o4(p,t,lt,st,c)));c.save();cadre(c,C4_,lt);
  /* ses rayons : la lueur fondue de la tour (tour5, derriere) */lueur(c,wx,wy,190,.6*fl,'226,232,240');nuit(c,lp(.86,.4,fl)*q01(lt,1.6,3.2)+.3*(1-q01(lt,1.6,3.2)),[[wx,wy,lp(70,300,fl),.95],[300,480,260,.8*(1-q01(lt,1.4,3))],[tx,tby+30,420,.45]],'#08080d',P1D.Q.vig);c.restore();
  cendre(c,t,.35+.6*q01(lt,1,3),46)};
/* ---- 5 : à suivre ; le tas cède, la cendre se soulève ---- */
const m5=(p,t,lt,st,c)=>{const O=CT4.o5,z=O.z;c.save();const [a,b]=secoue(lt,[[O.choc[0],9,.8],[O.choc[1],5,.6]]);c.translate(a,b);avec(O,'z',l=>z(l)*lp(1.22,1,q01(l,.2,5)),()=>o5(p,t,lt,st,c));c.restore();
  c.save();cadre(c,{z:l=>z(l)*lp(1.22,1,q01(l,.2,5)),x:()=>480,y:O.y},lt);
  for(const [t0,F] of [[O.choc[0],1],[O.choc[1],.6]]){const e=lt-t0;if(e<0||e>3.2)continue;for(let i=0;i<120;i++){const an=-PI*(.06+.88*h2(i,41)),v=(120+330*h2(i,42))*F,m=(1-Math.exp(-e*1.7))/1.7,x=486+(h2(i,43)-.5)*190+Math.cos(an)*v*m*1.5,y=402+Math.sin(an)*v*m+44*e*e,s=(1.6+5*h2(i,44))*(1-e/4);if(y>500)continue;c.save();c.globalAlpha=Math.min(1,(3.2-e)*1.2);c.translate(x,y);c.rotate(i+e*(2+4*h2(i,45)));c.scale(1,.4+.6*Math.abs(Math.sin(i+e*4)));poly(c,[[-s*1.4,-s*.3],[-s*.2,-s*.8],[s*1.3,-s*.1],[s*.3,s*.7]],i%2?SU(.4+.4*h2(i,46)):CE(.35+.5*h2(i,46)));c.restore()}}
  c.restore();c.save();c.globalAlpha=1;cendre(c,t*.35,.5*q01(lt,.6,2),20);c.restore()};
return[m1,m2,m3,m4,m5]})();

return NO})();
