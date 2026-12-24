/* ================= Le jeu de la planche : horloge, gestes du Veilleur, pistes de pose, ouvertures =================
   Un plan = { K : clés de pose de L'Argenté, beats : gestes du joueur à leur instant d'impact, ouv : ouverture, sol / dos / mil / dev : dessins de fond en avant }. Tout est fonction du temps. */
const {T,TAU,cl,lp,rn,poly,brise,lisse,ligne,piece}=K5,{ez,H2,jour}=CD,PI=Math.PI,HX=185,HY=452,GX=505,GA=456,GARDE=[269,376];
const S01=(t,a,d)=>cl((t-a)/d),cloche=(t,a,m,b)=>t<a||t>b?0:t<m?ez((t-a)/(m-a)):1-ez((t-m)/(b-m));
/* piste : clés [t, {champs}, allure] ; un champ absent garde sa valeur. allure : 'in' part doucement et frappe, 'out' part vite et se pose */
function piste(K,base){K=K.filter(k=>present(k[0]));const F=[];let P=Object.assign({},base||{});for(const [t,o,e] of K){const Q=P;P=Object.assign({},P,o);/* un angle prend toujours le chemin le plus court, sauf champ nommé dans brut */for(const n of ['ba','la','st'])if(o&&typeof o[n]==='number'&&typeof Q[n]==='number'&&o.brut!==n)P[n]=Q[n]+Math.atan2(Math.sin(o[n]-Q[n]),Math.cos(o[n]-Q[n]));F.push([t,P,e])}/* sans allure nommée, la pose traverse la clé sans s'arrêter (Hermite monotone) : le geste coule, et ne dépasse jamais une clé */
  const n=F.length,M=F.map((f,i)=>{const m={};if(i&&i<n-1&&!f[2]&&!F[i+1][2]){const a=F[i-1],z=F[i+1],h0=f[0]-a[0],h1=z[0]-f[0];for(const k in f[1]){const d0=(f[1][k]-a[1][k])/h0,d1=(z[1][k]-f[1][k])/h1;if(d0*d1>0)m[k]=(h0+h1)*3/((2*h1+h0)/d0+(h1+2*h0)/d1)}}return m});
  return t=>{if(t<=F[0][0])return F[0][1];for(let i=0;i<n-1;i++){const [a,A]=F[i],[b,Z,e]=F[i+1];if(t<b){const h=b-a,u=(t-a)/h,R={},k=e==='in'?u*u*u:e==='vif'?u*u:e==='out'?1-(1-u)*(1-u)*(1-u):e==='lin'?u:-1;for(const n in Z){const q=A[n],w=Z[n];if(typeof w!=='number'||typeof q!=='number')R[n]=w;else if(k>=0)R[n]=lp(q,w,k);else{const v=u*u*(3-2*u);R[n]=q+(w-q)*v+h*u*(1-u)*((M[i][n]||0)*(1-u)-(M[i+1][n]||0)*u)}}return R}}return F[n-1][1]}}
/* la marche : chaque pied reste où il est posé ; il ne repart que si le corps l'a trop quitté, l'autre portant le poids. f piste de pose, len durée -> piste avec les pieds, le bassin qui descend quand l'écart l'exige, le buste et le bâton.
   En marche (w 1), ce n'est plus la garde qui glisse : le buste part devant les hanches, les pieds se croisent sous lui, le talon d'arrière se décolle, le bâton se plante avec le pied lointain et reste planté pendant que le corps le dépasse. */
const MR={v0:38,v1:95,pas:.24,pasMax:36,vol:.36,rot:.15,rotV:.07,recul:.1,tete:.05,bras:.0014,tour:.022,roule:.5,canne:.15,leve:9};
function marcheur(f,len){const K=AV.K,DT=1/120,N=Math.ceil((len+.5)/DT),L=[],PS=[],ss=u=>{u=cl(u);return u*u*(3-2*u)},
  /* part de marche, lissée sur un dixième de seconde : ni le saut ni l'arrêt ne la coupent net */
  NW=Math.ceil((len+1)*60)+30,BR=Array.from({length:NW},(_,i)=>{const t=i/60-.25,v=(f(t+.22).x-f(t-.22).x)/.44,P=f(t);return{v,w:ss((Math.abs(v)-MR.v0)/(MR.v1-MR.v0))*(1-cl((P.saut||0)/6)),s:ss(P.sol*1.6-.4)}}),
  LI=BR.map((o,i)=>{let w=0,n=0;for(let k=-4;k<=4;k++){const q=BR[Math.max(0,Math.min(NW-1,i+k))],p=5-Math.abs(k);w+=q.w*p;n+=p}return{v:o.v,w:w/n*o.s}}),
  al=t=>{const x=Math.max(0,Math.min(NW-1.001,(t+.25)*60)),i=x|0,u=x-i,a=LI[i],b=LI[i+1];return{v:lp(a.v,b.v,u),w:lp(a.w,b.w,u)}},
  corps=(P,A)=>{const w=A.w,av=A.v<0?1:0,q=Math.min(1,Math.abs(A.v)/260);return w<=0?P:Object.assign({},P,{rot:P.rot+w*(av?MR.rot+MR.rotV*q:MR.recul),tx:P.tx+w*MR.tete})},
  vise=(P,i,A)=>P.x+(AV.ECART(P)[i]*(1-.88*A.w)+(A.v<0?5:0)*A.w)*K;
  let P=f(0),A=al(0),vol=0;const S=[0,1].map(i=>({x:vise(P,i,A),v:null})),C={x:AV.geo(P).talon[0],v:null};
  for(let k=0;k<=N;k++){const t=k*DT;P=f(t);A=al(t);const w=A.w,air=(P.saut||0)>1.5,R=[];let part=null;
    if(air){vol=1;S.forEach((s,i)=>{const z=vise(P,i,A);s.x+=(z-s.x)*.16;s.v=null})}
    else{if(vol){/* il retombe d'un saut : les deux pieds */vol=0;S.forEach((s,i)=>PS.push({t,x:s.x,y:SOLY(i),k:1.15}))}S.forEach((s,i)=>{if(s.v&&t>=s.v.t+s.v.d){s.x=s.v.z;if(Math.abs(s.v.z-s.v.a)>9)PS.push({t:s.v.t+s.v.d,x:s.x,y:SOLY(i),s:s.v.z<s.v.a?-1:-1});s.v=null}});
      const A1=al(t+.1),e=S.map((s,i)=>s.v?0:Math.abs(vise(f(t+.1),i,A1)-s.x)),i=e[0]>e[1]?0:1,o=S[1-i],lib=!o.v||(t-o.v.t)/o.v.d>lp(.62,.93,w),pas=Math.min(MR.pasMax,Math.abs(A.v)*MR.pas);
      if(!S[i].v&&lib&&e[i]>lp(o.v?26:11,pas*.8,w)){const d=lp(Math.max(.13,.34-e[i]*.0026),MR.vol-.12*cl(Math.abs(A.v)/300-.3),w),F=f(t+d+.05),z=vise(F,i,al(t+d+.05)),v=(F.x-f(t+d-.05).x)/.1,av=lp(Math.max(-16,Math.min(16,v*.1)),Math.max(-MR.pasMax,Math.min(MR.pasMax,v*MR.pas)),w);S[i].v={t,d,a:S[i].x,z:z+av,w};if(i===0)part=d}}
    /* le bâton : planté tant que le corps passe, il repart avec le pied lointain */
    {const nat=(s)=>AV.geo(corps(f(s),al(s))).talon[0];if(C.v&&t>=C.v.t+C.v.d){C.x=C.v.z;C.v=null}
      if(w<.02){C.x=nat(t);C.v=null}else if(!C.v&&(part||Math.abs(nat(t)-C.x)>70)){const d=part||.3;C.v={t,d,a:C.x,z:nat(t+d)+Math.max(-34,Math.min(34,al(t+d).v*MR.canne))}}}
    S.forEach((s,i)=>{/* talon d'arrière qui se décolle, pointe au sol */const der=x=>cl(((A.v<0?x-P.x:P.x-x)/K-12)/34)*w*(A.v<0?1:-.5);
      if(s.v){const u=cl((t-s.v.t)/s.v.d),q0=s.v.z-s.v.a,q=u*u*(3-2*u),n=s.v.w;if(s.v.k==null)s.v.k=der(s.v.a);const k0=s.v.k*(1-ss(u/.45));
        R[i]={x:s.v.a+q0*q,h:Math.sin(PI*Math.pow(u,.85))*Math.min(13,3+Math.abs(q0)*lp(.16,.1,n))+Math.abs(k0)*8,r:-Math.sin(TAU*u)*(u<.5?.42:.24)*lp(1,.7,n)*Math.min(1,Math.abs(q0)/40)*(q0>0?-.7:1)-k0*MR.roule}}
      else{const k0=der(s.x);R[i]={x:s.x,h:Math.abs(k0)*8,r:-k0*MR.roule}}});
    const u=C.v?cl((t-C.v.t)/C.v.d):0;R.c=C.v?C.v.a+(C.v.z-C.v.a)*ss(u):C.x;R.l=C.v?Math.sin(PI*u)*MR.leve*Math.min(1,Math.abs(C.v.z-C.v.a)/30):0;L.push(R)}
  const bas=(P,R)=>{const e=[-13,15];let m=0;R.forEach((q,i)=>{const d=(q.x-P.x)/K-e[i];m=Math.max(m,72-Math.sqrt(Math.max(1600,72*72-d*d))-q.h*.5)});return m};
  return Object.assign(t=>{const A=al(t),P=corps(f(t),A),z=f(t-.07),k=Math.max(0,Math.min(N-1.001,t/DT)),i=k|0,u=k-i,a0=L[i],b0=L[i+1],R=[0,1].map(j=>{const a=a0[j],b=b0[j];return{x:lp(a.x,b.x,u),h:lp(a.h,b.h,u),r:lp(a.r,b.r,u)}}),m=P.saut>1.5?0:bas(P,R),w=A.w,/* écart des pieds : le buste et la lanterne répondent aux jambes */e=w*Math.max(-60,Math.min(60,(R[0].x-R[1].x)/K));
    /* le bassin descend avec l'écart, la lanterne et la tête suivent le corps avec un léger retard */
    return Object.assign({},P,{pieds:R,dy:P.dy+ (m>P.dy?m-P.dy:0),la:z.la-e*MR.bras,lr:z.lr,tx:z.tx+(P.tx-f(t).tx)+(z.rot-f(t).rot)*.35,rot:P.rot+.008*Math.sin(t*1.3)-MR.tour*e/60,cw:w,cx:lp(a0.c,b0.c,u),cl:lp(a0.l,b0.l,u)})},{pas:PS})}
