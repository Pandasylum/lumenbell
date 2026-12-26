/* la planche des esprits : chacun arrive, vit, contre, pousse */
const vide=(len,f,cam,lu)=>()=>P3.scene({len,beats:[],cam:cam||(()=>[1.3,HX+20,250]),um:()=>({mainG:0,mainD:0}),dos:f,dev(c,t,a){E7.eclaire(c,0,HX,GY,lu?lu(t):1)}},{d:'N',rate:0});
/* l'attaque où il aide, jouée en entier ; seul l'aidant change */
const AI7=m=>{const A=A1(m.d,m.rate),b=A.beats.find(q=>q.k==='mart'),h=b.t1+.62;return P3.scene(A,m)};
const elan=(t,a,b)=>sm(w(t,a,a+.35))*(1-sm(w(t,b,b+.7)));
const PLANS=[{g:'I. Le Colosse',id:'arr0',lab:'Il arrive et frappe',rate:0,fait:vide(6,(c,t,a)=>{E7.colosse(c,t-2.1,a,{libre:0})},t=>{const q=sm(w(t,1.5,2.05))*(1-sm(w(t,3.7,5.2)));return[1.18-.06*q,250+95*q,232-12*q]},t=>sm(w(t,.7,1.2))*(1-.6*sm(w(t,1.7,2.05))*(1-sm(w(t,4,5)))))},
 {g:'I. Le Colosse',id:'a1',lab:'Dans l’attaque de la paume',rate:0,dif:'FND',noms:{},fait:AI7},
 {g:'I. Le Colosse',id:'vit0',lab:'Il vit',rate:0,fait:vide(6,(c,t,a)=>{E7.esprit(c,0,HX-95,GY-6,a,{s:1.1,P:E7.vie(FA7.Gk[0].r,a,0),oeil:E7.oeil7(a,0)})})},
 {g:'I. Le Colosse',id:'pou0',lab:'Il pousse au rayon',rate:0,fait:vide(4,(c,t,a)=>{E7.pousse(c,0,HX-105,GY-6,1.1,elan(t,1,2.4),a,[HX+60,GY-120])})},
 {g:'I. Le Colosse',id:'vit0p',lab:'Tour perdue',rate:0,fait:vide(6,(c,t,a)=>{E7.esprit(c,0,HX-95,GY-6,a,{s:1.1,pale:1,P:E7.vie(FA7.Gk[0].r,a,0)})})}];
