/* ---------- petits outils de dessin du chapitre ---------- */
const TAU=Math.PI*2,cl=(v,a,b)=>v<(a==null?0:a)?(a==null?0:a):v>(b==null?1:b)?(b==null?1:b):v;
const lerp=(a,b,u)=>a+(b-a)*u,es=u=>{u=cl(u);return u*u*(3-2*u)},ez=u=>{u=cl(u);return u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2};   /* es : départ et arrivée doux ; ez : plus nerveux */
const bell=x=>{x=Math.abs(x);return x>=1?0:Math.pow(Math.cos(x*Math.PI/2),2)};   /* cloche : 1 en 0, 0 au-delà de 1 */
/* piste : clés [instant, valeur, allure] (a : départ lent, d : arrivée douce, l : régulier, rien : les deux)  ; secousse : tremblement qui s'amortit ; avancee : de 0 à 1 depuis a, en d secondes */
const piste=L=>t=>{if(t<=L[0][0])return L[0][1];const n=L.length;if(t>=L[n-1][0])return L[n-1][1];let i=1;while(L[i][0]<t)i++;const a=L[i-1],b=L[i],m=b[2];let u=(t-a[0])/(b[0]-a[0]);u=m==='a'?u*u:m==='d'?1-(1-u)*(1-u):m==='l'?u:u*u*(3-2*u);return a[1]+(b[1]-a[1])*u};
const secousse=(t,t0,A,w,k)=>t<t0?0:A*Math.sin((t-t0)*w)*Math.exp(-(t-t0)*k),avancee=(t,a,d)=>cl((t-a)/d);
/* ce que le cadre montre : [gauche, droite] dans les unités de la scène ; sert à ne pas dessiner hors champ pendant les gros plans */
const cadreX=c=>{const m=c.getTransform();return[-m.e/m.a,(c.canvas.width-m.e)/m.a]};
const L2=(a,b,u)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)],rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
