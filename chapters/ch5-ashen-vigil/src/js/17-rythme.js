/* ================= Rythme commun et difficultés =================
   Les plans sont écrits dans leur temps de dessin ; cadence() les recale sur les normes du jeu (docs/GRAMMAIRE-SORTS.md, « Rythme commun ») : le dessin passe à vitesse normale à chaque contact, et ce sont les temps morts entre deux contacts qui se resserrent.
   NIV : difficulté montrée. LOIN : instant d'un geste absent de cette difficulté ; ses clés, ses effets et ses secousses n'arrivent jamais. */
let NIV='normal';const LOIN=1e6,present=t=>t<1e5,facile=()=>NIV==='facile',enFacile=(a,b)=>facile()?a:b,sansFacile=t=>facile()?LOIN:t;
const NORMES={
  /* tenir, rel : du contact à la fin d'un sort tenu, d'un vortex ; percer : le point faible reste ouvert. Les pauses du boss sont celles de tous les chapitres (LB.recup), la garde et la fatigue celles du Veilleur (LB.HERO_T) */
  facile:{tenir:.9,rel:1.3,percer:LB.PERCER.easy},normal:{tenir:1.2,rel:1.6,percer:LB.PERCER.normal},difficile:{tenir:1.2,rel:1.6,percer:LB.PERCER.hard}};
const CAD={ecart:.9,avantTenir:1.5,apresTenir:1.1,apresRel:1.9,rien:1.2,riposte:.45,ouvre:1.25,appui:.3,debut:.35,vite:1.95,/* annonce du premier geste : part du temps de dessin, et plafond */appel:{sort:[.74,1.6],rel:[.9,1.9],rage:[.85,2.6]}};
/* ---- le rythme propre à chaque sort ---- (Kevin, 24 déc. 2026 : ne plus parer toujours au même temps)
   Une valeur par geste, dans l'ordre des gestes du plan : le temps depuis le coup d'avant. Rien écrit : la valeur commune de CAD.
   Coups serrés : 0,7 s au moins, l'annonce la plus courte permise. Deux exceptions à l'écart de 0,9 s au plus, marquées dans le tableau :
   ret : coup retenu, l'arme reste en l'air de ret[0] à ret[1] s (temps de dessin, avant le contact) ; feinte : rien n'arrive, puis le vrai coup. f : la valeur en Facile, sans feinte */
const FEINTE=1.3,RY={
  p1:{baton:[0,.7],chaine:[0,{e:1.2,ret:[.42,.3]}],vague:[0,{feinte:1,e:1.1},{e:FEINTE,f:1.1}],rage1:[0,.8,.7,1.5,1.4],ultime:[0,.9,.75,1.7,1.1],relais:[0,.8,.9,1.1],rage2:[0,.8,.9,1.5,1.3]},
  p2:{ras:[0,{feinte:1,e:.95},{e:FEINTE,f:.86}],pas:[0,.7,{e:1.2,ret:[.93,.67]}],rage1:[0,.86,.9,1.5,1.4],ultime:[0,.75,.9,1.7,1.1],relais:[0,.7,.8,.9],rage2:[0,.8,1.5,1.1,.9]},
  p3:{barrebaton:[0,.7],chainebarre:[0,1.7],cendre:[0,0,.85],rage1a:[0,.82,.72,1.5,1.4],coupecho:[0,.7],doublefauche:[0,{e:1.2,ret:[.76,.64]}],chute:[0,1.5],aspire:[0,0,.7],/* repris de la partie 1 : mêmes gestes, mêmes temps */chaine2:[0,1.7],cendre2:[0,0,.85],rage1b:[0,.7,.9,.86,1.5],rage2a:[0,.86,1.5,1.3,.85],ultime1:[0,.76,.88,1.6,1.25],rage2b:[0,.9,1.5,1.1,.75],relais2:[0,.8,.9,.81],ultime2:[0,.8,.84,1.7,{feinte:1,deja:1,e:1.1},FEINTE]}};
