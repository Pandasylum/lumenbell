/* ================= Rythme commun et difficultés =================
   Les plans sont écrits dans leur temps de dessin ; cadence() les recale sur les normes du jeu (docs/GRAMMAIRE-SORTS.md, « Rythme commun ») : le dessin passe à vitesse normale à chaque contact, et ce sont les temps morts entre deux contacts qui se resserrent.
   NIV : difficulté montrée. LOIN : instant d'un geste absent de cette difficulté ; ses clés, ses effets et ses secousses n'arrivent jamais. */
let NIV='normal';const LOIN=1e6,present=t=>t<1e5,facile=()=>NIV==='facile',enFacile=(a,b)=>facile()?a:b,sansFacile=t=>facile()?LOIN:t;
const NORMES={
  /* act : fenêtre d'un appui ; ok, rate : le boss relance après l'impact du contre, après un raté ; tenir : du contact à la fin du sort ; percer : le point faible reste ouvert ; fatigue : la garde cède */
  facile:{nom:'Facile',act:.666,ok:3,rate:1.8,tenir:.9,rel:1.3,percer:1.3,fatigue:4,pv:[8,8,6],rages:'une rage',vie:6},
  normal:{nom:'Normal',act:.333,ok:2.4,rate:1.2,tenir:1.2,rel:1.6,percer:1,fatigue:2.5,pv:[10,10,10],rages:'une rage',vie:4},
  difficile:{nom:'Difficile',act:.25,ok:2.4,rate:1.2,tenir:1.2,rel:1.6,percer:1,fatigue:2,pv:[14,14,12],rages:'deux rages',vie:3}};
const CAD={ecart:.9,avantTenir:1.5,apresTenir:1.1,apresRel:1.9,rien:1.2,riposte:.45,ouvre:1.25,appui:.3,debut:.35,vite:1.95,/* annonce du premier geste : part du temps de dessin, et plafond */appel:{sort:[.74,1.6],rel:[.9,1.9],rage:[.85,2.6]}};
/* anciens temps -> nouveaux : A = [[dessin, jeu, 1 si un contact y passe à vitesse normale]] */
const courbe=A=>{const n=A.length,R=[];for(let i=0;i<n-1;i++)R.push((A[i+1][0]-A[i][0])/(A[i+1][1]-A[i][1]));const M=A.map((a,i)=>a[2]?1:i===0?R[0]:i===n-1?R[n-2]:2/(1/R[i-1]+1/R[i])),P=A.map((a,i)=>Math.min(M[i],3*Math.min(R[i-1]||9,R[i]||9)));
  return t=>{if(t<=A[0][1])return A[0][0]+(t-A[0][1])*P[0];for(let i=0;i<n-1;i++){const [a,x]=A[i],[b,y]=A[i+1];if(t<y){const h=y-x,u=(t-x)/h,v=u*u,w=v*u;return a*(2*w-3*v+1)+h*P[i]*(w-2*v+u)+b*(3*v-2*w)+h*P[i+1]*(w-v)}}return A[n-1][0]+t-A[n-1][1]}};