/* ---- les pas dans la cendre ---- chaque pied qui se pose chasse la cendre, laisse sa semelle dedans et un bourrelet devant la pointe ; la trace reste, puis la cendre la reprend. L = [{t, x, y, k taille, s sens}] */
function traces(c,t,L){(L||[]).forEach((q,n)=>{const d=t-q.t;if(d<0||d>9)return;const k=q.k||1,s=q.s||-1;
    if(d<.8)CD.bouffee(c,q.x+s*8*k,q.y+2,d,30*k,12*k,(q.t*37|0)%90,{vx:s*16*k,dur:.62+.12*k,n:7,g:12});
    /* un pas posé sur un autre l'efface */let a=Math.min(1,d/.05)*(1-S01(d,5,3.5));for(let m=n+1;m<L.length;m++){const z=L[m];if(z.t<=t&&Math.abs(z.x-q.x)<25*k)a*=1-cl((t-z.t)/.12)}if(a<=.01)return;
    const r=.12*(H2(n,121)-.5);c.save();c.globalAlpha*=a;c.translate(q.x,q.y+3*(H2(n,122)-.5));c.rotate(r);c.scale(k*-s,k);
    /* la cendre chassée autour, en plaques basses et irrégulières, sans contour */{const B=[];for(let m=0;m<13;m++){const b=m/13*TAU,g=.8+.42*H2(m,n%40);B.push([-1+Math.cos(b)*21*g,.8+Math.sin(b)*5*g])}lisse(c,B,1);c.fillStyle=T('cendre',.54,.36);c.fill();for(let m=0;m<5;m++){const b=H2(m,n%37+50)*TAU;c.fillStyle=T('cendre',.7,.5);c.beginPath();c.ellipse(Math.cos(b)*24,Math.sin(b)*6+1,1.6+H2(m,123)*1.6,.9,0,0,TAU);c.fill()}}
    /* la semelle et le talon, en creux */c.fillStyle=T('cendre',.04,.62);c.beginPath();c.ellipse(-5,0,10.5,2.7,0,0,TAU);c.fill();c.beginPath();c.ellipse(10.5,.3,4.6,2.4,0,0,TAU);c.fill();
    /* le bord d'en bas prend le jour */c.fillStyle=T('cendre',.8,.42);c.beginPath();c.ellipse(-5,1.9,10,1.5,0,0,PI);c.ellipse(10.5,2,4.4,1.2,0,0,PI);c.fill();c.restore()})}