/* ---- types de sort ---- (Kevin, 24 déc. 2026 : des temps fixes, mais pas les mêmes d'un type à l'autre)
   Un sort est mécanique : toujours le même déroulé, toujours les mêmes temps. Son poids règle la pause avant l'attaque suivante ; les rages gardent la valeur commune */
/* poids des sorts, LB.RECUP (shared/js/18-boss-diff.js) */const TYPE={p1:{baton:'vif',manquee:'vif',chaine:'moyen',vague:'lourd',rassemblee:'lourd',relais:'moyen'},
    p2:{ras:'vif',manquee:'vif',barre:'moyen',pas:'lourd',traine:'lourd',relais:'moyen'},
    p3:{barrebaton:'vif',coupecho:'vif',manque1:'vif',manque2:'vif',chainebarre:'moyen',doublefauche:'moyen',chute:'moyen',relais2:'moyen',chaine2:'moyen',cendre:'lourd',aspire:'lourd',cendre2:'lourd'}},
  pause=(ty,n)=>LB.recup(n,ty);
/* le moment où il devient vulnérable, propre à chaque sort et toujours le même : rien d'écrit, dès que la lanterne est pleine ; tard, il tient bon, puis elle déborde ; semblant, il fait mine de céder d'abord. Facile : toujours sans attendre */
/* la mécanique du Difficile en phase I (Décidé, Kevin, 24 déc. 2026) : après la rage 1, un allié tombe entre eux avant l'ouverture ; bloquer, puis percer sans attendre. BRAS : le plan en cours de montage l'emploie ; ATTENTE : place qu'il prend, en temps de dessin */
let BRAS=0;const ATTENTE=1.5,attente=()=>BRAS?ATTENTE:0;
const PERCE={chaine:'tard',rassemblee:'semblant'},/* il reçoit la riposte là où il s'est relevé, sans revenir en avant */surPlace=(K,o)=>K.map(k=>k[0]>o.to+.3&&k[0]<o.to+.75&&k[1].x!=null?[k[0],{...k[1],x:606},...k.slice(2)]:k),percer=(id,o)=>{if(BRAS&&o.gx)o={g:'poids'};const p=facile()||BRAS?0:PERCE[id];return p==='tard'?Object.assign({tard:.9,av:1.24},o):p==='semblant'?Object.assign({cede:1.3,faux:1},o):o};
/* ---- combos ---- (Kevin, 24 déc. 2026 : « un sort mécanique + combo comme sur C2 »)
   Tailles tirées au sort, reprises de l'Ancien du C2 (38-spells.js, p0 et p1) : un ou deux sorts avant la rage, une fois sur deux ; deux ensuite, trois une fois sur quatre. Difficile comme Normal ; Facile, un seul sort.
   Jamais deux fois le même sort, jamais deux sorts à tenir. Le contre (percer) vient à la fin du combo, un seul par combo, comme au C2.
   SOUFFLE : du dernier coup d'un sort au premier signe du suivant ; son annonce dure ensuite ce qu'elle dure quand il est seul */
