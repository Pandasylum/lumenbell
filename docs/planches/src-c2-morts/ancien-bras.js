/* ---- l'épaule : la cloche est montée sur l'axe du bras, elle s'ouvre avec lui et claque en butée (r : écart du bras à sa position de repos) ---- */
const EP1=-.18,EP0=.62,EPAX=30;
function EPAU(c,n,rep_,r,eg,s){const k='tr'+n,o=Z[k]==null?0:Z[k];let u=s*r;while(u-o>PI)u-=TAU;while(u-o<-PI)u+=TAU;if(u>2.2)u-=TAU;if(u<-4.1)u+=TAU;Z[k]=u;   /* l'angle est suivi sans saut : bras levé, elle reste ouverte vers l'extérieur */
  const a=res('ax'+n,s*max(-1,min(.45,u*.66)),24,.5)+.3*eg;c.rotate(rep_);c.translate(0,-EPAX);c.rotate(a);c.translate(0,EPAX)}
/* bras mené par ses deux axes : l'épaule et le coude tournent, la main décrit un arc au lieu de couper tout droit ; il monte toujours par l'extérieur */
function AXES(S,A,B_,w,l1,l2){const d=(a,b)=>{let e=ad(a,b);if(e>2.1)e-=TAU;return e},a1=A.a1+d(B_.a1,A.a1)*w,a2=A.a2+d(B_.a2,A.a2)*w,ex=S[0]+cos(a1)*l1,ey=S[1]+sin(a1)*l1;return{a1,a2,ex,ey,hx:ex+cos(a2)*l2,hy:ey+sin(a2)*l2}}
/* ce que le buste vient de tourner, rendu aux rouages */
const TOUR=(p,s)=>{const v=p*1.2-s*1.5,o=Z.tour==null?v:Z.tour;Z.tour=v;return v-o};
