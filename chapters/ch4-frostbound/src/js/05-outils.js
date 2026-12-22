/* ---------- petits outils de dessin du chapitre ---------- */
const TAU=Math.PI*2,cl=(v,a,b)=>v<(a==null?0:a)?(a==null?0:a):v>(b==null?1:b)?(b==null?1:b):v;
const lerp=(a,b,u)=>a+(b-a)*u,es=u=>{u=cl(u);return u*u*(3-2*u)},ez=u=>{u=cl(u);return u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2};   /* es : départ et arrivée doux ; ez : plus nerveux */
const bell=x=>{x=Math.abs(x);return x>=1?0:Math.pow(Math.cos(x*Math.PI/2),2)};   /* cloche : 1 en 0, 0 au-delà de 1 */
const L2=(a,b,u)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)],rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