const TAILLES={facile:[[1],[1]],normal:[[1,2],[2,2,2,3]],difficile:[[1,2],[2,2,2,3]]},SOUFFLE=.3,
  rythmer=(p,ph)=>{(p.beats||[]).forEach((b,i)=>{const r=((RY[ph]||{})[p.id]||[])[i];if(typeof r==='object'){b.e=facile()&&r.f||r.e;b.feinte=r.feinte&&!facile();b.deja=r.deja;b.ret=r.ret}else if(r)b.e=r});return p},
  /* un combo : les plans des sorts mis bout à bout, chacun dans son propre temps (D son décalage) */
  /* pistes : K le corps du boss, A le vieil homme et S la silhouette en phase III. Le premier signe est commun : q.signe, sinon la première pose, comme dans cadence() */
  PIST5=['K','A','S'],DECAL5=['Gt','bout','base','At','crosse','crosseS'],enchaine=(L,ph,o,protege)=>{const S=[],T={},B=[],SC=[];let D=0,fin=0;L.forEach((q,i)=>{const der=i===L.length-1,bt=q.beats.filter(b=>present(b.t)),t0=q.signe||(q.K||[]).concat(q.A||[]).map(k=>k[0]).filter(t=>t>.01).sort((a,b)=>a-b)[0];if(i)D=fin+.5-t0;
      for(const n of PIST5){if(!q[n])continue;const M=T[n]||(T[n]=[]);let N=q[n].filter(k=>present(k[0])&&(!i||k[0]>t0)&&(der||k[0]<q.ouv.to)).map(k=>[k[0]+D,...k.slice(1)]);
        if(i){while(M.length&&M[M.length-1][0]>=t0+D)M.pop();/* la silhouette était sortie : elle rentre avant de ressortir */if(n==='S'&&M.reduce((v,k)=>k[1].av==null?v:k[1].av,0)>=.5){const z=N.length?N[0][0]:1e9;M.push(...rentre(t0+D).filter(k=>k[0]<z))}else M.push([t0+D,{}])}
        M.push(...N)}
      bt.forEach((b,j)=>{const z=Object.assign({},b,{t:b.t+D});for(const n of ['c','from'])if(b[n]!=null)z[n]=b[n]+D;if(i&&!j)z.deb=t0+D;B.push(z)});for(const s of q.sec)if(present(s[0])&&(der||s[0]<q.ouv.to))SC.push([s[0]+D,...s.slice(1)]);
      fin=bt[bt.length-1].t+D;S.push({q,D})});
    const K=T.K,d=S[S.length-1],O=Object.assign({},d.q.ouv);for(const n of ['to','tc','op','ts','hit','fe','gu','faux'])if(typeof O[n]==='number')O[n]+=d.D;
    const P=Object.assign({K,beats:B,sec:SC,ouv:O,len:Math.max(d.q.len+d.D,O.gu+1),type:(TYPE[ph]||{})[d.q.id],sorts:S},o);/* pas voulus du géant */if(L.some(q=>q.pas))P.pas=S.flatMap(({q,D})=>(q.pas||[]).filter(z=>present(z.t)).map(z=>Object.assign({},z,{t:z.t+D})));for(const n of ['sol','dos','mil','dev'])P[n]=(c,t,X)=>S.forEach(({q,D})=>{if(q[n]){const Y=Object.assign({},X,{t:t-D});for(const k of DECAL5)if(X[k])Y[k]=s=>X[k](s+D);if(X.sil)Y.sil=(s,n)=>X.sil(s+D,n);q[n](c,t-D,Y)}});
    if(T.A)P.A=T.A;if(T.S)P.S=T.S;if(L[0].signe)P.signe=L[0].signe;for(const n of ['ca','base'])if(d.q[n])P[n]=d.q[n];if(d.q.K.plante)P.plantes=[d.q.K.plante.map(t=>t+d.D)];
    const plus=n=>{const Z=S.filter(({q})=>q[n]);if(Z.length)P[n]=t=>Math.max(...Z.map(({q,D})=>q[n](t-D)))};plus('nuit');plus('ouvreS');
    if(BRAS){const T=fin+ATTENTE,G=protege(fin,T);B.push({k:'tap',t:T,e:1.1,prot:1});K.push(...G.K);surPlace(K.splice(0),O).forEach(k=>K.push(k));K.sort((a,b)=>a[0]-b[0]);SC.push(...G.sec);P.BG=G.BG;for(const n of ['sol','dos','mil','dev']){const f=P[n];P[n]=(c,t,X)=>{f(c,t,X);if(G[n])G[n](c,t,X)}}}return P};
/* anciens temps -> nouveaux : A = [[dessin, jeu, 1 si un contact y passe à vitesse normale]] */
const courbe=A=>{const n=A.length,R=[];for(let i=0;i<n-1;i++)R.push((A[i+1][0]-A[i][0])/(A[i+1][1]-A[i][1]));const M=A.map((a,i)=>a[2]?1:i===0?R[0]:i===n-1?R[n-2]:2/(1/R[i-1]+1/R[i])),P=A.map((a,i)=>Math.min(M[i],3*Math.min(R[i-1]||9,R[i]||9)));
  return t=>{if(t<=A[0][1])return A[0][0]+(t-A[0][1])*P[0];for(let i=0;i<n-1;i++){const [a,x]=A[i],[b,y]=A[i+1];if(t<y){const h=y-x,u=(t-x)/h,v=u*u,w=v*u;return a*(2*w-3*v+1)+h*P[i]*(w-2*v+u)+b*(3*v-2*w)+h*P[i+1]*(w-v)}}return A[n-1][0]+t-A[n-1][1]}};
