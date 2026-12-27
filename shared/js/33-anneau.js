/* ---------- LB.anneauNom : l'anneau au nom effacé ----------
   Le maillon du serment, dans la main de pierre du Colosse : un plat de fer refermé, avec son épaisseur, sa paroi intérieure, sa soudure de forge, sa rouille.
   Le nom a été gravé dans la face puis limé : il n'en reste que des jambages, aucune lettre ne se lit.
   Kevin, 27 déc. 2026 : « à le rendre plus jolies et dans la DA », puis « anneau oui ». Un seul dessin : décision docs/decisions/2026-12-27-anneau-colosse.md.
   anneauNom(c, x, y, s) : x, y le milieu de la paume, s l'échelle (1 : 43 de large) ; il porte son ombre de contact. Peint une fois, puis posé. */
{const {TAU,cl,lp,rn,poly,css,ramp}=LB.vol;
const FER=['#0d0a18','#1f1b30','#3a3550','#645d78','#9a92a8','#d8cfd8','#fff3dc'],ROU=['#25100f','#4e2320','#7e3f33','#ae6547','#d99a72','#f6d8b4'];
const col=(R,v,a)=>css(ramp(R,v),a==null?1:a);
function peint(c){
 /* un vrai anneau : un plat de fer refermé, posé sur la main ; R rayon, E épaisseur du plat, H sa hauteur, k aplatissement de la vue */
 const R=20.5,E=5.8,H=8.6,k=.56,s3=Math.sqrt(1-k*k),N=96,r=rn(23);
 /* les pans du marteau : larges et inégaux */const pans=(lo,hi)=>{const q=[];while(q.length<N){const l=lo+Math.floor(r()*(hi-lo+1)),v=r()-.5;for(let i=0;i<l&&q.length<N;i++)q.push(v+(i/l-.5)*.22)}return q};const n=pans(4,9),n2=pans(5,11),n3=pans(3,8);const g_=(q,i)=>q[(i%N+N)%N],m=i=>g_(n,i),bos=i=>{let q=0;for(let j=-3;j<4;j++)q+=m(i+j);return 1+.005*q};/* battu au marteau : jamais un cercle parfait */
 const P=(a,q,h,i)=>{const b=bos(i==null?0:i);return[Math.cos(a)*q*b,Math.sin(a)*q*b*k-h*s3]};
 c.save();c.rotate(-.17);
 /* son ombre : serrée au contact, plus douce au loin (la lune est derrière, à gauche) */
 c.save();c.lineCap='round';for(let i=0;i<14;i++){const u=i/13,w=lp(19,6.6,u),a=.03+.1*u*u,dx=lp(4.4,.7,u),dy=lp(5.2,1.1,u);c.strokeStyle='rgba(6,3,16,'+a+')';c.lineWidth=w;c.beginPath();c.ellipse(dx,dy,R-E/2,(R-E/2)*k,0,0,TAU);c.stroke()}c.restore();
 const A=i=>i/N*TAU;
 /* le dedans : la paroi du fond, qu'on voit par le trou */
 for(let i=N/2;i<N;i++){const a=A(i),b=A(i+1.06),v=.2+.16*Math.max(0,Math.cos(a)*.8)+.08*m(i);const q=[P(a,R-E,0,i),P(b,R-E,0,i+1),P(b,R-E,H,i+1),P(a,R-E,H,i)];poly(c,q,col(FER,v));const g=[P(a,R-E,0,i),P(b,R-E,0,i+1),P(b,R-E,H*.4,i+1),P(a,R-E,H*.4,i)];poly(c,g,col(FER,v-.12))}
 /* le dehors, face à nous : trois pans, le jour de la lune à gauche, la braise à droite */
 for(let i=-1;i<N/2+1;i++){const a=A(i),b=A(i+1.06),u=Math.cos((a+b)/2),v=.35-.2*u+.12*g_(n2,i);for(const [h0,h1,d] of [[0,.24,-.17],[.22,.8,0],[.78,1,.14]])poly(c,[P(a,R,H*h0,i),P(b,R,H*h0,i+1),P(b,R,H*h1,i+1),P(a,R,H*h1,i)],col(FER,v+d+(h0===0?.1*g_(n3,i):0)))}
 /* le dessus */
 for(let i=0;i<N;i++){const a=A(i),b=A(i+1.06),g=(a+b)/2,w=Math.max(0,-(Math.cos(g)*.6+Math.sin(g)*.8)),v=.5+.24*w+.13*m(i);for(const [e0,e1,d] of [[0,.2,.16],[.18,.82,0],[.8,1,-.12+.08*g_(n3,i)]])poly(c,[P(a,R-E*e0,H,i),P(b,R-E*e0,H,i+1),P(b,R-E*e1,H,i+1),P(a,R-E*e1,H,i)],col(FER,v+d))}
 /* la soudure de forge : le plat se referme, un talon passe sur l'autre */
 {const a=-.5;poly(c,[P(a,R+.25,H,2),P(a+.05,R+.2,H,2),P(a+.12,R-E,H,2),P(a+.04,R-E,H,2)],col(FER,.14,.9));poly(c,[P(a+.05,R+.2,H,2),P(a+.075,R+.2,H,2),P(a+.145,R-E,H,2),P(a+.12,R-E,H,2)],col(FER,.86,.7))}
 /* la rouille, dans les creux et au bas du plat */
 for(let i=0;i<58;i++){const a=[.35,1.02,2.75,3.6,5.3][i%5]+(r()-.5)*.55,av=Math.sin(a)>0&&r()<.62,z=.03+.07*r(),h=r()*r()*.55,l=.12+.2*r();if(av)poly(c,[P(a,R,H*h),P(a+z,R,H*h*.7),P(a+z*1.1,R,H*(h+l)),P(a+z*.3,R,H*(h+l*1.2))],col(ROU,.2+.36*r(),.42));else{const e=.35+.5*r();poly(c,[P(a,R-E*e,H),P(a+z,R-E*(e+.1),H),P(a+z*.9,R-E*Math.min(1,e+.32),H),P(a+z*.1,R-E*Math.min(1,e+.26),H)],col(ROU,.24+.36*r(),.36))}}
 /* le nom : des lettres creusées au burin dans la face, puis limées au milieu ; il en reste des jambages */
 const W=(a,h)=>P(a,R+.02,H*h),taille=(a,h0,h1,w,f)=>{/* une entaille en coin : fond noir, lèvre basse qui prend le jour */const q=w*.5,A0=W(a-q,h1),A1=W(a+q,h1),B1=W(a+q*.75,h0),B0=W(a-q*.75,h0);c.globalAlpha=f;poly(c,[A0,A1,B1,B0],col(FER,.03));poly(c,[W(a+q*.45,h1),W(a+q*1.25,h1),W(a+q*1.05,h0-.03),W(a+q*.35,h0)],col(FER,.8,.75));c.globalAlpha=1},
  trait=(a0,h0,a1,h1,f)=>{c.globalAlpha=f;const w=.075;poly(c,[W(a0,h0),W(a1,h1),W(a1,h1-w*1.3),W(a0,h0-w*1.3)],col(FER,.03));poly(c,[W(a0,h0-w*1.2),W(a1,h1-w*1.2),W(a1,h1-w*2),W(a0,h0-w*2)],col(FER,.8,.6));c.globalAlpha=1};
 taille(2.14,.2,.82,.05,.95);trait(2.14,.5,2.03,.62,.7);
 taille(1.9,.36,.82,.05,.85);
 taille(1.7,.2,.58,.05,.7);trait(1.7,.36,1.58,.34,.6);
 taille(1.46,.52,.8,.045,.4);taille(1.31,.2,.42,.045,.4);
 taille(1.12,.2,.7,.045,.6);
 taille(.93,.2,.82,.042,.85);trait(.93,.52,.84,.4,.7);
 /* la lime : une plage plus claire où la face est mangée, des rayures serrées, toutes du même geste */
 for(let i=0;i<5;i++){const a=1.72-.14*i,h=.3+.1*(i%3);c.globalAlpha=.34;poly(c,[W(a,h),W(a-.2,h+.12),W(a-.24,h+.42),W(a-.04,h+.32)],col(FER,.5+.05*(i%2)));c.globalAlpha=1}
 for(let i=0;i<24;i++){const a=1.8-.66*r(),h=.16+.55*r(),l=.09+.13*r();c.strokeStyle=col(FER,i%3?.74:.16,.6);c.lineWidth=.16+.2*r();c.beginPath();c.moveTo(...W(a,h));c.lineTo(...W(a-l,h+.2));c.stroke()}
 /* les arêtes : la lune en haut à gauche, un reste de braise en bas à droite */
 const arc=(a0,a1,q,h,w,C,al)=>{/* un filet plein qui s'affine aux bouts et s'interrompt où le marteau a mordu */const A_=[],B_=[];for(let i=0;i<=44;i++){const u=i/44,a=lp(a0,a1,u),f=w*.5*Math.pow(Math.sin(Math.PI*u),.6)*(.62+.38*Math.sin(u*23+a0*5));const e=P(a,q,h),ux=Math.cos(a),uy=Math.sin(a);A_.push([e[0]+ux*f,e[1]+uy*f]);B_.unshift([e[0]-ux*f,e[1]-uy*f])}c.globalAlpha=al;poly(c,A_.concat(B_),C);c.globalAlpha=1};
 arc(2.2,5.1,R-.25,H,1,'#fff6e4',.95);arc(.1,1.5,R-E+.1,H,.7,'#e9dff0',.75);arc(-.1,1.2,R,H,.7,'#ffc58a',.8);arc(.1,1.1,R,.25,.7,'#d9824a',.5);
 c.restore()}
const NET=[8,3],DEMI=[34,28],CV=[];   /* NET : points peints par unité, de près et de loin ; DEMI : demi-taille de l'image */
LB.anneauNom=(c,x,y,s)=>{s=s||1;const M=c.getTransform(),k=Math.hypot(M.a,M.b)*s,i=k>NET[1]?0:1,[w,h]=DEMI,e=CV[i]||(CV[i]=LB.cacheLayer(w*2,h*2,q=>{q.translate(w,h);peint(q)},{k:NET[i]}));
 c.drawImage(e,x+(4-w)*s,y+(-1-h)*s,w*2*s,h*2*s)}}