function cadence(p){const N=NORMES[NIV],B=(p.beats||[]).filter(b=>present(b.t)),o=p.ouv;if(!B.length||!o)return{len:p.len,beats:B,vers:t=>t};
  const sg=p.signe||(p.K||[]).concat(p.A||[]).map(k=>k[0]).filter(t=>t>.01).sort((a,b)=>a-b)[0],A=[[sg-CAD.debut,0],[sg,CAD.debut]],L=[],rage=!!o.gros,
    /* le temps voulu, sans jamais presser le corps au-delà de CAD.vite */va=(old,neuf,t0,c)=>{const [a,x]=A[A.length-1],d=Math.max(neuf,(old-a)/CAD.vite);A.push([old,x+(t0==null?d:Math.max(t0-x,(old-a)/CAD.vite)),c]);return A[A.length-1][1]};
  let fin=0,prev=null;
  for(const b of B){const Q={k:b.k,rel:b.rel},c=b.k==='tenir'?b.c:b.t,vu=prev==null?((k,m)=>Math.max(1,Math.min((c-sg)*k,m)))(...CAD.appel[rage?'rage':b.rel?'rel':'sort']):b.k==='tenir'?Math.max(CAD.avantTenir,prev.rel?1.9:0):prev.k==='tenir'?(prev.rel?CAD.apresRel:CAD.apresTenir):b.k==='rien'||prev.k==='rien'?CAD.rien:Math.min(CAD.ecart,c-prev.o);
    const base=prev?fin:CAD.debut,but=base+vu;
    if(b.k==='tenir'){Q.c=va(c,0,but,1);Q.from=Q.c-(c-b.from);Q.t=va(b.t,0,Q.c+(NIV==='facile'?(b.rel?N.rel:N.tenir):b.t-c),1);if(b.rel)va(b.t+RV.H,0,Q.t+RV.H,1)}else Q.t=va(c,0,but,1);
    Q.o=b.t;L.push(Q);fin=Q.t;prev=Q}
  const O={manque:o.manque,gros:o.gros,ult:o.ult};
  O.to=va(o.to,0,fin+CAD.riposte);
  if(o.faux){O.faux=va(o.faux,0,fin+CAD.ouvre);O.op=va(o.op,0,O.faux+1.05,1)}else O.op=va(o.op,0,fin+CAD.ouvre,1);
  if(o.manque){O.fe=va(o.fe,0,O.op+N.percer);O.ts=null;const f=va(o.gu,0,O.fe+N.rate-CAD.debut);O.suite=O.fe+N.rate;return Object.assign({len:f,beats:L,ouv:O,vers:courbe(A),A})}
  O.ts=va(o.ts,0,O.op+CAD.appui,1);O.hit=va(o.hit,0,O.ts+(o.gros?.8:o.hit-o.ts),1);O.fe=O.op+N.percer;
  if(o.ts2){O.op2=va(o.op2,0,O.hit+.6,1);O.ts2=va(o.ts2,0,O.op2+CAD.appui,1);O.hit2=va(o.hit2,0,O.ts2+.17,1);O.fe2=O.op2+N.percer}
  const H=O.hit2||O.hit;O.suite=o.ult?null:H+N.ok;const f=o.ult?va(p.len,0,H+p.len-(o.hit2||o.hit)):va(o.gu,0,H+N.ok-CAD.debut);
  return{len:f,beats:L,ouv:O,vers:courbe(A),A}}
/* gestes affichés sous l'image : la longueur de chaque marque est la vraie fenêtre de la difficulté */
const NOM={tap:'Bloquer',saut:'Sauter',tenir:'Tenir',rel:'Relâcher',frappe:'Percer',rien:'Rien'};
const gestesDe=C=>{const N=NORMES[NIV],L=[];for(const b of C.beats){if(b.k==='tenir'){L.push([b.from,b.t,NOM.tenir]);if(b.rel)L.push([b.t-.05,b.t+N.act-.05,NOM.rel])}else if(b.k==='rien')L.push([b.t-.4,b.t+.4,NOM.rien]);else L.push([b.t-N.act,b.t,NOM[b.k]])}
  const o=C.ouv;if(o){if(o.faux)L.push([o.faux-.1,o.op-.25,NOM.rien]);L.push([o.op,o.op+N.percer,o.manque?'Point faible, manqué':NOM.frappe,1]);if(o.ts2){L[L.length-1][1]=Math.min(o.op+N.percer,o.op2-.2);L.push([o.op2,o.op2+N.percer,NOM.frappe,1])}}return L.sort((a,b)=>a[0]-b[0])};
