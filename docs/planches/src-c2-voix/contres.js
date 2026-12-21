/* ================= Planche « La Voix » : l'Après, contres =================
   Mêmes fenêtres, même instant d'impact (KH, CNT2, cnt2k), mêmes gestes du Veilleur. Ambre seul (le violet est aux attaques), aucun voile plein écran.
   Une loi commune : la lumière part toujours de la lanterne ou de ce que le joueur vient d'esquiver, voyage en ruban continu, frappe le miroir là où il est vraiment. */
const VC=(()=>{const TAU=Math.PI*2,{ez,cl,H}=VO,sin=Math.sin,cos=Math.cos;
const face=()=>{const v=voVu(0,'vis');if(v)return v;const p=voicePos(0);return{x:p.x,y:p.y-84}};
const plein=f=>{ctx.save();ctx.globalCompositeOperation='source-over';f();ctx.restore()};
/* perle d'ambre : goutte de lumière à trois tons, étirée dans son élan */
const perle=(x,y,r,al,an,et)=>{if(al<=0||r<=0)return;glowC(x,y,r*2.5,'255,176,50',.5*al);ctx.save();ctx.globalAlpha*=al;ctx.translate(x,y);ctx.rotate(an||0);const e=1+(et||0);ctx.scale(e,1/Math.sqrt(e));
  for(const[k,c,o]of[[1.1,'#c2621a',0],[1,'#ffae34',0],[.76,'#ffd878',-.06],[.46,'#fffbec',-.18]]){ctx.fillStyle=c;ctx.beginPath();ctx.arc(-r*o,-r*o,r*k,0,TAU);ctx.fill()}ctx.restore()};
/* étoile d'impact : pointes pleines inégales, qui jaillissent puis se vident par la base */
const etoile=(x,y,t,n,len,w,al,sd)=>{if(t<=0||t>=1)return;const e=1-(1-t)**5,q=ez((t-.10)/.90);ctx.save();ctx.translate(x,y);
  for(const[kw,kl,c,o]of[[1.7,1,'#c2601a',.55],[1.1,.96,'#ffb23c',.95],[.5,.86,'#fff4cf',1]]){ctx.globalAlpha=al*o*(1-q*q);ctx.fillStyle=c;ctx.beginPath();
    for(let i=0;i<n;i++){const a=i/n*TAU+(sd||.2)+(H(i,3+n)-.5)*.5,L=len*(i%2?.5:1)*(.6+.75*H(i,4+n))*e*kl,b=len*.06+L*q*.92,W=w*kw*(1-q*.6)*(i%2?.7:1),c0=cos(a),s0=sin(a),m=b+(L-b)*.28;ctx.moveTo(c0*b,s0*b);ctx.lineTo(c0*m-s0*W,s0*m+c0*W);ctx.lineTo(c0*L,s0*L);ctx.lineTo(c0*m+s0*W,s0*m-c0*W);ctx.closePath()}ctx.fill()}
  ctx.restore()};
/* onde pleine : anneau qui s'amincit en courant */
const onde=(x,y,r,e,al,fl)=>{if(al<=0||r<=0||e<=.2)return;ctx.save();ctx.globalAlpha*=al;ctx.lineWidth=e*2;ctx.strokeStyle='#d9781e';ctx.beginPath();ctx.ellipse(x,y,r,r*(fl||1),0,0,TAU);ctx.stroke();ctx.lineWidth=e;ctx.strokeStyle='#ffe6a4';ctx.beginPath();ctx.ellipse(x,y,r*1.01,r*(fl||1)*1.01,0,0,TAU);ctx.stroke();ctx.restore()};
/* éclats projetés : dorés, avec leur traînée, soumis à la pesanteur */
const gerbe=(x,y,t,n,len,al,sd,vi)=>{if(t<=0||t>=1)return;for(let i=0;i<n;i++){const a=H(i,sd)*TAU,d=len*(.45+.55*H(i,sd+1)),f=v=>{const e=1-(1-v)**2.4;return[x+cos(a)*d*e,y+sin(a)*d*.8*e+len*.75*v*v]},px=v=>f(t*(.55+.45*v))[0],py=v=>f(t*(.55+.45*v))[1],p=f(t);
    ctx.save();ctx.globalAlpha*=al*(1-t*t);VS.rub(px,py,0,1,1-t,VS.TON.orfin,.8);VS.lame(p[0],p[1],(6+5*H(i,sd+2))*(1-t*.5),a+t*7,t*16+i,1,vi&&i%3===0?null:VS.lameOr());ctx.restore()}};
/* souffle : le choc chasse l'air en quelques arcs effilés, jamais un cercle fermé */
const souffle=(x,y,t,R,e,al,sd)=>{if(t<=0||t>=1)return;const f=1-(1-t)**3;for(let i=0;i<6;i++){const a=i/6*TAU+H(i,sd)*.9,r=R*f*(.7+.45*H(i,sd+1)),w=.24+.30*H(i,sd+2),E=e*(1-t)*(.6+.7*H(i,sd+3));if(r<3||E<.3)continue;ctx.save();ctx.globalAlpha*=al*(1-t*t);ctx.translate(x,y);ctx.rotate(a);
  for(const[k,c]of[[2,'#c2621a'],[1.25,'#ffb23c'],[.5,'#fff4cf']]){ctx.fillStyle=c;const b=E*k,A=[cos(w)*r,sin(w)*r];ctx.beginPath();ctx.moveTo(A[0],-A[1]);ctx.quadraticCurveTo(r*(2-cos(w))+b,0,A[0],A[1]);ctx.quadraticCurveTo(r*(2-cos(w))-b,0,A[0],-A[1]);ctx.fill()}ctx.restore()}};
/* l'impact commun : g de 0 (KH) à 1 (CNT2.to) */
const impact=(V,g,f)=>{if(g<0||g>=1)return;f=f||1;glowC(V.x,V.y,90*f*(1-g*.4),'255,206,120',.75*(1-g));souffle(V.x,V.y,Math.min(.999,g*1.1+.04),118*f,8*f,1,41);etoile(V.x,V.y,Math.min(.999,g*1.15+.05),11,135*f,9*f,1,.35);gerbe(V.x,V.y,Math.min(.999,g+.05),14,130*f,1,21,true)};
return{face,plein,perle,etoile,souffle,onde,gerbe,impact}})();
const vcG=k=>(k-KH)/(CNT2.to-KH);
counterImpact=vo_rempl(counterImpact,(V,e)=>{const g=(e*CNT2.reach-1)/2;if(g<0||g>=1)return;if(!S.cnt.fx1){S.cnt.fx1=1;burst(V.x,V.y,16,'#fff3c4',6,.5)}VC.plein(()=>VC.impact(VC.face(),g))});
/* ce que le joueur esquive reste à lui : perles autour du Veilleur (volée), étincelles bues par la lanterne (pluie) */
frzDraw=vo_rempl(frzDraw,()=>{const L=S.frz;if(!L||!L.length||S.mode!=='play')return;const off=S.frzOff==null?1:clamp(1-(gt-S.frzOff)/FRZ.fadeOff,0,1);if(off<=0)return;const k=S.cnt&&S.cnt.k===2?cnt2k(S.cnt,(gt-S.cnt.t)/S.cnt.dur):-1,h=hitPt(),sn=Math.sin,cs=Math.cos;
  if(L[0].kd==='p'){if(k>=KH)return;const Z=FRZ.pearl,V=VC.face(),C={x:HX+10,y:HY+Z.cy},N=L.length;
    const orb=(q,t,kk)=>{const u=kk>=0?kk/KH:-1,tq=clamp(u/Z.tight,0,1),f=u>=0?1-(1-Z.tf)*eio(tq):1,a=t*Z.spin*1.35+(kk>0?5.2*tq*tq:0)+q.i*Z.gap,n=VO.ez((t-q.t)/Z.show),A=[C.x+cs(a)*Z.rx*f,C.y+sn(a)*Z.ry*f];return[lerp(h.x,A[0],n),lerp(h.y,A[1],n)-sn(Math.PI*n)*26]};
    const kl=Z.tight*KH,dur=S.cnt?S.cnt.dur*(S.cnt.hitAt/S.cnt.dur)/KH:1;
    for(const q of L){const al=off*clamp((gt-q.t)/.08,0,1);
      if(k<kl){const D=k>=0?.16:.13,px=v=>{const d=(1-v)*D;return orb(q,Math.max(q.t,gt-d),k>=0?Math.max(0,k-d/dur):-1)[0]},py=v=>{const d=(1-v)*D;return orb(q,Math.max(q.t,gt-d),k>=0?Math.max(0,k-d/dur):-1)[1]};ctx.save();ctx.globalAlpha*=al;VS.rub(px,py,0,1,.8,VS.TON.or,1.05);ctx.restore();const p=[px(1),py(1)],b=[px(.9),py(.9)];VC.perle(p[0],p[1],Z.r*(1+.06*sn(gt*9+q.i)),al,Math.atan2(p[1]-b[1],p[0]-b[0]),.12);continue}
      /* départ : chacune prend son arc, toutes arrivent ensemble sur le miroir */
      const s=orb(q,gt-(k-kl)*dur,kl),w=(k-kl)/(KH-kl),e=w*w*(1.7-.7*w),sp=(q.i-(N-1)/2)/Math.max(1,(N-1)/2)*(N>1?1:0),dx=V.x-s[0],dy=V.y-s[1],m={x:s[0]+dx*.42-dy*.30*sp*-1,y:s[1]+dy*.42-34+130*sp},B=v=>bz({x:s[0],y:s[1]},m,V,v),p=B(e),b=B(Math.max(0,e-.03));
      ctx.save();ctx.globalAlpha*=al;VS.rub(v=>B(v).x,v=>B(v).y,Math.max(0,e-.42),e,1,VS.TON.or,1.35);ctx.restore();VC.perle(p.x,p.y,Z.r,al,Math.atan2(p.y-b.y,p.x-b.x),.55*Math.min(1,w*3))}return}
  if(S.cnt&&S.cnt.k===2&&S.cnt.spell==='rain'&&k>=KH)return;
  const lp=frzLamp();let n=0;
  for(const q of L){const u=clamp((gt-q.t)/FRZ.glide,0,1);if(u<1){const B=v=>bz(h,{x:h.x+46,y:h.y+30},lp,v),e=VO.ez(u),p=B(e);ctx.save();ctx.globalAlpha*=off;VS.rub(v=>B(v).x,v=>B(v).y,Math.max(0,e-.45),e,1,VS.TON.orfin,1.3);VS.lame(p.x,p.y,10*(1-u*.5),gt*16,gt*11,1,VS.lameOr());ctx.restore()}else n++}
  /* la lanterne se charge : halo, éclats dorés en orbite, un anneau à chaque arrivée */
  const al=off*(k>=0?1-clamp(k/(KH*.7),0,1):1);if(al>0&&n){const c=Math.min(n,FRZ.cap);glowC(lp.x,lp.y,FRZ.halo[0]+FRZ.halo[1]*c,'255,190,90',al*Math.min(.7,.2+.08*c));for(let j=0;j<c;j++){const a=gt*2.6+j*2.4,r=20+(j%3)*5;ctx.save();ctx.globalAlpha*=al;VS.rub(v=>lp.x+cs(a-(1-v)*.9)*r,v=>lp.y+sn(a-(1-v)*.9)*r*.7,0,1,.5,VS.TON.orfin);VS.lame(lp.x+cs(a)*r,lp.y+sn(a)*r*.7,5.5,a,gt*6+j,1,VS.lameOr());ctx.restore()}
    for(const q of L){const u=(gt-q.t-FRZ.glide)/FRZ.ring;if(u>=0&&u<1)VC.onde(lp.x,lp.y,12+26*u,3*(1-u),al*(1-u))}}});