function cadence(p){const N=NORMES[NIV],B=(p.beats||[]).filter(b=>present(b.t)),o=p.ouv;if(!B.length||!o)return{len:p.len,beats:B,vers:t=>t};
  const sg=p.signe||(p.K||[]).concat(p.A||[]).map(k=>k[0]).filter(t=>t>.01).sort((a,b)=>a-b)[0],A=[[sg-CAD.debut,0],[sg,CAD.debut]],L=[],rage=!!o.gros,
    /* le temps voulu, sans jamais presser le corps au-delà de CAD.vite */va=(old,neuf,t0,c)=>{const [a,x]=A[A.length-1],d=Math.max(neuf,(old-a)/CAD.vite);A.push([old,x+(t0==null?d:Math.max(t0-x,(old-a)/CAD.vite)),c]);return A[A.length-1][1]};
  let fin=0,prev=null;
  for(const b of B){if(b.deb!=null)va(b.deb,0,fin+SOUFFLE);const Q={prot:b.prot,entre:b.deb!=null,k:b.k,rel:b.rel,feinte:b.feinte,ret:!!b.ret},c=b.k==='tenir'?b.c:b.t,seul=(d,k,m)=>Math.max(1,Math.min((c-d)*k,m)),apl=CAD.appel[rage&&b.deb==null?'rage':b.rel?'rel':'sort'],avant=prev==null?seul(sg,...apl):b.deb!=null?Math.max(b.k==='tenir'?CAD.avantTenir:0,SOUFFLE+seul(b.deb,...apl)):b.k==='tenir'?Math.max(CAD.avantTenir,prev.rel?1.9:0):prev.k==='tenir'?(prev.rel?CAD.apresRel:CAD.apresTenir):b.k==='rien'||prev.k==='rien'?CAD.rien:Math.min(CAD.ecart,c-prev.o),vu=prev&&b.e?b.e:avant;
    const base=prev?fin:CAD.debut,but=base+vu;
    if(b.ret){/* l'arme monte à son allure, reste en l'air, puis tombe d'un coup */const [a,x]=A[A.length-1],l=b.ret[1],y=but-l/1.12;A.push([c-b.ret[0],Math.min(y-.12,x+(c-b.ret[0]-a)/1.5)],[c-l,y])}
    if(b.k==='tenir'){Q.c=va(c,0,but,1);Q.from=Q.c-(c-b.from);Q.t=va(b.t,0,Q.c+(NIV==='facile'?(b.rel?N.rel:N.tenir):b.t-c),1);if(b.rel)va(b.t+RV.H,0,Q.t+RV.H,1)}else Q.t=va(c,0,but,1);
    Q.o=b.t;if(prev)Q.gap=(Q.k==='tenir'?Q.c:Q.t)-fin;L.push(Q);fin=Q.t;prev=Q}
  const O={manque:o.manque,gros:o.gros,ult:o.ult,tard:o.tard,cede:o.cede};
  O.to=va(o.to,0,fin+CAD.riposte);
  if(o.faux){O.faux=va(o.faux,0,fin+CAD.ouvre);O.op=va(o.op,0,O.faux+(o.cede||1.05),1)}else O.op=va(o.op,0,fin+CAD.ouvre+(o.tard||0),1);
  if(o.manque){O.fe=va(o.fe,0,O.op+N.percer);O.ts=null;const w=pause(p.type,'rate'),f=va(o.gu,0,O.fe+w-CAD.debut);O.suite=O.fe+w;return{type:p.type,len:f,beats:L,ouv:O,vers:courbe(A),A}}
  O.ts=va(o.ts,0,O.op+CAD.appui,1);O.hit=va(o.hit,0,O.ts+(o.gros?.8:o.hit-o.ts),1);O.fe=O.op+N.percer;
  if(o.ts2){O.op2=va(o.op2,0,O.hit+.6,1);O.ts2=va(o.ts2,0,O.op2+CAD.appui,1);O.hit2=va(o.hit2,0,O.ts2+.17,1);O.fe2=O.op2+N.percer}
  const H=O.hit2||O.hit;const w=pause(p.type,'ok');O.suite=o.ult?null:H+w;const f=o.ult?va(p.len,0,H+p.len-(o.hit2||o.hit)):va(o.gu,0,H+w-CAD.debut);
  return{type:p.type,len:f,beats:L,ouv:O,vers:courbe(A),A}}