/* ---- le tableau : mesuré sur les plans, jamais recopié à la main ---- */
const v2=x=>x.toFixed(x%1&&Math.abs(x*10-Math.round(x*10))>.02?2:1).replace('.',',')+' s';
function mesure(C){const N=NORMES[NIV],B=C.beats,o=C.ouv,R={n:B.length};let e=0,av=9,ap=0;B.forEach((b,i)=>{const a=B[i-1];if(!a)return;const d=(b.k==='tenir'?b.c:b.t)-a.t;if(b.k==='tenir')av=Math.min(av,d);else if(a.k==='tenir')ap=Math.max(ap,d);else if(b.k!=='rien'&&a.k!=='rien')e=Math.max(e,d)});
  const T=B.filter(b=>b.k==='tenir'),D=B[B.length-1];return{n:R.n,gestes:B.map(b=>b.rel?'tenir puis relâcher':{tap:'bloquer',saut:'sauter',tenir:'tenir',rien:'rien'}[b.k]).join(', '),act:N.act,ecart:e,avant:av<9?av:0,apres:ap,tenir:Math.max(0,...T.filter(b=>!b.rel).map(b=>b.t-b.c)),appel:Math.max(0,...T.map(b=>b.t-b.from)),ouvre:o.op-D.t,percer:N.percer,suite:o.manque?o.suite-o.fe:o.suite?o.suite-(o.hit2||o.hit):0,manque:!!o.manque,rage:!!o.gros,N}}
/* une ligne : intitulé, norme, valeur par difficulté, contrôle. Un écart à la norme se voit en jaune, avec sa raison */
const LIGNES=[
  ["Gestes","",m=>[m.n+' : '+m.gestes,1]],
  ["Fenêtre pour bloquer ou sauter","0,67 / 0,33 / 0,25 s, avant l'impact",m=>[v2(m.act),1]],
  ["Plus long écart entre deux coups","0,9 s au plus",m=>[v2(m.ecart),m.ecart<=.905,m.rage?'souffle de rage':'geste trop long pour moins'],m=>m.ecart],
  ["Du coup d'avant au contact à tenir","1,4 s au moins, 1,5 s en Difficile",m=>[v2(m.avant),m.avant>=(m.N===NORMES.difficile?1.495:1.395)],m=>m.avant],
  ["Tenir, du contact à la fin","1,2 s, 0,9 s en Facile",m=>[v2(m.tenir),Math.abs(m.tenir-m.N.tenir)<.06],m=>m.tenir],
  ["Garde levée en tout","0,3 s avant la fatigue : 3,7 / 2,2 / 1,7 s au plus",m=>[v2(m.appel),m.appel<=m.N.fatigue-.295],m=>m.appel],
  ["Après un tenir, coup suivant","1,1 à 1,9 s",m=>[v2(m.apres),m.apres>=1.095&&m.apres<=1.905],m=>m.apres],
  ["Point faible, après le dernier coup","il s'ouvre sans attendre",m=>[v2(m.ouvre),1]],
  ["Point faible ouvert","1,3 / 1 / 1 s, comme à l'entraînement",m=>[v2(m.percer),1]],
  ["Attaque suivante","après l'impact 3 / 2,4 / 2,4 s ; manqué 1,8 / 1,2 / 1,2 s",m=>[v2(m.suite)+(m.manque?' après la fermeture':" après l'impact"),Math.abs(m.suite-(m.manque?m.N.rate:m.N.ok))<.02],m=>m.suite]];
const tableau=L=>{const M=L.map(q=>q&&q.mes);if(!M.some(Boolean))return'';const ici=NIVS.map(n=>n===NIV?' class="ici"':'');
  return'<h2>Tableau des temps</h2><table><thead><tr><th>Mesuré sur ce plan</th>'+NIVS.map((n,i)=>'<th'+ici[i]+'>'+NORMES[n].nom+'</th>').join('')+'</tr></thead><tbody>'+LIGNES.filter(l=>!l[3]||M.some(m=>m&&l[3](m)>0)).map(([a,b,f,g])=>'<tr><th>'+a+(b?'<small>'+b+'</small>':'')+'</th>'+M.map((m,i)=>{if(!m)return'<td'+ici[i]+'>absent</td>';if(g&&!(g(m)>0))return'<td'+ici[i]+'>sans objet</td>';const [v,ok,r]=f(m);return'<td'+ici[i]+'>'+(ok?v:'<span class="no">'+v+'</span>'+(r?'<small>'+r+'</small>':''))+'</td>'}).join('')+'</tr>').join('')+'</tbody></table>'};