counterVolley=vo_rempl(counterVolley,k=>{if(k<KH||k>=CNT2.to)return;counterImpact(VC.face(),(k-CNT2.from)/(CNT2.to-CNT2.from))});
/* pluie : la lanterne rend les éclats, en éventail de courbes qui se referment sur le miroir */
counterRain=vo_rempl(counterRain,k=>VC.plein(()=>{const lp=frzLamp(),V=VC.face(),Z=FRZ.gerbe,m=Math.min(Z.max,Z.n+Z.per*(S.frz?S.frz.length:0)),D=Math.hypot(V.x-lp.x,V.y-lp.y),nx=-(V.y-lp.y)/D,ny=(V.x-lp.x)/D;
  if(k>=Z.from&&k<KH)for(let j=0;j<m;j++){const d=VO.H(j,51)*.10,u=clamp((k-Z.from-d)/(KH-Z.from-d),0,1);if(u<=0)continue;const o=((j/(m-1||1)-.5)*2+(VO.H(j,53)-.5)*.34)*D*.42*(.7+.5*VO.H(j,54)),B=v=>{const q=bz(lp,{x:lerp(lp.x,V.x,.38)+nx*o*1.5,y:lerp(lp.y,V.y,.38)+ny*o*1.5},V,v);return q},ep=1.05+VO.H(j,55)*.9,e=Math.pow(u,ep),p=B(e),b=B(Math.max(0,e-.03));
    VS.rub(v=>B(v).x,v=>B(v).y,Math.max(0,e-.3),e,Math.min(1,u*4),VS.TON.orfin,1.2);VS.lame(p.x,p.y,10+4*VO.H(j,52),Math.atan2(p.y-b.y,p.x-b.x)+Math.PI/2,.5*Math.sin(gt*22+j),1,j%4?VS.lameOr():null)}
  if(k>=0&&k<Z.from+.12){const u=k/(Z.from+.12);VC.etoile(lp.x,lp.y,u,9,56,4,1,.1)}
  if(k>=KH&&k<CNT2.to)counterImpact(V,(k-CNT2.from)/(CNT2.to-CNT2.from))}));
