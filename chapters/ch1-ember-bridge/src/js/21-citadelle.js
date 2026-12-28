/* ---------- la citadelle des Veilleurs : une seule pièce pour la cour du tutoriel (site) et les lointains du Chapitre I (docs/decisions/2026-12-28-aelwid-c1.md) ----------
   citadelle(c, o) la peint en place (éperon, terrasse et brume ; o.seule : sans eux, avec la neige) ; loin(c, o) la pose à l'échelle sur une montagne du décor qui l'appelle.
   Liste aussi site/src/parts.txt : modifier ici change la cour et le Chapitre I. */
const CITA=(()=>{const {TAU,cl,lp,rn,mk,lg,poly,css,ramp,teinte,piton}=LB.vol;
const HZ=258,MG=160,W=960+2*MG,BO=['#150c12','#321f22','#573831','#84583f','#b98659','#f0c890'];
const trait=(c,p,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()};
const CI=['#33234a','#4a3259','#6a4769','#93647a','#cf957f','#ffe2c4'];
/* les pierres et les ardoises sont celles du bâti commun (shared/js/33-bati.js), noyées dans l'air du soir ; la lune est à droite */
/* J : d'où vient le jour (1 à droite), hy : la hauteur de l'œil, n : neige fine (lointains d'hiver) ; réglés à chaque dessin */
const AE={J:1,hy:HZ,n:0};
const RC={pierre:CI,laiton:BO,bure:['#1c1330','#33234a','#543a63','#7a5472','#b07f86','#f0c8ae'],toit:['#241a3e','#3b2b56','#5a4270','#86607f','#c69189','#ffe0c4'],corne:BO,ombre:CI,etole:['#4a3259','#7c5772','#b3808a','#dba690','#f6cdaa','#fff0da'],fer:['#1c1330','#33234a','#5a4270','#93647a','#cf957f','#ffe2c4'],lum:['#3a1a1c','#7a3a24','#c9743c','#f3b56a','#ffd999','#fff3d6']},OEIL=(x,y)=>LB.vol.vue({x,y,s:1,hy:AE.hy});
/* une tour au loin : x, b son pied, w demi-largeur, top - toit la pointe ; o.f : ses fenêtres, [de côté, sous la corniche] */
function tourL(c,x,b,w,top,toit,sd,o){o=o||{};const q=w*.84,h=b-top+toit-17-q*2.9,k=o.k||0;LB.vol.tourelle6(c,OEIL(x-(o.z?(x-335)*-o.z/1150:0),b),0,o.z||0,q,h,{R:RC,v:o.v||.36,cote:AE.J,seed:sd,k:1,rond:1,hh:4.6,sw:7.5,voile:()=>['#c98a78',.02+k*.9],fen:(o.f||[]).map(([d,y])=>[h-8-y,d/q])});/* son côté à l'ombre, fût et toit */const d=-AE.J,f=1150/(1150+(o.z||0)),yh=b-h*f-18,a=x+d*q*.34*f,e=x+d*q*1.16*f;c.save();c.globalCompositeOperation='source-atop';poly(c,[[a,b],[e,b],[e,yh],[a,yh]],'rgba(16,8,36,.24)');poly(c,[[x,yh-toit],[x+d*q*1.5*f,yh],[a,yh]],'rgba(16,8,36,.24)');c.restore();if(AE.n)coiffe(c,x,b,q,h,o,sd)}
const TER=[424,560,266],BEF=[318,150],FAN=[[268,112,-1],[356,92,1],[846,140,1]],CHEM=[391,196];
/* la neige fine d'un toit de tour : mêmes cotes que LB.vol.tourelle6, en langues vers le bas */
function coiffe(c,x,b,q,h,o,sd){const z=o.z||0,V=OEIL(x-(o.z?(x-335)*-o.z/1150:0),b),H=q*2.9,R=u=>Math.max(.4,q*1.5*(1-u)*(1-.24*Math.sin(Math.PI*u))),P=(a,u,e)=>V.P(Math.sin(a)*(R(u)+(e||0)),h+17+u*H,z-Math.cos(a)*(R(u)+(e||0))),r=rn(sd*13+5),N=12,A=i=>-Math.PI/2+i/N*Math.PI,
  bas=Array.from({length:N+1},(_,i)=>.46+(i%2?.2:0)+r()*.16);
  for(const [i0,i1,col] of AE.J>0?[[0,7,'#a995bb'],[7,12,'#e6d3df']]:[[0,5,'#e6d3df'],[5,12,'#a995bb']]){const Q=[];for(let i=i0;i<=i1;i++)Q.push(P(A(i),bas[i],.3));for(let i=i1;i>=i0;i--)Q.push(P(A(i),1,.3));poly(c,Q,col)}
  const E=[];for(let i=0;i<=N;i++)E.push(P(A(i),.02,.2));trait(c,E,'rgba(222,208,226,.8)',.9)}
/* la courtine, à l'échelle des tours (mêmes assises) : une face, deux retours qui fuient vers l'œil, corbeaux, créneaux épais. x0, x1 : la face ; yb son pied, yt son arase ; o.r : ce que les retours prennent en large */
function courtine(c,x0,x1,yb,yt,o){const J=AE.J,hy=AE.hy,r=o.r||20,f=.82,H=yb-yt,v=o.v,hh=o.hh||4.6,sw=o.sw||7.8,U=(t,a)=>css(ramp(CI,cl(t)),a==null?1:a),voile=o.air?()=>['#c98a78',o.air]:null;
  /* un pan : de (xa) devant à (xb) ; e(x) la réduction de la fuite à cet endroit */
  const pan=(xa,xb,ea,eb,tv,sd,flanc)=>{const l=Math.abs(xb-xa)*(flanc?1.6:1),S=(u,z)=>{const q=u/l,e=lp(ea,eb,q),b=lp(hy+(yb-hy)*ea,hy+(yb-hy)*eb,q);return[lp(xa,xb,q),b-z*e]},Q=(u0,u1,z0,z1)=>[S(u0,z0),S(u0,z1),S(u1,z1),S(u1,z0)];
    LB.vol.nappe(c,S,l,H,{R:CI,hh,sw:flanc?sw*.85:sw,j:.4,seed:sd,voile:voile&&(()=>voile()),ton:(u,z)=>tv+.07*z/H-.14*cl(1-z/12)});
    /* les corbeaux et le cordon */poly(c,Q(0,l,H-9,H-5),'rgba(14,7,30,.34)');for(let u=2;u<l-2;u+=6.2){poly(c,Q(u,u+2.6,H-8,H-4),U(tv+.2));poly(c,Q(u,u+2.6,H-9.4,H-8),'rgba(14,7,30,.5)')}
    poly(c,Q(0,l,H-4,H-1.6),U(tv+.16));trait(c,[S(0,H-1.6),S(l,H-1.6)],U(tv+.42,.8),.6);if(AE.n)trait(c,[S(0,H-1),S(l,H-1)],'rgba(220,204,222,.75)',.9);
    /* les créneaux : face, joue vue du côté de la fuite, chaperon qui déborde */const n=Math.max(1,Math.round(l/11.5)),p=l/n,K=[...Array(n).keys()];if(!flanc&&J<0)K.reverse();
    for(const i of K){const u0=i*p+p*.16,u1=i*p+p*.8,top=H+8;const j=flanc?(xb>xa?u0:u1):(J>0?u1:u0),d=flanc?0:J*2.2;poly(c,[S(j,H-1.6),S(j,top),[S(j,top)[0]+d,S(j,top)[1]+1.6],[S(j,H-1.6)[0]+d,S(j,H-1.6)[1]]],U(tv+(flanc?0:.3)));
      poly(c,Q(u0,u1,H-1.6,top),U(tv+.04));trait(c,[S(u0,H+3),S(u1,H+3)],U(tv-.18,.8),.5);poly(c,Q(u0-.7,u1+.7,top,top+1.8),U(tv+.3));if(AE.n)poly(c,[S(u0-.9,top+1.6),S(u0,top+3.2),S(lp(u0,u1,.55),top+2.8),S(u1+.3,top+3.4),S(u1+.9,top+1.6)],flanc&&xb>xa!==J>0?'#a995bb':'#dccada');poly(c,Q(u0-.7,u1+.7,top-.9,top),'rgba(14,7,30,.4)')}};
  /* les deux retours d'abord : le flanc au jour et le flanc à l'ombre, chacun avec sa tranche au bout */
  for(const d of[-1,1]){const X=d<0?x0:x1,xb=X+d*r,tv=d===J?v+.14:v-.2;pan(X,xb,1,f,tv,d<0?41:43,1);if(d!==J){c.save();c.globalCompositeOperation='source-atop';poly(c,[[X,yb+4],[X,yt-12],[xb+d*3,yt-4],[xb+d*3,yb+4]],'rgba(14,7,30,.24)');c.restore()}}
  pan(x0,x1,1,1,v,o.seed||57,0);
  /* l'arête de l'angle */trait(c,[[J>0?x1:x0,yb],[J>0?x1:x0,yt]],U(v+.36,.7),.8);
  /* le pied dans l'ombre */poly(c,[[x0,yb],[x0,yb-4],[x1,yb-4],[x1,yb]],'rgba(14,7,30,.3)')}
/* un contrefort maçonné : la face par assises, le flanc qui se voit, le glacis incliné qui rentre dans le mur, l'ombre portée */
function contrefort(c,x,yb,w,h,v){const J=AE.J,U=(t,a)=>css(ramp(CI,cl(t)),a==null?1:a),X=J>0?x:x+w,d=-J;
  poly(c,[[X,yb],[X,yb-h-5],[X+d*4,yb-h+4],[X+d*7,yb-h*.55],[X+d*7,yb]],'rgba(14,7,30,.42)');
  const e=J>0?x+w:x,eb=e+J*1.3,g=J>0?x+w-1.2:x+1.2;poly(c,[[eb,yb],[e,yb-h],[e+J*2.4,yb-h-1.6],[eb+J*2.4,yb-1]],U(v+.18));poly(c,[[e,yb-h],[g,yb-h-8],[e+J*2.4,yb-h-1.6]],U(v+.12));
  LB.vol.nappe(c,(u,z)=>[x+u+(u/w-.5)*cl(1-z/h)*2.6,yb-z],w,h,{R:CI,hh:4.6,sw:6,j:.4,seed:(x|0)+3,ton:(u,z)=>v+.08+.05*z/h-.14*cl(1-z/10)});
  poly(c,[[x-.8,yb-h],[x+1.2,yb-h-8],[x+w-1.2,yb-h-8],[x+w+.8,yb-h]],U(v+.24));trait(c,[[x+.2,yb-h-4],[x+w-.2,yb-h-4]],U(v,.8),.5);trait(c,[[x-.8,yb-h],[x+w+.8,yb-h]],U(v+.5,.9),.8);if(AE.n){poly(c,[[x-1,yb-h],[x-.4,yb-h-2],[x+w*.3,yb-h-1.4],[x+w*.65,yb-h-2.6],[x+w+1,yb-h-1.2],[x+w+1,yb-h]],'#dccada');poly(c,[[x+1.2,yb-h-8],[x+2,yb-h-9.4],[x+w-2,yb-h-9],[x+w-1.2,yb-h-8]],'#e6d3df')}poly(c,[[x-.8,yb-h],[x+w+.8,yb-h],[x+w+.8,yb-h+1.8],[x-.8,yb-h+1.8]],'rgba(14,7,30,.42)')}
/* la porte close : claveaux, embrasure, vantaux de bois ferrés, herse descendue devant */
function porte(c,x,yb,w,h){const J=AE.J,U=(t,a)=>css(ramp(CI,cl(t)),a==null?1:a),og=(m,n)=>{const P=[[x-w-m,yb]];for(let i=0;i<=6;i++){const u=i/6;P.push([x-(w+m)*Math.pow(1-u,.55),yb-(h-w)-(w+n)*Math.pow(u,.8)])}for(let i=5;i>=0;i--){const u=i/6;P.push([x+(w+m)*Math.pow(1-u,.55),yb-(h-w)-(w+n)*Math.pow(u,.8)])}P.push([x+w+m,yb]);return P};
  const E=og(4,4.5),I=og(0,0);poly(c,og(5.4,6),'rgba(14,7,30,.42)');poly(c,E,U(.5));for(let i=1;i<E.length-1;i++)trait(c,[E[i],I[i]],U(.12,.9),.6);trait(c,E,U(.86,.9),.7);
  poly(c,I,U(.04));const D=og(-1.8,-2);c.save();c.beginPath();D.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b));c.closePath();c.clip();c.fillStyle='#3a2233';c.fillRect(x-w,yb-h-2,w*2,h+2);for(let i=-3;i<=3;i++){c.fillStyle=i%2?'#4c2c38':'#432836';c.fillRect(x+i*3-1.4,yb-h-2,2.6,h+2)}
   c.fillStyle='rgba(8,4,18,.55)';c.fillRect(x-w,yb-h-2,w*2,7);c.fillRect(J>0?x+w-4:x-w,yb-h,4,h);for(const y of[yb-6,yb-15]){c.fillStyle='#1c1330';c.fillRect(x-w,y,w*2,2)}trait(c,[[x,yb],[x,yb-h]],'#150c22',.8);c.restore();
  /* la herse : barreaux de fer à pointes, deux traverses */c.save();c.beginPath();I.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b));c.closePath();c.clip();for(let a=x-w+2;a<x+w;a+=4){c.fillStyle='#221733';c.fillRect(a,yb-h-2,1.3,h-1);c.fillStyle='#b98a86';c.fillRect(a+(J>0?.9:0),yb-h-2,.4,h-1);poly(c,[[a-.2,yb-3],[a+1.5,yb-3],[a+.65,yb]],'#221733')}for(const y of[yb-h+8,yb-h+17,yb-9]){c.fillStyle='#221733';c.fillRect(x-w,y,w*2,1.2);c.fillStyle='#b98a86';c.fillRect(x-w,y,w*2,.35)}c.restore();
  /* le seuil : deux marches */for(const [e,y] of [[2,0],[4,2.4]]){poly(c,[[x-w-e,yb+y],[x+w+e,yb+y],[x+w+e,yb+y+2.4],[x-w-e,yb+y+2.4]],U(.34));trait(c,[[x-w-e,yb+y],[x+w+e,yb+y]],U(.82,.9),.7)}}