/* un pied posé s'enfonce un peu : un bourrelet de cendre passe devant la semelle */
function bourrelet(c,x,y,k,s,a){if(a<=.02)return;c.save();c.globalAlpha*=a;c.translate(x,y);c.scale(k*-s,k);c.beginPath();c.moveTo(-24,2.4);c.quadraticCurveTo(-21,-3.4,-13,-1.6);c.quadraticCurveTo(-6,-3.2,2,-1.2);c.quadraticCurveTo(10,-2.8,17,2.4);c.quadraticCurveTo(-3,5,-24,2.4);c.fillStyle=T('cendre',.3);c.fill();c.beginPath();c.moveTo(-23,1.4);c.quadraticCurveTo(-20,-3.4,-13,-1.6);c.quadraticCurveTo(-6,-3.2,2,-1.2);c.quadraticCurveTo(-8,-.4,-23,1.4);c.fillStyle=T('cendre',.54);c.fill();for(let i=0;i<6;i++){c.fillStyle=T('cendre',i%2?.62:.4);c.beginPath();c.ellipse(-22+i*7.4,1.6-1.4*(i%3===1),4.6-(i%3),1.9,0,0,TAU);c.fill()}c.restore()}
const piedsA=(c,P)=>{if(P.co>.05||!P.pieds)return;P.pieds.forEach((q,i)=>bourrelet(c,q.x-6,SOLY(i)+1,.86,-1,(1-cl(q.h/3))*(1-cl((P.saut||0)/3))*(1-cl(Math.abs(q.r)/.2))))};
const pasV=p=>p.marche?(p.pv||(p.pv=[0,1,2,3,4,5,6].map(i=>{const x=-232+i*36;return{t:p.marche*(x+262)/250,x:HX+x+8,y:HY+(i%2?1:4),k:.8,s:1}}).filter(q=>q.t<p.marche+.1))):[],SOLY=i=>HY+(i?6:-1);
/* poses de L'Argenté */
const PO={
  garde:{sol:1,rot:0,dy:0,ec:0,la:3.7,lr:82,ba:-3.5,br:68,st:-.22,g:84,tx:0,deux:0,kb:1,vent:0,saut:0,lant:1},
  arme:{sol:0,rot:-.16,dy:4,ec:10,la:3.8,lr:64,ba:-.7,br:66,kb:1,st:.95,g:34},
  frappe:{sol:0,rot:.26,dy:8,ec:18,la:3.62,lr:86,ba:-3.45,br:68,kb:1,st:-1.86,g:40},
  rebond:{sol:0,rot:.02,dy:4,ec:14,la:4.3,lr:64,ba:-3.2,br:64,kb:1,st:-.95,g:78},
  traine:{sol:0,rot:.06,dy:12,ec:16,la:3.7,lr:66,ba:-5.2,br:66,kb:1,st:-4.2,g:66},
  releve:{sol:0,rot:.18,dy:5,ec:18,la:3.55,lr:86,ba:-3.62,br:68,kb:1,st:-1.66,g:40},
  estoc:{sol:0,rot:.34,dy:12,ec:26,la:3.62,lr:86,ba:-3.5,br:70,kb:1,st:-1.68,g:38},
  estocArme:{sol:0,rot:-.12,dy:8,ec:14,la:3.8,lr:66,ba:-5.2,br:60,kb:1,st:-1.35,g:96},
  plante:{sol:1,rot:.1,dy:6,ec:12,la:3.5,lr:80,ba:-3.5,br:68,kb:1,st:-.2,g:112},
  planteHaut:{sol:0,rot:.05,dy:0,ec:10,la:3.5,lr:78,ba:-2.86,br:71,kb:1,st:-.2,g:78},
  /* il se jette devant le géant ; capte : la lanterne tendue, elle prend la riposte */
  capte:{sol:0,rot:.04,dy:6,ec:20,la:3.6,lr:88,ba:-.42,br:70,kb:1,st:.98,g:34,tx:-.04},
  ouvert:{sol:0,rot:-.2,dy:3,ec:18,la:4.12,lr:83,ba:-.42,br:70,kb:1,st:.98,g:34,tx:.05},
  /* il serre la lanterne contre lui et la couvre de son corps */
  ferme:{sol:1,rot:.24,dy:14,ec:14,la:2.45,lr:46,ba:-3.55,br:68,kb:1,st:-.24,g:96,tx:.1},
  touche:{sol:0,rot:-.46,dy:15,ec:22,la:3.95,lr:76,ba:.35,br:64,kb:1,st:1.5,g:44,tx:-.2},
  plie:{sol:1,rot:.26,dy:17,ec:16,la:3.3,lr:56,ba:-3.55,br:68,kb:1,st:-.24,g:98,tx:.1},
  genou:{sol:1,rot:.2,dy:36,ec:16,p2:10,la:2.7,lr:46,ba:-3.55,br:68,kb:1,st:-.2,g:104,tx:.24}};
/* sa garde cède, chaque fois pour ce qui vient de se passer. Partout, la lanterne trop pleine reste seule en avant */
const GARDES={
  /* elle pèse : le bras tombe, il s'appuie sur son bâton */poids:{sol:1,rot:.24,dy:14,ec:18,la:2.86,lr:82,ba:-3.55,br:68,kb:1,st:-.24,g:100,tx:.12},
  /* sa crosse est restée prise dans la chaîne */chaine:{sol:0,rot:.3,dy:15,ec:22,la:4.2,lr:84,ba:-3.75,br:66,kb:1,st:-2.04,g:30,tx:-.06},
  /* il glisse sur la cendre qu'il a lui-même répandue */glisse:{sol:0,rot:-.36,dy:27,ec:60,la:3.45,lr:87,ba:-.3,br:68,kb:1,st:1.25,g:38,tx:.2},
  /* son genou cède */genou:{sol:1,rot:.2,dy:36,ec:16,p2:10,la:3.35,lr:80,ba:-3.55,br:68,kb:1,st:-.2,g:104,tx:-.05},
  /* il la lève loin du bras du géant */haut:{sol:0,rot:-.1,dy:2,ec:20,la:4.45,lr:87,ba:-.42,br:70,kb:1,st:.98,g:34,tx:-.12},
  /* à bout de souffle, plié en deux */souffle:{sol:1,rot:.5,dy:20,ec:14,la:3.02,lr:74,ba:-3.6,br:68,kb:1,st:-.3,g:92,tx:.16},
  /* elle le brûle sous le manteau : il la sort à bout de bras */sort:{sol:1,rot:-.08,dy:9,ec:22,la:3.3,lr:88,ba:-3.55,br:68,kb:1,st:-.24,g:98,tx:.1}};
/* abscisse de son corps pour que le bâton touche la garde du Veilleur à cette pose */
const base0=()=>Object.assign({},AV.REPOS,PO.garde),xT=(p,cx)=>{const P=Object.assign(base0(),p,{x:0}),G=AV.geo(P);return(cx==null?GARDE[0]+4:cx)-G.crosse[0]};
/* ---- ouverture ---- to : départ de la riposte ; tc : il l'arrête ; ts : l'appui ; hit : la touche */
/* op : le point faible s'ouvre ; fe : il se referme si on le manque ; gu : retour en garde. faux : il se couvre d'abord (Difficile), rien à frapper avant op */
const ouv=(to,o)=>{const tc=to+.95,op=tc+(o&&o.av||.12)+(o&&o.faux?o.cede||1.05:0),ts=op+.28,hit=ts+(o&&o.gros?.95:.17);return Object.assign({to,tc,op,ts,hit,fe:ts+.42,gu:o&&o.manque?ts+1.95:hit+(o&&o.gros?3.35:2.25)},o,o&&o.faux?{faux:tc+.12}:{})};
/* av : le temps que la lumière arrêtée fasse céder la garde ou la plaque */
const ouvV=(to,o)=>ouv(to,Object.assign({av:.34,g:'poids'},o));
const clesOuv=(o,fin)=>{const g={...GARDES[o.g||'poids'],...o.gp},gx=o.gx||602;const K=[[o.to+.12,{}],[o.to+.42,{...PO.garde,x:528,tx:-.16,rot:.06,ec:8,saut:0}],[o.to+.68,{...PO.capte,x:lp(528,gx-4,.52),rot:-.06,saut:30,vent:-16}],[o.tc,{...PO.capte,x:gx-4,saut:0,vent:-6}],/* il l'attend, il ne recule pas */[o.tc+.1,{...PO.capte,x:gx-2,rot:-.03,la:3.66,lr:84}],...(o.cede?/* il fait semblant : il ploie comme s'il cédait, mais aucune lumière ne le baigne ; il se redresse, et c'est là qu'elle déborde */[[o.faux,{...g,x:gx,saut:0,vent:0}],[o.faux+.42,{...g,x:gx,rot:g.rot+.04,dy:g.dy+2,saut:0,vent:0}],[o.op-.5,{...PO.capte,x:gx-6,rot:-.1,la:3.9,lr:84,saut:0}],[o.op-.28,{...PO.capte,x:gx-4,rot:-.04,la:3.7,lr:86}]]:o.tard?/* il tient bon : la lanterne tire son bras vers le bas, il la remonte, elle retombe */[[o.tc+.45,{...PO.capte,x:gx,rot:.12,dy:9,la:3.2,lr:86}],[o.tc+.75,{...PO.capte,x:gx-3,rot:-.06,dy:4,la:3.8,lr:84}],[o.op-.2,{...PO.capte,x:gx,rot:.1,dy:9,la:3.3,lr:86}]]:o.faux?[[o.tc+.32,{...PO.ferme,x:gx,saut:0,vent:0}],[o.op-.62,{...PO.ferme,x:gx+2,rot:.32,dy:18}],[o.op-.4,{...PO.ferme,x:gx+4,rot:.38,dy:22}]]:[]),[o.op-.03,{...g,x:gx,saut:0,vent:0}],[o.manque?o.ts+.45:o.hit,{...g,x:gx,rot:g.rot+.05,dy:g.dy+3,saut:0,vent:0}]];
  if(o.manque)K.push([o.ts+1.05,{...PO.garde,x:575,la:3.6,lr:62}],[o.ts+1.9,{...PO.garde,x:GX}]);
  else K.push([o.hit+.1,{...PO.touche,x:628,vent:-30},'out'],[o.hit+.5,{...PO.touche,x:640,rot:-.34,vent:-6}],[o.hit+(o.gros?1.25:.95),{...PO.plie,x:634,vent:0}],...(fin||[[o.hit+(o.gros?2.3:1.35),{...PO.plie,x:630}],[o.hit+(o.gros?3.3:2.2),{...PO.garde,x:o.gros?560:GX}]]));return K};
