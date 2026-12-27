/* la planche des esprits : chacun arrive, vit, contre, pousse */
const vide=(len,f,cam,lu)=>()=>P3.scene({len,beats:[],cam:cam||(()=>[1.3,HX+20,250]),um:()=>({mainG:0,mainD:0}),dos:f,dev(c,t,a){E7.eclaire(c,0,HX,GY,lu?lu(t):1)}},{d:'N',rate:0});
/* l'attaque où il aide, jouée en entier ; seul l'aidant change */
const AI7=n=>m=>P3.scene([0,A1,A2,A3,A4,A5,A6][n](m.d,m.rate),m);
const elan=(t,a,b)=>sm(w(t,a,a+.35))*(1-sm(w(t,b,b+.7)));
const PLANS=[{g:'I. Le Colosse',id:'arr0',lab:'Il arrive et frappe',rate:0,fait:vide(6,(c,t,a)=>{E7.colosse(c,t-2.1,a,{libre:0})},t=>{const q=sm(w(t,1.5,2.05))*(1-sm(w(t,3.7,5.2)));return[1.18-.06*q,250+95*q,232-12*q]},t=>sm(w(t,.7,1.2))*(1-.6*sm(w(t,1.7,2.05))*(1-sm(w(t,4,5)))))},
 {g:'I. Le Colosse',id:'a1',lab:'Dans l’attaque de la paume',rate:0,dif:'FND',noms:{},fait:AI7(1)},
 {g:'I. Le Colosse',id:'vit0',lab:'Il vit',rate:0,fait:vide(6,(c,t,a)=>{E7.esprit(c,0,HX-95,GY-6,a,{s:1.1,P:E7.vie(FA7.Gk[0].r,a,0),oeil:E7.oeil7(a,0)})})},
 {g:'I. Le Colosse',id:'pou0',lab:'Il pousse au rayon',rate:0,fait:vide(4,(c,t,a)=>{E7.pousse(c,0,HX-105,GY-6,1.1,elan(t,1,2.4),a,[HX+60,GY-120])})},
 {g:'I. Le Colosse',id:'vit0p',lab:'Tour perdue',rate:0,fait:vide(6,(c,t,a)=>{E7.esprit(c,0,HX-95,GY-6,a,{s:1.1,pale:1,P:E7.vie(FA7.Gk[0].r,a,0)})})}];
const CAM7=(h,f)=>t=>{const q=sm(w(t,h-.6,h-.05))*(1-sm(w(t,h+1.6,h+3.1)));return[1.18-.06*q,250+95*q,232-12*q]};
PLANS.push({g:'II. L’Ancien',id:'arr1',lab:'Il arrive et cloue',rate:0,fait:vide(6.4,(c,t,a)=>{E7.ancien(c,t-2.2,a)},CAM7(2.2))},
 {g:'II. L’Ancien',id:'a2',lab:'Dans l’attaque du bras',rate:0,dif:'FND',noms:{},fait:AI7(2)},
 {g:'II. L’Ancien',id:'vit1',lab:'Il vit',rate:0,fait:vide(6,(c,t,a)=>{E7.esprit(c,1,HX-95,GY-6,a,{s:1.1,P:E7.vie(FA7.Gk[1].r,a,1),oeil:E7.oeil7(a,1)})})},
 {g:'II. L’Ancien',id:'pou1',lab:'Il pousse au rayon',rate:0,fait:vide(4,(c,t,a)=>{E7.pousse(c,1,HX-105,GY-6,1.1,elan(t,1,2.4),a,[HX+60,GY-120])})},
 {g:'II. L’Ancien',id:'vit1p',lab:'Tour perdue',rate:0,fait:vide(6,(c,t,a)=>{E7.esprit(c,1,HX-95,GY-6,a,{s:1.1,pale:1,P:E7.vie(FA7.Gk[1].r,a,1)})})});
/* les plans communs à chaque esprit */const TA7=[1,1,1,1.16,1,1],RESTE=(g,k)=>[{g,id:'vit'+k,lab:(k===3?'Il':'Elle')+' vit',rate:0,fait:vide(6,(c,t,a)=>{E7.esprit(c,k,HX-95,GY-6,a,{s:1.1*TA7[k],P:E7.vie(FA7.Gk[k].r,a,k),oeil:E7.oeil7(a,k)})})},
 {g,id:'pou'+k,lab:(k===3?'Il':'Elle')+' pousse au rayon',rate:0,fait:vide(4,(c,t,a)=>{E7.pousse(c,k,HX-105,GY-6,1.1*TA7[k],elan(t,1,2.4),a,[HX+60,GY-120])})},
 {g,id:'vit'+k+'p',lab:'Tour perdue',rate:0,fait:vide(6,(c,t,a)=>{E7.esprit(c,k,HX-95,GY-6,a,{s:1.1*TA7[k],pale:1,P:E7.vie(FA7.Gk[k].r,a,k)})})}];
PLANS.push({g:'III. Le Cerf',id:'arr2',lab:'Elle arrive et jette',rate:0,fait:vide(5.6,(c,t,a)=>{E7.cerf(c,t-2.2,a)},()=>[1.12,300,240])},{g:'III. Le Cerf',id:'a3',lab:'Dans l’attaque des fils',rate:0,dif:'FND',noms:{},fait:AI7(3)},...RESTE('III. Le Cerf',2));
/* le trait de gel, seul : ce que l'attaque du regard dessine */
PLANS.push({g:'IV. Le Scribe',id:'arr3',lab:'Il arrive et gèle',rate:0,fait:vide(6,(c,t,a)=>{E7.scribe(c,t-2.3,a)},()=>[1.12,300,240])},{g:'IV. Le Scribe',id:'a4',lab:'Dans l’attaque du regard',rate:0,dif:'FND',noms:{},fait:AI7(4)},...RESTE('IV. Le Scribe',3));
/* un pan de tour pour rien : ce qu'il arrache dans l'attaque 5 */
PLANS.push({g:'V. La Désenchaînée',id:'arr4',lab:'Elle arrive et arrache',rate:0,fait:vide(6.6,(c,t,a)=>{E7.desenchaine(c,t-3,a)},()=>[1.06,320,236])},{g:'V. La Désenchaînée',id:'a5',lab:'Dans l’attaque de la tour',rate:0,dif:'FND',noms:{},fait:AI7(5)},...RESTE('V. La Désenchaînée',4));
PLANS.push({g:'VI. Le Dragon',id:'arr5',lab:'Elle arrive et souffle',rate:0,fait:vide(6.4,(c,t,a)=>{E7.dragon(c,t-3,a)},()=>[1.06,320,226])},{g:'VI. Le Dragon',id:'a6',lab:'Dans l’attaque du cri',rate:0,dif:'FND',noms:{},fait:AI7(6)},{g:'VI. Le Dragon',id:'a6p',lab:'Dans l’attaque du cri, tour perdue',rate:0,dif:'FND',noms:{},fait:m=>P3.scene(A6(m.d,m.rate,1),m)},...RESTE('VI. Le Dragon',5));
/* les six ensemble : derrière nous, puis au rayon ultime */
PLANS.push({g:'Les six',id:'a8',lab:'Au rayon ultime',rate:0,dif:'FND',noms:{},fait:m=>P3.scene(A8(m.d,m.rate),m)});