/* plainte : la clochette tinte ; son chant court sur l'eau en croissants d'or, grandit, monte étouffer la gorge ; les larmes deviennent poussière d'or */
counterWail=vo_rempl(counterWail,k=>{if(!(k>CNT2.from&&k<CNT2.to))return;VC.plein(()=>{const e=(k-CNT2.from)/(CNT2.to-CNT2.from),V=VC.face(),bx=S.orbX+24,by=S.orbY-30,u=Math.min(1,e*CNT2.reach),env=1-e,A={x:bx,y:by},sn=Math.sin;
  glowC(bx,by,40,'255,216,130',.6*env);ctx.save();ctx.translate(bx,by-10);ctx.rotate(sn(gt*34)*.5*env);ctx.globalAlpha*=Math.min(1,.35+env);
  ctx.fillStyle='#7a3a10';ctx.beginPath();ctx.moveTo(-11,18);ctx.quadraticCurveTo(-8,14,-8,6);ctx.quadraticCurveTo(-7,-2,0,-2);ctx.quadraticCurveTo(7,-2,8,6);ctx.quadraticCurveTo(8,14,11,18);ctx.closePath();ctx.fill();ctx.fillStyle='#f2aa38';ctx.beginPath();ctx.moveTo(-9.4,16.8);ctx.quadraticCurveTo(-6.8,13,-6.8,6);ctx.quadraticCurveTo(-6,-.8,0,-.8);ctx.quadraticCurveTo(5.4,-.4,6.4,6);ctx.quadraticCurveTo(6.8,13,9.4,16.8);ctx.closePath();ctx.fill();ctx.fillStyle='#fff0bc';ctx.beginPath();ctx.moveTo(-5.4,14);ctx.quadraticCurveTo(-5,2,-1,.8);ctx.quadraticCurveTo(-2.6,6,-2.8,14);ctx.fill();ctx.fillStyle='#7a3a10';ctx.beginPath();ctx.arc(sn(gt*34+1)*4*env,19,2.6,0,Math.PI*2);ctx.fill();ctx.restore();
  for(let i=0;i<2;i++){const q=(e*2.2+i*.5)%1;VC.onde(bx,by,10+30*q,2.6*(1-q),(1-q)*env)}
  /* chemin lisse : clochette, eau, pied de la robe, miroir */
  const Q=[A,{x:bx+74,y:GY-34},{x:lerp(bx,V.x,.55),y:GY-34},{x:V.x-84,y:GY-70},V],pt=v=>{const L=Q.length-1,z=Math.min(v*L,L-1e-6),i=Math.floor(z),f=z-i,a=Q[Math.max(0,i-1)],b=Q[i],c=Q[i+1],d=Q[Math.min(L,i+2)],cr=(a,b,c,d)=>.5*(2*b+(c-a)*f+(2*a-5*b+4*c-d)*f*f+(3*b-a-3*c+d)*f*f*f);return{x:cr(a.x,b.x,c.x,d.x),y:cr(a.y,b.y,c.y,d.y)}};
  const N=4,TR=.55;for(let i=0;i<N;i++){const w=clamp((u-i*(1-TR)/(N-1))/TR,0,1);if(w<=0||w>=1)continue;const v=w*(1.5-.5*w),p=pt(v),b=pt(Math.max(0,v-.02)),an=Math.atan2(p.y-b.y,p.x-b.x),eau=Math.sin(Math.PI*clamp(v/.75,0,1)),r=(13+40*w)*(1+i*.16),ep=(8+7*w)*(.8+i*.09),al=Math.min(1,w*7)*Math.min(1,(1-w)*7);
    ctx.save();ctx.globalAlpha*=al;if(eau>.2){ctx.save();ctx.globalAlpha*=.8*eau;VC.onde(p.x,GY+4,r*1.1,2.2,1,.16);ctx.restore()}
    for(let j=2;j>=0;j--){const vj=v-j*.05;if(vj<=0)continue;const q=pt(vj),d=pt(Math.max(0,vj-.02)),R=r*(1-j*.2),E=ep*(1-j*.28);ctx.save();ctx.translate(q.x,q.y);ctx.rotate(Math.atan2(q.y-d.y,q.x-d.x));VS.croissant(R*1.03,E*1.7,R*.5,'#7a3412',2);VS.croissant(R,E*1.2,R*.5,j%2?'#f0982a':'#ffb644',2);VS.croissant(R*.9,E*.4,R*.5+E*.36,'#fff3c8',2);ctx.restore()}
    ctx.restore()}
  /* les larmes s'arrêtent et remontent en poussière d'or */
  for(let i=0;i<12;i++){const sx=V.x-22+(i*29)%46,sy=V.y+26+(i*53)%170,th=.3+i/12*.55;if(u<th)VS.larme(sx,sy+((gt*90+i*20)%40),3.4,.4,.9);else{const v=clamp((u-th)/.3,0,1);if(v<1){const px=z=>sx+Math.sin(z*5+i)*9*z,py=z=>sy-64*z*(2-z);VS.rub(px,py,Math.max(0,v-.4),v,1-v,VS.TON.orfin,.9);VC.perle(px(v),py(v),3.4*(1-v*.6),1-v*v)}}}
  if(u>=1)counterImpact(V,e)})});
