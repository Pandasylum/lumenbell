const SC_={foret:[foret_(false),foret_(true)],perdu:[perdu,vieux5a],tour:[tour5,vieux5b],naiss:[naissance,vieux1],egares:[egares,vieux2],cerf:[cerf_,vieux3],chef:[tombe4,vieux4],fusion:[fusion,vieux4e]};
/* l'état du décor, dans l'ordre du chapitre : intact jusqu'au dernier contre du Chef, puis arbres rompus, sol brûlé après la Souche, tour éventrée après le Cerf */
const DEG_={foret:v=>[+(v>=9.5),99],perdu:()=>[0,99],egares:()=>[0,99],fusion:()=>[0,99],chef:v=>v>=1.25?[1,v-1.25]:[0,99],naiss:v=>v>=.95?[2,v-.95]:[1,99],cerf:()=>[2,99],tour:()=>[3,99]};
/* les marques au sol, dans le même ordre : 0 rien, 1 les fentes du perdu, 2 + la charge du Chef, 3 + les restes de la souche (partis avec le Cerf : la fin du jeu n'en garde aucun) */
const MARQ_={foret:v=>v<9.6?1:3,perdu:()=>0,egares:()=>1,fusion:()=>1,chef:()=>1,naiss:()=>2,cerf:()=>3,tour:()=>2};
const marques_=n=>n?c=>{marques0(c);if(n>1)marques5(c);if(n>2)restesPoses(c)}:null;
/* la forêt, là où elle en est : 0,52 à la fin de la phase I, 1 en phase II, 2 en phase III ; elle recule quand le Cerf naît, repousse derrière lui, et se rouvre quand il meurt. La scène « forêt » pose la sienne */
const BOIS_={foret:g6,egares:()=>.52,fusion:v=>mel(.52,1,lis(fen(v,1,9))),chef:()=>1,naiss:v=>v<N1.choc?1:mel(1,1.6,vif(fen(v,N1.choc+.1,N1.fin))),cerf:()=>2};
const at=(c,v,n)=>{const m=ctxMain.canvas;if(m.width!==c.canvas.width){m.width=c.canvas.width;m.height=c.canvas.height}c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';const av=n[0]==='_',z=av?[0,99]:DEG_[n](v);CFK.deg=z[0];CFK.da=z[1];CFK.sol=av?null:marques_(MARQ_[n](v));CFK.bois=!av&&BOIS_[n]?(x,t,plans)=>foret6(x,S.ph,BOIS_[n](v),t,{plans}):null;SC_[av?n.slice(1):n][av?1:0](c,v)};