const OR3=['#c97a2a','#ffcf7a','#fffaf0'],RUBO=[[12,'#b4632a',.9],[8.5,'#f2a43a',.75],[4.4,'#ffe6a8',.55]],FD=LB.foudre.make('255,232,170');
const arc=(A,B,h)=>{const M=[(A[0]+B[0])/2,Math.min(A[1],B[1])-h];return u=>{const v=1-u;return[v*v*A[0]+2*u*v*M[0]+u*u*B[0],v*v*A[1]+2*u*v*M[1]+u*u*B[1]]}};
/* la foudre commune voile un écran de 960 : la planche montre plus large */
const large=(c,f)=>{const r=c.fillRect;c.fillRect=function(x,y,w,h){return x===-60&&w===1080?r.call(c,-190,y,1340,h):r.call(c,x,y,w,h)};f();delete c.fillRect};
/* la riposte n'est pas un coup : une lueur qui quitte la lanterne du Veilleur et flotte vers celui qu'on protège. Ni trait, ni éclat, ni étoile : l'image du contre est gardée pour l'appui du joueur */
const HALO=(c,x,y,r,a)=>{if(a<=.01||r<1)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,238,196,'+a+')');g.addColorStop(.3,'rgba(255,204,122,'+a*.5+')');g.addColorStop(1,'rgba(240,160,70,0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)};
function lueur(c,t,a,b,L,C,h){const u=S01(t,a,b-a);if(u<=0||u>=1)return;const f=arc(L,C,h),q=v=>v*v*(3-2*v),n=ez(cl(u/.22)),s=lp(1,.55,ez(cl((u-.78)/.22)));
  for(let i=6;i>0;i--){const v=u-i*.045;if(v>0){const p=f(q(v));HALO(c,p[0],p[1],(34-3.4*i)*s,.24*n*(1-i/7))}}
  const p=f(q(u)),y=p[1]+2.5*Math.sin(t*5);HALO(c,p[0],y,62*s,.55*n);HALO(c,p[0],y,23*s,n);
  for(let i=0;i<9;i++){const w=(t*(.7+.4*H2(i,71))+H2(i,72))%1,v=u-.1*w-.02;if(v<=0)continue;const m=f(q(v)),z=(1+1.5*H2(i,73))*(1-w)*n;c.fillStyle='rgba(255,226,160,'+.8*(1-w)+')';c.beginPath();c.arc(m[0]+(H2(i,74)-.5)*26,m[1]+(H2(i,75)-.5)*22+16*w,z,0,TAU);c.fill()}}
/* la lanterne l'avale : la lueur se resserre et entre dans le verre, sans choc. d depuis l'arrivée */
function avale(c,P,d){if(d<0||d>=.6)return;const k=1-ez(cl(d/.3));HALO(c,P[0],P[1],lp(18,52,k),.8*k);for(let i=0;i<14;i++){const w=cl((d-.16*H2(i,81))/.4);if(w>=1)continue;const a=H2(i,82)*TAU+w*2.2,r=(18+30*H2(i,83))*(1-w*w);c.fillStyle='rgba(255,228,164,'+.9*Math.min(1,d/.05)*(1-.5*w)+')';c.beginPath();c.arc(P[0]+Math.cos(a)*r,P[1]+Math.sin(a)*r*.85,1+1.3*H2(i,84),0,TAU);c.fill()}}
/* ce qui le rend vulnérable : trop pleine, sa lanterne lui renvoie la lumière. Elle remonte son bras, le baigne tout entier : ébloui, la garde ouverte, c'est LUI qu'on frappe. Aucune ouverture sur le corps : un homme en pleine lumière, qui ne se couvre plus. P sa lanterne */
function expose(c,G,P,o,t){const fe=o.manque?o.fe:o.hit+.05,a=o.faux?o.op-.42:o.tc+.04,k=ouvertDe(t,a,o.op,fe);if(k<=.02)return;const C=G.poitrine,b=.5+.5*Math.sin(t*8),m=[lp(P[0],C[0],.72),lp(P[1],C[1],.72)];c.save();
  for(const [op,x,y,r,al] of [['overlay',m[0],m[1],118,.8],['overlay',C[0],C[1],84,.85],['screen',C[0],C[1],66+6*b,.38]]){c.globalCompositeOperation=op;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,206,122,'+al*k+')');g.addColorStop(.45,'rgba(255,176,84,'+al*.6*k+')');g.addColorStop(1,'rgba(230,130,50,0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}c.restore();
  /* elle court de la lanterne à sa poitrine, puis s'élève de ses épaules */const H=G.W(G.h1),E=G.W(G.b1.E),S=G.W(G.a1),R=[P,H,E,S,C],u0=S01(t,a,o.op-a);for(let i=0;i<22;i++){const w=(H2(i,111)+t*(1.1+.5*H2(i,112)))%1,q=w*4,j=Math.min(3,q|0),f=q-j;if(w>u0*1.2)continue;const x=lp(R[j][0],R[j+1][0],f)+(H2(i,113)-.5)*13,y=lp(R[j][1],R[j+1][1],f)+(H2(i,114)-.5)*13,z=(.8+1.1*H2(i,115))*k*Math.sin(PI*(.12+.85*w));c.fillStyle=i%3?'rgba(255,216,136,.95)':'rgba(255,250,232,.95)';c.beginPath();c.arc(x,y,z,0,TAU);c.fill()}
  for(let i=0;i<16;i++){const w=(H2(i,116)+t*(.5+.3*H2(i,117)))%1,x=C[0]+(H2(i,118)-.35)*78+Math.sin(w*6+i)*6,y=C[1]+34-w*104,z=(1+1.6*H2(i,119))*k*Math.sin(PI*w);c.fillStyle='rgba(255,212,128,'+.8*k+')';c.beginPath();c.arc(x,y,z,0,TAU);c.fill()}}
