/* ---------- les combats de la planche : de vrais tours du jeu, le Veilleur joué sans faute, chaque instant redessiné seul ---------- */
const CB=(()=>{let G0=null;const C={};
/* n : partie 2 ou 3 ; mots : les coups ; ck : le contre */
/* ce que fait le Veilleur, joué sans faute */
const actes=(sg,A)=>{for(const b of sg.beats){const g=GEST[b.k];if(g==='tap')A.push({k:'block',t0:b.t-.05,rel:b.t+.06});if(g==='saut')A.push({k:'saut',t0:b.t-.3,rel:b.t-.3});if(g==='tenir')A.push({k:'tenir',t0:b.from-.08,rel:b.t+.05});if(g==='relache')A.push({k:'charge',t0:b.t-1.05,rel:b.t-.03,b})}return A};
const joue=(G,m,t)=>{G.act=[];for(const a of m.A)if(a.t0<=t)G.act.push({k:a.k,t0:G.t0+a.t0,rel:a.rel<=t?G.t0+a.rel:null,b:a.b});for(const b of m.sg.beats){b.res=t>=b.t?'ok':undefined;if(GEST[b.k]==='relache'){b.h0=t>=b.t-1.05?b.t-1.05:null;b.h1=t}}};
function monte(id,n,mots,ck,bl){if(C[id])return C[id];if(!G0){S.mode='play';S.dk='normal';S.g3=G0=neufP3('normal')}const G=S.g3;G.part=n;const mk=on=>{P3.NV.on=on;const sg=P3.seg(PARTIES[n].w,mots?coups3(mots):[],ck,{bl:(bl||[]).slice()});if(!ck)sg.len=mots?sg.len:9;sg.ok=sg.parf=0;const A=actes(sg,[]);P3.NV.on=false;return{sg,A}};
  return C[id]={av:mk(false),ap:mk(true),n}}
function peint3(c,id,t,ap,T0){const q=C[id],m=ap?q.ap:q.av,T=(T0||40)+t,G=S.g3;P3.NV.on=!!ap;P3.NV.pont=ap&&q.n===3?1:0;P3.NV.pe=99;gt=T;S.mode='play';S.hp=S.hpMax||3;S.shake=0;S.pl.deny=0;G.part=q.n;G.sg=m.sg;G.t0=T0||40;G.touche=-9;joue(G,m,t);
  try{P3.render(c,m.sg,t,T)}finally{P3.NV.on=false;P3.NV.pont=0}}
const reprend=()=>{if(G0){S.f=S.g=null;S.g3=G0}};return{actes,joue,reprend,monte,peint:peint3,C}})();
