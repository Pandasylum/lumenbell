/* ================= Cendre-Argent articulé ================= */
const CA3=Object.assign({},GT.REPOS,{x:668,s:.97,lame:1,oeil:1});
/* ce que le géant porte en plus : lumière entre les plaques, silhouette dans le dos, lame */
function habit(p,t,amb,X,q){return{k:1,e:6+2*q,lant:p.lantG?p.lantG(t):1,lame:!p.lameA||t>p.lameA?c=>CA.lame(c,amb,q):null,dos:(c,G)=>{CA.lueur(c,0,-250,300,.34+.1*q);CA.ronde(c,amb,false);c.save();pencher3(c,X.P.rot);c.fillStyle=T('argent',.86);lisse(c,[[-104,-300],[-40,-330],[40,-330],[112,-306],[118,-250],[84,-200],[70,-150],[-60,-150],[-86,-204],[-116,-250]],1);c.fill();CA.lueur(c,-6,-236,170,.8);c.restore()}}}
const pencher3=(c,r)=>{c.translate(6,-186);c.rotate(r);c.translate(-6,186)};
function parure(c,p,t,amb,X,q){}
function dessCoeur(c,t,o,X){}
const p2Test=()=>({id:'t2',g:'T',lab:'t2',len:6,ca:1,beats:[],base:CA3,K:[[0,{}],[2,{}],[2.5,{rot:-.3,dy:20}],[6,{}]],S:[[0,{...PO.frappe,x:430,a:1}]],mil(c,t,X){lien(c,t,X.G.coeur,X.sil(t,'flanc'),1,3);SIL.draw(c,X.S,t,X.S)}});
