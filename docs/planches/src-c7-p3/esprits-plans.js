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
const CAM7=(h,f)=>t=>{const q=sm(w(t,h-.6,h-.05))*(1-sm(w(t,h+1.6,h+3.1)));return[1.18-.06*q,250+95*q,232-12*q]};
PLANS.push({g:'II. L’Ancien',id:'arr1',lab:'Il arrive et cloue',rate:0,fait:vide(6.4,(c,t,a)=>{E7.ancien(c,t-2.2,a)},CAM7(2.2))},
 {g:'II. L’Ancien',id:'vit1',lab:'Il vit',rate:0,fait:vide(6,(c,t,a)=>{E7.esprit(c,1,HX-95,GY-6,a,{s:1.1,P:E7.vie(FA7.Gk[1].r,a,1),oeil:E7.oeil7(a,1)})})},
 {g:'II. L’Ancien',id:'pou1',lab:'Il pousse au rayon',rate:0,fait:vide(4,(c,t,a)=>{E7.pousse(c,1,HX-105,GY-6,1.1,elan(t,1,2.4),a,[HX+60,GY-120])})},
 {g:'II. L’Ancien',id:'vit1p',lab:'Tour perdue',rate:0,fait:vide(6,(c,t,a)=>{E7.esprit(c,1,HX-95,GY-6,a,{s:1.1,pale:1,P:E7.vie(FA7.Gk[1].r,a,1)})})});
/*BRUT*/PLANS.push({g:'x',id:'brut',lab:'x',rate:0,fait:vide(6,(c,t,a)=>{for(let k=1;k<6;k++){c.save();c.translate(-130+k*150,330);c.scale(.62,.62);const m0=c.getTransform(),P=FA7.G[k](-9),pt=(g,L)=>{for(const [x,y,q] of L){g.fillStyle=q;g.fillRect(x-1.5,y-1.5,3,3)}};let mt;FA7.dessin(c,k,a,P,{lum:0,eveil:0,surT:g=>{mt=g.getTransform()}},1);c.save();c.setTransform(mt);pt(c,[[0,0,'red'],[0,-20,'orange'],[0,-40,'yellow'],[0,-60,'lime'],[0,-80,'cyan'],[-20,-40,'magenta'],[20,-40,'white']]);c.restore();c.save();c.translate(P.x,P.y);c.rotate(P.a);pt(c,[[0,0,'red'],[0,-40,'yellow'],[0,-80,'lime'],[0,-112,'cyan'],[0,60,'magenta']]);c.restore();c.restore()}},()=>[1.3,320,300])});