/* échos : le reflet du Veilleur (le vrai, cuit une fois en ambre) se lève de l'eau, court sous la salle et frappe la vraie Voix par en dessous */
const vcOmbre=()=>VO.planche('veilleur',200,230,x=>{x.save();x.translate(92,200);LB.drawWatcher(x,0,0,'idle',.4,{anim:false,breath:false});x.restore();x.globalCompositeOperation='source-atop';const g=x.createLinearGradient(0,40,0,210);g.addColorStop(0,'rgba(255,214,120,.62)');g.addColorStop(1,'rgba(214,112,24,.78)');x.fillStyle=g;x.fillRect(0,0,200,230)});
reflet=vo_rempl(reflet,(x,y,s,sy,al)=>{});
counterEcho=vo_rempl(counterEcho,k=>VC.plein(()=>{const V=VC.face(),u=clamp(k/KH,0,1),R=.34,im=vcOmbre(),X0=HX+10,om=(x,y,s,sy,a,an)=>{if(a<=0)return;ctx.save();ctx.globalAlpha*=a;ctx.translate(x,y);ctx.rotate(an||0);ctx.scale(s,s*sy);ctx.drawImage(im,-92,-200,200,230);ctx.restore()};
  if(k>=0&&k<KH){for(let j=0;j<3;j++){const v=(u-j*.07)/.45;if(v>0&&v<1)VC.onde(X0,GY+4,14+100*(1-(1-v)**3),3.4*(1-v),1-v,.15)}
    if(u<R){const q=VO.ez(u/R);om(X0,GY+4,1,-Math.cos(Math.PI*q)||.01,.92*Math.min(1,u*12))}
    else{const w=(u-R)/(1-R),e=w*w*(1.6-.6*w),B=v=>bz({x:X0,y:GY+4},{x:V.x-90,y:GY+70},{x:V.x-6,y:V.y+36},v),p=B(e),b=B(Math.max(0,e-.04)),an=.9*Math.sin(Math.PI*Math.min(1,e*1.1))*.5;
      VS.rub(v=>B(v).x-6,v=>B(v).y-44,Math.max(0,e-.5),e,1,VS.TON.or,2.2);VS.rub(v=>B(v).x,v=>B(v).y-14,Math.max(0,e-.36),e,.8,VS.TON.or,1.3);
      for(let j=3;j>=1;j--){const z=Math.max(0,e-j*.075),q=B(z);om(q.x,q.y,1-.3*z,1,.34/j,an)}om(p.x,p.y,1-.3*e,1,.96,an);
      if(p.y>GY-30)VC.onde(p.x,GY+4,34,3,.8,.15)}}
  if(k>=KH&&k<SPEC.end){const t=specT(k);
    /* la colonne : trois lames de lumière qui montent de l'eau et s'effilent */
    if(t<.62){const c=t/.62;for(const[w,col,a]of[[46,'#c25e18',.5],[30,'#ffae38',.85],[12,'#fff4cc',1]]){ctx.globalAlpha=a*(1-c*c);ctx.fillStyle=col;const q=w*(1-c);ctx.beginPath();ctx.moveTo(V.x-q*1.5,GY+6);ctx.quadraticCurveTo(V.x-q*.5,(GY+V.y)/2+30,V.x-q*.22,V.y-120*Math.min(1,c*5));ctx.lineTo(V.x,V.y-190*Math.min(1,c*5));ctx.lineTo(V.x+q*.22,V.y-120*Math.min(1,c*5));ctx.quadraticCurveTo(V.x+q*.5,(GY+V.y)/2+30,V.x+q*1.5,GY+6);ctx.closePath();ctx.fill()}ctx.globalAlpha=1;VC.onde(V.x,GY+4,30+150*(1-(1-c)**3),6*(1-c),1-c,.15)}
    VC.impact(V,Math.min(.999,t*1.15),1.3);
    for(const i of[1,2]){const p=voicePos(i),f=clamp((k-KH)/.24,0,1),y=p.y-60*VK[i];if(f<1){glowC(p.x,y,70*(1-f)+20,'255,200,110',.5*(1-f));VC.etoile(p.x,y,f,9,64,4.5,.9,i);VC.gerbe(p.x,y,f,9,70,1,60+i,true)}}}}));
