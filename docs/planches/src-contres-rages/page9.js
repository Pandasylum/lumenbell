/* Chapitre IV, le Grand Blanc : ses deux derniers contres et ce qui les suit, d'un seul tenant. Avant : le jeu ; Après : le corps et les scènes du fil « Rendre le C4 plus spectaculaire » avec nos contres. t = 0 au départ du contre */
{LB.scene.touche=()=>false;for(const k of ['won','lost','unlock','award','spoil','hit','phase'])if(LB.feats[k])LB.feats[k]=()=>{};try{LB.audio.play=()=>null}catch(e){}
const D=1/60,cnv=document.createElement('canvas');cnv.width=1280;cnv.height=720;const x5=cnv.getContext('2d');let cur=null,q=null,pret=false,NVa=P3.NV;
const pas=n=>{for(let i=0;i<n;i++){gt+=D;avance(D)}},cale=()=>{if(pret)return;pret=true;commence('normal',true);LB.scene.fin();entre(3);LB.scene.fin();for(let i=0;i<4000&&!S.g3.pret;i++)pas(1);LB.lecon.faite=()=>true;combat();reprend3();partie3(2);const G=S.g3;for(let i=0;i<900&&!(G.sg&&!G.passage&&G.sg.w==='void');i++){if(i===2)G.pret=false;pas(1)}};
const serie=(n,bl)=>{const P=PARTIES[n],o=P.ult,mk=on=>{NVa.on=on;try{const sg=P3.seg(P.w,coups3(o.b),o.c,Object.assign({bl:bl.slice(),gain:o.bl},o.o));sg.rage=3;sg.beats.forEach(b=>{b.res='ok';b.tr=b.t});sg.ok=sg.beats.length;return sg}finally{NVa.on=false}};return[mk(false),mk(true)]};
/* suite : la scène du jeu qui prend la relève à l'instant k du contre */
const SC5_={lune:{n:2,bl:['mus','nag'],k:sg=>sg.len-sg.contre.t,len:15.5,draw:()=>P3.luneDraw},fin:{n:3,bl:['mus','nag','dos','fin','queue'],k:sg=>sg.th-sg.contre.t,len:18.9,draw:()=>P3.finDraw}};
/* ses quatre rages : la figure du jeu déjà parée, puis son contre ; la blessure vient au choc */
[[2,0,[]],[2,1,['mus']],[3,0,['mus','nag','dos']],[3,1,['mus','nag','dos','fin']]].forEach(([n,i,bl],j)=>{SC5_['blanc'+(j+1)]={n,i,bl,rage:1}});
const serieR=s=>{const P=PARTIES[s.n],o=P.rages[s.i],sg=P3.seg(P.w,coups3(o.b),'foudre',Object.assign({bl:s.bl.slice(),gain:o.bl},o.o));sg.rage=s.i+1;sg.beats.forEach(b=>{b.res='ok';b.tr=b.t});sg.ok=sg.beats.length;sg.len=1e3;return[sg,sg]};
const LEN={blanc1:3.6,blanc2:3.6,blanc3:3.6,blanc4:3.6,lune:19.1,fin:20.6};
window.__CFP={n:9,scenes:LEN,toile:()=>cnv,pose(k,v,on){const s=SC5_[k];/* le temps s'arrête une fraction de seconde sur le choc */if(on&&/^blanc/.test(k))v-=Math.min(.07,Math.max(0,v-1.5));if(s.rage&&!s.k){s.k=()=>1e3;s.draw=()=>null;s.len=1}if(window.__NEUF||cur!==k){cale();cur=k;const G=S.g3;partie3(s.n);S.rageI=9;S.bossHp=1;/* en Normal, les rages 2 et 4 n'existent pas : la nageoire part avec le harpon, la queue avec le dernier coup */const nr=!s.rage&&!window.__DV,b0=nr?s.bl.filter(x=>x!==(k==='lune'?'nag':'queue')):s.bl;q={sg:s.rage?serieR(s):serie(s.n,b0),fin:{w:'void',beats:[],len:s.len,draw:s.draw(),bl:s.bl.concat(PARTIES[s.n].ult.bl||[])}};q.fin.ok=q.fin.parf=0;if(nr)q.sg.forEach(z=>{if(k==='lune')z.plus='nag';else z.gain='queue'})}
 const G=S.g3,sg=q.sg[on?1:0],k0=s.k(sg);S.shake=0;S.mode='play';G.act=[];CFK.on=on;CFK.k=k;CFK.u=v;NVa.on=on&&!s.rage;const t=sg.contre.t+v+1e-6;gt=40+t;x5.setTransform(4/3,0,0,4/3,0,0);
 try{if(v<k0){G.sg=sg;G.t0=40;P3.render(x5,sg,t,gt)}else{G.sg=q.fin;G.t0=gt-(v-k0);P3.render(x5,q.fin,v-k0+1e-6,gt)}if(on&&k==='fin'&&!window.__DV)CFK.queueN(x5,v-k0)}finally{NVa.on=false}}}}
{const g=LB.fx.gerbe;LB.fx.gerbe=(...a)=>{if(!(CFK.on&&/^blanc/.test(CFK.k)))return g(...a)}}
window.__ev=x=>eval(x);
/* l'esprit se pose par-dessus les contres du jeu */
{const L=GC4.lune,N=GC4.fin,o={la:L.astre,lv:L.devant,na:N.astre,nv:N.devant};
L.astre=function(c,u,T){o.la.call(L,c,u,T);if(CFK.on)CFK.lune.derriere(c,u,T)};L.devant=function(c,u,T,Lp,S){o.lv.call(L,c,u,T,Lp,S);if(CFK.on)CFK.lune.devant(c,u,T,Lp,S,__sPt(S,T,.6,-1.75))};
window.__finDos=()=>{if(CFK.on&&CFK.k==='fin'&&GC4.on&&GC4.k==='fin')return 1};N.devant=function(c,u,T,Lp,S){if(!CFK.on)return o.nv.call(N,c,u,T,Lp,S);const b=CFK.fin.lampe(u);o.nv.call(N,c,u,T,[b[0],b[1]],S);CFK.fin.devant(c,u,T,Lp,S)}}
