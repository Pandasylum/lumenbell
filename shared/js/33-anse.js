/* ---------- LB.anse : l'anse commune des lanternes (Kevin, 27 déc. 2026 : « mal attaché (ça arrive souvent) ») ----------
   Une seule anse de fer pour toutes les lanternes portées : deux pattes rivées aux épaules du toit, un arc forgé qui passe au-dessus de la cheminée, et le creux d'en haut, là où le doigt, le croc ou l'anneau la prend.
   LB.anse(c,K,w,y0,y1,e,v) dans le repère de la lanterne : K la chaîne commune de l'endroit (LB.chaine.de), ±w la place des pattes, y0 leur hauteur, y1 le haut de l'anse (la prise), e l'épaisseur du fer, v sa clarté.
   Elle se dessine avant les doigts qui la tiennent. La lanterne tourne autour de (0,y1), jamais autour de son milieu : sinon l'anse glisse de la main. */
LB.anse=(c,K,w,y0,y1,e,v)=>{v=v||.5;const h=y0-y1,p=new Path2D(),q=new Path2D();
  p.moveTo(-w,y0);p.bezierCurveTo(-w*1.12,y0-h*.62,-w*.62,y1+h*.06,-w*.2,y1);p.quadraticCurveTo(0,y1-e*.35,w*.2,y1);p.bezierCurveTo(w*.62,y1+h*.06,w*1.12,y0-h*.62,w,y0);
  K.fer(c,p,e,v,0,1);for(const d of [-w,w]){q.moveTo(d,y0-e*.5);q.lineTo(d,y0+e*1.3)}K.fer(c,q,e*1.9,v*.9,0,1);
  c.fillStyle='rgba(244,240,232,.55)';for(const d of [-w,w]){c.beginPath();c.arc(d-e*.15,y0+e*.1,e*.38,0,7);c.fill()}};
/* ---------- LB.battant : le battant d'une cloche vue par-dessous (Kevin, 28 déc. 2026 : « recaler le battant pour le "centrer" », puis « elle est encore plus devant ») ----------
   Il pend DEDANS : tout est découpé à l'ouverture, le bord proche (en haut) le recouvre, sa tige sort de l'ombre sans qu'on voie où elle commence, et il porte son ombre sur la paroi du fond.
   LB.battant(c,T,b,y,rx,ry,k,lum) : T la palette (rôle 'fer') ; b de -1 à 1, il touche un bord à chaque bout et reste au milieu tant qu'il ne frappe pas ; (0,y), rx, ry l'ouverture ; k la taille ; lum la lumière qui monte d'en dessous.
   À dessiner après la paroi et avant le bord proche. */
LB.battant=(c,T,b,y,rx,ry,k,lum)=>{const u=Math.max(0,Math.min(1,(Math.abs(b)-.35)/.55)),x=b*(.3+.7*u*u*(3-2*u))*(rx-13*k),yb=y-2*k,R=13*k,l=lum||0,
  lg=(a,z,L)=>{const g=c.createLinearGradient(0,a,0,z);for(const [q,f] of L)g.addColorStop(q,f);return g};
  c.save();c.beginPath();c.ellipse(0,y,rx,ry,0,0,7);c.clip();
  /* son ombre sur la paroi du fond, plus bas et décalée */c.save();c.translate(x*.94+R*.75,y+ry*.62);c.scale(1,.42);const o=c.createRadialGradient(0,0,0,0,0,R*2);o.addColorStop(0,'rgba(3,2,10,.62)');o.addColorStop(.45,'rgba(3,2,10,.4)');o.addColorStop(1,'rgba(3,2,10,0)');c.fillStyle=o;c.fillRect(-R*2,-R*2,R*4,R*4);c.restore();
  c.translate(x,yb);c.rotate(-Math.atan2(x,ry*4.5));
  /* la tige */c.fillStyle=lg(-ry*1.05,-R*.8,[[0,T('fer',.12,0)],[.3,T('fer',.14,.2)],[1,T('fer',.27)]]);c.beginPath();c.moveTo(-2.4*k,-ry*2);c.lineTo(2.4*k,-ry*2);c.lineTo(3.8*k,-R*.8);c.lineTo(-3.8*k,-R*.8);c.fill();
  /* la boule et son bout : le haut se perd dans le noir de la cloche, le bas prend un peu de jour froid */
  const p=new Path2D(),q=new Path2D();p.moveTo(-R,0);p.quadraticCurveTo(-R,-R,0,-R*1.05);p.quadraticCurveTo(R,-R,R,0);p.quadraticCurveTo(R*.94,R*.94,0,R);p.quadraticCurveTo(-R*.94,R*.94,-R,0);
  q.moveTo(-4.8*k,R*.86);q.lineTo(4.8*k,R*.86);q.lineTo(4.8*k,R*1.3);q.quadraticCurveTo(0,R*1.42,-4.8*k,R*1.3);q.closePath();
  c.fillStyle=lg(R*.8,R*1.4,[[0,T('fer',.04)],[.4,T('fer',.16)],[1,T('fer',.36+.1*l)]]);c.fill(q);
  c.fillStyle=lg(-R,R,[[0,T('fer',.11)],[.4,T('fer',.18)],[.8,T('fer',.28+.05*l)],[1,T('fer',.37+.07*l)]]);c.fill(p);
  c.clip(p);/* les coups de marteau */for(const [v,...P] of [[.5,-1,-.3,-.45,-.1,-.3,.6,-.7,1],[.44,.1,.15,.5,-.05,.62,.5,.2,.7],[.1,-.3,-.6,.15,-.4,0,.05,-.4,-.05],[.1,.6,-.5,1,-.3,1,.5,.72,.25]]){c.fillStyle=T('fer',v,.26);c.beginPath();for(let i=0;i<P.length;i+=2)c.lineTo(P[i]*R,P[i+1]*R);c.fill()}
  /* un reste de jour au fond de la joue, sans trait */const j=c.createRadialGradient(R*.2,R*1.05,0,R*.2,R*1.05,R*.95);j.addColorStop(0,'rgba(176,188,232,'+(.08+.12*l)+')');j.addColorStop(1,'rgba(176,188,232,0)');c.fillStyle=j;c.fill(p);c.restore()};