/* danse : le tir ricoche de miroir en miroir, tête franche et ruban ; chaque miroir touché s'embrase et garde le trait */
counterDance=vo_rempl(counterDance,k=>VC.plein(()=>{const c=S.cnt,Z=FRZ.dance,V=VC.face();if(!c.mi)c.mi=mirrorPick(Z.mirrors,HX+150,860);if(!c.p0||k<Z.from)c.p0={x:S.orbX,y:S.orbY};if(k<Z.from||k>=SPEC.end)return;
  const M=c.mi.map(shardPos).sort((a,b)=>a.x-b.x),P=[c.p0,...M,V],n=P.length-1,w=clamp((k-Z.from)/(KH-Z.from),0,1),h=w*n,si=Math.min(n-1,Math.floor(h)),q=h-si,pt=v=>{const z=clamp(v,0,n-1e-6),i=Math.floor(z),f=z-i;return{x:lerp(P[i].x,P[i+1].x,f),y:lerp(P[i].y,P[i+1].y,f)-Math.sin(Math.PI*f)*9}},al=k<KH?1:1-VO.ez((k-KH)/(SPEC.end-KH)*2.2);
  /* le chemin parcouru reste, en fil d'or qui s'amincit */
  for(let i=0;i<=si;i++){const f=i<si?1:q,a=al*(.45+.35*(1-Math.min(1,(h-i)/n)));if(f<=.02||a<=0)continue;ctx.globalAlpha=a;VS.rub(v=>pt(i+v*.999).x,v=>pt(i+v*.999).y,0,f,.8,VS.TON.orfin,1)}
  ctx.globalAlpha=1;if(k<KH){const p=pt(h),b=pt(Math.max(0,h-.05)),i0=Math.max(si,h-.75);VS.rub(v=>pt(v*n).x,v=>pt(v*n).y,i0/n,h/n,1,VS.TON.or,1.5);VC.perle(p.x,p.y,11,1,Math.atan2(p.y-b.y,p.x-b.x),.7)}
  for(let i=1;i<n;i++){const kb=Z.from+(KH-Z.from)*i/n,t=(k-kb)/Z.fade;if(t<0||t>=1)continue;const m=P[i];glowC(m.x,m.y,60+40*t,'255,200,110',.8*(1-t));VS.lame(m.x,m.y,25*(1+.25*Math.sin(Math.PI*Math.min(1,t*2))),Math.sin(gt*30)*.12*(1-t),0,1-t,VS.lameOr());VC.etoile(m.x,m.y,t+.02,9,74,5,1,i);VC.souffle(m.x,m.y,t,64,5,1,30+i*5);VC.gerbe(m.x,m.y,t,6,60,1,80+i,true)}
  if(k>=KH)VC.impact(V,Math.min(.999,specT(k)*1.1),1.5)}));