/* lumière de la riposte et du coup ; L lanterne du Veilleur, X scène */
function dessOuv(c,t,o,X){const L=X.L,G=X.Gt(o.tc),C=o.cible||G.lant,P0=o.cible||X.G.lant;lueur(c,t,o.to+.1,o.tc,L,C,70);avale(c,P0,t-o.tc);
  const cib=o.cible||null,Q=cib||X.G.lant,kc=chaudDe(t,o);deborde(c,Q,kc*.6,t,cib?1.1:1);expose(c,X.G,Q,o,t);if(o.manque)return;const P=X.Gt(Math.min(t,o.hit)).poitrine;
  if(!o.gros){const a=S01(t,o.ts,o.hit-o.ts),b=S01(t,o.ts+.1,.26);if(a>0&&b<1){const q=arc(L,P,18);LB.fx.ruban(c,v=>q(v)[0],v=>q(v)[1],b,a,1.25,t,RUBO);if(a<1){const p=q(a);LB.fx.etoile(c,p[0],p[1],17,6,t*8,'#fffaf0',.34)}}}
  else{const e=t-o.ts;if(e>0&&e<3){large(c,()=>{FD.charge(c,e,L,o.hit-o.ts);FD.foudre(c,e,o.hit-o.ts,P,!!o.ult,HY+4)})}}
  const d=t-o.hit;if(d>=0&&d<1.4){const k=o.gros?1.7:1;if(d<.34){LB.fx.lames(c,P[0],P[1],6+34*cl(d/.3),(34+92*ez(cl(d/.1)))*k,14,.5,13*(1-d/.34),OR3);LB.fx.etoile(c,P[0],P[1],34*k*(1-d/.34),6,.4,'#fffaf0',.34)}LB.fx.gerbe(c,P[0],P[1],cl(d/.95),Math.round(24*k),150*k,'#ffd58a',11);
    /* la cendre saute de son manteau */CD.bouffee(c,P[0]+26,P[1]+30,d-.02,46*k,40*k,17,{vx:64,dur:1.1,v:.56})}}
/* morceaux d'étoffe arrachés : ils tournent, tombent et restent au sol. d âge, (x, y) départ */
function lambeaux(c,x,y,d,n,seed){if(d<0)return;for(let i=0;i<n;i++){const a=H2(i,seed),b=H2(i,seed+2),vx=30+120*a,vy=-(150+150*b),Ts=lp(.9,1.5,b),u=Math.min(d,Ts),sol=HY-2+b*16,X=x+vx*u*(1-.18*u)+Math.sin(u*6+i)*6,yy=y+vy*u+ (sol-y-vy*Ts)*(u/Ts)*(u/Ts),q=u*(5+4*a)+i,pl=d>=Ts?.28:.35+.65*Math.abs(Math.cos(q*.8)),z=6+9*b;c.save();c.translate(X,yy);c.rotate(d>=Ts?.1*(i%3-1):q*.6);c.scale(1,pl);poly(c,[[-z,-z*.7],[-z*.2,-z],[z*.4,-z*.5],[z,-z*.7],[z*.7,z*.2],[z*.2,z*.9],[-z*.3,z*.4],[-z*.9,z*.6]],T('drap',.2));poly(c,[[-z,-z*.7],[-z*.2,-z],[z*.4,-z*.5],[z,-z*.7],[z*.6,-.1*z],[-z*.8,.1*z]],T('drap',i%3?.5:.36));c.restore()}}
/* les deux grands morceaux de son manteau : où ils tombent, et le vol depuis le coup */
const PANS=[0,{o:[-18,-122],Z:[604,HY+30],D:1.35,q:.2},{o:[58,-64],Z:[668,HY+24],D:2,q:-.3,h:210}],pansAuSol=(c,n,Z)=>{const b=PANS[n];AV.envol(c,AV.Q['pan'+n],b.o,Z||b.Z,Z||b.Z,99,b.D,AV.K,b.q)};
/* instant où chaque blessure arrive dans un plan ; -1 : il l'avait déjà */
const quand=p=>{if(!p.tb){p.tb=[0,1e9,1e9];if(p.bl)for(let t=0;t<p.len;t+=.01){const n=p.bl(t);for(const k of [1,2])if(n>=k&&p.tb[k]>1e8)p.tb[k]=t<.02?-99:t}}return p.tb};
const nBl=(p,t)=>{const b=quand(p);return ez(S01(t,b[1]+.1,.9))+ez(S01(t,b[2]+.1,.9))};
/* ---- Veilleur ---- */
const SAUT=[.27,.36,66],libre={sol:0};
function veilleur(t,p){const v={pose:'idle',k:1,o:{},bl:-1,dome:0,saut:0},B=p.beats||[],o=p.ouv;
  if(p.marche&&t<p.marche){v.pose='walk';v.o.dx=lp(-250,0,t/p.marche);return v}
  for(const b of B){const Tt=b.t;if(b.k==='tap'&&t>Tt-.13&&t<Tt+.36){v.pose='block';v.k=S01(t,Tt-.13,.08);v.bl=t-(Tt-.13);v.ba=1-ez(S01(t,Tt+.16,.2))}
    if(b.k==='saut'){const u=(t-(Tt-SAUT[0]))/(SAUT[0]+SAUT[1]);if(u>0&&u<1){v.saut=SAUT[2]*Math.sin(PI*Math.pow(u,.92));v.o.rot=-.06*Math.sin(TAU*u);v.o.dy=-v.saut}}
    if(b.k==='tenir'&&t>b.from&&t<Tt+.2){v.pose='hold';v.dome=ez(S01(t,b.from,.18))*(1-S01(t,Tt,.2));v.relache=b.rel}
    if(b.k==='tenir'&&b.rel&&t>=Tt&&t<Tt+RV.H+.7){/* lanterne levée tant que la boule tournoie, puis il la lance */const d=t-Tt,s=RV.H-RV.TF;if(d<s-.03){v.pose='raise';v.k=ez(S01(d,0,.22))}else{v.pose='counter';v.k=Math.sin(S01(d,s-.03,.14)*PI/2)*(1-ez(S01(d,RV.H+.25,.45)))}}}
  if(o){/* la riposte part seule : il ne fait aucun geste */
    if(!o.manque){if(!o.gros&&t>o.ts-.06&&t<o.hit+.55){v.pose='counter';v.k=ez(S01(t,o.ts-.06,.14))*(1-ez(S01(t,o.hit+.2,.33)))}
      if(o.gros&&t>o.ts&&t<o.hit+.8){v.pose='raise';v.k=ez(S01(t,o.ts,.25))*(1-ez(S01(t,o.hit+.4,.4)))}}}
  return v}
/* ---- la boule du tenir puis relâcher ---- modèle : la boule lancée du Cerf (planche c3-cerf-tenir-taper, validée par Kevin le 23 déc. 2026).
   Tenue : ce qui tourne autour d'elle passe derrière le Veilleur, petit et sombre, puis devant, plus grand ; rien ne le traverse.
   Relâchée : elle tournoie au-dessus de lui, derrière puis devant, de plus en plus vite, file et crève dans la tête du boss, H s après le relâcher. */
const RV={H:1.14,TF:.36,n:3,Rx:90,Ry:28,y:-262,C:[HX+66,HY-96]};
function tenue(c,t,o,dv){const C=RV.C;if(t>=o.tr)return;CD.VX.charge(c,t,{t0:o.tc,tp:o.tp,tr:o.tr,C,seed:9,mat:'cendre',R:o.R||27,src:o.src,puce:(c,x,y,a,s)=>{const z=Math.sin(a-1.6);if(z>0!==dv)return;const q=.5+.5*z;
  if(!dv){c.save();c.globalAlpha*=.8;CD.flocon(c,x,y,a,s*(1.25+.5*q));c.globalAlpha*=.6*(1-q);c.fillStyle='#121016';c.beginPath();c.ellipse(x,y,s*15*(1.25+.5*q),s*8*(1.25+.5*q),a,0,TAU);c.fill();c.restore();return}
  const d=Math.hypot(x-C[0],(y-C[1])/.8);if(d<96&&d>32)LB.fx.virgule(c,C[0],C[1],d,d*.8,a-2.3,a-1.6,2.2,o.sillage||'rgba(203,199,194,.5)');CD.flocon(c,x,y,a,s*(1.8+.6*q))}})}