/* ---- le point faible ---- la lumière du Veilleur, qu'il vient d'arrêter, ressort par l'endroit abîmé : c'est la seule chaleur sur ce corps gris. Rien n'est posé par-dessus :
   chez le vieil homme, une pièce recousue sur son flanc craque point par point et pend ; dans le dos du géant, l'acier se fend et s'écarte ; chez Cendre-Argent, la lanterne de sa poitrine.
   La lumière grandit jusqu'à l'instant où l'on peut frapper, bat tant que c'est ouvert, puis la matière se referme. k ouverture 0 à 1, vu présence de la matière */
const ouvertDe=(t,a,op,fe)=>{const k=S01(t,a,op-a);return(.14*k+.86*Math.pow(k,2.4)+(t>op?.14*Math.exp(-(t-op)*5)*Math.sin((t-op)*16):0))*(1-ez(S01(t,fe-.02,.16)))};
const CHAUD=(c,x,y,r,a,b)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,226,160,'+a+')');g.addColorStop(b||.35,'rgba(250,178,84,'+a*.5+')');g.addColorStop(1,'rgba(190,96,34,0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)},
  poly2=(c,L)=>{c.beginPath();L.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()},
  /* le fond du trou : blanc chaud au coeur, braise au bord, une lueur qui remue */
  braisier=(c,L,rx,ry,t,k)=>{c.save();c.beginPath();L.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.clip();c.fillStyle='#5a2710';c.fillRect(-rx*2,-ry*2,rx*4,ry*4);const R=Math.max(rx,ry)*1.15,g=c.createRadialGradient(Math.sin(t*3)*2,2,1,0,0,R);g.addColorStop(0,'#fffdf4');g.addColorStop(.38,'#ffeab4');g.addColorStop(.68,'#f7ae4c');g.addColorStop(1,'#a4501c');c.globalAlpha=.35+.65*k;c.fillStyle=g;c.fillRect(-rx*2,-ry*2,rx*4,ry*4);c.restore()},
  /* la lumière qui s'échappe : quelques nappes larges et molles, tournées vers le Veilleur, et des étincelles qui montent */
  fuite=(c,l,t,k,sens,seed)=>{for(let i=0;i<5;i++){const q=sens+(i-2)*.34+.05*Math.sin(t*1.9+i*2),L=l*(3+1.1*H2(i,seed)+.5*Math.sin(t*4+i*1.7))*k,w=l*(.1+.07*(i%2)),nx=Math.cos(q),ny=Math.sin(q),g=c.createLinearGradient(0,0,nx*L,ny*L);g.addColorStop(0,'rgba(255,236,186,'+.62*k+')');g.addColorStop(.4,'rgba(252,190,102,'+.26*k+')');g.addColorStop(1,'rgba(244,164,70,0)');c.fillStyle=g;poly2(c,[[-ny*w,nx*w],[nx*L-ny*w*4.2,ny*L+nx*w*4.2],[nx*L+ny*w*4.2,ny*L-nx*w*4.2],[ny*w,-nx*w]])}
    for(let i=0;i<14;i++){const u=(t*(.8+.5*H2(i,3))+H2(i,4))%1,q=sens+(H2(i,5)-.5)*2.2,d=l*(.4+2.6*u),z=(1.2+2*H2(i,6))*(1-u)*k,x=Math.cos(q)*d,y=Math.sin(q)*d-26*u*u;c.fillStyle=i%3?'rgba(255,214,130,'+(1-u)*k+')':'rgba(255,250,236,'+(1-u)*k+')';poly2(c,[[x-z,y],[x,y-z*1.7],[x+z,y],[x,y+z*1.7]])}};
