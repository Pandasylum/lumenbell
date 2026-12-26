/* ================= Le jeu de la planche : horloge, gestes du Veilleur, pistes de pose, ouvertures =================
   Un plan = { K : clés de pose de L'Argenté, beats : gestes du joueur à leur instant d'impact, ouv : ouverture, sol / dos / mil / dev : dessins de fond en avant }. Tout est fonction du temps. */
const {T,TAU,cl,lp,rn,poly,brise,lisse,ligne}=K5,{ez,H2,jour}=CD,PI=Math.PI,HX=185,HY=452,GX=505,GA=456,GARDE=[269,376];
const S01=(t,a,d)=>cl((t-a)/d),cloche=(t,a,m,b)=>t<a||t>b?0:t<m?ez((t-a)/(m-a)):1-ez((t-m)/(b-m));
/* piste : clés [t, {champs}, allure] ; un champ absent garde sa valeur. allure : 'in' part doucement et frappe, 'out' part vite et se pose */
function piste(K,base){K=K.filter(k=>present(k[0]));const F=[];let P=Object.assign({},base||{});for(const [t,o,e] of K){const Q=P;P=Object.assign({},P,o);/* un angle prend toujours le chemin le plus court, sauf champ nommé dans brut */for(const n of ['ba','la','st'])if(o&&typeof o[n]==='number'&&typeof Q[n]==='number'&&o.brut!==n)P[n]=Q[n]+Math.atan2(Math.sin(o[n]-Q[n]),Math.cos(o[n]-Q[n]));F.push([t,P,e])}/* sans allure nommée, la pose traverse la clé sans s'arrêter (Hermite monotone) : le geste coule, et ne dépasse jamais une clé */
  const n=F.length,M=F.map((f,i)=>{const m={};if(i&&i<n-1&&!f[2]&&!F[i+1][2]){const a=F[i-1],z=F[i+1],h0=f[0]-a[0],h1=z[0]-f[0];for(const k in f[1]){const d0=(f[1][k]-a[1][k])/h0,d1=(z[1][k]-f[1][k])/h1;if(d0*d1>0)m[k]=(h0+h1)*3/((2*h1+h0)/d0+(h1+2*h0)/d1)}}return m});
  /* seul(t, n) : un champ de la pose, sans calculer les autres */
  const seul=(t,c)=>{if(t<=F[0][0])return F[0][1][c];for(let i=0;i<n-1;i++){const [b,Z,e]=F[i+1];if(t<b){const a=F[i][0],h=b-a,u=(t-a)/h,q=F[i][1][c],w=Z[c];if(typeof w!=='number'||typeof q!=='number')return w;const k=e==='in'?u*u*u:e==='vif'?u*u:e==='out'?1-(1-u)*(1-u)*(1-u):e==='lin'?u:-1;return k>=0?lp(q,w,k):q+(w-q)*u*u*(3-2*u)+h*u*(1-u)*((M[i][c]||0)*(1-u)-(M[i+1][c]||0)*u)}}return F[n-1][1][c]};
  return Object.assign(t=>{if(t<=F[0][0])return F[0][1];for(let i=0;i<n-1;i++){const [a,A]=F[i],[b,Z,e]=F[i+1];if(t<b){const h=b-a,u=(t-a)/h,R={},k=e==='in'?u*u*u:e==='vif'?u*u:e==='out'?1-(1-u)*(1-u)*(1-u):e==='lin'?u:-1;for(const n in Z){const q=A[n],w=Z[n];if(typeof w!=='number'||typeof q!=='number')R[n]=w;else if(k>=0)R[n]=lp(q,w,k);else{const v=u*u*(3-2*u);R[n]=q+(w-q)*v+h*u*(1-u)*((M[i][n]||0)*(1-u)-(M[i+1][n]||0)*u)}}return R}}return F[n-1][1]},{seul})}
/* la marche : chaque pied reste où il est posé ; il ne repart que si le corps l'a trop quitté, l'autre portant le poids. f piste de pose, len durée -> piste avec les pieds, le bassin qui descend quand l'écart l'exige, le buste et le bâton.
   En marche (w 1), ce n'est plus la garde qui glisse : le buste part devant les hanches, les pieds se croisent sous lui, le talon d'arrière se décolle, le bâton se plante avec le pied lointain et reste planté pendant que le corps le dépasse. */
const MR={v0:38,v1:95,pas:.24,pasMax:36,vol:.36,rot:.15,rotV:.07,recul:.1,tete:.05,bras:.0014,tour:.022,roule:.5,canne:.15,leve:9};
function marcheur(f,len){const K=AV.K,DT=1/120,N=Math.ceil((len+.5)/DT),L=[],PS=[],un=f.seul||((t,c)=>f(t)[c]),FK=[],fk=j=>FK[j]||(FK[j]=f(j*DT)),ss=u=>{u=cl(u);return u*u*(3-2*u)},
  /* part de marche, lissée sur un dixième de seconde : ni le saut ni l'arrêt ne la coupent net */
  NW=Math.ceil((len+1)*60)+30,BR=Array.from({length:NW},(_,i)=>{const t=i/60-.25,v=(un(t+.22,'x')-un(t-.22,'x'))/.44;return{v,w:ss((Math.abs(v)-MR.v0)/(MR.v1-MR.v0))*(1-cl((un(t,'saut')||0)/6)),s:ss(un(t,'sol')*1.6-.4)}}),
  LI=BR.map((o,i)=>{let w=0,n=0;for(let k=-4;k<=4;k++){const q=BR[Math.max(0,Math.min(NW-1,i+k))],p=5-Math.abs(k);w+=q.w*p;n+=p}return{v:o.v,w:w/n*o.s}}),
  al=t=>{const x=Math.max(0,Math.min(NW-1.001,(t+.25)*60)),i=x|0,u=x-i,a=LI[i],b=LI[i+1];return{v:lp(a.v,b.v,u),w:lp(a.w,b.w,u)}},
  corps=(P,A)=>{const w=A.w,av=A.v<0?1:0,q=Math.min(1,Math.abs(A.v)/260);return w<=0?P:Object.assign({},P,{rot:P.rot+w*(av?MR.rot+MR.rotV*q:MR.recul),tx:P.tx+w*MR.tete})},
  vise=(P,i,A)=>P.x+(AV.ECART(P)[i]*(1-.88*A.w)+(A.v<0?5:0)*A.w)*K;
  let P=f(0),A=al(0),vol=0;const S=[0,1].map(i=>({x:vise(P,i,A),v:null})),C={x:AV.geo(P).talon[0],v:null};
  /* la marche se calcule pas à pas, jusqu'où on la lit : pousse(n) avance de n pas d'avance, un temps calme suffit à la finir */
  let ici=0;const jusqua=K1=>{for(K1=Math.min(N,K1);ici<=K1;ici++){const k=ici,t=k*DT;P=fk(k);A=al(t);const w=A.w,air=(P.saut||0)>1.5,R=[];let part=null;
    if(air){vol=1;S.forEach((s,i)=>{const z=vise(P,i,A);s.x+=(z-s.x)*.16;s.v=null})}
    else{if(vol){/* il retombe d'un saut : les deux pieds */vol=0;S.forEach((s,i)=>PS.push({t,x:s.x,y:SOLY(i),k:1.15}))}S.forEach((s,i)=>{if(s.v&&t>=s.v.t+s.v.d){s.x=s.v.z;if(Math.abs(s.v.z-s.v.a)>9)PS.push({t:s.v.t+s.v.d,x:s.x,y:SOLY(i),s:s.v.z<s.v.a?-1:-1});s.v=null}});
      const A1=al(t+.1),e=S.map((s,i)=>s.v?0:Math.abs(vise(fk(k+12),i,A1)-s.x)),i=e[0]>e[1]?0:1,o=S[1-i],lib=!o.v||(t-o.v.t)/o.v.d>lp(.62,.93,w),pas=Math.min(MR.pasMax,Math.abs(A.v)*MR.pas);
      if(!S[i].v&&lib&&e[i]>lp(o.v?26:11,pas*.8,w)){const d=lp(Math.max(.13,.34-e[i]*.0026),MR.vol-.12*cl(Math.abs(A.v)/300-.3),w),F=f(t+d+.05),z=vise(F,i,al(t+d+.05)),v=(F.x-f(t+d-.05).x)/.1,av=lp(Math.max(-16,Math.min(16,v*.1)),Math.max(-MR.pasMax,Math.min(MR.pasMax,v*MR.pas)),w);S[i].v={t,d,a:S[i].x,z:z+av,w};if(i===0)part=d}}
    /* le bâton : planté tant que le corps passe, il repart avec le pied lointain */
    {const nat=(s)=>AV.geo(corps(f(s),al(s))).talon[0];if(C.v&&t>=C.v.t+C.v.d){C.x=C.v.z;C.v=null}
      if(w<.02){C.x=AV.geo(corps(P,A)).talon[0];C.v=null}else if(!C.v&&(part||Math.abs(nat(t)-C.x)>70)){const d=part||.3;C.v={t,d,a:C.x,z:nat(t+d)+Math.max(-34,Math.min(34,al(t+d).v*MR.canne))}}}FK[k]=0;
    S.forEach((s,i)=>{/* talon d'arrière qui se décolle, pointe au sol */const der=x=>cl(((A.v<0?x-P.x:P.x-x)/K-12)/34)*w*(A.v<0?1:-.5);
      if(s.v){const u=cl((t-s.v.t)/s.v.d),q0=s.v.z-s.v.a,q=u*u*(3-2*u),n=s.v.w;if(s.v.k==null)s.v.k=der(s.v.a);const k0=s.v.k*(1-ss(u/.45));
        R[i]={x:s.v.a+q0*q,h:Math.sin(PI*Math.pow(u,.85))*Math.min(13,3+Math.abs(q0)*lp(.16,.1,n))+Math.abs(k0)*8,r:-Math.sin(TAU*u)*(u<.5?.42:.24)*lp(1,.7,n)*Math.min(1,Math.abs(q0)/40)*(q0>0?-.7:1)-k0*MR.roule}}
      else{const k0=der(s.x);R[i]={x:s.x,h:Math.abs(k0)*8,r:-k0*MR.roule}}});
    const u=C.v?cl((t-C.v.t)/C.v.d):0;R.c=C.v?C.v.a+(C.v.z-C.v.a)*ss(u):C.x;R.l=C.v?Math.sin(PI*u)*MR.leve*Math.min(1,Math.abs(C.v.z-C.v.a)/30):0;L.push(R)}};
  const bas=(P,R)=>{const e=[-13,15];let m=0;R.forEach((q,i)=>{const d=(q.x-P.x)/K-e[i];m=Math.max(m,72-Math.sqrt(Math.max(1600,72*72-d*d))-q.h*.5)});return m};
  return Object.assign(t=>{const A=al(t),P=corps(f(t),A),z=f(t-.07),k=Math.max(0,Math.min(N-1.001,t/DT)),i=k|0,u=k-i;if(ici<i+2)jusqua(i+1);const a0=L[i],b0=L[i+1],R=[0,1].map(j=>{const a=a0[j],b=b0[j];return{x:lp(a.x,b.x,u),h:lp(a.h,b.h,u),r:lp(a.r,b.r,u)}}),m=P.saut>1.5?0:bas(P,R),w=A.w,/* écart des pieds : le buste et la lanterne répondent aux jambes */e=w*Math.max(-60,Math.min(60,(R[0].x-R[1].x)/K));
    /* le bassin descend avec l'écart, la lanterne et la tête suivent le corps avec un léger retard */
    return Object.assign({},P,{pieds:R,dy:P.dy+ (m>P.dy?m-P.dy:0),la:z.la-e*MR.bras,lr:z.lr,tx:z.tx+(P.tx-f(t).tx)+(z.rot-f(t).rot)*.35,rot:P.rot+.008*Math.sin(t*1.3)-MR.tour*e/60,cw:w,cx:lp(a0.c,b0.c,u),cl:lp(a0.l,b0.l,u)})},{pas:PS,pousse(n){jusqua(ici+n-1);return ici>N}})}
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
/* apres : ce que le coup lui fait, quand ce n'est pas la chute commune */
/* av : le temps que la lumière arrêtée fasse céder la garde ou la plaque */
const ouvV=(to,o)=>ouv(to,Object.assign({av:.34,g:'poids'},o));
const clesOuv=(o,fin)=>{const g={...GARDES[o.g||'poids'],...o.gp},gx=o.gx||602;const K=[[o.to+.12,{}],[o.to+.42,{...PO.garde,x:528,tx:-.16,rot:.06,ec:8,saut:0}],[o.to+.68,{...PO.capte,x:lp(528,gx-4,.52),rot:-.06,saut:30,vent:-16}],[o.tc,{...PO.capte,x:gx-4,saut:0,vent:-6}],/* il l'attend, il ne recule pas */[o.tc+.1,{...PO.capte,x:gx-2,rot:-.03,la:3.66,lr:84}],...(o.cede?/* il fait semblant : il ploie comme s'il cédait, mais aucune lumière ne le baigne ; il se redresse, et c'est là qu'elle déborde */[[o.faux,{...g,x:gx,saut:0,vent:0}],[o.faux+.42,{...g,x:gx,rot:g.rot+.04,dy:g.dy+2,saut:0,vent:0}],[o.op-.5,{...PO.capte,x:gx-6,rot:-.1,la:3.9,lr:84,saut:0}],[o.op-.28,{...PO.capte,x:gx-4,rot:-.04,la:3.7,lr:86}]]:o.tard?/* il tient bon : la lanterne tire son bras vers le bas, il la remonte, elle retombe */[[o.tc+.45,{...PO.capte,x:gx,rot:.12,dy:9,la:3.2,lr:86}],[o.tc+.75,{...PO.capte,x:gx-3,rot:-.06,dy:4,la:3.8,lr:84}],[o.op-.2,{...PO.capte,x:gx,rot:.1,dy:9,la:3.3,lr:86}]]:o.faux?[[o.tc+.32,{...PO.ferme,x:gx,saut:0,vent:0}],[o.op-.62,{...PO.ferme,x:gx+2,rot:.32,dy:18}],[o.op-.4,{...PO.ferme,x:gx+4,rot:.38,dy:22}]]:[]),[o.op-.03,{...g,x:gx,saut:0,vent:0}],[o.manque?o.ts+.45:o.hit,{...g,x:gx,rot:g.rot+.05,dy:g.dy+3,saut:0,vent:0}]];
  if(o.manque)K.push([o.ts+1.05,{...PO.garde,x:575,la:3.6,lr:62}],[o.ts+1.9,{...PO.garde,x:GX}]);
  else K.push(...(o.apres?o.apres.map(k=>[o.hit+k[0],...k.slice(1)]):[[o.hit+.1,{...PO.touche,x:628,vent:-30},'out'],[o.hit+.5,{...PO.touche,x:640,rot:-.34,vent:-6}],[o.hit+(o.gros?1.25:.95),{...PO.plie,x:634,vent:0}]]),...(fin||[[o.hit+(o.gros?2.3:1.35),{...PO.plie,x:630}],[o.hit+(o.gros?3.3:2.2),{...PO.garde,x:o.gros?560:GX}]]));return K};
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
  else if(!contre5(c,t,o,X,P,'devant')){const e=t-o.ts;if(e>0&&e<3){large(c,()=>{FD.charge(c,e,L,o.hit-o.ts);FD.foudre(c,e,o.hit-o.ts,P,!!o.ult,HY+4)});dansEclair(c,t,o,P,X.corps)}}
  const d=t-o.hit;if(d>=0&&d<1.4){const k=o.gros?1.7:1;touche5(c,P,d,k);LB.fx.gerbe(c,P[0],P[1],cl(d/.95),Math.round(24*k),150*k,'#ffd58a',11);
    /* la cendre saute de son manteau */CD.bouffee(c,P[0]+34,P[1]+34,d-.06,32*k,24*k,17,{vx:80,dur:.8,v:.56,n:9})}}
