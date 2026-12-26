/* ---------- le long flot de pages (planche docs/planches/audit-c4-pages.html) ----------
   les pages sortent du registre une à une, chacune prend sa place autour du Veilleur ; l'anneau est fermé quand il faut tenir, il accélère et se resserre, puis se défait dans la neige.
   PO : N pages ; v0, vitesse de l'anneau (rad/s) ; fl, vol jusqu'à l'orbite ; R, rayon au début et à la fin ; h, [bas, pas, étages] et rang, l'ordre des étages ; part, où elles rejoignent l'anneau (rad), en miroir si elles viennent de derrière ; en rage 2, les trois Frères se partagent les pages (q.rg, q.nb) ; defait, durée de la chute (s) ; colle, rayon quand le dôme se brise ou manque : elles s'abattent sur lui, puis s'éparpillent */
const PO={N:18,v0:5.6,v1:9,fl:.42,R:[164,132],h:[22,24,6],rang:[0,3,1,5,2,4],part:-.35,taille:[.5,1.35],defait:1.5,colle:46};
function pagesTour(c,b,q,st,P,T,cam,ph){const lg=q.long,cr=q.brise!=null,F=cr?q.brise+CASSE.chute:q.res==='rate'?q.tr:q.th+lg,e=T-F;if(T<q.t0-.3||e>8)return;const {w,sm,lp,pt,prof,HZ}=ORB,cx=VX+6,sol=VY+4,nb=q.nb||1,A0=q.dir<0?Math.PI-PO.part:PO.part,ec=(q.ch-cam)*sm(w(e,0,.3)),
    tour=u=>{let a=PO.v0*(Math.min(u,q.th)-q.th);if(u>q.th){const d=Math.min(u,F)-q.th;a+=PO.v0*d+(PO.v1-PO.v0)*d*d/(2*lg)}if(u>F){const d=Math.min(u-F,.7);a+=PO.v1*(d-d*d/1.4)}return a},
    k=sm(w(T,q.th-.7,q.th))*(1-sm(w(e,0,.4))),R=lp(lp(PO.R[0],PO.R[1],sm(w(T,q.th,q.th+lg))),PO.colle,cr?Math.pow(w(T,q.brise,F),2):q.res==='rate'?1:q.pince&&!q.res?Math.pow(w(T,q.th+CASSE.grace-CASSE.chute,q.th+CASSE.grace),2):0),a0=tour(T);
  if(ph==='sol'){if(!q.dup)ORB.ombre(c,cx,sol,R,.3*k);return}
  const dos=ph==='dos';if(dos)bookShape(c,P.hand[0]-cam,P.hand[1],es((T-(q.t0-.3))/.45)*(1-es((T-(F+.2))/.5)),q.dir);
  if(dos&&!q.dup)ORB.vents(c,cx,sol,T,{n:7,R,H:150,a:a0,al:.9*k},true);
  const L=[];for(let j=q.rg||0;j<PO.N;j+=nb){const ar=q.th-(PO.N-1-j)/PO.N*TAU/PO.v0,ne=ar-PO.fl,u=w(T,ne,ar);if(u<=0)continue;
    const a=A0+a0-tour(ar),h=PO.h[0]+PO.rang[j%PO.h[2]]*PO.h[1]+4*Math.sin(T*5+j*2),s=sm(u),br=1-Math.exp(-Math.max(0,e)*2.6),tb=es((e-.12-.25*HZ(j,3))/PO.defait),p=pt(cx,sol,a,R+(40+90*HZ(j,1))*br,h),z=p[2],
      x=lp(P.hand[0]-cam,p[0],s)+ec,y=lp(lp(P.hand[1]-8,p[1],s)-34*Math.sin(Math.PI*s)-24*Math.sin(Math.PI*Math.min(1,br))*(1-tb),VY+7+z*16+(j%3)*3,tb),d=z<0&&u>=1;
    L.push([x,y,s<1?lp(.2,z,s):z,lp(lp(1,Math.max(.34,Math.abs(Math.sin(a))),s),1,tb),.1*Math.cos(a)+.16*Math.sin(T*3+j)*(1-tb)+(j%5-2)*.2*tb,lp(.75+.25*Math.sin(T*4+j*1.9),.3,tb)*(d&&tb<.5?-1:1),(PO.taille[0]+PO.taille[1]*s)*prof(z),j])}
  L.sort((m,n)=>m[2]-n[2]);for(const [x,y,z,sx,a,f,s] of L){if((z<0)!==dos)continue;c.save();c.translate(x,y);c.scale(sx,1);pageShape(c,0,0,a,f,s);c.restore()}
  if(!dos&&!q.dup)ORB.vents(c,cx,sol,T,{n:7,R,H:130,a:a0,al:.9*k},false)}