/* la pièce recousue du vieil homme : même étoffe, un ton plus clair, petits points ; elle cède par le haut et se rabat sur son bord bas */
function piece2(c,P,rot,k,vu,t,s){if(vu<=.01)return;const b=.5+.5*Math.sin(t*8),o=cl(k),f=ez(cl(o*1.15)),G=[[-12,-21],[-13.5,-9],[-12,4],[-13,19]],D=[[11,-23],[13,-10],[11.5,3],[13,18]],pli=(q,r)=>c.quadraticCurveTo(q[0],q[1],r[0],r[1]);
  c.save();c.globalAlpha*=vu;c.translate(P[0]+13,P[1]+1);c.rotate(rot);c.scale(s||1,s||1);if(o>.02)CHAUD(c,-2,0,92+10*b,.6*o);
  /* le trou : l'étoffe déchirée suit les plis, plus large en haut, des dents irrégulières ; un ourlet éclairé, jamais un trait noir */if(o>.02){const h=y=>lp(18,y,f),w=1+.16*o,L=[[-9*w,h(-20)],[-4,h(-25)],[1,h(-20)],[6,h(-27)],[11*w,h(-21)],[13*w,h(-9)],[10*w,h(-3)],[12.5*w,h(7)],[11*w,18],[3,20],[-5,18],[-11*w,19],[-12.5*w,h(6)],[-10*w,h(0)],[-13*w,h(-9)]];
    c.fillStyle=T('drap',.12);poly2(c,L.map(([x,y])=>[x*1.13,y*1.08+(y<0?-.6:.6)]));c.fillStyle='rgba(255,190,104,'+.75*o+')';poly2(c,L.map(([x,y])=>[x*1.05,y*1.03]));braisier(c,L,13,24,t,o);
    /* deux fils de trame tiennent encore */c.strokeStyle=T('drap',.2,.85*o);c.lineWidth=1.1;c.lineCap='round';for(const [x,q] of [[-5,5],[6,-4]]){c.beginPath();c.moveTo(x,h(-22));c.quadraticCurveTo(x+q+1.5*Math.sin(t*6+x),h(-2),x+q*.4,17);c.stroke()}}
  /* la pièce : ses quatre coins glissent du haut vers le bas quand elle se rabat */const Y=y=>lp(y,19+(19-y)*.66,f),X=(x,y)=>x*(1+.1*f*(19-y)/40)+f*(19-y)*.09*(1+.6*Math.sin(t*4.2)),A=[...G,...D.slice().reverse()].map(([x,y])=>[X(x,y),Y(y)]),env=f>.5,forme=(dx,dy)=>{c.beginPath();A.forEach(([x,y],i)=>i?c.lineTo(x+dx,y+dy):c.moveTo(x+dx,y+dy));c.closePath();c.fill()};
  c.fillStyle='rgba(12,12,18,.45)';forme(1.6,2.2);c.fillStyle=T('drap',env?.3:.62);forme(0,0);
  /* ses plis, comme ceux du mantelet */for(const [x,v,w] of [[-7,.74,3.4],[1,.5,2.6],[7,.72,3]]){c.strokeStyle=T('drap',env?v-.32:v);c.lineWidth=w;c.beginPath();c.moveTo(X(x,-18),Y(-18));c.quadraticCurveTo(X(x+1.5,0),Y(0),X(x,16),Y(16));c.stroke()}
  if(env){/* l'envers, chauffé par la lumière tout près du trou */const g=c.createLinearGradient(0,19,0,40);g.addColorStop(0,'rgba(255,192,110,'+.8*o+')');g.addColorStop(1,'rgba(255,170,90,0)');c.fillStyle=g;forme(0,0)}
  /* les points : ils sautent l'un après l'autre en montant, ceux du bas tiennent */c.strokeStyle=T('drap',.98,.9);c.lineWidth=1.2;c.lineCap='round';for(const [S,d] of [[G,-1],[D,1]])for(let q=0;q<6;q++){const y=lp(-19,17,q/5),x=S===G?-12.6:12;if(y<14&&f>.04+.1*q)continue;c.beginPath();c.moveTo(x-2.4,y-1);c.lineTo(x+2.4,y+1.2);c.stroke()}
  if(o>.02){c.rotate(-rot);fuite(c,17,t,o,PI*.94,5)}c.restore()}