/* ---- le point faible ---- la lumière du Veilleur, qu'il vient d'arrêter, ressort par l'endroit abîmé : c'est la seule chaleur sur ce corps gris. Rien n'est posé par-dessus :
   chez le vieil homme, lui tout entier, baigné par sa lanterne trop pleine (expose, jeu.js) ; chez le géant, la plaque que la riposte vient de fendre ; chez Cendre-Argent, la lanterne de sa poitrine.
   La lumière grandit jusqu'à l'instant où l'on peut frapper, bat tant que c'est ouvert, puis la matière se referme. k ouverture 0 à 1, vu présence de la matière */
const ouvertDe=(t,a,op,fe)=>{const k=S01(t,a,op-a);return(.14*k+.86*Math.pow(k,2.4)+(t>op?.14*Math.exp(-(t-op)*5)*Math.sin((t-op)*16):0))*(1-ez(S01(t,fe-.02,.16)))};
const CHAUD=(c,x,y,r,a,b)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,226,160,'+a+')');g.addColorStop(b||.35,'rgba(250,178,84,'+a*.5+')');g.addColorStop(1,'rgba(190,96,34,0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)},
  poly2=(c,L)=>{c.beginPath();L.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()},
  /* la lumière qui s'échappe : quelques nappes larges et molles, tournées vers le Veilleur, et des étincelles qui montent */
  fuite=(c,l,t,k,sens,seed)=>{for(let i=0;i<5;i++){const q=sens+(i-2)*.34+.05*Math.sin(t*1.9+i*2),L=l*(3+1.1*H2(i,seed)+.5*Math.sin(t*4+i*1.7))*k,w=l*(.1+.07*(i%2)),nx=Math.cos(q),ny=Math.sin(q),g=c.createLinearGradient(0,0,nx*L,ny*L);g.addColorStop(0,'rgba(255,236,186,'+.62*k+')');g.addColorStop(.4,'rgba(252,190,102,'+.26*k+')');g.addColorStop(1,'rgba(244,164,70,0)');c.fillStyle=g;poly2(c,[[-ny*w,nx*w],[nx*L-ny*w*4.2,ny*L+nx*w*4.2],[nx*L+ny*w*4.2,ny*L-nx*w*4.2],[ny*w,-nx*w]])}
    for(let i=0;i<14;i++){const u=(t*(.8+.5*H2(i,3))+H2(i,4))%1,q=sens+(H2(i,5)-.5)*2.2,d=l*(.4+2.6*u),z=(1.2+2*H2(i,6))*(1-u)*k,x=Math.cos(q)*d,y=Math.sin(q)*d-26*u*u;c.fillStyle=i%3?'rgba(255,214,130,'+(1-u)*k+')':'rgba(255,250,236,'+(1-u)*k+')';poly2(c,[[x-z,y],[x,y-z*1.7],[x+z,y],[x,y+z*1.7]])}};
/* le vieil homme : un humain, son corps ne s'ouvre pas. Sa lanterne avale la riposte, trop de lumière pour elle : le verre passe à l'or, elle pèse, elle brûle, sa garde cède.
   chaudDe : ce qu'elle garde de chaleur, 0 à 1. faux (Difficile) : il la couvre de son corps, la lueur baisse, puis il doit la sortir */
