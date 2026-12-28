/* ---------- contres finaux du chapitre IV (planche docs/planches/contres-finaux-suite.html, validée le 25 déc. 2026 ; docs/decisions/2026-12-25-c4-contres-finaux.md) ----------
   L'esprit de lumière du Veilleur (LB.esprit) frappe avec le lieu ; le Veilleur le guide de sa place. Ce qui casse reste cassé, scène de fin comprise. Aucune foudre, aucune étoile de choc.
   Frères : 29-contres-freres.js (fr1, fr2, freres). Sentinelle : 39-contres-sentinelle.js (sent2, forge) ; sa rage 1, le lustre, est dans 37-contres-rage.js. Troisième phase : 49-contres-blanc.js (blanc1 à blanc4) et 49-contres-blanc-fin.js (lune, fin).
   CF4.k, CF4.u : la scène en cours et les secondes depuis le départ du contre, lues dans S à chaque image (maj) ; tout le dessin en dépend, sans mémoire. k est vide hors d'un contre.
   Une scène (CF4[k]) : E l'esprit, C les coups de la vue [instant, force], GU le Veilleur s'il fait un autre geste ; derriere(c, u), devant(c, u, lanterne). Temps : CF4_T (06-tables.js). CF4.o : les outils communs aux scènes. ---------- */