/* l'ombre d'une tour sur ce qu'elle a derrière elle, du côté opposé au jour */
const portee=(c,x,w,y0,y1)=>{const d=-AE.J,a=x+d*w*.7,b=x+d*w*2.1;c.save();c.globalCompositeOperation='source-atop';poly(c,[[a,y0],[b,y0+(y1-y0)*.16],[b,y1],[a,y1]],'rgba(14,7,30,.34)');c.restore()};
function citadelle(c,o){o=o||{};AE.J=o.jour||1;AE.n=o.seule?1:0;AE.hy=o.hy==null?HZ:o.hy;const J=AE.J;
  if(!o.seule){c.save();c.translate(330,250);piton(c,{seed:19,w:118,h:92,R:teinte(CI,'#b9796f',.18),side:1,n:15,y:0,fond:'#cf8f7c'});c.restore();
  /* la terrasse : arches qui plongent dans les nuages, puis un pont */
  const [a,b,y]=TER;for(let i=0;i<5;i++){const x=a-6+i*29,w=29;poly(c,[[x,y+6],[x+w,y+6],[x+w,340],[x,340]],css(ramp(CI,.26)));c.fillStyle=css(ramp(teinte(CI,'#d79a82',.55),.62));c.beginPath();c.moveTo(x+6,340);c.lineTo(x+6,y+27);c.quadraticCurveTo(x+w/2+1,y+9,x+w-3,y+27);c.lineTo(x+w-3,340);c.fill();c.fillStyle=css(ramp(CI,.74));c.fillRect(x+w-3,y+22,3,90);c.fillStyle=css(ramp(CI,.12));c.fillRect(x+3.4,y+20,2.6,90)}
  poly(c,[[a-14,y+8],[a-14,y-1],[b+2,y-1],[b+2,y+8]],css(ramp(CI,.4)));poly(c,[[a-14,y-1],[a-6,y-5],[b-4,y-5],[b+2,y-1]],css(ramp(CI,.8)));trait(c,[[a-14,y-1],[b+2,y-1]],css(ramp(CI,1),.8),1);}
  /* le fond : la courtine haute, qui fuit des deux côtés, puis les deux tours qu'elle porte, plus pâles (l'air devant elles) */
  courtine(c,268,404,298,226,{r:4,v:.3,hh:4.2,sw:7,seed:31,air:.2});
  tourL(c,268,300,15,158,44,3,{f:[[1,16]],k:.2,z:55,v:.34});tourL(c,414,300,11,212,24,5,{k:.16,z:40,v:.34});
  portee(c,356,18,196,262);tourL(c,356,300,21,152,58,7,{f:[[-5,18],[5,42]],z:14,v:.4});
  /* le petit beffroi : quatre piliers, un toit, et le vide où pend la cloche */
  portee(c,318,15,200,262);
  {const [x,q]=BEF,V=OEIL(x,300),R=RC,U=(t,a)=>css(ramp(CI,J<0?1.08-t:t),a),y1=q+36,h=300-y1,o_={R:CI,hh:4.6,sw:7.5,cote:J,n:14,rond:1,seed:9,voile:()=>['#c98a78',.1]};LB.vol.fut(c,V,0,0,()=>14,0,h-6,{...o_,v:.36});LB.vol.fut(c,V,0,0,Y=>14+3.4*cl((Y-h+6)/6),h-6,h,{...o_,hh:3,sw:4,v:.24});LB.vol.fut(c,V,0,0,()=>17.4,h,h+4,{...o_,hh:4,v:.44});
   LB.vol.fente6(c,(X,Y,Z)=>[x-2+X+(Z||0)*.3,300-Y],0,h-26,2.1,12,(t,a)=>css(ramp(CI,t),a==null?1:a),R,.42,1,1);
   /* la chambre ouverte : le plancher, les piliers du fond dans l'ombre, l'intérieur du toit, puis les piliers de devant, face et flanc */const pi=(X,w,y,z,f,g)=>{poly(c,[[X,z],[X,y],[X+w,y],[X+w,z]],U(f));poly(c,[[X+w,z],[X+w,y],[X+w+2,y-.8],[X+w+2,z-.8]],U(g));for(let Y=y+4;Y<z;Y+=5){trait(c,[[X+.4,Y],[X+w-.2,Y]],U(f-.14,.8),.6);trait(c,[[X+w+.2,Y],[X+w+1.8,Y-.6]],U(g-.2,.7),.6)}for(const Y of[y,z-2.2]){poly(c,[[X-1,Y+2.2],[X-1,Y],[X+w+1,Y],[X+w+1,Y+2.2]],U(f+.16));poly(c,[[X+w+1,Y+2.2],[X+w+1,Y],[X+w+3,Y-.8],[X+w+3,Y+1.4]],U(Math.min(1,g+.14)))}};
   poly(c,[[x-15,y1-4],[x-12,y1-7],[x+18,y1-7],[x+15,y1-4]],U(.5));for(const d of[-10.5,8.5])pi(x+d,2.6,q+4,y1-6,.12,.34);poly(c,[[x-17,q+6],[x-12,q+1],[x+14,q+1],[x+18,q+6]],U(.03));for(let i=0;i<6;i++)trait(c,[[x-14+i*5.4,q+6],[x-10+i*4.4,q+2]],U(.2),.8);
   /* la poutre qui porte la cloche */poly(c,[[x-14,q+7],[x-14,q+3.6],[x+14,q+3.6],[x+14,q+7]],css(ramp(BO,.2)));trait(c,[[x-14,q+3.8],[x+14,q+3.8]],css(ramp(BO,.62)),.7);
   for(const d of[-16,11])pi(x+d,3.6,q+4,y1-3,.3,.78);
   /* sablière à deux faces, bouts de chevrons, puis le toit : deux versants d'ardoises, l'arête, son épi */poly(c,[[x-19,q+6],[x-19,q+2.6],[x+16,q+2.6],[x+16,q+6]],U(.3));poly(c,[[x+16,q+6],[x+16,q+2.6],[x+20.5,q+1],[x+20.5,q+4.2]],U(.72));for(let i=0;i<8;i++)poly(c,[[x-18+i*4.4,q+4],[x-18+i*4.4,q+1.6],[x-16+i*4.4,q+1.6],[x-16+i*4.4,q+4]],U(.52));
   const cb=(a,b,u)=>[lp(a[0],b[0],u)-Math.sin(Math.PI*u)*(a[0]-b[0])*.17,lp(a[1],b[1],u)],s0=[x-1,q-30],A=[x-23,q+3],B_=[x+15,q+3.6],C_=[x+24,q+.6],pan=(P0,P1,v,sd)=>LB.vol.nappe(c,(u,z)=>{const a=cb(P0,s0,z/34),b=cb(P1,s0,z/34);return[lp(a[0],b[0],u/40),lp(a[1],b[1],u/40)]},40,33.6,{R:RC.toit,hh:4,sw:5.4,j:.3,ecaille:1,bruit:.14,seed:sd,ton:()=>v});pan(A,B_,J>0?.3:.72,5);pan(B_,C_,J>0?.76:.28,8);
   {const L_=[];for(let i=0;i<=8;i++)L_.push(cb(B_,s0,i/8));trait(c,L_,css(ramp(RC.toit,.95),.8),1);const M_=[];for(let i=0;i<=8;i++)M_.push(cb(C_,s0,i/8));trait(c,M_,css(ramp(RC.toit,1),.8),.9);trait(c,[A,B_],U(.06),1.2);trait(c,[B_,C_],U(.3),1)}if(AE.n){const R_=(a,b,v)=>{const Q=[a];for(let i=0;i<=6;i++){const u=i/6,p=cb(a,s0,v+(i%2?.14:0)),q=cb(b,s0,v+(i%2?.14:0));Q.push([lp(p[0],q[0],u),lp(p[1],q[1],u)])}return Q};for(const [a,b,col] of [[A,B_,J>0?'#a995bb':'#e6d3df'],[B_,C_,J>0?'#e6d3df':'#a995bb']]){const Q=R_(a,b,.5).slice(1);poly(c,[s0,...Q],col)}}trait(c,[s0,[s0[0],s0[1]-9]],U(.3),1.4);c.fillStyle=U(.86);c.beginPath();c.arc(s0[0],s0[1]-3,1.8,0,TAU);c.fill()}
  /* logis bas : une vraie maison du bâti commun, trois fenêtres allumées */
  {const M=LB.vol.maison6(c,376,250,34,19,17,.4,{R:RC,type:1,d:-J,lune:-J});for(const f of M){const [X,Y,q]=f;c.fillStyle='#f3b56a';c.fillRect(X-1.5,Y-2.2,3,4.4);c.fillStyle='#ffe2ac';c.fillRect(X-1.5,Y-2.2,1.2,4.4)}if(M.ch){CHEM[0]=M.ch[0];CHEM[1]=M.ch[1]}}
  /* la courtine de devant, en avancée : deux flancs qui fuient, la face, une tour à son angle */
  courtine(c,278,398,301,256,{r:20,v:.36,hh:5,sw:8.4,seed:57});
  porte(c,340,301,10,29);for(const x of[299,315,365])contrefort(c,x,301,9,27,.34);
  portee(c,397,13,252,300);tourL(c,397,304,13,230,32,17,{f:[[0,20]],z:-30,v:.42});tourL(c,283,303,10,246,24,19,{z:-34,v:.4});
  if(o.seule)return;
  /* tout au bout, une tour seule : une autre maison des Veilleurs */
  tourL(c,846,330,9,184,44,13,{k:.42,f:[[0,12]]});
  /* la brume monte du vide et mange les pieds */
  c.save();c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,226,0,316,[[0,'rgba(222,154,132,0)'],[.6,'rgba(222,154,132,.42)'],[1,'rgba(230,166,140,.9)']]);c.fillRect(-MG,220,W,130);c.restore()}