const chaudDe=(t,o)=>{const fe=o.manque?o.fe:o.hit+.12,r=S01(t,o.tc,.1)*(o.faux?1-.5*ez(S01(t,o.tc+.18,.3)):1);return Math.max(.4*r*(1-ez(S01(t,fe-.02,.5))),ouvertDe(t,o.faux?o.op-.42:o.tc+.04,o.op,fe))};
/* ce qui déborde de la lanterne, devant tout */const deborde=(c,P,k,t,s)=>{if(k<=.02)return;c.save();c.translate(P[0],P[1]);c.scale(s||1,s||1);fuite(c,20,t,k,PI*.96,5);c.restore()};
/* l'acier du géant : une plaque fendue en étoile. Fermée, un réseau de fentes fines ; ouverte, ses éclats jointifs s'écartent et la lumière passe entre eux */
const DECH=(()=>{const M=[[-45,-9],[-27,-2],[-12,-9],[3,3],[17,-3],[30,8],[43,4]],a=[-16,-22],b=[22,-17],d=[-31,13],e=[7,18],A=[-8,-35],B=[19,-31],D=[-24,28],E=[1,34];
  /* chaque lambeau : son contour, puis sa charnière (les points du bord qui tiennent encore) */
  return{M,F:[[M,3.4],[[M[2],a,A,[-12,-46],[-6,-58]],2.6],[[M[4],b,B,[27,-41],[26,-52]],2.2],[[M[1],d,D,[-22,41],[-29,49]],2.4],[[M[3],e,E,[6,44],[2,55]],2.2],[[M[6],[54,8],[60,3],[70,9]],2],[[M[0],[-55,-5],[-62,-12],[-72,-9]],2]],
    H:[M[0],[-39,-23],[-24,-31],A,[6,-38],B,[33,-24],[41,-9],M[6],[37,20],[22,30],E,[-12,35],D,[-38,14]],
    L:[[[M[0],M[1],M[2],a],[A,[-24,-31],[-39,-23],M[0]]],[[a,M[2],M[3],M[4],b],[B,[6,-38],A]],[[b,M[4],M[5],M[6]],[M[6],[41,-9],[33,-24],B]],[[M[6],M[5],M[4],M[3],e],[E,[22,30],[37,20],M[6]]],[[e,M[3],M[2],M[1],d],[D,[-12,35],E]],[[d,M[1],M[0]],[M[0],[-38,14],D]]]}})();