/* ---- rassembler la cendre ---- commun aux trois sorts qui ramassent puis lancent. On doit lire, dans l'ordre : elle monte du sol par grosses coulées ; elle fait une masse qui grossit de ce qui arrive ; la masse part d'un bloc vers le Veilleur ; sa garde la vide, coulée après coulée, et c'est sa boule à lui qui grossit.
   o = { t0 première coulée, tj le lancer, tc elle arrive, tp vide, S sources au sol, A(t, X, r) sa place tant qu'il la tient, D où elle bute, R rayon plein } */
function coulee(c,A,B,o){/* une coulée de A à B : la même cendre que les bouffées, en paquets qui se suivent et se serrent ; u0 à u1 la part visible, w épaisseur, p pli */const {u0,u1,w,p:M,t,seed}=o;if(u1-u0<.02||w<1)return;const at=u=>{const v=1-u;return[v*v*A[0]+2*u*v*M[0]+u*u*B[0]+Math.sin(u*7-t*7+seed)*6*Math.sin(PI*u),v*v*A[1]+2*u*v*M[1]+u*u*B[1]+Math.cos(u*6-t*6+seed)*4*Math.sin(PI*u)]},n=Math.max(12,Math.round(Math.hypot(B[0]-A[0],B[1]-A[1])/w*1.15)),L=[],G=[];
  for(let i=0;i<n;i++){const u=((i+H2(i,seed)*.5)/n+t*1.15)%1,b=Math.min(1,(u-u0)*7,(u1-u)*9);if(b<=0)continue;const q=at(u),z=H2(i,seed+1)-.5;L.push([q[0]+z*w*1.1,q[1]+(H2(i,seed+2)-.5)*w*1.1,w*(.62+.6*H2(i,seed+3))*lp(1.2,.66,u)*ez(b)])}
  L.sort((a,b)=>a[1]-b[1]);CD.nuage(c,L,o.v||.5);
  for(let i=0;i<34;i++){const u=(H2(i,seed+4)+t*(1.3+.5*H2(i,seed+5)))%1;if(u<u0||u>u1)continue;const q=at(u);G.push([q[0]+(H2(i,seed+6)-.5)*w*3.6,q[1]+(H2(i,seed+7)-.5)*w*3,1.2+2.2*H2(i,seed+8),i+t*9])}CD.grains(c,G,.8,.85)}
/* la masse : ronde, lourde, elle roule sur elle-même ; mate, le jour en haut à gauche */
function masse(c,t,x,y,r,et,an){if(r<3)return;c.save();c.translate(x,y);if(et){c.rotate(an);c.scale(1+et,1-et*.4);c.rotate(-an)}const tours=dv=>{for(let i=0;i<8;i++){const z=(i+.5)/8*2-1,q=Math.sqrt(1-z*z*.8),b=i*2.1+t*(5.2-Math.abs(z)*1.6),l=1.1+.7*H2(i,91);if((Math.sin(b+l/2)>0)!==dv)continue;LB.fx.virgule(c,0,z*r*.72,r*(1.02+.22*H2(i,92))*q,r*.3*q+3,b,b+l,r*(.1+.1*H2(i,93)),T('cendre',dv?.52+.34*H2(i,94):.16))}};
  tours(false);const F=(k,dx,dy,v)=>{const P=[];for(let i=0;i<12;i++){const a=i/12*TAU,q=r*k*(.94+.1*Math.sin(a*3+t*6)+.07*Math.sin(a*5-t*8));P.push([dx*r+Math.cos(a)*q,dy*r+Math.sin(a)*q])}lisse(c,P,1);c.fillStyle=T('cendre',v);c.fill()};F(.94,.03,.04,.16);
  /* des paquets de cendre qui font le tour : ceux de devant, plus gros et plus clairs */{const B=[];for(let i=0;i<26;i++){const z=(i+.5)/26*2-1,q=Math.sqrt(1-z*z),b=i*2.4+t*3.6,f=Math.sin(b);if(f<-.35)continue;B.push([Math.cos(b)*q*r*.74,z*r*.74,r*(.2+.13*H2(i,90))*(.75+.35*f),f])}B.sort((a,b)=>a[3]-b[3]);CD.nuage(c,B,.58)}
  tours(true);for(let i=0;i<14;i++){const b=i*2.4+t*(4.6+H2(i,95)),z=H2(i,96)*2-1,R=r*(1.06+.28*H2(i,97))*Math.sqrt(1-z*z*.7);if(Math.sin(b)<-.2)continue;CD.flocon(c,Math.cos(b)*R,z*r*.8+Math.sin(b)*r*.2,b+1.4,(.32+.3*H2(i,98))*Math.min(1,r/30))}c.restore()}
const RAM=o=>{const n=o.S.length,arr=(t,i)=>ez(S01(t,o.t0+i*.15+.34,.5)),tl=o.tj-.12,Z={
  r(t){if(t>=o.tp)return 0;const g=o.S.reduce((a,_,i)=>a+arr(t,i),0)/n,k=1-S01(t,o.tc+.12,o.tp-o.tc-.12);return(o.R||50)*Math.sqrt(.05*S01(t,o.t0+.2,.2)+.95*g)*Math.sqrt(k)},
  j:t=>S01(t,tl,o.tc+.02-tl),
  C(t,X){const j=Math.pow(Z.j(t),1.5),s=Math.min(t,tl),a=o.A(s,X,Z.r(s)),D=o.D||[404,322],m=[lp(a[0],D[0],.45),Math.min(a[1],D[1])-26],v=1-j;return[v*v*a[0]+2*j*v*m[0]+j*j*D[0],v*v*a[1]+2*j*v*m[1]+j*j*D[1]]},
  /* les coulées qui montent, derrière lui */
  dos(c,t,X){if(t<o.t0||t>o.tj+.1)return;const C=Z.C(Math.min(t,tl),X);o.S.forEach((s,i)=>{const a=o.t0+i*.15;coulee(c,s,C,{u0:ez(S01(t,a+.42,.5)),u1:ez(S01(t,a,.46)),w:11+4*H2(i,99),p:[lp(s[0],C[0],.12)+(i%2?30:-30),lp(s[1],C[1],.86)],t,seed:i*3+1});CD.bouffee(c,s[0],s[1]+3,t-a,64,30,(i*7+11)|0,{dur:.95,n:12})})},
  /* la masse ; puis la garde du Veilleur la vide */
  mil(c,t,X){const r=Z.r(t);if(t<o.t0||r<2)return;const C=Z.C(t,X),j=Z.j(t),vol=j>0&&j<1;if(vol){const E=[];for(let i=0;i<16;i++){const q=t-.012*i,p=Z.C(Math.max(tl,q),X);E.push([p[0]+(H2(i,101)-.5)*r*1.3,p[1]+(H2(i,102)-.5)*r*1.3,2+4*H2(i,103),i+t*9])}CD.grains(c,E,.8,.85)}
   if(t>o.tc-.04){const k=S01(t,o.tc-.04,.16)*(1-S01(t,o.tp-.16,.16));for(let i=0;i<3;i++){const h=[-74,-6,58][i];coulee(c,C,RV.C,{u0:0,u1:ez(S01(t,o.tc-.04+i*.06,.2)),w:(9-i*1.4)*k,p:[lp(C[0],RV.C[0],.45),lp(C[1],RV.C[1],.5)+h],t:t*1.25,seed:i*5+2})}}
   const Q=Z.C(t-.02,X);masse(c,t,C[0],C[1],r,vol?.24*Math.sin(PI*j):0,Math.atan2(C[1]-Q[1],C[0]-Q[0]))},
  src:X=>(i,h,w)=>{const C=o.D||[404,322];return[C[0]+Math.cos(i*2.4)*34,C[1]+Math.sin(i*2.4)*24]}};return Z};