const CF4=(()=>{const ESP=LB.esprit,EL=Object.assign({},LB.elements,{noir:ESP.noir,jour:ESP.jour,lumiere:ESP.lumiere,lien:ESP.lien,traits:ESP.traits}),{TAU,cl,sm,eo,w,lp,HZ}=LB.grands,PI=Math.PI,GL=['#0f2a4c','#2d6488','#6fabc6','#c3e3ec','#eefaff'],NU=['#070c18','#1b2a40','#3a5068','#7f9ab0'];
const halo=(c,x,y,r,k,a,b)=>{if(k<.01)return;const G=c.createRadialGradient(x,y,2,x,y,r);G.addColorStop(0,'rgba('+(a||'255,248,214')+','+k+')');G.addColorStop(.35,'rgba('+(b||'255,206,110')+','+.4*k+')');G.addColorStop(1,'rgba(240,160,70,0)');c.fillStyle=G;c.fillRect(x-r,y-r,2*r,2*r)};
const gerbes=(c,p,d,n,v,an,ou,larg,sd)=>{for(let g=0;g<4;g++){const q=(g-1.5)/1.5;EL.traits(c,[p[0]-Math.sin(an)*q*larg,p[1]+Math.cos(an)*q*larg],d-HZ(g,sd)*.05,Math.round(n/4),v,sd+g*7,an+q*ou*.5,ou/5,['#ffd27a','#fffdf0'])}};
const pol=(c,P,col)=>{c.fillStyle=col;c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()};
const trait=(c,P,col,l)=>{c.strokeStyle=col;c.lineWidth=l;c.lineCap=c.lineJoin='round';c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()};
const nuit=(c,E,u,k)=>{const v=ESP.vie(E,u);if(v>.01){c.fillStyle='rgba(3,8,22,'+(k||.26)*v+')';c.fillRect(-260,-150,1480,860)}return v};
/* la scène tremble avec ses coups : [instant, force] ; rien si le joueur a coupé les secousses */
const bouge=(c,u,C)=>{if(!LB.access.get('shake')||LB.motion.reduced())return;const s=Math.min(30,C.reduce((a,[t,k])=>u>=t?a+k*Math.exp(-(u-t)*6):a,0));if(s>.3)c.translate(Math.sin(u*83)*s*.45,Math.cos(u*71)*s*.45)};
/* vol balistique : [x, y, au sol depuis] */
const vol=(p,d,a,s,G,S)=>{const vx=Math.cos(a)*s,vy=Math.sin(a)*s,t1=(-vy+Math.sqrt(Math.max(0,vy*vy+2*G*Math.max(1,S-p[1]))))/G,t=Math.min(d,t1),r=Math.max(0,d-t1);return[p[0]+vx*t+vx*.12*(1-Math.exp(-r*5)),p[1]+vy*t+.5*G*t*t-(r>0&&r<.2?12*Math.sin(PI*r/.2):0),r]};
/* morceaux de lui ou de glace : trois faces, tons du lieu, ils retombent et restent */
const eclats=(c,p,d,n,v,sd,an,ou,sol,z,T)=>{if(d<0)return;T=T||GL;/* tons clairs : de la glace, celle du chapitre */const froid=parseInt(T[3].slice(1,3),16)>150;for(let i=0;i<n;i++){const[x,y,r]=vol([p[0]+(HZ(i,sd+8)-.5)*z*3,p[1]+(HZ(i,sd+9)-.5)*z*3],d,an+(HZ(i,sd)-.5)*ou,v*(.35+.75*HZ(i,sd+1)),1250,sol+22*HZ(i,sd+2)),k=z*(.4+.9*Math.pow(HZ(i,sd+3),1.4)),R=HZ(i,sd+4)*6+(r?0:d*(5+7*HZ(i,sd+5))*(i%2?1:-1));if(x>1240)continue;if(r){c.fillStyle='rgba(3,8,20,.45)';c.beginPath();c.ellipse(x,y+k*.5,k*1.1,k*.22,0,0,TAU);c.fill()}c.save();c.translate(x,y);if(r)c.scale(1,.62);if(froid){LB.matiere.eclat(c,'givre',i%7<3?4+i%4:i%4,0,0,R,k*.085,r?1:LB.matiere.culbute(i,d,HZ(i,sd+5)));c.restore();continue}c.rotate(R);const A=[-k*1.2,k*.3],B=[-k*.4,-k*.7],C=[k*1.1,-k*.35],D=[k*.6,k*.6],M=[k*.1,-k*.05];pol(c,[A,B,C,D],T[1]);pol(c,[A,B,M],T[2]);pol(c,[B,C,M],T[3]);pol(c,[M,C,D],T[0]);trait(c,[A,B,C],T[4]||T[3],.8);c.restore()}};
/* les feuillets dont il est fait, et ceux de la mer : bleutés, ils planent */
const pages=(c,p,d,n,v,sd,an,ou,sol)=>{if(d<0||d>2.6)return;const A=c.globalAlpha;for(let i=0;i<n;i++){const a=an+(HZ(i,sd)-.5)*ou,s=v*(.3+.8*HZ(i,sd+1)),f=(1-Math.exp(-d*2.6))/2.6,x=p[0]+70*(HZ(i,sd+6)-.5)+Math.cos(a)*s*f+16*Math.sin(d*4+i*2),y=Math.min(sol+12*HZ(i,sd+2),p[1]+44*(HZ(i,sd+7)-.5)+Math.sin(a)*s*f+90*d*d*(.6+.6*HZ(i,sd+3))),r=y>=sol?i%3*.4:d*(3+4*HZ(i,sd+4))*(i%2?1:-1)+i,z=5+6*HZ(i,sd+5);c.globalAlpha=A*(1-w(d,1.9,2.6));c.save();c.translate(x,y);if(y>=sol)c.scale(1,.55);CF4.feuille(c,0,0,r+i,z*.17,i%3?'#8cb7ca':'#9ac4d3',i%2>0);c.restore()}c.globalAlpha=A};
/* poussière de givre : basse, elle s'étale */
const givre=(c,x,y,d,k,sd)=>{if(d<0||d>1.5)return;const q=d/1.5;for(let i=0;i<14;i++){const s=i%2?1:-1,X=x+s*(10+190*HZ(i,sd))*k*eo(q*1.6),R=(16+30*HZ(i,sd+1))*k*(.5+eo(q*1.4)),Y=y-(4+40*HZ(i,sd+2))*k*eo(q),G=c.createRadialGradient(X,Y,1,X,Y,R),a=.32*Math.min(1,d*12)*(1-sm(q));G.addColorStop(0,'rgba(170,200,220,'+a+')');G.addColorStop(1,'rgba(90,130,170,0)');c.fillStyle=G;c.fillRect(X-R,Y-R,2*R,2*R)}};
/* une gerbe d'eau de cette mer : une vingtaine de filets de longueurs inégales, chacun avec sa chute, dans leur bruine. p : le pied ; a : sens ; l : largeur ; L : portée */
const filets=(c,p,a,l,L,u,ph)=>{if(L<6)return;const A=c.globalAlpha,N=8,TO=['34,82,122','84,146,180','172,212,228','238,250,255'],at=(b,v)=>[p[0]+Math.cos(b)*L*1.15*v,p[1]+Math.sin(b)*L*1.15*v+L*.3*v*v];c.save();
 for(let i=0;i<5;i++){const v=.25+.17*i,q=at(a+(HZ(i,ph+31)-.5)*.35,v),r=l*(.8+1.3*v)*(.9+.2*Math.sin(u*9+i));c.globalAlpha=A*.34*Math.min(1,L/60)*(1.15-v);c.drawImage(LB.grands.bouffee(['#3a6f94','#8fbdd2','#dceef5'],i%4),q[0]-r,q[1]-r,2*r,2*r)}
 for(let i=0;i<34;i++){const z=i%4,b=a+(HZ(i,ph+3)-.5)*(.6-.1*z),e=(.5+.6*HZ(i,ph+4))*(.92+.12*Math.sin(u*(17+i%5)+i*2)),la=l*(z<1?.26:z<2?.19:.1)*(.7+.6*HZ(i,ph+5)),T=[],B=[];for(let j=0;j<=N;j++){const v=e*j/N,q=at(b,v),r=at(b,v+.02),dx=r[0]-q[0],dy=r[1]-q[1],m=Math.hypot(dx,dy)||1,h=la*(.55+1.1*j/N)*(1-Math.pow(j/N,3))*(1+.22*Math.sin(j*2.3-u*24+i));T.push([q[0]-dy/m*h,q[1]+dx/m*h]);B.unshift([q[0]+dy/m*h,q[1]-dx/m*h])}
  const o=at(b,0),f=at(b,e),G=c.createLinearGradient(o[0],o[1],f[0],f[1]);G.addColorStop(0,'rgba('+TO[z]+',.8)');G.addColorStop(.6,'rgba('+TO[z]+',.65)');G.addColorStop(1,'rgba('+TO[z]+',0)');c.globalAlpha=A;pol(c,[...T,...B],G)}
 c.fillStyle='#e4f4fa';for(let i=0;i<26;i++){const v=.4+((u*1.9+HZ(i,ph+7))%1)*.8,q=at(a+(HZ(i,ph+8)-.5)*.8,v);c.globalAlpha=Math.max(0,A*.85*(1.25-v));c.beginPath();c.arc(q[0],q[1],(1+1.9*HZ(i,ph+9))*(1.35-v),0,TAU);c.fill()}c.restore()};
/* une scène s'efface après sa durée ; ce qui reste au sol est dessiné à part */
const fondu=(u,fin)=>1-w(u,fin,fin+CF4_T.efface);
/* quel contre se joue, et depuis quand : chaque phase le lit dans son état */
const QUEL={};
const quel=t=>!S?null:S.f?QUEL.p1&&QUEL.p1(t):S.g?QUEL.p2&&QUEL.p2(t):S.g3?QUEL.p3&&QUEL.p3(t):null;
/* une fente qui s'ouvre de q (0 à 1) le long de P : large au départ, pincée au bout ; bords inégaux (LB.fx.fente) */
const fente=(c,P,q,l,T,sd)=>{if(q<=0)return;const n=(P.length-1)*3,L=[];for(let i=0;i<=n;i++){const v=i/n*q*(P.length-1),k=Math.min(P.length-2,Math.floor(v)),z=v-k;L.push([lp(P[k][0],P[k+1][0],z),lp(P[k][1],P[k+1][1],z)])}LB.fx.fente(c,L,(i,v)=>l*q*Math.pow(1-v,.75),T,sd,1)};
const A={k:'',u:-1,T:0,QUEL,o:{ESP,EL,GL,NU,PI,TAU,cl,sm,eo,w,lp,HZ,pol,trait,halo,gerbes,nuit,bouge,vol,eclats,pages,givre,filets,fondu,fente},
 maj(t){A.T=t;const q=quel(t);A.k=q?q[0]:'';A.u=q?q[1]:-1},
 est:k=>A.k===k,
 /* la vue s'approche à chaque coup, autour du boss */
 cadre(c){const F=A[A.k],V=CF4_T.vue;if(!F||!F.C||!LB.access.get('shake'))return;const z=EL.camera(A.u,F.C);if(z<1.0005)return;c.translate(V[0],V[1]);c.scale(z,z);c.translate(-V[0],-V[1])}};
ESP.guide(()=>{const F=A[A.k];if(!F||!F.E)return null;const g=F.GU||F,p=g.E.part;return A.u>p[1]+CF4_T.guide?null:{E:g.E,C:(g.C||[]).map(z=>z[0]==null?z:z[0]),part:p,u:A.u}});
return A})();