/* fermée, ce n'est que la tôle du dos qui se fend : des fentes, rien de posé dessus. Ouverte, chaque lambeau se retourne sur sa charnière et montre son envers ; dessous, les côtes de fer et le feu */
/* ou : 1, la tôle seule, peinte avec le corps, sous la cape ; 2, seulement ce qui en déborde, par-dessus ; sinon les deux */
function plaque2(c,P,rot,k,vu,t,s,ou){if(vu<=.01)return;const o=cl(k),b=.5+.5*Math.sin(t*8),e=ez(o); c.save();c.globalAlpha*=vu;c.translate(P[0],P[1]);c.rotate(rot*.5);c.scale(s||1,s||1);if(ou!==1&&o>.02)CHAUD(c,0,0,130+12*b,(ou?.42:.62)*o);if(ou===2){if(o>.02)fuite(c,28,t,o,PI*.96,8);c.restore();return}
  const large=(L,w)=>{/* une fente s'affine jusqu'à rien */const n=L.length-1,H=[],K=[];L.forEach((q,i)=>{const A=L[Math.max(0,i-1)],Z=L[Math.min(n,i+1)],l=Math.hypot(Z[0]-A[0],Z[1]-A[1])||1,z=w*(L===DECH.M?Math.sin(PI*(i+.35)/(n+.7)):1-i/n)*(.8+.4*H2(i,w*10|0))/2+.15;H.push([q[0]-(Z[1]-A[1])/l*z,q[1]+(Z[0]-A[0])/l*z]);K.push([q[0]+(Z[1]-A[1])/l*z,q[1]-(Z[0]-A[0])/l*z])});return[...H,...K.reverse()]};
  if(e<.98)for(const [L,w] of DECH.F){c.fillStyle=T('acier',.8,.75);poly2(c,large(L,w).map(q=>[q[0]+.9,q[1]+1.5]));c.fillStyle='#050407';poly2(c,large(L,w+1.2))}
  if(o>.02){for(const [L,w] of DECH.F){c.fillStyle='rgba(255,206,124,'+Math.min(1,o*3)+')';poly2(c,large(L,w*(.7+.5*o)))}
    if(e>.01){/* le trou s'ouvre depuis la fente */c.save();c.globalAlpha*=S01(e,.0,.12);const H=DECH.H.map(([x,y])=>[x,lp(y*.1,y,Math.min(1,e*1.6))]);c.fillStyle=T('acier',.03);poly2(c,H.map(([x,y])=>[x*1.05,y*1.06]));c.save();c.beginPath();H.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.clip();const R=c.createRadialGradient(Math.sin(t*3)*2,2,2,0,3,54);R.addColorStop(0,'#fffdf2');R.addColorStop(.4,'#ffe2a0');R.addColorStop(.66,'#f3a040');R.addColorStop(.88,'#a44c18');R.addColorStop(1,'#3a170a');c.fillStyle=R;c.fillRect(-60,-60,120,120);c.save();c.scale(.86,.86);c.translate(0,246);DZ.pose(c,GT.Q.cage1);c.restore();c.restore();
      /* la tranche de la tôle, chauffée */const n=H.length;for(let i=0;i<n;i++){const A=H[i],Z=H[(i+1)%n],z=.09+.05*H2(i,5);c.fillStyle=(A[1]+Z[1])<0?'rgba(96,44,18,.95)':['rgba(255,204,122,.95)','rgba(226,140,62,.95)','rgba(244,176,88,.95)'][i%3];poly2(c,[A,Z,[Z[0]*(1-z),Z[1]*(1-z)],[A[0]*(1-z),A[1]*(1-z)]])}c.restore()}
    /* les lambeaux */DECH.L.forEach(([I,C],i)=>{const A=C[0],Z=C[C.length-1],l=Math.hypot(Z[0]-A[0],Z[1]-A[1]),ux=(Z[0]-A[0])/l,uy=(Z[1]-A[1])/l,m=[(A[0]+Z[0])/2,(A[1]+Z[1])/2],s0=-m[0]*uy+m[1]*ux>0?1:-1,nx=-uy*s0,ny=ux*s0,/* n : vers le dehors */a=(2.25+.45*H2(i,41))*Math.min(1,e*(1.05+.3*H2(i,42))),co=Math.cos(a),si=Math.sin(a),f=(q,z)=>{const x=(q[0]-A[0])*ux+(q[1]-A[1])*uy,v=(q[0]-A[0])*nx+(q[1]-A[1])*ny,h=-v*si;/* ce qui se lève vient vers nous : plus grand, un peu plus haut */return[A[0]+ux*(x+(x-l/2)*h*.004)+nx*v*co+(z||0),A[1]+uy*(x+(x-l/2)*h*.004)+ny*v*co-h*.34+(z||0)]};
      if(a<.35)return;c.globalAlpha=vu*cl((a-.35)/.5);const Q=I.map(q=>f(q)),G=C.map(q=>f(q)),env=co<0,/* le dedans, noirci, que le feu éclaire */v=env?.13+.04*(i%3):.5-.16*si;c.fillStyle='rgba(5,4,8,.5)';poly2(c,[...Q,...G].map(q=>[q[0]+3*si,q[1]+6*si]));
      /* son épaisseur : la même tôle, décalée */c.fillStyle=T('acier',env?.62:.16);poly2(c,[...Q.map(q=>[q[0]+1.4,q[1]+2.6]),...G]);c.fillStyle=T('acier',v);poly2(c,[...Q,...G]);
      /* il se plie, il ne tourne pas d'une pièce : le bout prend un autre jour */const J=Q.map((q,j)=>{const w=G[Math.min(G.length-1,Math.round((1-j/(Q.length-1))*(G.length-1)))];return[lp(q[0],w[0],env?.6:.42),lp(q[1],w[1],env?.6:.42)]});c.fillStyle=T('acier',v+(env?.12:.14));poly2(c,[...Q,...J.slice().reverse()]);if(env){c.fillStyle='rgba(214,112,42,'+.3*o+')';poly2(c,[...J,...G])}c.fillStyle=T('rouille',.42,.55);poly2(c,[J[0],Q[1],[lp(Q[0][0],Q[1][0],.4),lp(Q[0][1],Q[1][1],.4)]]);
      /* le jour sur l'arête, par endroits */c.fillStyle=T('acier',.94,.9);for(let j=0;j<Q.length-1;j++){const w=.6+1.3*H2(i*5+j,43);poly2(c,[Q[j],Q[j+1],[lp(Q[j][0],Q[j+1][0],.6),lp(Q[j][1],Q[j+1][1],.6)+w]])}/* un rivet resté dans le lambeau */const r=[lp(G[1][0],J[1][0],.5),lp(G[1][1],J[1][1],.5)];c.fillStyle='#050407';c.beginPath();c.arc(r[0]+.5,r[1]+.7,2,0,TAU);c.fill();c.fillStyle=T('acier',.7);c.beginPath();c.arc(r[0],r[1],1.3,0,TAU);c.fill()})}
  if(ou!==1&&o>.02){c.rotate(-rot*.5);fuite(c,28,t,o,PI*.96,8)}c.restore()}
