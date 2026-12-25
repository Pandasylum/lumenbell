/* Chapitre IV : trois contres. Chaque scène est une vraie scène du jeu (coups déjà arrêtés), redessinée à n'importe quel instant ; t = 0 au départ du contre */
{LB.scene.touche=()=>false;for(const k of ['won','lost','unlock','award','spoil','hit','phase'])if(LB.feats[k])LB.feats[k]=()=>{};try{LB.audio.play=()=>null}catch(e){}
const D=1/60,cnv=document.createElement('canvas');cnv.width=1280;cnv.height=720;const x4=cnv.getContext('2d');let cur=null,q=null;
const pas=n=>{for(let i=0;i<n;i++){gt+=D;avance(D)}},cale=n=>{commence('normal',true);LB.scene.fin();if(n>1){entre(n);LB.scene.fin()}for(let i=0;i<4000&&!(n===2?S.g.pret:S.g3.pret);i++)pas(1);LB.lecon.faite=()=>true;combat()};
const contre2=s=>{s.b.forEach(b=>{b.res='ok';b.choc=1});s.ok=s.b.length;s.c={k:s.fc,t:s.b[s.b.length-1].t+P2T.avant};s.th=s.c.t+P2T.contre[s.fc];s.K=SE4.cles(s,s.de);S.g.etat='contre';return s.t0+s.c.t};
const SC4={
 lustre:{len:5.2,pose(){cale(2);while(RON.prepare());for(let i=0;i<9&&SE4.prepare(SE4.PL4.L1);i++);S.bossHp=5;const G=S.g;G.sc=[];rage1P2();const d=contre2(scene());return{d,av(T){const h=d+1.5,on=T>=h;G.bl=on?1:0;G.part=on?2:1;G.tS=on?h:1e9;G.sec=on?[[h,9]]:[];S.bossHp=on?4:5}}}},
 forge:{len:8.4,pose(){cale(2);for(let i=0;i<9&&SE4.prepare(SE4.PL4.L2);i++);const G=S.g;G.bl=2;G.part=2;G.tS=gt-60;G.tB=gt-30;S.bossHp=1;G.sc=[];G.fi=[gt-20,gt-19,gt-18,gt-17,gt-16,gt-15];ultimeP2();const d=contre2(scene());return{d,av(T){const h=d+1.5;G.tF=T>=h?h+P2T.fin.brise:1e9;G.sec=T>=h?[[h,9]]:[]}}}}};
window.__CFP={n:8,scenes:Object.fromEntries(Object.entries(SC4).map(([k,s])=>[k,s.len])),toile:()=>cnv,pose(k,v,on){if(cur!==k){cur=k;q=SC4[k].pose();S.shake=0;S.mode='play'}CFK.on=on;CFK.k=k;CFK.u=v;S.shake=0;const T=q.d+v+1e-6;q.av(T);if(q.p3){gt=S.g3.t0+T;x4.setTransform(4/3,0,0,4/3,0,0);P3.render(x4,q.sg,T,gt)}else{gt=T;CFK.perce=on&&k==='forge'&&v>=1.5;peintP2(x4,T)}}}}
window.__ev=x=>eval(x);
/* l'esprit se pose par-dessus les contres du jeu : Avant, rien ne change */
{const G=GC4,F=G.forge,L=G.lune,N=G.fin,on=k=>CFK.on&&CFK.k===k,o={fd:F.derriere,fv:F.devant};
F.derriere=function(c,u,T){o.fd.call(F,c,u,T);if(CFK.on)CFK.forge.derriere(c,u)};F.devant=function(c,u,T,Lp){o.fv.call(F,c,u,T,Lp);if(CFK.on)CFK.forge.devant(c,u,T,Lp)}}
