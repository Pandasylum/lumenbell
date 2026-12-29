/* ================= La flamme dressée, cuite (LB.matiere.dresse) =================
   Une langue de feu qui monte d'un corps : la coulée (flot) peinte du pied à la pointe, quatre couches, sombre dehors, claire au cœur. Peinte en direct, elle demandait jusqu'à cent petites
   poses, et un corps en feu en porte vingt-quatre : plus de deux mille poses par image, trop pour n'importe quel PC (docs/decisions/2026-12-29-rythme-cines.md).
   Sa vie est une boucle (FLAMME_T.tour s) : ses images sont peintes une fois sur une seule toile, par matière, puis chaque langue est une seule pose, à sa taille, à sa pente et à son instant.
   dresse(c, x, y, h, l, pen, ph, n) : pied x, y ; h hauteur, l demi-largeur, pen de combien la pointe penche ; ph son instant dans la boucle, en radians ; n matière (feu).
   dresseCuit(n) : ses images à cuire, une par yield (LB.prep). */
LB.FLAMME_T={tour:.838,n:36,col:9,w:200,h:236,H:150,L:25,pied:190,fin:.75};   /* boucle (s), images, colonnes ; case, hauteur et demi-largeur de la flamme peinte, son pied dans la case (unités) ; fin : pixels par unité, une matière floue n'a pas besoin de plus */
{const M=LB.matiere,{cl,flot,trajet}=M,K=LB.FLAMME_T,PI=Math.PI,TAU=PI*2,sm=v=>{v=cl(v);return v*v*(3-2*v)},S={};
const image=(c,n,i)=>{const p=i/K.n,X=u=>[Math.sin(p*TAU-u*5)*13*u,-K.H*u],W=u=>K.L*Math.pow(1-u,1.05)*(1.15+.35*Math.sin(PI*Math.min(1,u*1.8)));c.save();c.scale(K.fin,K.fin);c.translate((i%K.col+.5)*K.w,Math.floor(i/K.col)*K.h+K.pied);const a=c.globalAlpha;
  for(const [m0,m,l,v,f,al] of [[0,1,1.1,.26,200,.5],[.1,.92,.84,.44,230,.75],[.2,.8,.54,.6,260,.75],[.27,.62,.3,.8,280,.6]]){c.globalAlpha=a*al;flot(c,trajet(X,q=>W(q)*l*Math.pow(sm((q-m0)/.22+.15),.7),m0,m,14),p*K.tour,n,v,f,0,.55,K.tour)}c.restore()};
const cle=n=>typeof n==='string'?n:n.join();
function* cuit(n){const k=cle(n);LB.mem.use('flammes');let q=S[k];if(!q){const e=document.createElement('canvas');e.width=K.w*K.col*K.fin;e.height=K.h*Math.ceil(K.n/K.col)*K.fin;q=S[k]={e,i:0}}while(q.i<K.n){image(q.e.getContext('2d'),n,q.i++);if(q.i<K.n)yield}}
if(LB.mem.set)LB.mem.set('flammes',{uses:['p1','p2','p3','combat','phase1','phase2','phase3'],free:()=>{for(const k in S){LB.mem.zero(S[k].e);delete S[k]}}});
M.dresseCuit=n=>cuit(n||'feu');
M.dresse=(c,x,y,h,l,pen,ph,n)=>{if(h<2||l<.5)return;n=n||'feu';let q=S[cle(n)];if(!q||q.i<K.n){for(const _ of cuit(n));q=S[cle(n)]}LB.mem.use('flammes');const i=Math.floor(((ph/TAU)%1+1)%1*K.n)%K.n;
  c.save();c.transform(l/K.L,0,-pen/K.H,h/K.H,x,y);c.drawImage(q.e,(i%K.col)*K.w*K.fin,Math.floor(i/K.col)*K.h*K.fin,K.w*K.fin,K.h*K.fin,-K.w/2,-K.pied,K.w,K.h);c.restore()};
}