/* la lanterne de Cendre-Argent : dessinée avec le géant, src-c5-p3/lanterne3.js. X remplace le point P */
function coeur2(c,X,rot,k,vu,t,to){coeur3(c,X,k,vu,t,to)}
/* le dos du géant, déjà ouvert depuis la phase II : la lumière entre par la plaie, l'emplit et en ressort entre les côtes de fer. G repère du dos */
const plaie2=(c,G,k,vu,t)=>{const o=cl(k)*vu;if(o<=.01)return;const W=p=>G.M(G.R([p[0],p[1]+(G.br||0)])),O=W([0,0]),X=W([1,0]),Y=W([0,1]),b=.5+.5*Math.sin(t*8);c.save();c.transform(X[0]-O[0],X[1]-O[1],Y[0]-O[0],Y[1]-O[1],O[0],O[1]);
  /* le creux lui-même est peint avec le corps, sous les lèvres de tôle (GT, brase) : ici, ce qui en déborde */c.save();c.translate(0,-246);CHAUD(c,0,0,140+14*b,.6*o);c.restore();
  c.save();c.translate(0,-246);fuite(c,30,t,o,PI*.96,8);c.restore();c.restore()};
/* ouverture d'un plan. Le géant : la riposte tape, la plaque se fend sous elle, puis cède ; la fente reste tant qu'il montre son dos (tourne 0 à 1), ou jusqu'à la foudre, qui casse tout */
const failleK=(t,o,f,tourne)=>{const fe=o.manque?o.fe:o.hit+.16,a=f===coeur2?o.op-(o.seul?.1:.2):o.tc==null?o.op-.4:o.tc,k=ouvertDe(t,a,o.op,fe),vu=ez(S01(t,f===coeur2?a-.06:a-.02,f===coeur2?.12:.06))*(tourne==null?1-ez(S01(t,o.manque?o.fe+.4:o.hit+.5,.3)):S01(tourne,.55,.2)*(o.gros?1-S01(t,o.hit,.04):1));return[k,vu]};
const failleOuv=(c,t,o,P,f,rot,s,tourne,ou)=>{const [k,vu]=failleK(t,o,f,tourne);if(f===plaie2)f(c,P,k,vu,t);else f(c,P,rot,k,vu,t,s,ou)};
/* le feu au creux du dos déjà ouvert : peint avec le corps */const feuDos=(p,t,u)=>{const o=p.ouv;if(!o||o.ou||o.pt||t<o.to)return 0;const [k,vu]=failleK(t,o,plaie2,u);const f=o.trou?c=>GT.brase(c,cl(k)*vu,t):c=>plaque2(c,[2,-246],0,k,vu,t,1,1);f.w=ez(S01(t,o.tc==null?o.op-.4:o.tc,.3))*(1-ez(S01(t,(o.manque?o.fe:o.hit)+.1,.6)))*ez(S01(u,.55,.3));return f};