/* place de la boule x s après le relâcher ; [2] sa taille, [3] sa profondeur (-1 derrière, 1 devant) */
function placeRV(x,G){const s=RV.H-RV.TF,/* elle monte d'abord à côté de lui, sans passer devant lui ni devant sa lanterne, puis tourne */tour=x=>{const q=cl((x-.08)/(s-.08)),a=RV.n*PI*(.36*q+.64*q*q),e=1-(1-cl(x/.24))**2,z=Math.sin(a)*e;return[lp(RV.C[0],HX+6+Math.cos(a)*RV.Rx,ez(cl(x/.16))),lp(RV.C[1],HY+RV.y+Math.sin(a)*RV.Ry,e),1+.24*z,z]};
  if(x<=s)return tour(x);const v=cl((x-s)/RV.TF),k=.3*v+.7*Math.pow(v,2.4),S=tour(s),M=[S[0]+40,Math.min(S[1],G[1])-74],w=1-k;return[w*w*S[0]+2*w*k*M[0]+k*k*G[0],w*w*S[1]+2*w*k*M[1]+k*k*G[1],lp(S[2],1.08,v),1]}
/* le point visé sur le heaume du géant */const visage=p=>[p[0]-6,p[1]+30];
const eclatsRV=Array.from({length:26},(_,i)=>[H2(i,31),H2(i,32),H2(i,33),H2(i,34)]);
function renvoi(c,t,tr,G,dv,R){const x=t-tr;if(x<0)return;R=R||27;const H=RV.H;
  if(x<H){const P=placeRV(x,G),av=P[3]>=0;if(av!==dv)return;const Q=placeRV(Math.max(0,x-.02),G),vit=Math.hypot(P[0]-Q[0],P[1]-Q[1])/.02,file=cl((x-(H-RV.TF))/RV.TF),an=Math.atan2(P[1]-Q[1],P[0]-Q[0]),r=R*P[2]*(1+.1*Math.sin(PI*cl(x/.24)));
    /* sillage : la cendre arrachée à la boule, sur le chemin qu'elle vient de prendre */
    if(vit>140&&x>.05)eclatsRV.forEach((e,i)=>{const lag=.015+.13*(i+e[0])/26,y=x-lag;if(y<0||i>17)return;const p=placeRV(y,G);if((p[3]>=0)!==dv)return;c.save();c.globalAlpha*=Math.min(1,vit/800)*(1-lag/.16);CD.flocon(c,p[0]+(e[1]-.5)*46*(.4+lag*6),p[1]+(e[2]-.5)*46*(.4+lag*6),x*9+i,(.75-lag*3)*P[2]);c.restore()});
    if(file>0)LB.fx.ruban(c,v=>placeRV(H-RV.TF+v*RV.TF,G)[0],v=>placeRV(H-RV.TF+v*RV.TF,G)[1],Math.max(0,file-.4),file,1.1,t,RUBO);
    c.save();c.translate(P[0],P[1]);c.rotate(an);c.scale(1+.36*file,1-.17*file);c.rotate(-an);CD.VX.noyau(c,'cendre',0,0,r,{seed:9,time:t+x*3});
    const tr2=t*3+x*4;for(let i=0;i<12;i++){const a=i*2.4+tr2,d=r*.94*Math.sqrt((i+.5)/12);CD.flocon(c,Math.cos(a)*d,Math.sin(a)*d,a+1.2,(.34+.2*eclatsRV[i][0])*P[2]*1.5)}CD.VX.noyauDessus(c,'cendre',0,0,r,.7,9);
    if(P[3]<0){c.fillStyle='rgba(16,14,20,'+.5*-P[3]+')';c.beginPath();c.arc(0,0,r*1.12,0,TAU);c.fill()}c.restore();
    if(x<.4)LB.fx.gerbe(c,RV.C[0],RV.C[1],x/.4,12,64,'#ffd58a',3);return}
  if(!dv)return;const d=x-H;/* le coup : elle crève sur sa tête, la cendre passe derrière lui et retombe */
  if(d<.34){LB.fx.lames(c,G[0]-6,G[1],8+40*cl(d/.3),40+96*ez(cl(d/.1)),14,.5,12*(1-d/.34),[T('cendre',.7),T('argent',.9),'#fffaf0']);LB.fx.etoile(c,G[0]-6,G[1],36*(1-d/.34),6,.4,'#fffaf0',.34)}
  if(d<1.6)eclatsRV.forEach((e,i)=>{const a=-.5+(e[0]-.5)*3.4,v=210+330*e[1],f=1-Math.exp(-d*3.4),al=1-cl((d-.9-e[2]*.4)/.35);if(al<=0)return;c.save();c.globalAlpha*=al;CD.flocon(c,G[0]+Math.cos(a)*v*f*.62+Math.sin(d*5+i)*10*d,Math.min(HY+6+e[2]*20,G[1]+Math.sin(a)*v*f*.55+330*d*d*(.35+.5*e[3])),i+d*(4+e[3]*7)*(i%2?1:-1),.45+.5*e[0]);c.restore()});
  CD.bouffee(c,G[0]+8,G[1]+34,d,72,66,71,{vx:70,dur:1.25,v:.66,n:18})}
function dessVeilleur(c,t,p,X){for(const b of p.beats||[])if(b.k==='saut'){/* il retombe : la cendre saute sous ses pieds */CD.bouffee(c,HX+4,HY+4,t-b.t-SAUT[1],58,16,(b.t*13|0)%70,{dur:.75,n:10})}const v=veilleur(t,p);const dx=v.o.dx||0;c.fillStyle='rgba(5,5,9,'+(.42-.2*v.saut/70)+')';c.beginPath();c.ellipse(HX+dx,HY+1,42-12*v.saut/70,5,0,0,TAU);c.fill();
  const w=LB.drawWatcher(c,HX,HY,v.pose,t,Object.assign({id:'p1',lanternCol:'#ffe066',k:v.k},v.o));if(w&&w.lx!=null)X.L=[w.lx,w.ly];
  if(v.bl>0){c.save();c.globalAlpha*=v.ba;LB.drawBlock(c,HX,HY,v.bl,.9);c.restore()}if(v.dome>0&&!v.relache){c.save();c.globalAlpha*=v.dome;LB.drawBlock(c,HX,HY,.07,1e3);c.restore()}return v}
/* le dormeur, cuit : il respire par la forme. Deux recettes : entier (bras lointain sous la dune), ou en trois couches pour que son bras vive depuis SON épaule, sous l'épaulière.
   B pose du bras : hx, hy poignet ; am main ; s côté du coude ; sx, sy épaule qui roule ; f poing ; e doigts ; av 1 quand l'avant-bras passe devant la dune */