/* cri : la flamme gonfle en dôme de lumière, repousse le son en croissants, et la grande verrière se fend */
counterCri=vo_rempl(counterCri,k=>VC.plein(()=>{const L=frzLamp(),V=VC.face(),Z=FRZ.dome,PI=Math.PI;if(k<0||k>=SPEC.end)return;const u=clamp(k/KH,0,1),r=Z.r*(1-(1-u)**3)*(1+.012*Math.sin(gt*30)*u),al=k<KH?1:1-VO.ez((k-KH)/(SPEC.end-KH)*1.2);
  /* il naît dans la lanterne, puis descend se poser sur l'eau : une cloche de lumière autour du Veilleur */
  const cy=lerp(L.y,GY+2,VO.ez(u*1.5)),ry=r*1.12,bas=1-VO.ez(u*2.4);
  if(al>0&&r>2){glowC(L.x,lerp(L.y,cy,.4),r*1.15,'255,190,90',.3*al);
    for(const h of[1,0]){const A=al*(h?1:bas);if(A<=.01)continue;ctx.save();ctx.beginPath();ctx.rect(L.x-400,h?cy-400:cy,800,h?400:Math.max(0,GY+2-cy));ctx.clip();
      for(const[e,c,a]of[[20,'#a04a14',.55],[12,'#f5a02e',.9],[4,'#fff2c6',1]]){const E=e*(.35+.65*Math.min(1,r/110));ctx.globalAlpha=A*a;ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(L.x,cy,r+E*.5,ry+E*.5,0,0,PI*2);ctx.ellipse(L.x-E*.3,cy,Math.max(1,r-E*.5),Math.max(1,ry-E*.3),0,PI*2,0,true);ctx.fill('evenodd')}
      if(h)for(let i=0;i<7;i++){const a=PI+((i/7+gt*.22)%1)*PI,s=.5+.5*Math.sin(gt*5+i*2),X=(q,z)=>L.x+Math.cos(q)*r*z,Y=(q,z)=>cy+Math.sin(q)*ry*z;ctx.globalAlpha=A*.3*s;ctx.fillStyle='#ffd98a';ctx.beginPath();ctx.moveTo(X(a,.96),Y(a,.96));ctx.quadraticCurveTo(X(a+.12,.985),Y(a+.12,.985),X(a+.24,.96),Y(a+.24,.96));ctx.lineTo(X(a+.16,.66),Y(a+.16,.66));ctx.closePath();ctx.fill()}
      ctx.restore()}
    /* flammèches qui montent de la lanterne et nourrissent le dôme */
    if(k<KH)for(let i=0;i<9;i++){const a=PI+(i+.5)/9*PI,v=(gt*2.4+VO.H(i,71))%1,px=z=>L.x+Math.cos(a+.5*(1-z)*(i%2?1:-1))*r*z,py=z=>lerp(L.y,cy,z*z)+Math.sin(a+.5*(1-z)*(i%2?1:-1))*ry*z;ctx.save();ctx.globalAlpha*=Math.min(1,u*4);VS.rub(px,py,Math.max(0,v-.35),v,Math.sin(PI*v),VS.TON.orfin,1.2);ctx.restore()}}
  /* l'onde quitte le dôme et traverse la salle jusqu'à elle */
  const an=Math.atan2(V.y-L.y,V.x-L.x),D=Math.hypot(V.x-L.x,V.y-L.y);for(let j=0;j<4;j++){const v=(k-KH*.5-j*.035)/(KH*.5);if(v<=0||v>=1)continue;const d=lerp(Z.r*.85,D,v*v*(1.5-.5*v)),h=60+70*v-j*9,ep=(18-3*j)*(.6+.4*v);ctx.save();ctx.globalAlpha*=Math.min(1,v*6);ctx.translate(L.x+Math.cos(an)*d,L.y+Math.sin(an)*d);ctx.rotate(an);VS.croissant(h*1.03,ep*1.8,h*.4,'#7a3412',2);VS.croissant(h,ep*1.25,h*.4,j%2?'#ee9226':'#ffb440',2);VS.croissant(h*.9,ep*.42,h*.4+ep*.38,'#fff3c8',2);ctx.restore()}
  if(k>=KH){const t=specT(k);voiceCrack(ARCH_C,clamp((k-KH)/FRZ.crack.grow,0,1),1-clamp((k-FRZ.crack.fade)/(1-FRZ.crack.fade),0,1),FRZ.crack.n,FRZ.crack.len);VC.etoile(ARCH_C.x,ARCH_C.y+40,t+.01,17,250,9,.9,.1);VC.impact(V,Math.min(.999,t*1.1),1.25);VC.gerbe(ARCH_C.x,ARCH_C.y+30,t,14,190,1,95,true)}}));