/* morceaux d'étoffe arrachés : ils tournent, tombent et restent au sol. d âge, (x, y) départ */
function lambeaux(c,x,y,d,n,seed,m,k){m=m||'drap';k=k||1;if(d<0)return;for(let i=0;i<n;i++){const a=H2(i,seed),b=H2(i,seed+2),vx=(30+120*a)*(k>1?i%2?-.7:.8:1),vy=-(150+150*b)/k,Ts=lp(.9,1.5,b),u=Math.min(d,Ts),sol=HY-2+b*16,X=x+vx*u*(1-.18*u)+Math.sin(u*6+i)*6,yy=y+vy*u+ (sol-y-vy*Ts)*(u/Ts)*(u/Ts),q=u*(5+4*a)+i,pl=d>=Ts?.28:.35+.65*Math.abs(Math.cos(q*.8)),z=(6+9*b)*k;c.save();c.translate(X,yy);c.rotate(d>=Ts?.1*(i%3-1):q*.6);c.scale(1,pl);poly(c,[[-z,-z*.7],[-z*.2,-z],[z*.4,-z*.5],[z,-z*.7],[z*.7,z*.2],[z*.2,z*.9],[-z*.3,z*.4],[-z*.9,z*.6]],T(m,.2));poly(c,[[-z,-z*.7],[-z*.2,-z],[z*.4,-z*.5],[z,-z*.7],[z*.6,-.1*z],[-z*.8,.1*z]],T(m,i%3?.5:.36));c.restore()}}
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
    if(b.k==='saut'){const s=LB.saut(t-Tt+SAUT[0],SAUT[0]+SAUT[1],SAUT[2]);if(s){v.o.saut=s;v.saut=s.y}}
    if(b.k==='tenir'&&t>b.from&&t<Tt+.2){v.pose='hold';v.dome=ez(S01(t,b.from,.18))*(1-S01(t,Tt,.2));v.relache=b.rel}
    if(b.k==='tenir'&&b.rel&&t>=Tt&&t<Tt+RV.H+.7){/* lanterne levée tant que la boule tournoie, puis il la lance */const d=t-Tt,s=RV.H-RV.TF;if(d<s-.03){v.pose='raise';v.k=ez(S01(d,0,.22))}else{v.pose='counter';v.k=Math.sin(S01(d,s-.03,.14)*PI/2)*(1-ez(S01(d,RV.H+.25,.45)))}}}
  if(o){/* la riposte part seule : il ne fait aucun geste */
    if(!o.manque){if(!o.gros&&t>o.ts-.06&&t<o.hit+.55){v.pose='counter';v.k=ez(S01(t,o.ts-.06,.14))*(1-ez(S01(t,o.hit+.2,.33)))}
      if(o.gros&&t>o.ts&&t<o.hit+.8){v.pose='raise';v.k=ez(S01(t,o.ts,.25))*(1-ez(S01(t,o.hit+.4,.4)))}}}
  return v}
/* ---- cracher sur le dôme ---- commun aux quatre sorts à tenir puis relâcher (Kevin, 24 déc. 2026 : « juste au moment où il crache sur le Veilleur, ça éclabousse sur le côté, comme de l'eau sur un rocher : ça favorise l'envie d'appuyer pour charger »).
   On lit, dans l'ordre : le jet part et frappe le dôme ; il éclate, gicle des deux côtés, coule tout autour de lui ; la garde rappelle ce qui coule dans la boule, née au point du choc, et la nappe recule à mesure qu'elle grossit.
   o = { tl le jet part, tc il touche, tf la source est vide, tp boule pleine, v ton de la cendre, w demi-épaisseur du jet } ; at(t) d'où il part */
/* le vrai dôme du joueur, en combat (20-combat.js) : k levé 0 à 1, tombe la boule qui retombe 0 à 1, perdu la boule n'est plus. Dans une scène, toujours levé */
/* k le dôme ; tombe 0 à 1 : le dôme vient de céder, ce qu'il retenait tombe sur le Veilleur ; choc : secondes depuis que cela l'a touché */
const TENU5={k:1,tombe:0,perdu:0,choc:null,sous:null,voile:.36},CORPS5=[HX+8,HY-66],
  /* une masse de cendre que le dôme n'arrête pas l'engloutit sans le faire disparaître : elle passe d'abord entière derrière lui (sous5 la garde, 23-image.js la pose juste avant lui),
     puis devant lui en voile (voile5 : sa force). On le voit dedans, et le dôme qui éclate aussi. Dôme levé, rien ne change */
  sous5=f=>{if(TENU5.k<1)TENU5.sous=f},voile5=()=>lp(TENU5.voile,1,TENU5.k),
  /* ce qui tenait au dôme se referme sur lui */referme=c=>{const s=1-.72*Math.pow(TENU5.tombe,1.6);c.translate(CORPS5[0],CORPS5[1]);c.scale(s,s);c.translate(-CORPS5[0],-CORPS5[1])},rateB=b=>!!b&&b.res==='rate',
  /* le coup que rien n'a arrêté va jusqu'à lui : k 0 à 1, le temps qu'il passe. passe5 : la chaîne ; fente5 : le corps et son bâton */
  outre=(b,t)=>{const e=rateB(b)?t-b.t:-1;return e<=0||e>.7?0:ez(cl(e/.09))*(1-ez(S01(e,.18,.5)))},
  passe5=(P,b,t)=>{const k=outre(b,t);if(k>0)P.forEach((q,i)=>{const w=k*ez(i/(P.length-1));q[0]-=62*w;q[1]+=10*w});return P},
  fente5=(p,P,t)=>{for(const b of p.beats||[]){const k=b.k==='tap'&&b.baton?outre(b,t):0;if(k>0)return Object.assign({},P,{x:P.x-44*k,rot:P.rot+.07*k,dy:P.dy+7*k})}return P};