const EP=[746,318],LB1=104,LB2=118;
const bras3=(B,t)=>{const S=[EP[0]+(B.sx||0),EP[1]+(B.sy||0)],H=[B.hx,B.hy+Math.sin(t*1.2-.5)*2],dx=H[0]-S[0],dy=H[1]-S[1],d=Math.min(LB1+LB2-1,Math.hypot(dx,dy)),l=Math.hypot(dx,dy)||1,u=[dx/l,dy/l],k=(LB1*LB1-LB2*LB2+d*d)/(2*d),h=Math.sqrt(Math.max(0,LB1*LB1-k*k))*B.s;return{S,H:[S[0]+u[0]*d,S[1]+u[1]*d],E:[S[0]+u[0]*k-u[1]*h,S[1]+u[1]*k+u[0]*h]}};
const avantBrasGeant=(c,B,t)=>{const {S,E,H}=bras3(B,t),A=Math.atan2(H[1]-E[1],H[0]-E[0]);
  DZ.mainLibre(c,H[0]+Math.cos(A)*8,H[1]+Math.sin(A)*8,B.am,-1,.54,{f:B.f,e:B.e,t});DZ.poignet(c,H[0],H[1],Math.atan2(Math.sin(A)+Math.sin(B.am),Math.cos(A)+Math.cos(B.am)),.5);DZ.avantBras(c,S,E,H,.48,0,0,1);
  /* un bout de chaîne pend encore au bracelet */const w=Math.sin(t*1.7)*5,q=[lp(E[0],H[0],.74)+6,lp(E[1],H[1],.74)+22];K5.chaine(c,[q,[q[0]+1,q[1]+18],[q[0]+w*.5,q[1]+36],[q[0]+w,q[1]+54]],8,5,.46)};
const BAS={hx:690,hy:480,am:4.51,s:-1,sx:0,sy:0,f:.6,e:.3,av:0},DOR={};
const dormeur=(c,t,oe,B)=>{const X=S1.GP[0]+18,Y=S1.GP[1]+146,cuit=(n,f)=>DOR[n]||(DOR[n]=LB.cacheLayer(660,400,x=>{x.translate(-480,8);x.beginPath();x.rect(480,-8,660,400);x.clip();f(x)},{k:2})),D=(x,tri,oeil)=>DZ.draw(x,X,Y,3.4,{s:.86,dort:1,oeil,tri}),pose=L=>c.drawImage(L,480,-8,660,400),
    tout=oeil=>cuit('t'+oeil,x=>{D(x,1,oeil);const b=bras3(BAS,0);DZ.hautBras(x,b.S,b.E,.44,1);D(x,2,oeil);D(x,3,oeil)}),yeux=f=>{pose(f(0));if(oe>.01){c.save();c.globalAlpha*=oe;pose(f(1));c.restore()}};
  const b=Math.sin(t*.71);c.save();c.translate(X,392);c.rotate(.0035*Math.sin(t*.5));c.scale(1+.003*b,1+.011*b);c.translate(-X,-392);
  if(!B)yeux(tout);
  else{const G=bras3(B,t);pose(cuit('a',x=>D(x,1,0)));c.save();c.beginPath();c.rect(300,-60,860,484);c.clip();DZ.hautBras(c,G.S,G.E,.44,1);c.restore();
    /* l'épaulière coiffe le bras et roule avec lui */c.save();c.translate(EP[0]+(B.sx||0),EP[1]+(B.sy||0));c.rotate((B.sx||0)*.006);c.translate(-EP[0],-EP[1]);pose(cuit('e',x=>D(x,2,0)));c.restore();yeux(o=>cuit('h'+o,x=>D(x,3,o)));if(!(B.av>0)){/* enfoui : jamais plus bas que le pied de la dune, qui le couvre */c.save();c.beginPath();c.rect(300,-60,860,484);c.clip();avantBrasGeant(c,B,t);c.restore()}}c.restore()};
/* secousse d'écran : S = [[instant, force]] */
const secoue=(t,S)=>{let x=0,y=0;for(const [a,k] of S||[]){const d=t-a;if(d<0||d>.5)continue;const f=k*Math.pow(1-d/.5,2);x+=Math.sin(d*70)*f;y+=Math.cos(d*83)*f*.6}return[x,y]};
function rendre(c,p,t,amb){if(!p.f){const f=marcheur(piste(p.K,base0()),p.len);p.f=p.bl?s=>AV.voute(f(s),nBl(p,s)):f;p.pasA=f.pas}const P=p.f(t),Pv=p.f(t-.04),v=(P.x-Pv.x)/.04,G=AV.geo(P),Gv=AV.geo(Pv),X={t,P,G,L:[HX+48,HY-142],Gt:s=>AV.geo(p.f(s)),bout:s=>AV.geo(p.f(s)).crosse,p};
  let vent=P.vent||0;vent+=(cl(-v/420)*70-cl(v/420)*26)*(1-.6*(P.cw||0));const [sx,sy]=secoue(t,p.sec),o=p.ouv,oe=o?cloche(t,o.to+.35,o.tc,o.tc+1.6):0;
  c.save();c.translate(sx,sy);const D=Object.assign({oeil:oe},p.decor?p.decor(t):{});if(!D.geant)D.geant=c=>dormeur(c,amb,Math.max(D.oeil||0,.62*DZ.tic(amb*.62,9,3,2.6)),p.BG?p.BG(t):null);S1.arriere(c,amb,1,D);
  if(p.nuit){const n=p.nuit(t);if(n>0){c.fillStyle='rgba(6,7,14,'+n+')';c.fillRect(-190,-20,1340,600)}}
  if(p.bl)[1,2].forEach(n=>{if(t-quand(p)[n]>=PANS[n].D)pansAuSol(c,n)});if(!p.sansA)traces(c,t,p.pasA);traces(c,t,pasV(p));if(p.sol)p.sol(c,t,X);if(p.dos)p.dos(c,t,X);
  /* la lanterne du Veilleur éclaire : place connue avant le dessin des sorts */
  if(!p.sansA)AV.draw(c,Object.assign({},P,{vent,bl:p.bl?p.bl(t):0,ch:o&&!o.cible?chaudDe(t,o):0}),amb,{v,bal:cl(Math.abs(G.h1[0]*0+(G.lant[0]-Gv.lant[0])/.04)/700)*Math.sign(G.lant[0]-Gv.lant[0])*.7});
  if(!p.sansA)piedsA(c,P);
  if(p.mil)p.mil(c,t,X);if(p.sansV!==1)dessVeilleur(c,t,p,X);
  for(const b of p.beats||[])if(b.k==='tap'&&!b.muet){const z=b.p||(b.baton?X.bout(b.t):GARDE);CD.choc(c,z[0],z[1],t-b.t,b.f||1,b.t|0)}
  if(p.dev)p.dev(c,t,X);if(o)dessOuv(c,t,o,X);/* ce que le coup arrache vole par-dessus tout, puis se pose */if(p.bl)[1,2].forEach(n=>{const b=PANS[n],h=quand(p)[n],d=t-h;if(d<0||d>=b.D+1.5)return;const g=X.Gt(h).W(X.Gt(h).U(b.o));if(d<b.D)AV.envol(c,AV.Q['pan'+n],b.o,g,b.Z,d,b.D,AV.K,b.q,b.h);lambeaux(c,g[0],g[1],d<b.D+1.4?d:-1,n+2,40+n);CD.bouffee(c,b.Z[0],b.Z[1]-4,d-b.D*.95,46,16,60+n,{dur:.9,n:9})});S1.avant(c,amb);if(p.fin)p.fin(c,t,X);c.restore()}