/* fissures de la verrière : fentes pleines effilées, bord d'or */
voiceCrack=vo_rempl(voiceCrack,(V,g,al,n,len)=>{if(g<=0||al<=0)return;const e=1-(1-g)**3;ctx.save();ctx.globalAlpha*=al;ctx.lineJoin='round';for(let i=0;i<n;i++){const a=i/n*Math.PI*2+criH(i,7)*.5,L=len*(.55+criH(i,8)*.6)*e,p=[[0,0]];for(let k=1;k<=4;k++){const r=L*k/4,w=(criH(i,10+k)-.5)*.5;p.push([Math.cos(a+w)*r,Math.sin(a+w)*r*1.25])}const nx=-Math.sin(a),ny=Math.cos(a);
    for(const[w,c]of[[4.4,'#d9781e'],[2,'#fff4d2']]){ctx.fillStyle=c;ctx.beginPath();p.forEach((q,j)=>{const z=w*(1-j/4);ctx[j?'lineTo':'moveTo'](V.x+q[0]+nx*z,V.y+q[1]+ny*z)});for(let j=4;j>=0;j--){const z=w*(1-j/4);ctx.lineTo(V.x+p[j][0]-nx*z,V.y+p[j][1]-ny*z)}ctx.closePath();ctx.fill()}}ctx.restore()});