const DOM={r:LB.DOME_FX.r+2,a:-.6},surD=(a,r)=>[HX+Math.cos(a)*r,HY+Math.sin(a)*r],COGNE=surD(DOM.a,DOM.r);
/* une coulée de cendre lancée : P = [x, y, nx, ny, dedans, dehors]. De la poudre qui file : une masse sans étages, plus claire du côté du jour, un bord défait, des rouleaux couchés dans le sens de la course. fuite : vitesse (px/s) ; nf : filets */
const dent=q=>{q-=Math.floor(q);return q<.72?Math.pow(q/.72,1.5):1-ez((q-.72)/.28)};
function bandeC(c,P,t,v,fuite,nf,ra){const n=P.length-1;if(n<2)return;ra=ra==null?1:ra;const L=[0];for(let i=1;i<=n;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const tot=L[n],at=l=>{let i=1;while(i<n&&L[i]<l)i++;const f=cl((l-L[i-1])/((L[i]-L[i-1])||1));return P[i].map((x,j)=>lp(P[i-1][j],x,f))},m=Math.max(4,Math.min(40,Math.round(tot/9))),bord=(l,h)=>.72+ra*(.34*dent((l-t*fuite)/71+h)+.07*Math.sin((l-t*fuite*1.2)/15+h*9));
  let W=0;const N=[];for(let i=0;i<=m;i++){const l=tot*i/m,q=at(l);N.push([l,q]);W=Math.max(W,(q[5]-q[4])/2)}const gros=W>7,K=gros?[0,1,2,3,4,5,6,7].map(i=>[1-.09*i,-.14+.032*i]):[[1,-.1],[.6,.04]];
  K.forEach(([a,q],k)=>{const A=[],B=[];for(const [l,[x,y,nx,ny,d0,d1]] of N){const w=(d1-d0)/2,e=(d1+d0)/2,o=w*.16*(1-a)*2,A1=e+o+w*a*bord(l,0),B1=d0>=0?d0+(1-a)*w*.7:e+o-w*a*bord(l,.41);A.push([x+nx*A1,y+ny*A1]);B.push([x+nx*B1,y+ny*B1])}lisse(c,A.concat(B.reverse()),1);
    if(!k&&gros){c.lineJoin='round';for(const [w,z] of [[W*.55,.12],[W*.28,.2]]){c.strokeStyle=T('cendre',cl(v-.1),z);c.lineWidth=w;c.stroke()}}c.fillStyle=T('cendre',cl(v+q));c.fill()});
  if(gros){const nb=Math.min(9,Math.round(tot/44));for(let i=0;i<nb;i++){const s=(H2(i,156)+i/nb+t*fuite/tot*(.75+.25*H2(i,157)))%1,[x,y,nx,ny,d0,d1]=at(s*tot),w=(d1-d0)/2;if(w<4)continue;const o=(d0+d1)/2+w*(1.7*H2(i,158)-.8),q=at(Math.min(tot,s*tot+6)),p=at(Math.max(0,s*tot-6)),g=q[0]<p[0]?-1:1;c.save();c.translate(x+nx*o,y+ny*o);c.rotate(Math.atan2((q[1]-p[1])*g,(q[0]-p[0])*g));CD.nuage(c,[[0,0,w*(.6+.35*H2(i,159)),i,g]],cl(v+(o>(d0+d1)/2?.2:-.06)),.8*Math.min(1,s*9,(1-s)*9));c.restore()}}
  /* ses bords et ses bouts se défont en poudre : jamais un ruban */if(gros&&tot>30){const E=[[],[]],ne=Math.min(18,Math.round(tot/30)),dx=tot/ne,z0=t*fuite*.8/dx,fr=z0%1,k0=Math.floor(z0)-9e3;for(let i=0;i<ne;i++)for(const s of [1,-1]){const l=Math.min(tot,(i+fr)*dx),[x,y,nx,ny,d0,d1]=at(l),w=(d1-d0)/2,n=i-k0,h=H2(n,s+171),bo=Math.min(l,tot-l)/40,W1=lp(W*.7,w,cl(bo)),o=(d0+d1)/2+s*w*(.72+.16*h),q=at(Math.min(tot,l+6)),p=at(Math.max(0,l-6)),g=q[0]<p[0]?-1:1;if(d0>=0&&s<0)continue;E[s>0?0:1].push([x+nx*o,y+ny*o,W1*(.42+.3*h),n+(s>0?0:7),g])}CD.nuage(c,E[1],cl(v-.1),.8);CD.nuage(c,E[0],cl(v+.08),.8)}
  for(let i=0,k=Math.ceil((nf||0)*.45);i<k;i++){const lg=30+50*H2(i,151),s=((H2(i,152)*900+t*fuite*(.9+.5*H2(i,153)))%(tot+lg*2))-lg,o=-.6+1.3*H2(i,154),e=.6+1.1*H2(i,155),A=[],B=[];for(let j=0;j<=5;j++){const l=s+lg*j/5;if(l<0||l>tot)continue;const [x,y,nx,ny,d0,d1]=at(l),k=(d1+d0)/2+(d1-d0)/2*o,z=e*Math.sin(PI*(j+.3)/5.6);A.push([x+nx*(k+z),y+ny*(k+z)]);B.push([x+nx*(k-z),y+ny*(k-z)])}if(A.length<3)continue;poly(c,A.concat(B.reverse()),T('cendre',cl(v+(i%3?.26:-.18)),.6))}}
const JET=o=>{const v=o.v==null?.52:o.v,W=o.w||27,N0=o.tc,E=[];
  /* les gerbes, par houles : chaque poussée du jet se fend sur le dôme et se dresse en éventail des deux côtés, vers le haut et son dos, vers le sol devant lui. [naissance, rang, force, angle, vitesse, épaisseur] */
  const HO=[[-.01,1.18],[.15,.86],[.31,1],[.48,.72]].filter(h=>o.tc+h[0]<o.tf);HO.forEach(([d,k],h)=>{for(let i=0;i<13;i++){const j=h*13+i,haut=i<8,q=haut?i/7:(i-8)/4,z=H2(j,121);E.push([N0+d+.05*z,j,k,haut?-1.02-1.12*q+.14*(z-.5):-.42+1.25*q+.2*(z-.5),(haut?lp(700,560,Math.abs(q-.5)*2):lp(470,330,q))*(.72+.45*H2(j,122))*k,(haut?13:10)*(.7+.6*H2(j,127)),.27+.16*z])}});
  const vol=(e,d)=>{const f=(1-Math.exp(-2.1*d))/2.1;let x=COGNE[0]+Math.cos(e[3])*e[4]*f,y=COGNE[1]+Math.sin(e[3])*e[4]*f+620*d*d;const D=Math.hypot(x-HX,y-HY),R=DOM.r+6;if(D<R){x=HX+(x-HX)/D*R;y=HY+(y-HY)/D*R}/* puis la garde la rappelle : elle plonge dans la boule */const g=Math.pow(S01(d,e[6],.3),1.7);return[lp(x,RV.C[0],g),lp(Math.min(y,HY+10),RV.C[1],g)]};
  const nap=t=>{/* la nappe : jusqu'où elle va, de 0 au point du choc à 1 au sol derrière lui */const va=ez(S01(t,N0-.01,.3)),re=ez(S01(t,o.tf-.1,o.tp-o.tf+.08));return{va,re,k:va*(1-re),e:ez(S01(t,N0-.01,.12))*(1-.55*re)}};
  /* un tour de dôme, du point du choc vers a1 ; e0, e1 épaisseurs */const tour=(a1,e0,e1,r)=>{const P=[],n=Math.max(4,Math.ceil(Math.abs(a1-DOM.a)*11));for(let i=0;i<=n;i++){const u=i/n,a=lp(DOM.a,a1,u),m=Math.min(1,(1-u)*5+.08);P.push([...surD(a,r),Math.cos(a),Math.sin(a),0,lp(e0,e1,u)*m])}return P};
  const Z={
  /* le jet : serré à la source, il s'évase sur le dôme ; sa queue le quitte quand la source est vide */
  jet(c,t,A){const u1=Math.pow(S01(t,o.tl,N0+.01-o.tl),1.3),u0=ez(S01(t,o.tf-.1,.26));if(u1<=.02||u0>=.98)return;const B=COGNE.map((q,i)=>lp(CORPS5[i],q,TENU5.k)),M=[lp(A[0],B[0],.42),Math.min(A[1],lp(A[1],B[1],.5))-16],at=u=>{const q=1-u;return[q*q*A[0]+2*u*q*M[0]+u*u*B[0],q*q*A[1]+2*u*q*M[1]+u*u*B[1]]},P=[],n=18;
    for(let i=0;i<=n;i++){const u=lp(u0,u1,i/n),p=at(u),q=at(u+.02),l=Math.hypot(q[0]-p[0],q[1]-p[1])||1,nx=(q[1]-p[1])/l,ny=-(q[0]-p[0])/l,s=ny>0?-1:1,w=W*(.7+.55*u*u)*Math.min(1,(u-u0)*6+(u0>0?.1:.7))*(u1<1?Math.min(1,(u1-u)*7+.25):1);P.push([p[0],p[1],nx*s,ny*s,-w,w])}
    bandeC(c,P,t,v,760,26);
    const G=[],F=[];for(let i=0;i<54;i++){const u=(H2(i,131)+t*(2.6+H2(i,132)))%1;if(u<u0||u>u1)continue;const p=at(u);G.push([p[0]+(H2(i,133)-.5)*W*2.2,p[1]+(H2(i,134)-.5)*W*3.4,1.3+2.6*H2(i,135),i+t*9])}CD.grains(c,G,cl(v+.3),.9);
    for(let i=0;i<9;i++){const u=(H2(i,136)+t*2.4)%1;if(u<u0||u>u1)continue;const p=at(u);F.push([p[0],p[1]+(H2(i,137)-.5)*W*2.4,i+t*11,.4+.4*H2(i,138)])}for(const f of F)CD.flocon(c,...f)},
  /* derrière lui : la même nappe, plus loin, plus sombre, et ce qui coule au pied */
  dos(c,t){if(t<N0-.02||t>o.tp+.3||TENU5.k<.5&&!TENU5.tombe)return;const Q=nap(t);c.save();if(TENU5.tombe)referme(c);if(Q.k>.05){bandeC(c,tour(lp(DOM.a,-PI+.04,Q.k),30*Q.e,20*Q.e,DOM.r-3),t,v-.24,430,0);
      const B=[],m=22;for(let i=0;i<m;i++){const a=lp(DOM.a,-PI,i/m);if(i/m>Q.k)break;const p=surD(a,DOM.r+20+10*H2(i,141)+4*Math.sin(t*9+i));B.push([p[0],p[1],(9+9*H2(i,142))*Q.e*(1+.2*Math.sin(t*13+i*2)),i,Math.cos(a)<0?-1:1])}CD.nuage(c,B,v-.2);
      pied(c,t,Q,-1)}c.restore()},
  /* devant : la nappe claire, les langues, les gouttes, et la cendre qui coule au sol devant ses pieds */
  dev(c,t){if(t<N0-.03||t>o.tp+.7||TENU5.choc!=null)return;c.save();if(TENU5.tombe)referme(c);Z.nappe(c,t);c.restore()},
  nappe(c,t){if(TENU5.k<.5&&!TENU5.tombe){/* aucun dôme : elle le frappe et s'éparpille autour de lui */for(let i=0;i<3;i++)CD.bouffee(c,HX+(i-1)*26,HY-30-i*16,t-N0-.02-i*.07,80,54,151+i,{vx:-60,dur:.9,n:12});return}const Q=nap(t);/* la nappe touche le sol des deux côtés : elle y saute */CD.bouffee(c,HX+DOM.r+22,HY+8,t-N0-.08,74,46,151,{vx:70,dur:.85,n:12});CD.bouffee(c,HX-DOM.r-16,HY+8,t-N0-.24,74,44,157,{vx:-70,dur:.85,n:12});
    if(Q.k>.05){pied(c,t,Q,1);bandeC(c,tour(lp(DOM.a,-PI+.02,Q.k),24*Q.e,13*Q.e,DOM.r),t,v+.02,520,16);bandeC(c,tour(lp(DOM.a,-.02,Math.min(1,Q.k*1.5)),22*Q.e,15*Q.e,DOM.r),t,v+.02,420,7)}
    const G=[],B=[];for(const e of E){const d=t-e[0],i=e[1],vie=e[6]+.29;if(d<=0||d>vie)continue;const u=d/vie,l=Math.min(d,.2+.06*H2(i,126)),n=9,P=[],wg=e[5]*Math.min(1,d*16)*(1-.6*u*u),w=wg*(1-S01(d,e[6]-.04,.17));
      for(let j=0;j<=n;j++){const s=d-l*(1-j/n),p=vol(e,s),q=vol(e,s+.012),L=Math.hypot(q[0]-p[0],q[1]-p[1]);if(L<.4||p[1]>HY+8)continue;const nx=(q[1]-p[1])/L,ny=-(q[0]-p[0])/L,k=ny>0?-1:1,z=w*lp(lp(1.15,.25,cl(d*3.2)),1,Math.pow(j/n,.8))*(j===n?.3:j===n-1?.75:1);P.push([p[0],p[1],nx*k,ny*k,-z,z])}
      if(w>1.2)bandeC(c,P,t,v-.02+.12*(H2(i,130)-.5),240,3,.95);
      /* la pointe s'arrache en gouttes de cendre */for(let j=0;j<4;j++){const p=vol(e,d+.012*j+.02),z=H2(i*4+j,128)-.5;B.push([p[0]+z*(8+46*u),p[1]+(H2(i*4+j,129)-.5)*(8+40*u),wg*(.3+.34*H2(i*4+j,144))*(1-.12*j),i*4+j,1])}
      for(let j=0;j<7;j++){const p=vol(e,Math.max(0,d-.045*j+.05)),z=H2(i*7+j,145);G.push([p[0]+(z-.5)*52*(.3+u),p[1]+(H2(i*7+j,147)-.5)*44*(.3+u)+60*u*u*z,(1.8+3.6*z)*(1-u*.5),i+j+t*9])}}
    CD.nuage(c,B,v+.05);CD.grains(c,G,cl(v+.32),.95);
    /* là où le jet s'écrase */if(t<o.tf+.12){const k=S01(t,N0-.02,.05)*(1-S01(t,o.tf-.1,.2)),d=t-N0,D=[];for(let i=0;i<11;i++){const a=DOM.a+(i-5)*.075,p=surD(a,DOM.r+9+9*Math.abs(Math.sin(t*17+i*1.9)));D.push([p[0],p[1],(6+5*H2(i,143))*k*(1+.6*Math.max(0,1-d*6)),i,Math.cos(a)<0?-1:1])}CD.nuage(c,D,v+.14)}},
  /* ce que la boule prend : la nappe, là où elle est encore */
  src:(i,h,w)=>i%4===3?[HX+152+44*h,HY-2-10*w]:surD(lp(DOM.a-.35,-PI+.15,h),DOM.r+12+12*w)};return Z};
/* la cendre qui coule au sol autour du dôme : s -1 au fond, 1 devant */
function pied(c,t,Q,s){const B=[],n=30,R=DOM.r+20;for(let i=0;i<n;i++){const u=(i+.5)/n;if(u>Q.k*1.05)continue;const a=s>0?lp(-.1,PI+.12,u):lp(-.1,-PI-.05,u),b=Math.sin(a),h=(s>0?12:9)+9*H2(i,146+s),r=h*Q.e*(.8+.3*Math.sin(t*10-i*1.3))*Math.min(1,(Q.k*1.05-u)*6+.2);B.push([HX+Math.cos(a)*R+6*Math.sin(t*8+i),HY+(s>0?6:-4)+b*(s>0?15:9)-r*.3,r,i,Math.cos(a)<0?-1:1])}B.sort((p,q)=>p[1]-q[1]);CD.nuage(c,B,s>0?.56:.32)}
/* ---- le souffle ---- ce qui dit « tenir » quand une arme s'abat (Kevin, 24 déc. 2026 : « barre abattue, on comprend pas que c'est un tenir »). Le coup ouvre la dalle devant le Veilleur ; il en sort une tempête de cendre qui passe par-dessus le dôme et de part et d'autre, sans s'arrêter, et file derrière lui. On tient tant qu'elle passe ; sa queue le quitte à T1. Pas de boule : rien à relâcher.
   S d'où elle sort, T0 elle touche le dôme, T1 elle le quitte, o.v ton, o.k force ; dev 0 : ce qui passe au fond, 1 : devant */
const RUEE=[/* écart au dôme, demi-épaisseur, ton, retard, vitesse */[34,25,-.16,.05,760],[15,18,-.02,0,880],[60,13,.08,.09,980]];
function souffle(c,t,S,T0,T1,dev,o){o=o||{};const av=o.av||.16;if(t<T0-av-.04||t>T1+.75)return;const v=o.v==null?.52:o.v,K=o.k||1,leve=TENU5.k>.5,/* sans dôme, elle lui passe dessus */R=leve?DOM.r:16,
  /* le chemin d'un filet : de la fente au flanc du dôme, par-dessus, puis au loin derrière lui ; e écart au dôme */voie=(e,j)=>{const P=[],A0=-.16-e*.004,A1=-PI+.62+e*.002,p0=surD(A0,R+e),p1=surD(A1,R+e);for(let i=0;i<6;i++){const u=i/6,q=u*u*(3-2*u);P.push([lp(S[0],p0[0],u),lp(S[1]-e*.25,p0[1],q)])}for(let i=0;i<=15;i++)P.push(surD(lp(A0,A1,i/15),R+e+5*Math.sin(t*9-i*.9+j)));for(let i=1;i<=9;i++){const u=i/9;P.push([p1[0]-lp(0,300,u),p1[1]+(18-e*.2)*Math.sin(u*2.2)+9*Math.sin(t*8-i*1.1+j*2)*u])}return P},
  /* la tête : elle court au ras de la dalle, touche le dôme à T0 (un cinquième du chemin), puis file */tete=d=>d<0?0:d<av?.2*Math.pow(d/av,1.2):Math.min(1,.2+.8*(d-av)/.3),bout=d=>Math.pow(cl(d),1.15),
  /* u0 à u1 : la part du chemin où la cendre passe */part=(P,u0,u1,w)=>{const n=P.length-1,Q=[],m=Math.max(4,Math.round((u1-u0)*30));for(let i=0;i<=m;i++){const u=lp(u0,u1,i/m),f=u*n,k=Math.min(n-1,f|0),g=f-k,p=[lp(P[k][0],P[k+1][0],g),lp(P[k][1],P[k+1][1],g)],a=P[Math.max(0,k-1)],b=P[Math.min(n,k+2)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l,z=w*(.55+.45*S01(u,0,.2))*(1-.35*S01(u,.7,.3))*Math.min(1,(u-u0)*9+(u0>0?.05:.5),(u1-u)*9+.05);Q.push([p[0],p[1],nx,ny,-z,z])}return Q};
  const fil=(e,w,q,r,vit,j,nf)=>{const u1=tete(t-(T0-av+r)),u0=bout((t-(T1-.24+r))/.62);if(u1<=.03||u0>=.97||u1-u0<.05)return;bandeC(c,part(voie(e,j),u0,u1,w*K*(1+.12*Math.sin(t*15+j*2))),t,cl(v+q),vit,nf,1.15)};
  const Q={k:S01(t,T0-.05,.26)*(1-S01(t,T1-.05,.3)),e:K*S01(t,T0-.05,.1)};
  const hors=()=>{if(!leve)return;/* rien n'entre dans le dôme : il coupe net */c.beginPath();c.rect(-400,-200,1900,900);c.moveTo(HX-R-1,HY+2);c.arc(HX,HY,R+1,PI,0);c.lineTo(HX-R-1,HY+2);c.clip('evenodd')},
    /* ce qui voyage avec le vent : q passage, u place sur le chemin */court=(n,vie,h,f)=>{for(let i=0;i<n;i++){const d=vie*(.8+.4*H2(i,h)),a=t/d+H2(i,h+1),k=Math.floor(a),u=a-k,t0=(k-H2(i,h+1))*d;if(t0>T1-.32||u>tete(t-T0+av))continue;f(i,u,H2(i*3+k,h+2),H2(i*5+k,h+3))}},
    lieu=(e,j,u)=>{const P=voie(e,j),f=cl(u)*(P.length-1),k=Math.min(P.length-2,f|0);return[lp(P[k][0],P[k+1][0],f-k),lp(P[k][1],P[k+1][1],f-k),Math.atan2(P[k+1][1]-P[k][1],P[k+1][0]-P[k][0])]};
  c.save();hors();
  if(!dev){fil(46,40,-.27,.03,620,5,0);const B=[];court(18,.5,171,(i,u,z,w)=>{const q=lieu(58+26*z,i%5,u);B.push([q[0],q[1],(9+13*w)*Math.sin(PI*Math.min(1,u*1.1+.06)),i,-1])});CD.nuage(c,B,cl(v-.22));if(Q.k>.05)pied(c,t,Q,-1);c.restore();return}
  /* la crête s'arrache : boules qui roulent, bouffées qui se couchent en arrière */const B=[];court(24,.46,181,(i,u,z,w)=>{const q=lieu(46+30*z,i%5,u);B.push([q[0],q[1],(5+11*w)*Math.sin(PI*Math.min(1,u*1.1+.06)),i,-1])});CD.nuage(c,B,cl(v+.02));
  for(let i=0;i<RUEE.length;i++)fil(...RUEE[i],i,[12,18,8][i]);
{const M=[];court(14,.42,191,(i,u,z,w)=>{const q=lieu(44+34*z,i%5,u);M.push([q[0],q[1],(6+9*w)*Math.sin(PI*Math.min(1,u*1.05+.05)),i,-1])});CD.nuage(c,M,cl(v+.14),.75)}
  c.restore();if(Q.k>.05)pied(c,t,Q,1);c.save();hors();
  /* ce que le vent arrache : grains, plaques, longues mèches couchées */const G=[],F=[];for(let i=0;i<120;i++){const d=.34+.2*H2(i,161),q=(t/d+H2(i,162)),n=Math.floor(q),u=q-n,t0=(n-H2(i,162))*d;if(t0>T1-.3||u>tete(t-T0+av))continue;const z=H2(i*3+n,163),P=voie(4+86*z*z,i%5),f=u*(P.length-1),k=Math.min(P.length-2,f|0),x=lp(P[k][0],P[k+1][0],f-k),y=lp(P[k][1],P[k+1][1],f-k)-14*z*Math.sin(PI*u);if(i%6)G.push([x,y,1.4+3.2*H2(i,164),i+t*12]);else F.push([x,y,i+t*13,.45+.5*H2(i,165)])}CD.grains(c,G,cl(v+.32),.95);for(const f of F)CD.flocon(c,...f);
  /* la fente souffle tant que ça dure */for(let i=0;i<7;i++){const a=T0-av+i*.2;if(a>T1-.25)break;CD.bouffee(c,S[0]+(i%2?16:-10),S[1]+4,t-a,58,44,171+i,{vx:-90,dur:.5,n:10,g:12})}
  for(const s of [-1,1])for(let i=0;i<4;i++){const a=T0+.1+i*.3;if(a>T1)break;CD.bouffee(c,HX+s*(R+26),HY+8,t-a,70,34,181+i*2+s,{vx:s<0?-150:-10,dur:.6,n:9,g:10})}c.restore()}
/* ---- la boule du tenir puis relâcher ---- modèle : la boule lancée du Cerf (planche c3-cerf-tenir-taper, validée par Kevin le 23 déc. 2026).
   Tenue : ce qui tourne autour d'elle passe derrière le Veilleur, petit et sombre, puis devant, plus grand ; rien ne le traverse.
   Relâchée : elle tournoie au-dessus de lui, derrière puis devant, de plus en plus vite, file et crève dans la tête du boss, H s après le relâcher. */
const RV={H:1.14,TF:.36,n:3,Rx:90,Ry:28,y:-262,C:surD(DOM.a,DOM.r+24)}/* la boule naît là où le jet s'écrase, sur le dôme */;
/* le dôme a cédé : ce qu'il retenait crève sur lui, l'enveloppe, puis retombe en cendre à ses pieds. d : secondes depuis le contact */
function creve5(c,d,R){if(d>1.5)return;const [X,Y]=CORPS5,k=1-Math.exp(-d*7),B=[];if(d<.6)for(let i=0;i<22;i++){const a=i*2.4,z=H2(i,211),r=R*(.2+.75*Math.sqrt(i/22))*(1+1.9*k);B.push([X+Math.cos(a)*r*1.1,Y+Math.sin(a)*r*.9+60*d*d,R*(.55+.4*z)*(1+.5*k)*(1-ez(S01(d,.04+.12*z,.22))),i,-1])}CD.nuage(c,B,.56);
  /* elle s'ouvre de part et d'autre : on le revoit aussitôt */for(const s of [-1,1]){CD.bouffee(c,X+s*36,Y+18,d+.02,58,44,211+s,{vx:s*190,dur:.62,n:9});CD.bouffee(c,HX+s*40,HY+7,d-.05,78,28,216+s,{vx:s*130,dur:.95,n:12})}
  const G=[];for(let i=0;i<70;i++){const a=-PI*(.04+.92*H2(i,221)),v=120+300*H2(i,222),f=(1-Math.exp(-2.6*d))/2.6,x=X+Math.cos(a)*v*f*1.2,y=Y+Math.sin(a)*v*f+430*d*d*(.6+.6*H2(i,223)),z=1-S01(d,.5+.6*H2(i,224),.35);if(y>HY+12||z<=0)continue;if(i%5)G.push([x,y,(1.4+3*H2(i,225))*z,i+d*9]);else CD.flocon(c,x,y,i+d*8,(.4+.5*H2(i,226))*z*cl(d*6))}CD.grains(c,G,.8,.95)}
function tenue(c,t,o,dv){const C=RV.C;if(TENU5.choc!=null){if(dv)creve5(c,TENU5.choc,o.R||27);return}if(t>=o.tr&&!TENU5.tombe||TENU5.perdu)return;const chu=TENU5.tombe;/* pleine : elle gonfle, force, veut partir ; la lumière du Veilleur passe par ses fentes. C'est l'image qui dit « relâche » */const plein=S01(t,o.tp-.06,.2),pousse=plein*(.5+.5*Math.sin((t-o.tp)*24));
  c.save();c.translate((CORPS5[0]-C[0])*Math.pow(chu,1.6),(CORPS5[1]-C[1])*Math.pow(chu,1.6));c.translate(C[0]+plein*Math.sin(t*61)*2.4,C[1]+plein*Math.cos(t*73)*1.8);c.scale(1+.1*pousse+.05*plein,1+.1*pousse+.05*plein);c.translate(-C[0],-C[1]);charge0(c,t,o,dv);
  if(dv&&plein>0){const R=(o.R||27)*.9;/* réseau de fentes : une grande qui traverse, quatre qui en partent, jamais une étoile */const Z=[[[-.86,-.3],[-.46,-.12],[-.2,-.3],[.12,.02],[.4,-.06],[.84,.3]],[[-.2,-.3],[-.06,-.58],[-.2,-.88]],[[.12,.02],[-.02,.36],[.16,.6],[.06,.9]],[[.4,-.06],[.52,-.4],[.76,-.5]],[[-.46,-.12],[-.56,.24],[-.4,.56]]];
    Z.forEach((z,k)=>{const P=z.map(q=>[C[0]+q[0]*R,C[1]+q[1]*R]),g=k?.72:1,ou=S01(t,o.tp-.06+k*.04,.16);if(ou<=0)return;LB.fx.brisure(c,P,ou,(2.8+1.5*pousse)*g,'#e8973a',.4);LB.fx.brisure(c,P,ou,(1.2+.8*pousse)*g,'#fff0bd',.4)});
    for(let i=0;i<14;i++){const d=(t-o.tp)*1.7+H2(i,203),u=d-Math.floor(d);if(d<H2(i,203))continue;const a=H2(i,204)*TAU,r=R*(1+.9*u);CD.flocon(c,C[0]+Math.cos(a)*r,C[1]+Math.sin(a)*r+14*u*u,a+u*4,(.34+.2*H2(i,205))*(1-u)*plein)}}
  c.restore()}
function charge0(c,t,o,dv){const C=RV.C;CD.VX.charge(c,t,{t0:o.tc,tp:o.tp,tr:o.tr,C,seed:9,mat:'cendre',R:o.R||27,src:o.src,puce:(c,x,y,a,s)=>{const z=Math.sin(a-1.6);if(z>0!==dv)return;/* rien n'entre dans le dôme */const D=Math.hypot(x-HX,y-HY),R=DOM.r+7;if(D<R){x=HX+(x-HX)/D*R;y=HY+(y-HY)/D*R}const q=.5+.5*z;
  if(!dv){c.save();c.globalAlpha*=.8;CD.flocon(c,x,y,a,s*(1.25+.5*q));c.globalAlpha*=.6*(1-q);c.fillStyle='#121016';c.beginPath();c.ellipse(x,y,s*15*(1.25+.5*q),s*8*(1.25+.5*q),a,0,TAU);c.fill();c.restore();return}
  const d=Math.hypot(x-C[0],(y-C[1])/.8);if(d<96&&d>32)LB.fx.virgule(c,C[0],C[1],d,d*.8,a-2.3,a-1.6,2.2,o.sillage||'rgba(203,199,194,.5)');CD.flocon(c,x,y,a,s*(1.8+.6*q))}})}
/* ---- rassembler la cendre ---- commun aux trois sorts qui ramassent puis lancent. On doit lire, dans l'ordre : elle monte du sol par grosses coulées ; elle fait une masse qui grossit de ce qui arrive ; elle se vide d'un jet craché sur le Veilleur (JET).
   o = { t0 première coulée, tj le lancer, tc elle arrive, tp vide, S sources au sol, A(t, X, r) sa place, R rayon plein, w épaisseur du jet } */
function coulee(c,A,B,o){/* une coulée de A à B : un ruban de cendre qui monte, bords déchirés par la vitesse, la même matière que le jet ; u0 à u1 la part visible, w épaisseur, p pli */const {u0,u1,w,p:M,t,seed}=o;if(u1-u0<.02||w<1)return;const at=u=>{const v=1-u;return[v*v*A[0]+2*u*v*M[0]+u*u*B[0]+Math.sin(u*7-t*7+seed)*6*Math.sin(PI*u),v*v*A[1]+2*u*v*M[1]+u*u*B[1]+Math.cos(u*6-t*6+seed)*4*Math.sin(PI*u)]},n=18,G=[];
  /* quatre mèches qui se tressent : la queue s'effile et s'éparpille, la tête se serre en entrant dans la masse */
  for(let k=0;k<4;k++){const a0=u0+(k%2?.07:0)*k*(1-u0),a1=u1-.03*((k+2)%4)*(u1<1?1:0),P=[];if(a1-a0<.03)continue;for(let i=0;i<=n;i++){const v=i/n,u=lp(a0,a1,v),p=at(u),q=at(u+.02),l=Math.hypot(q[0]-p[0],q[1]-p[1])||1,X=(q[1]-p[1])/l,Y=-(q[0]-p[0])/l,d=w*lp(1.05,.3,u)*Math.sin(u*5.2-t*5+k*1.57+seed),h=w*[.62,.5,.4,.32][k]*lp(1.1,.75,u)*Math.pow(Math.sin(PI*Math.min(1,v*.5+.02)),1.1)*(v>.86?1-.55*(v-.86)/.14:1);P.push([p[0]+X*d,p[1]+Y*d,X,Y,-h,h])}
    bandeC(c,P,t+k*.3,(o.v||.5)+[.0,.12,-.12,.2][k],210,7,.5)}
  for(let i=0;i<34;i++){const u=(H2(i,seed+4)+t*(1.3+.5*H2(i,seed+5)))%1;if(u<u0||u>u1)continue;const q=at(u);G.push([q[0]+(H2(i,seed+6)-.5)*w*3.6,q[1]+(H2(i,seed+7)-.5)*w*3,1.2+2.2*H2(i,seed+8),i+t*9])}CD.grains(c,G,.8,.85)}
/* la masse : ronde, lourde, elle roule sur elle-même ; mate, le jour en haut à gauche */
function masse(c,t,x,y,r,et,an){if(r<3)return;c.save();c.translate(x,y);if(et){c.rotate(an);c.scale(1+et,1-et*.4);c.rotate(-an)}const tours=dv=>{for(let i=0;i<8;i++){const z=(i+.5)/8*2-1,q=Math.sqrt(1-z*z*.8),b=i*2.1+t*(5.2-Math.abs(z)*1.6),l=1.1+.7*H2(i,91);if((Math.sin(b+l/2)>0)!==dv)continue;LB.fx.virgule(c,0,z*r*.72,r*(1.02+.22*H2(i,92))*q,r*.3*q+3,b,b+l,r*(.1+.1*H2(i,93)),T('cendre',dv?.52+.34*H2(i,94):.16))}};
  tours(false);const F=(k,dx,dy,v)=>{const P=[];for(let i=0;i<12;i++){const a=i/12*TAU,q=r*k*(.94+.1*Math.sin(a*3+t*6)+.07*Math.sin(a*5-t*8));P.push([dx*r+Math.cos(a)*q,dy*r+Math.sin(a)*q])}lisse(c,P,1);c.fillStyle=T('cendre',v);c.fill()};F(.94,.03,.04,.24);
  /* des écheveaux de cendre enroulés autour d'elle, qui tournent ; ceux du haut prennent le jour */F(.82,-.06,-.1,.38);for(let i=0;i<30;i++){const z=((i*.618+.1)%1)*2-1,q=Math.sqrt(1-z*z*.86),l=1+1.1*H2(i,90),b=(H2(i,85)*TAU+t*(3.4+.9*H2(i,89)))%TAU,a0=Math.max(.08,b-.6),a1=Math.min(PI-.08,b-.6+l);if(a1-a0<.3)continue;LB.fx.virgule(c,0,z*r*.74,r*(.93+.08*H2(i,88))*q,r*.26*q+2,a0,a1,r*(.1+.11*H2(i,87))*Math.min(1,(a1-a0)*1.4),T('cendre',cl(.52-.22*z+.26*(H2(i,86)-.5))))}
  tours(true);for(let i=0;i<14;i++){const b=i*2.4+t*(4.6+H2(i,95)),z=H2(i,96)*2-1,R=r*(1.06+.28*H2(i,97))*Math.sqrt(1-z*z*.7);if(Math.sin(b)<-.2)continue;CD.flocon(c,Math.cos(b)*R,z*r*.8+Math.sin(b)*r*.2,b+1.4,(.32+.3*H2(i,98))*Math.min(1,r/30))}c.restore()}
const RAM=o=>{const n=o.S.length,arr=(t,i)=>ez(S01(t,o.t0+i*.15+.34,.5)),tl=o.tj-.12,tf=o.tc+.62,J=JET({tl,tc:o.tc,tf,tp:o.tp,w:o.w}),Z={
  r(t){if(t>=tf+.04)return 0;const g=o.S.reduce((a,_,i)=>a+arr(t,i),0)/n,k=1-S01(t,tl+.04,tf-tl);return(o.R||50)*Math.sqrt(.05*S01(t,o.t0+.2,.2)+.95*g)*Math.sqrt(k)},
  C:(t,X)=>o.A(Math.min(t,tf),X,Z.r(Math.min(t,tl))),
  /* les coulées qui montent, derrière lui */
  dos(c,t,X){if(t<o.t0||t>o.tj+.1)return;const C=Z.C(Math.min(t,tl),X);o.S.forEach((s,i)=>{const a=o.t0+i*.15;coulee(c,s,C,{u0:ez(S01(t,a+.42,.5)),u1:ez(S01(t,a,.46)),w:11+4*H2(i,99),p:[lp(s[0],C[0],.12)+(i%2?30:-30),lp(s[1],C[1],.86)],t,seed:i*3+1});CD.bouffee(c,s[0],s[1]+3,t-a,64,30,(i*7+11)|0,{dur:.95,n:12})})},
  /* la masse se vide dans le jet qu'elle crache ; il s'écrase sur le dôme */
  mil(c,t,X){const r=Z.r(t),C=Z.C(t,X);J.dos(c,t);if(t>tl)J.jet(c,t,[C[0]-r*.55,C[1]+r*.12]);if(t<o.t0||r<2)return;const k=S01(t,tl-.14,.14)*(1-S01(t,tl,.3));masse(c,t,C[0]+k*10,C[1],r,t>tl-.14&&t<tf?.12+.12*k:0,PI)},
  dev:J.dev,src:J.src};return Z};
/* place de la boule x s après le relâcher ; [2] sa taille, [3] sa profondeur (-1 derrière, 1 devant) */
function placeRV(x,G){const s=RV.H-RV.TF,/* elle monte d'abord à côté de lui, sans passer devant lui ni devant sa lanterne, puis tourne */tour=x=>{const q=cl((x-.08)/(s-.08)),a=RV.n*PI*(.36*q+.64*q*q),e=1-(1-cl(x/.24))**2,z=Math.sin(a)*e;return[lp(RV.C[0],HX+6+Math.cos(a)*RV.Rx,ez(cl(x/.16))),lp(RV.C[1],HY+RV.y+Math.sin(a)*RV.Ry,e),1+.24*z,z]};
  if(x<=s)return tour(x);const v=cl((x-s)/RV.TF),k=.3*v+.7*Math.pow(v,2.4),S=tour(s),M=[S[0]+40,Math.min(S[1],G[1])-74],w=1-k;return[w*w*S[0]+2*w*k*M[0]+k*k*G[0],w*w*S[1]+2*w*k*M[1]+k*k*G[1],lp(S[2],1.08,v),1]}
/* le point visé sur le heaume du géant */const visage=p=>[p[0]-6,p[1]+30];
const eclatsRV=Array.from({length:26},(_,i)=>[H2(i,31),H2(i,32),H2(i,33),H2(i,34)]);
function renvoi(c,t,tr,G,dv,R){const x=t-tr;if(x<0||TENU5.perdu||TENU5.tombe)return;R=R||27;const H=RV.H;
  if(x<H){const P=placeRV(x,G),av=P[3]>=0;if(av!==dv)return;const Q=placeRV(Math.max(0,x-.02),G),vit=Math.hypot(P[0]-Q[0],P[1]-Q[1])/.02,file=cl((x-(H-RV.TF))/RV.TF),an=Math.atan2(P[1]-Q[1],P[0]-Q[0]),r=R*P[2]*(1+.1*Math.sin(PI*cl(x/.24)));
    /* sillage : la cendre arrachée à la boule, sur le chemin qu'elle vient de prendre */
    if(vit>140&&x>.05)eclatsRV.forEach((e,i)=>{const lag=.015+.13*(i+e[0])/26,y=x-lag;if(y<0||i>17)return;const p=placeRV(y,G);if((p[3]>=0)!==dv)return;c.save();c.globalAlpha*=Math.min(1,vit/800)*(1-lag/.16);CD.flocon(c,p[0]+(e[1]-.5)*46*(.4+lag*6),p[1]+(e[2]-.5)*46*(.4+lag*6),x*9+i,(.75-lag*3)*P[2]);c.restore()});
    if(file>0)LB.fx.ruban(c,v=>placeRV(H-RV.TF+v*RV.TF,G)[0],v=>placeRV(H-RV.TF+v*RV.TF,G)[1],Math.max(0,file-.4),file,1.1,t,RUBO);
    c.save();c.translate(P[0],P[1]);c.rotate(an);c.scale(1+.36*file,1-.17*file);c.rotate(-an);CD.VX.noyau(c,'cendre',0,0,r,{seed:9,time:t+x*3});
    const tr2=t*3+x*4;for(let i=0;i<12;i++){const a=i*2.4+tr2,d=r*.94*Math.sqrt((i+.5)/12);CD.flocon(c,Math.cos(a)*d,Math.sin(a)*d,a+1.2,(.34+.2*eclatsRV[i][0])*P[2]*1.5)}CD.VX.noyauDessus(c,'cendre',0,0,r,.7,9);
    if(P[3]<0){c.fillStyle='rgba(16,14,20,'+.5*-P[3]+')';c.beginPath();c.arc(0,0,r*1.12,0,TAU);c.fill()}c.restore();
    if(x<.4)LB.fx.gerbe(c,RV.C[0],RV.C[1],x/.4,12,64,'#ffd58a',3);return}
  if(!dv)return;const d=x-H;/* le coup : elle crève sur sa tête, la cendre passe derrière lui et retombe */
  touche5(c,[G[0]-6,G[1]],d,1);
  if(d<1.6)eclatsRV.forEach((e,i)=>{const a=-.5+(e[0]-.5)*3.4,v=210+330*e[1],f=1-Math.exp(-d*3.4),al=1-cl((d-.9-e[2]*.4)/.35);if(al<=0)return;c.save();c.globalAlpha*=al;CD.flocon(c,G[0]+Math.cos(a)*v*f*.62+Math.sin(d*5+i)*10*d,Math.min(HY+6+e[2]*20,G[1]+Math.sin(a)*v*f*.55+330*d*d*(.35+.5*e[3])),i+d*(4+e[3]*7)*(i%2?1:-1),.45+.5*e[0]);c.restore()});
  CD.bouffee(c,G[0]+58,G[1]+44,d-.04,44,34,71,{vx:130,dur:.95,v:.66,n:10})}
function dessVeilleur(c,t,p,X){if(p.jeu)return dessHeros(c,t,p,X);for(const b of p.beats||[])if(b.k==='saut'){/* il retombe : la cendre saute sous ses pieds */CD.bouffee(c,HX+4,HY+4,t-b.t-SAUT[1],58,16,(b.t*13|0)%70,{dur:.75,n:10})}const v=veilleur(t,p),es=espritDe(p,t);if(es){ESP.draw(c,es[0],es[1],t,X);const g=ESP.geste(es[0],es[1],X);if(g){v.pose='idle';v.k=1;v.o=g}}const dx=v.o.dx||0;c.fillStyle='rgba(5,5,9,'+(.42-.2*v.saut/70)+')';c.beginPath();c.ellipse(HX+dx,HY+1,42-12*v.saut/70,5,0,0,TAU);c.fill();
  const w=LB.drawWatcher(c,HX,HY,v.pose,t,Object.assign({id:'p1',lanternCol:LB.BRAND.lantern,k:v.k},v.o));if(w&&w.lx!=null)X.L=[w.lx,w.ly];
  if(v.bl>0){c.save();c.globalAlpha*=v.ba;LB.drawBlock(c,HX,HY,v.bl,.9);c.restore()}if(v.dome>0)LB.drawDome(c,HX,HY,{a:v.dome,t});return v}
/* le dormeur, cuit : il respire par la forme. Deux recettes : entier (bras lointain sous la dune), ou en trois couches pour que son bras vive depuis SON épaule, sous l'épaulière.
   B pose du bras : hx, hy poignet ; am main ; s côté du coude ; sx, sy épaule qui roule ; f poing ; e doigts ; av 1 quand l'avant-bras passe devant la dune */
const EP=[746,318],LB1=104,LB2=118;
const bras3=(B,t)=>{const S=[EP[0]+(B.sx||0),EP[1]+(B.sy||0)],H=[B.hx,B.hy+Math.sin(t*1.2-.5)*2],dx=H[0]-S[0],dy=H[1]-S[1],d=Math.min(LB1+LB2-1,Math.hypot(dx,dy)),l=Math.hypot(dx,dy)||1,u=[dx/l,dy/l],k=(LB1*LB1-LB2*LB2+d*d)/(2*d),h=Math.sqrt(Math.max(0,LB1*LB1-k*k))*B.s;return{S,H:[S[0]+u[0]*d,S[1]+u[1]*d],E:[S[0]+u[0]*k-u[1]*h,S[1]+u[1]*k+u[0]*h]}};
const avantBrasGeant=(c,B,t)=>{const {S,E,H}=bras3(B,t),A=Math.atan2(H[1]-E[1],H[0]-E[0]);
  DZ.mainLibre(c,H[0]+Math.cos(A)*8,H[1]+Math.sin(A)*8,B.am,-1,.54,{f:B.f,e:B.e,t});DZ.poignet(c,H[0],H[1],Math.atan2(Math.sin(A)+Math.sin(B.am),Math.cos(A)+Math.cos(B.am)),.5);DZ.avantBras(c,S,E,H,.48,0,0,1);
  /* un bout de chaîne pend encore au bracelet */const w=Math.sin(t*1.7)*5,q=[lp(E[0],H[0],.74)+6,lp(E[1],H[1],.74)+22];K5.chaine(c,[q,[q[0]+1,q[1]+18],[q[0]+w*.5,q[1]+36],[q[0]+w,q[1]+54]],8,5,.46)};
const BAS={hx:690,hy:480,am:4.51,s:-1,sx:0,sy:0,f:.6,e:.3,av:0};
/* t0 et t1 : entier, yeux fermés puis ouverts ; a l'arrière, e l'épaulière lointaine, h0 et h1 le devant */
const DORX=()=>[S1.GP[0]+18,S1.GP[1]+146],DOR=(()=>{const cuit=f=>()=>LB.cacheLayer(660,400,x=>{x.translate(-480,8);x.beginPath();x.rect(480,-8,660,400);x.clip();f((tri,oeil)=>DZ.draw(x,...DORX(),3.4,{s:.86,dort:1,oeil,tri}),x)},{k:2}),tout=oeil=>cuit((D,x)=>{D(1,oeil);const b=bras3(BAS,0);DZ.hautBras(x,b.S,b.E,.44,1);D(2,oeil);D(3,oeil)});
  return GEANT5.cuve({t0:tout(0),t1:tout(1),a:cuit(D=>D(1,0)),e:cuit(D=>D(2,0)),h0:cuit(D=>D(3,0)),h1:cuit(D=>D(3,1))},{},f=>DZ.ton(0,f))})();
const dormeur=(c,t,oe,B)=>{const [X,Y]=DORX(),pose=n=>c.drawImage(DOR[n],480,-8,660,400),yeux=n=>{pose(n+0);if(oe>.01){c.save();c.globalAlpha*=oe;pose(n+1);c.restore()}};
  const b=Math.sin(t*.71);c.save();c.translate(X,392);c.rotate(.0035*Math.sin(t*.5));c.scale(1+.003*b,1+.011*b);c.translate(-X,-392);
  if(!B)yeux('t');
  else{const G=bras3(B,t);pose('a');c.save();c.beginPath();c.rect(300,-60,860,484);c.clip();DZ.hautBras(c,G.S,G.E,.44,1);c.restore();
    /* l'épaulière coiffe le bras et roule avec lui */c.save();c.translate(EP[0]+(B.sx||0),EP[1]+(B.sy||0));c.rotate((B.sx||0)*.006);c.translate(-EP[0],-EP[1]);pose('e');c.restore();yeux('h');if(!(B.av>0)){/* enfoui : jamais plus bas que le pied de la dune, qui le couvre */c.save();c.beginPath();c.rect(300,-60,860,484);c.clip();avantBrasGeant(c,B,t);c.restore()}}c.restore()};
/* secousse d'écran : S = [[instant, force]] */
/* l'écran a le droit de trembler : ni mouvement réduit, ni secousses coupées dans les réglages */const bouge5=()=>!LB.motion.reduced()&&LB.access.get('shake');
const secoue=(t,S)=>{let x=0,y=0;if(!bouge5())return[0,0];for(const [a,k] of S||[]){const d=t-a;if(d<0||d>.5)continue;const f=k*Math.pow(1-d/.5,2);x+=Math.sin(d*70)*f;y+=Math.cos(d*83)*f*.6}return[x,y]};
/* ---- il encaisse ---- commun aux trois phases (Kevin, 24 déc. 2026 : « vérifie que les boss ont bien des sensations de dégâts avec les contres » ; modèle : le C2).
   S'ajoute à la pose, sans toucher aux temps : le corps part avec le coup, la tête et les bras suivent avec un retard, les genoux cèdent, puis tout revient à zéro en 1,2 s.
   Un choc = { t, k force, g où : 'corps' le point faible, 'tete' la boule renvoyée, 'bloc' l'arme qui rebondit sur la garde, q qui : 'v' le vieil homme, 'g' le géant } */
const FORCE={bloc:.4,coup:1,rage:1.5,ult:1.9};
/* d depuis le choc, m montée, f balancement, a amortissement, l retard */
const amorti=(d,m,f,a,l)=>{const x=d-l;return x<=0||d>=1.2?0:(x<m?1-(1-x/m)*(1-x/m):Math.exp(-(x-m)*a)*Math.cos((x-m)*f))*(1-ez(cl((d-.8)/.4)))};
const ondes=d=>({c:amorti(d,.07,8.5,4,0),h:amorti(d,.08,12,4.2,.045),b:amorti(d,.1,10,3.6,.03),p:amorti(d,.06,17,5,.02),/* genoux */g:Math.sin(PI*cl((d-.12)/.62))*(d<.74?1:0),e:d>0?Math.exp(-d*5.5)*(d<1.1?1:0):0});
/* la liste des chocs d'un plan ; qui(b) : à qui est l'arme que ce blocage arrête, tete : qui reçoit la boule */
const CHOCS={on:1},chocsDe=(p,q,tete,qui)=>{if(p.chocs)return p.chocs;if(!CHOCS.on)return p.chocs=[];const L=[],o=p.ouv,k=o&&(o.ult?FORCE.ult:o.gros?FORCE.rage:FORCE.coup);if(o&&!o.manque){L.push({t:o.hit,k,g:'corps',q,o:1,bas:o.bas||(o.gros&&typeof C5F!=='undefined'&&C5F[o.fin]&&C5F[o.fin].ecrase)/* le coup vient d'en haut : il plie, il ne recule pas */,peu:o.gros?1:0});if(o.hit2)L.push({t:o.hit2,k:1.2,g:'corps',q,o:2});/* un contre en plusieurs coups : chacun a son choc, et son dégât là où il frappe */const f=o.gros&&typeof C5F!=='undefined'&&C5F[o.fin];if(f&&f.coups&&(!o.ult||ESPRIT.on))for(const [at,F,pt,bas] of f.coups)L.push({t:o.hit+at,k:F,g:'corps',q,o:3,pt,bas})}
  for(const b of p.beats||[]){if(b.k==='tenir'&&b.rel)L.push({t:b.t+RV.H,k:FORCE.coup,g:'tete',q:tete,b});if(b.k==='tap'&&!b.muet)L.push({t:b.t,k:FORCE.bloc*(b.f||1),g:'bloc',/* à qui est l'arme : demandé au moment du coup, pas avant */get q(){return this.q1||(this.q1=qui?qui(b):q)},b})}return p.chocs=L};
const actifs=(L,t,q)=>L.filter(e=>t>e.t&&t<e.t+1.2&&e.q===q&&!rateB(e.b));
/* L'Argenté : léger, il est soulevé ; buste renversé, tête rejetée, lanterne et bâton jetés */
function encaisseV(P,t,L){const A=actifs(L,t,'v');if(!A.length)return P;const R=Object.assign({},P);for(const e of A){const w=ondes(t-e.t),k=e.k,m=1+(k-1)*.45,b=e.g==='bloc',s=b||e.g==='tete'?1:0;if(e.bas){/* écrasé : il s'enfonce, il ne vole pas */R.dy+=9*w.c;R.tx+=.4*w.h;R.la-=.3*w.b;R.vent=(R.vent||0)+20*w.c;continue}
  R.x+=26*k*w.c;R.rot-=(e.g==='tete'?.3:.2)*(b?k*1.3:m)*w.c;R.dy+=(b?4:11*m)*w.g;R.tx-=(e.g==='tete'?.5:.34)*m*w.h;R.vent=(R.vent||0)-34*k*w.c;R.la+=(b?.3:.42)*m*w.b;if(!s){R.ba-=.45*m*w.b;R.st+=.32*m*w.b;R.saut=(R.saut||0)+16*k*Math.sin(PI*cl((t-e.t)/.24))}}return R}
/* le géant : lourd, il ne décolle pas ; le tronc prend, la tête fouette, les épaulières claquent, les bras s'ouvrent, un genou plie */
function encaisseG(P,t,L){const A=actifs(L,t,'g');if(!A.length)return P;const R=Object.assign({},P),fx=1-Math.max(cl(P.fl||0),cl(P.fp||0));for(const e of A){const w=ondes(t-e.t),k=e.k,m=1+(k-1)*.5,dos=P.u>.5,b=e.g==='bloc',te=e.g==='tete',s=dos?-1:1,lib=b?0:1;if(e.bas){/* le poids lui tombe sur le dos : il plie, il ne recule pas */R.dy+=26*m*w.c;R.rot+=.07*m*w.c;R.tr+=.34*m*w.h;R.ty+=14*m*w.h;R.by-=12*m*w.p;R.ay-=12*m*w.p;R.bas=Math.min(1,(R.bas||0)+.5*m*w.c);R.eff=(R.eff||0)+1.5*k*w.e;continue}
  R.x+=(b?24:32)*k*w.c*fx;R.rot+=s*(b?.1*k:te?.13:.14*m)*w.c*fx;R.dy+=(b?8*k:22*m)*w.g;R.tr+=s*(te?.42:.32)*(b?k:m)*w.h;R.tx+=(te?16:10)*(b?k:m)*w.h;R.ty-=8*(b?k:m)*w.h;
  R.by-=13*(b?k:m)*w.p;R.ay-=13*(b?k:m)*w.p;R.br+=.2*(b?k:m)*w.p;R.ar-=.2*(b?k:m)*w.p;R.eff=(R.eff||0)+1.5*k*w.e;
  if(lib){if(!(P.fl>0)&&!(P.deux>.5)){R.fy-=44*m*w.b;R.fx+=(dos?22:-20)*m*w.b}if(P.prise<.5&&!(P.fp>0)){R.ny-=50*m*w.b;R.nx+=(dos?-26:22)*m*w.b}R.bas=Math.min(1,(R.bas||0)+.25*m*w.g)}}return R}
/* ce que le coup fait tomber de lui : la cendre des épaules, celle que ses pieds chassent ; du drap pour l'homme, des éclats d'acier pour le géant. pt(e) : le point touché, à l'instant présent ; pt0(e) : à l'instant du choc */
function debris(c,t,L,q,H,pieds,pt,pt0){for(const e of L){if(t<=e.t||e.q!==q||rateB(e.b))continue;const d=t-e.t,n=(e.t*31|0)%80,g=q==='g',b=e.g==='bloc',z=g?1.5:.8,k=e.k,pf=e.peu&&ESPRIT.on?.5:1;
  if(d<2&&e.o!==3)H.forEach((h,i)=>{CD.bouffee(c,h[0]+(g?0:16),h[1]+(g?0:20),d-.05-.05*i,(b?26:g?40:30)*z*Math.sqrt(k)*pf,(b?20:g?26:18)*z*pf,n+i,{vx:b?20:g?52:80,dur:.95,v:.6,n:b?7:13});const u=d-.08-.05*i;if(!b&&u>0&&u<.9){const G=[];for(let j=0;j<16;j++){const a=H2(j,n+i),w=u*(1-.3*a);G.push([h[0]+(H2(j,n+i+1)-.5)*56*z+w*(50+90*a),h[1]-40*w*(1-a)+430*w*w,(1.4+2.2*H2(j,n+i+2))*(1-u/.9)*z,j+t*6])}CD.grains(c,G,.7,.95)}});
  if(!b&&e.o!==3&&d<1.6)pieds.forEach((x,i)=>CD.bouffee(c,x+8,HY+6,d-.06-.2*i,(g?92:50)*Math.sqrt(k),g?30:17,n+9+i,{vx:70,dur:.85,v:.6,n:g?14:9}));
  if(b)continue;/* la matière sort de lui une fois l'éclair passé, de là où son corps est rendu */const p0=pt0(e),v=d-((e.peu||e.o===3)&&ESPRIT.on?0:.1),m=e.g==='tete'?4:6;if(g){for(let i=0;i<3&&v>0;i++)eclats(c,p0[0]+(i-1)*34*Math.sqrt(k),p0[1]+[6,-20,14][i],v,Math.round(m*k/3),n+3+i*7,{dx:.5,k:e.g==='tete'?.5:.72});}else if(v>0)lambeaux(c,p0[0]+14,p0[1]-4,v,Math.round(3*k),n+3)}}
/* pris dans le grand éclair : le corps passe devant le voile, éclairé par le point touché ; on le voit se tordre */
function dansEclair(c,t,o,P,corps){const d=t-o.hit;if(!corps||d<=0||d>=.95)return;const a=.92*cl(d/.05)*(1-ez(cl((d-.55)/.4))),m=MC(c),y=toile5(6,c),k=y.canvas;y.setTransform(m);corps(y);y.globalCompositeOperation='source-atop';const f=1-ez(cl(d/.7)),r=o.ult?250:200,g=y.createRadialGradient(P[0],P[1],0,P[0],P[1],r);g.addColorStop(0,'rgba(255,214,140,'+.8*f+')');g.addColorStop(.35,'rgba(236,160,76,'+.42*f+')');g.addColorStop(1,'rgba(28,20,22,'+.5*f+')');y.fillStyle=g;y.fillRect(-400,-300,1800,1200);c.save();RAW(c);c.globalAlpha*=a;c.drawImage(k,0,0);c.restore()}
/* l'éclair du coup : bref, pour qu'on voie le corps le prendre */
const touche5=(c,P,d,k,tons)=>{if(d<0||d>=.2)return;const m=1+(k-1)*.4,f=1-d/.2;LB.fx.lames(c,P[0],P[1],6+30*cl(d/.2),(26+62*ez(cl(d/.08)))*m,12,.5,11*f,tons||OR3);LB.fx.etoile(c,P[0],P[1],26*m*f,6,.4,'#fffaf0',.34)};
/* la pose d'un plan, fabriquée une fois : la marche, la posture du blessé, les chocs */
const poseDe=p=>{if(p.f)return;const f=marcheur(piste(p.K,base0()),p.len);const L=chocsDe(p,'v','v');p.f=s=>encaisseV(p.bl?AV.voute(f(s),nBl(p,s)):f(s),s,L);p.pasA=f.pas;p.pousse=f.pousse};
function rendre(c,p,t,amb){poseDe(p);const P=p.f(t),Pv=p.f(t-.04),v=(P.x-Pv.x)/.04,G=AV.geo(P),Gv=AV.geo(Pv),X={t,P,G,L:[HX+48,HY-142],Gt:s=>AV.geo(p.f(s)),bout:s=>AV.geo(p.f(s)).crosse,p};
  let vent=P.vent||0;vent+=(cl(-v/420)*70-cl(v/420)*26)*(1-.6*(P.cw||0));const [sx,sy]=secoue(t,p.sec),o=p.ouv,oe=o?cloche(t,o.to+.35,o.tc,o.tc+1.6):0;
  const Pc=o&&o.gros?X.Gt(o.hit).poitrine:null;c.save();c.translate(sx,sy);if(Pc)contre5(c,t,o,X,Pc,'cadre');const D=Object.assign({oeil:oe},p.decor?p.decor(t):{});/* l'ultime a brûlé la salle : cela reste jusqu'à la fin. Les cinématiques le demandent elles-mêmes par p.decor (feu:1) */if(CHOCS.on&&D.feu==null){if(p.id==='fin')D.feu=1;else if(o&&o.ult)D.feu=o.manque?0:t<o.hit?0:S01(t,o.hit+.05,.25)}if(pilier5(p,t))D.pilier=0;if(ferAuSol(p))D.chaine=0;D.bal=1.5*balance5(p.sec,t);if(!D.geant)D.geant=c=>dormeur(c,amb,Math.max(D.oeil||0,.62*DZ.tic(amb*.62,9,3,2.6)),p.BG?p.BG(t):null);S1.arriere(c,amb,1,D);creux5(c,p,t,S1,1,p.jeu&&!(D.feu>0)&&(x=>S1.arriere(x,0,1,{chaine:0,pilier:0,geant(){}})));vie5(c,t,p.sec,CORN1);
  if(p.nuit){const n=p.nuit(t);if(n>0){c.fillStyle='rgba(6,7,14,'+n+')';c.fillRect(-190,-20,1340,600)}}relief5(c,p,t,o,X,Pc,()=>X.Gt(o.hit).poitrine);
  if(p.bl)[1,2].forEach(n=>{if(t-quand(p)[n]>=PANS[n].D)pansAuSol(c,n)});if(p.prec)efface5(c,p);if(!p.sansA)traces(c,t,p.pasA);traces(c,t,pasV(p));if(p.sol)p.sol(c,t,X);if(p.dos)p.dos(c,t,X);
  /* la lanterne du Veilleur éclaire : place connue avant le dessin des sorts */
  if(Pc)contre5(c,t,o,X,Pc,'fond');
  if(!p.sansA)(X.corps=c=>AV.draw(c,Object.assign({},P,{vent,bl:p.bl?p.bl(t):0,ch:o&&!o.cible?chaudDe(t,o):0}),amb,{v,bal:cl(Math.abs(G.h1[0]*0+(G.lant[0]-Gv.lant[0])/.04)/700)*Math.sign(G.lant[0]-Gv.lant[0])*.7}))(c);
  if(!p.sansA)piedsA(c,P);if(Pc)contre5(c,t,o,X,G.poitrine,'habit');
  if(p.mil)p.mil(c,t,X);if(p.sansV!==1)dessVeilleur(c,t,p,X);
  for(const b of p.beats||[])if(b.k==='tap'&&!b.muet&&!rateB(b)){const z=b.p||(b.baton?X.bout(b.t):GARDE);CD.choc(c,z[0],z[1],t-b.t,b.f||1,b.t|0)}
  if(p.dev)p.dev(c,t,X);if(o)dessOuv(c,t,o,X);if(p.chocs&&!p.sansA)debris(c,t,p.chocs,'v',[G.W(G.a1),G.W(G.a2)],[P.x-16,P.x+18],e=>e.g==='tete'?[P.x,G.poitrine[1]-50]:G.poitrine,e=>e.p||(e.p=X.Gt(e.t+.1).poitrine));/* ce que le coup arrache vole par-dessus tout, puis se pose */if(p.bl)[1,2].forEach(n=>{const b=PANS[n],h=quand(p)[n],d=t-h;if(d<0||d>=b.D+1.5)return;const g=X.Gt(h).W(X.Gt(h).U(b.o));if(d<b.D)AV.envol(c,AV.Q['pan'+n],b.o,g,b.Z,d,b.D,AV.K,b.q,b.h,ultE()?n===1?-170:o&&o.ult?300:150:0);/* ils partent de côté : jamais sur sa tête ni sur son dos */lambeaux(c,g[0],g[1],d<b.D+1.4?d:-1,n+2,40+n);CD.bouffee(c,b.Z[0],b.Z[1]-4,d-b.D*.95,46,16,60+n,{dur:.9,n:9})});S1.avant(c,amb);if(p.fin)p.fin(c,t,X);c.restore()}
