/* ---- l'épaule : le bras est monté DANS sa cloche. L'axe est sous la calotte, le bras sort par l'ouverture, et la cloche tourne d'un bloc avec lui ----
   Ordre du dessin : la cloche et son creux, le haut du bras, puis la face avant de la cloche (sans creux) qui recouvre la racine du bras. */
const AXN=[104,-262],AXF=[-88,-264],LN1=86,LF1=90,EPAX=30;   /* axes des deux épaules (repère du buste), longueur du haut du bras depuis l'axe, profondeur de l'axe dans la cloche */
/* l'angle suivi sans saut, avec le léger jeu d'une pièce de métal */
function JEU(n,r){const k='tr'+n,o=Z[k]==null?r:Z[k];let u=r;while(u-o>PI)u-=TAU;while(u-o<-PI)u+=TAU;Z[k]=u;const a=res('ax'+n,u,46,.42);return u+max(-.11,min(.11,a-u))}
function EPAU(c,S,a,s,key){c.save();c.translate(S[0],S[1]);c.rotate(a);c.scale(s,s);c.translate(0,EPAX);if(key.length===3)note(c,key==='epN'?'ep1':'ep0');put(c,key);c.restore()}
/* bras mené par ses deux axes : l'épaule et le coude tournent, la main décrit un arc au lieu de couper tout droit ; il monte toujours par l'extérieur */
function AXES(S,A,B_,w,l1,l2){const d=(a,b)=>{let e=ad(a,b);if(e>2.1)e-=TAU;return e},a1=A.a1+d(B_.a1,A.a1)*w,a2=A.a2+d(B_.a2,A.a2)*w,ex=S[0]+cos(a1)*l1,ey=S[1]+sin(a1)*l1;return{a1,a2,ex,ey,hx:ex+cos(a2)*l2,hy:ey+sin(a2)*l2}}
/* le coude pend : des deux plis possibles, le plus bas ; il change de côté en passant par-dessous, sans saut. La main reste exactement où le geste la veut */
function COUDE(n,S,H,l1,l2){const A=ik(S[0],S[1],H[0],H[1],l1,l2,1),B_=ik(S[0],S[1],H[0],H[1],l1,l2,-1),e=(A.ey-B_.ey)/l1,k='cs'+n;if(Z[k]==null)Z[k]=e>.12?1:0;else if(e>.25)Z[k]=1;else if(e<.12)Z[k]=0;
  const w=suit('cd'+n,Z[k],24);if(w<.004)return B_;if(w>.996)return A;const a1=B_.a1+ad(A.a1,B_.a1)*w,ex=S[0]+cos(a1)*l1,ey=S[1]+sin(a1)*l1;return{a1,ex,ey,hx:A.hx,hy:A.hy,a2:at2(A.hy-ey,A.hx-ex)}}
/* ce que le buste vient de tourner, rendu aux rouages */
const TOUR=(p,s)=>{const v=p*1.2-s*1.5,o=Z.tour==null?v:Z.tour;Z.tour=v;return v-o};