/* au loin : (x, y) le pied au milieu, s l'échelle, jour -1 ou 1, neige les tons de la montagne qui la porte, air 'r,g,b' et a la teinte du lointain.
   La montagne est au décor appelant (celle de ses voisines, sommet en plateau). Peinte sur une feuille à part, rendue aussitôt : rien ne reste en mémoire, rien par image */
function loin(c,{x,y,s,jour,neige:C,air,a}){const k=Math.abs(c.getTransform().a)*s,X0=230,Y0=70,w=210,h=280,e=mk(Math.ceil(w*k),Math.ceil(h*k)),g=e.getContext('2d');g.setTransform(k,0,0,k,-X0*k,-Y0*k);
  citadelle(g,{jour,hy:330,seule:1});
  /* le pied : la neige amassée contre les murs en un talus souple, plus haut dans les angles, bas devant la porte */
  {const haut=()=>{g.beginPath();g.moveTo(262,305);g.bezierCurveTo(268,297,278,294,288,296.5);g.bezierCurveTo(298,299,304,297,312,298);g.bezierCurveTo(320,299,328,302.5,340,302.5);g.bezierCurveTo(352,302.5,358,299,370,297);g.bezierCurveTo(380,295.5,386,297,394,295);g.bezierCurveTo(404,292.5,414,295,420,297.5);g.bezierCurveTo(426,300,432,301,436,305)};
   haut();g.bezierCurveTo(410,311,380,306,345,305.5);g.bezierCurveTo(315,305,285,311,262,305);g.closePath();g.fillStyle=C.nm6;g.fill();g.save();g.clip();
   for(const [X,Y,w] of [[300,305,16],[384,305,14],[428,304,12]]){g.fillStyle=C.ns;g.globalAlpha=.4;g.beginPath();g.ellipse(X,Y,w,3.4,0,0,TAU);g.fill()}g.restore();g.globalAlpha=1;haut();g.strokeStyle=C.nl;g.lineWidth=1.4;g.stroke()}
  trait(g,[[340,301],[345,305],[356,309],[352,314],[336,318],[330,325],[342,331]],'rgba(84,58,104,.45)',2.6);
  {const p=LB.cloches.sprite({grp:'k'},{on:true,nue:1,k:Math.max(.2,k*.3),jet:true});LB.cloches.pose(g,p,BEF[0],BEF[1]+8,.15,0,0)}
  /* la neige fine sur ce qui regarde le ciel (logis, chaperons, rebords) : le bord haut de la silhouette, en paquets inégaux ; rien sous le toit du beffroi, la cloche est à l'abri */
  {const n=mk(e.width,e.height),q=n.getContext('2d'),r=rn(61);q.drawImage(e,0,0);q.globalCompositeOperation='destination-out';q.drawImage(e,0,1.7*k);q.globalCompositeOperation='source-in';q.fillStyle='#e2cfdd';q.fillRect(0,0,n.width,n.height);
   q.globalCompositeOperation='destination-out';q.globalAlpha=.55;for(let i=0;i<300;i++)q.fillRect(r()*n.width,r()*n.height,(3+r()*7)*k,(2+r()*5)*k);
   q.globalAlpha=1;q.setTransform(k,0,0,k,-X0*k,-Y0*k);q.fillStyle='#000';q.fillRect(BEF[0]-19,BEF[1]+7,38,31);g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(n,0,0);g.restore();LB.mem.zero(n)}
  /* l'air du lointain : la même teinte sur toute la pièce */g.globalCompositeOperation='source-atop';g.fillStyle='rgba('+air+','+a+')';g.fillRect(X0,Y0,w,h);
  c.save();c.translate(x,y);c.scale(s,s);c.drawImage(e,X0-335,Y0-300,w,h);c.restore();LB.mem.zero(e)}
return{CI,RC,OEIL,TER,BEF,FAN,CHEM,citadelle,loin}})();