/* l'acier du géant : une plaque fendue en étoile. Fermée, un réseau de fentes fines ; ouverte, ses éclats jointifs s'écartent et la lumière passe entre eux */
const ECL=(()=>{const A=[-1.45,-.35,.62,1.5,2.55,3.6],R=[33,40,30,37,42,32];return A.map((a,i)=>{const z=A[(i+1)%6]+(i===5?Math.PI*2:0),m=(a+z)/2,p=(q,r)=>[Math.cos(q)*r,Math.sin(q)*r],r1=R[i],r2=R[(i+1)%6];return{m,L:[p(m,1.5),p(a+.05,r1*.52),p(a,r1),p(m-.12,(r1+r2)*.47),p(m+.2,(r1+r2)*.52),p(z,r2),p(z-.05,r2*.5)]}})})();
function plaque2(c,P,rot,k,vu,t,s){if(vu<=.01)return;const o=cl(k),b=.5+.5*Math.sin(t*8),e=ez(o);c.save();c.globalAlpha*=vu;c.translate(P[0],P[1]);c.rotate(rot);c.scale(s||1,s||1);if(o>.02)CHAUD(c,0,0,130+12*b,.62*o);
  /* fentes fines qui courent au-delà, dans la plaque voisine */c.lineCap='round';c.lineJoin='round';ECL.forEach(({L},i)=>{const a=L[2],l=Math.hypot(...a),u=[a[0]/l,a[1]/l],Z=[a];for(let j=1;j<4;j++){const d=l+j*(8+5*H2(i,3)),w=(H2(i*4+j,7)-.5)*9;Z.push([u[0]*d-u[1]*w,u[1]*d+u[0]*w])}for(let j=1;j<4;j++){for(const [q,w] of [[T('acier',.03),4.4-j*1.1],['rgba(255,196,110,'+o+')',(2.6-j*.7)*o]]){if(w<.1)continue;c.strokeStyle=q;c.lineWidth=w;c.beginPath();c.moveTo(...Z[j-1]);c.lineTo(...Z[j]);c.stroke()}}});
  /* le fond, vu entre les éclats */{const B=ECL.flatMap(({L})=>[L[2],L[3],L[4]]).map(([x,y])=>[x*(1+.12*e),y*(1+.12*e)]);c.fillStyle=T('acier',.02);poly2(c,B);if(o>.02)braisier(c,B.map(([x,y])=>[x*.97,y*.97]),40,40,t,o)}
  ECL.forEach(({m,L},i)=>{const d=1+(13+4*(i%3))*e,ap=1-.3*e,cs=Math.cos(m),sn=Math.sin(m);c.save();c.translate(cs*d,sn*d);c.rotate((i%2?.2:-.16)*e);/* l'éclat bascule vers nous : il raccourcit dans son axe */const Q=L.map(([x,y])=>{const v=x*cs+y*sn,w=-x*sn+y*cs,z=26+(v-26)*ap;return[cs*z-sn*w,sn*z+cs*w]});
    c.fillStyle='rgba(8,7,10,.55)';poly2(c,Q.map(([x,y])=>[x+1.2+2.4*e,y+1.6+3.4*e]));c.fillStyle=T('acier',.46+.05*(i%3));poly2(c,Q);c.fillStyle=T('acier',.6+.06*(i%2));poly2(c,[Q[1],Q[2],Q[3],Q[4],[(Q[0][0]+Q[4][0])/2,(Q[0][1]+Q[4][1])/2]]);
    /* arête haute au jour, tranche intérieure chauffée */c.strokeStyle=T('acier',.92,.8);c.lineWidth=1.1;c.beginPath();const h=Q[2][1]<Q[5][1]?[Q[2],Q[3],Q[4]]:[Q[5],Q[4],Q[3]];h.forEach((q,j)=>j?c.lineTo(...q):c.moveTo(...q));c.stroke();if(o>.05){c.fillStyle='rgba(255,206,128,'+.85*o+')';poly2(c,[Q[1],Q[0],Q[6],[Q[6][0]*.86+cs*4,Q[6][1]*.86+sn*4],[Q[0][0]+cs*5,Q[0][1]+sn*5],[Q[1][0]*.86+cs*4,Q[1][1]*.86+sn*4]])}c.restore()});
  if(o>.02){c.rotate(-rot);fuite(c,28,t,o,PI*.96,8)}c.restore()}
/* la lanterne nue de Cendre-Argent : la flamme y passe de l'argent à l'or du Veilleur */
function coeur2(c,P,rot,k,vu,t,s){const o=cl(k);if(o<=.01)return;const b=.5+.5*Math.sin(t*8);c.save();c.globalAlpha*=Math.min(1,o*1.7);c.translate(P[0],P[1]);c.rotate(rot);c.scale(s||1,s||1);
  /* le creux de la poitrine s'assombrit autour d'elle, elle seule éclaire */{const g=c.createRadialGradient(0,0,20,0,0,74);g.addColorStop(0,'rgba(20,16,20,'+.7*o+')');g.addColorStop(.55,'rgba(24,20,24,'+.42*o+')');g.addColorStop(1,'rgba(24,20,24,0)');c.fillStyle=g;c.fillRect(-80,-80,160,160)}CHAUD(c,0,4,124+14*b,.85*o,.4);
  const vit=[[-17,-20],[17,-20],[21,24],[-21,24]];c.save();braisier(c,vit,22,28,t,o);c.restore();/* la flamme */c.fillStyle='rgba(255,253,244,'+o+')';c.beginPath();c.moveTo(0,-15-3*b);c.bezierCurveTo(11,-2,10,15,0,17);c.bezierCurveTo(-10,15,-11,-2,0,-15-3*b);c.fill();
  /* sa cage de fer */c.strokeStyle=T('fer',.4);c.lineWidth=2.8;c.lineJoin='round';c.lineCap='round';c.beginPath();c.moveTo(-17,-20);c.lineTo(-21,24);c.moveTo(17,-20);c.lineTo(21,24);c.stroke();c.lineWidth=1.8;c.beginPath();c.moveTo(-6,-20);c.lineTo(-7,24);c.moveTo(6,-20);c.lineTo(7,24);c.stroke();for(const L of [[[-22,-20],[-12,-31],[12,-31],[22,-20]],[[-25,24],[25,24],[21,31],[-21,31]]]){c.fillStyle=T('fer',.48);poly2(c,L);c.strokeStyle=T('fer',.8,.9);c.lineWidth=1.4;c.beginPath();c.moveTo(...L[0]);c.lineTo(...L[1]);c.stroke()}c.strokeStyle=T('fer',.45);c.lineWidth=2.6;c.beginPath();c.arc(0,-34,6,PI,TAU);c.stroke();
  c.rotate(-rot);fuite(c,25,t,o,PI*.96,11);c.restore()}
/* ouverture d'un plan : la matière est là dès qu'il se découvre, cède, puis se referme ; touchée, elle éclate */
const failleOuv=(c,t,o,P,f,rot,s)=>{const fe=o.manque?o.fe:o.hit+.16,a=o.op-(f===coeur2?(o.seul?.1:.2):o.faux?.42:.5),k=ouvertDe(t,a,o.op,fe),vu=ez(S01(t,f===plaque2?o.op-.34:a-.06,.12))*(1-ez(S01(t,o.manque?o.fe+.4:o.hit+.5,.3)));f(c,P,rot,k,vu,t,s)};
/* ---- fabrique des planches ---- F fonctions de plans, N notes, R rendu, ph phase */
const NIVS=['facile','normal','difficile'],fabrique=(F,NT,R,pose)=>{const M={},cree=n=>{if(M[n])return M[n];NIV=n;const L=F.map(f=>{const p=f();p.beats=(p.beats||[]).filter(b=>present(b.t));p.sec=(p.sec||[]).filter(s=>present(s[0]));if(p.pas)p.pas=p.pas.filter(s=>present(s.t));if(pose)pose(p);const C=cadence(p),d=/Difficile/.test(p.g+p.lab);return{id:p.id,g:p.g,lab:p.lab.replace(' (Difficile)',''),dur:d,len:C.len,p,C,gestes:gestesDe(C),mes:C.ouv?mesure(C):null,note:NT[p.id]||''}}).filter(q=>!q.dur||n==='difficile');return M[n]=L};
  const PL={get niveau(){return this._n||'normal'},set niveau(n){this._n=n;this.plans=cree(n)},tous:id=>{const g=NIV,r=NIVS.map(n=>{NIV=n;return cree(n).find(q=>q.id===id)});NIV=g;return r},tableau(id){return tableau(this.tous(id))},draw(c,i,t,amb){const q=this.plans[i];NIV=this.niveau;R(c,q.p,q.C.vers(t),amb==null?t+3:amb)}};PL.plans=cree('normal');return PL};
