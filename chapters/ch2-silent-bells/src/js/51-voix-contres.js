/* ---------- la Voix Creuse : les contres (planche docs/planches/c2-voix-contres.html, décision docs/decisions/2026-12-23-voix-animations.md) ----------
   Fenêtres, instant d'impact et réglages (R_CNT, FRZ) : 12-update.js et 50-counters.js. La ronde qui finit ses rages : 51-voix-ronde.js. */
/* Contres de la Voix Creuse. Une seule loi : son propre sort lui revient, passé à la lumière de la lanterne. Instants du jeu : départ c.t, impact c.t+hitAt (table R_CNT). */
const RV=(()=>{const{TAU,sin,cos,c1,sm,vif,lp,H,cle,poly}=CK;
  /* le miroir de son visage, là où il vient d'être dessiné */
  const face=()=>{const v=voVu(0,'vis');if(v)return v;const p=voicePos(0);return{x:p.x,y:p.y-84}},lampe=()=>({x:S.orbX||HX+40,y:S.orbY||HY-40}),bez=(a,m,b,q)=>[(1-q)*(1-q)*a[0]+2*(1-q)*q*m[0]+q*q*b[0],(1-q)*(1-q)*a[1]+2*(1-q)*q*m[1]+q*q*b[1]];
  /* le miroir cède : la lumière sort par les fêlures, des morceaux de verre partent dans le sens du coup */
  const miroir=(V,v,f,dir,sd)=>{if(v<0)return;f=f||1;glowC(V.x,V.y,62*f,'255,196,104',.85*(1-c1(v,.04,.5)));
    for(let i=0;i<4;i++)CK.fente(V.x+[-7,9,2,-3][i],V.y+[-9,-3,11,4][i],[-2.2,-.5,1.3,2.9][i]+dir*.4+(H(i,sd)-.5)*.5,[30,24,33,20][i]*Math.min(1.1,f),2.5*(1-c1(v,.2,.62)),v/.07,1,sd+i,i%2);
    CK.chasse(V.x,V.y,v,{dir:dir,ev:1.05,R:120*f,n:5,e:9*f,sd:sd,d:.26});
    CK.bris(V.x,V.y,v,{n:Math.round(13*f),dir:dir-.5,ev:2.3,v:330*f,r:6.2,pal:'verre',pal2:'or',eau:1,sd:sd+3,lx:46,ly:58,trait:1})};
  /* ---- salve : les orbes parées changent de maître. Même verre, même œil, mais ambre ; elles tournent autour du Veilleur puis repartent l'une derrière l'autre ---- */
  const OB={rx:98,ry:27,cy:-6,serre:.46,ecart:.10,prof:.34};/* orbite vue un peu d'en haut : derrière lui, l'orbe est plus petite et plus sombre ; devant, plus grande */
  const orbites=(q,N,t,serre)=>{const a=-.1-(t-q.t)*2.5-serre*serre*5.5,f=1-.72*serre,n=VO.ez((t-q.t)/.3),h=hitPt(),L=lampe(),cx=lp(HX+14,L.x-10,serre),cy=lp(HY+OB.cy+(q.i%2?-9:7),L.y-2,serre),z=sin(a);return[lp(h.x,cx+cos(a)*OB.rx*f,n),lp(h.y,cy+z*OB.ry*f,n)-sin(Math.PI*n)*8,z]};
  /* une orbe et son sillage, seulement la part qui est du bon côté du Veilleur */
  const tourne=(q,P,r,dos,al,l,k)=>{const p=P(gt),b=P(gt-.03),z=p[2];let v0=0;for(let j=1;j<=8;j++)if((P(gt-l*j/8)[2]<0)!==(z<0)){v0=1-(j-1)/8;break}if((z<0)!==!!dos)return;const s=1+OB.prof*z;ctx.save();ctx.globalAlpha*=al;if(v0<.95)VS.rub(v=>P(Math.max(q.t,gt-(1-v)*l))[0],v=>P(Math.max(q.t,gt-(1-v)*l))[1],v0,1,.8*s,VS.TON.ambre,k);
    bille(p[0],p[1],r*s,0,(p[0]-b[0])/9,(p[1]-b[1])/9);if(z<0){ctx.fillStyle='rgba(24,12,30,'+(.55*Math.min(1,-z*1.6))+')';ctx.beginPath();ctx.arc(p[0],p[1],r*s*1.02,0,TAU);ctx.fill()}ctx.restore();CK.flaque(p[0],26*s,.35*al,GY+5+z*16)};
  const bille=(x,y,r,an,vx,vy,al)=>VS.orbe(x,y,r,'ambre',{vx,vy,op:.9,an,al});
  function perles(dos){const L=S.frz;if(!L||!L.length||L[0].kd!=='p'||S.mode!=='play')return false;if(S.cnt){const M=dos&&CK.cours();if(M&&M.k===2&&M.sp==='volley')amasse(M,gt-M.t,true);return false}const off=S.frzOff==null?1:c1(1-(gt-S.frzOff)/FRZ.fadeOff,0,1);if(off<=0)return true;
    for(const q of L)tourne(q,t=>orbites(q,L.length,t,0),13,dos,off*c1(gt,q.t,q.t+.08),.22,.8);return true}
  const amasse=(M,e,dos)=>{const L=M.frz,N=L.length,kl=M.h*OB.serre;for(const q of L)if(e<kl+q.i*OB.ecart*.75){const s=sm(c1(e,0,kl));tourne(q,t=>orbites(q,N,t,sm(c1(t-M.t,0,kl))),13+2*s,dos,1,.15,1)}};
  function salve(M,e,v){amasse(M,e,false);const L=M.frz.length?M.frz:[{i:0,t:M.t}],N=L.length,V=face(),kl=M.h*OB.serre;
    for(const q of L){const ta=M.h+q.i*OB.ecart,dep=kl+q.i*OB.ecart*.75,w=c1(e,dep,ta);
      if(e<dep)continue;
      const A=orbites(q,N,M.t+Math.min(dep,kl),1),C=q.i===0?[V.x,V.y]:q.i%2?[V.x-6,V.y+58]:[V.x+4,V.y+104],mi=[lp(A[0],C[0],.45),lp(A[1],C[1],.45)-(q.i%2?-46:64)];
      if(w<1){const u=w*w*(1.6-.6*w),p=bez(A,mi,C,u),b=bez(A,mi,C,Math.max(0,u-.03)),d=Math.hypot(p[0]-b[0],p[1]-b[1])||1,ux=(p[0]-b[0])/d,uy=(p[1]-b[1])/d;VS.rub(z=>bez(A,mi,C,z)[0],z=>bez(A,mi,C,z)[1],Math.max(0,u-.5),u,1,VS.TON.ambre,1.9);bille(p[0],p[1],15+3*u,Math.atan2(uy,ux),ux,uy);CK.flaque(p[0],70*(.5+u*.5),.5)}
      else{const z=e-ta;if(q.i===0)miroir(V,z,1,.15,21);else{glowC(C[0],C[1],70,'255,190,96',.7*(1-c1(z,.03,.35)));CK.chasse(C[0],C[1],z,{dir:q.i%2?.35:.1,ev:.9,R:96,n:6,e:8,sd:31+q.i})}if(z<.5)VS.eclatOrbe(C[0],C[1],17,Math.max(.001,z/.5),.8,.1,'ambre',false,q.i+.6)}}}
  /* ---- pluie : ses éclats, bus par la lanterne, se recollent en une seule lance de miroir ---- */
  const LA=[[-1,0,-.62,-.62,-.52,0],[-1,0,-.62,.5,-.52,0],[-.62,-.62,-.08,-.92,-.52,0],[-.62,.5,-.12,.8,-.52,0],[-.08,-.92,-.52,0,.02,.04],[-.12,.8,-.52,0,.02,.04],[-.08,-.92,.5,-.6,.02,.04],[-.12,.8,.46,.56,.02,.04],[.5,-.6,.02,.04,.56,0],[.46,.56,.02,.04,.56,0],[.5,-.6,.56,0,1.25,0],[.46,.56,.56,0,1.25,0]];
  const lance=(x,y,a,s,ass,al,lu)=>{ctx.save();ctx.globalAlpha*=al;ctx.translate(x,y);ctx.rotate(a);const K=[92*s,19*s];
    LA.forEach((t,i)=>{const g=vif(c1(ass,i*.05,i*.05+.42));if(g<=0)return;const o=(1-g),mx=(t[0]+t[2]+t[4])/3,my=(t[1]+t[3]+t[5])/3;ctx.save();ctx.translate(mx*K[0]+cos(i*2.4+gt*5)*70*o,my*K[1]+sin(i*2.4+gt*5)*54*o);ctx.rotate(o*(i%2?5:-5));const p=k=>[(t[k*2]-mx)*K[0],(t[k*2+1]-my)*K[1]],T=[p(0),p(1),p(2)];ctx.globalAlpha*=c1(g,0,.25);
      poly(T,['#c9f7ea','#3f8a96','#8a72d6','#2c6c7c','#f0fff9','#5a48a8','#9fe2d8','#4aa0a6','#e2fff5','#6b56bd','#bff2e6','#3f8a96'][i]);poly([T[0],T[1],[lp(T[0][0],T[2][0],.45),lp(T[0][1],T[2][1],.45)]],i%2?'rgba(255,255,255,.55)':'rgba(255,206,122,.65)');ctx.restore()});
    /* la soudure : un filet d'ambre dans les joints */
    if(ass>.55){ctx.globalAlpha*=c1(ass,.55,.9)*(lu==null?1:lu);for(const[A,B,w]of[[[-1,0],[.02,.04],1.6],[[.02,.04],[1.25,0],1.6],[[-.52,0],[-.08,-.92],1],[[.02,.04],[.5,-.6],1],[[-.52,0],[-.12,.8],1],[[.02,.04],[.46,.56],1]]){const a_=[A[0]*K[0],A[1]*K[1]],b_=[B[0]*K[0],B[1]*K[1]],d=Math.atan2(b_[1]-a_[1],b_[0]-a_[0]),n=[-sin(d)*w,cos(d)*w];poly([[a_[0]+n[0]*.5,a_[1]+n[1]*.5],[(a_[0]+b_[0])/2+n[0],(a_[1]+b_[1])/2+n[1]],b_,[(a_[0]+b_[0])/2-n[0],(a_[1]+b_[1])/2-n[1]],[a_[0]-n[0]*.5,a_[1]-n[1]*.5]],'#ffc45c')}}
    ctx.restore()};
  function pluie(M,e,v){const V=face(),L=lampe();M.lp=M.lp&&e>.02?M.lp:L;const D=M.h*.62,ang=(x,y)=>Math.atan2(V.y-y,V.x-x);
    if(e<D){const a=c1(e,0,D),x=L.x-52+10*a,y=L.y-34-16*sm(a),an=ang(x,y)-.5*(1-sm(a))-.06*sm(c1(a,.7,1));M.dep=[x-16*sm(c1(a,.7,1)),y,an];lance(M.dep[0],M.dep[1],an,1,a*1.25,1);glowC(x,y,70*a,'255,196,110',.45*a);CK.flaque(x+20,70*a,.45*a)}
    else if(v<0){const w=c1(e,D,M.h),u=w*w*(1.5-.5*w),A=M.dep||[L.x,L.y,0],m=[lp(A[0],V.x,.5),lp(A[1],V.y,.5)-26],B=[V.x-88,V.y+28],p=bez(A,m,B,u),b=bez(A,m,B,Math.max(0,u-.02)),a=w<.04?A[2]:Math.atan2(p[1]-b[1],p[0]-b[0]);for(const s of[-1,1])VS.rub(z=>bez(A,m,B,z)[0]-70*cos(a),z=>bez(A,m,B,z)[1]-70*sin(a)+s*7*(1-z),Math.max(0,u-.55),u,1,VS.TON.or,.8);lance(p[0],p[1],a,1+.12*w,2,1);CK.flaque(p[0],90,.5)}
    else{/* plantée, elle vibre, la lumière passe dans le miroir, puis elle éclate */const X=[V.x-78,V.y+26],R=.24;if(v<R){const q=sin(v*95)*.06*(1-v/R);glowC(V.x,V.y,60+60*v/R,'255,200,110',.5+.4*v/R);for(let i=0;i<4;i++)CK.fente(V.x-6+i*4,V.y+8-i*5,[-2.5,-.9,.5,1.9][i],[26,34,30,28][i],2.6,v/.12,1,61+i,i%2);ctx.save();ctx.translate(X[0],X[1]);ctx.rotate(.28+q);ctx.beginPath();ctx.moveTo(-140,-60);ctx.lineTo(70,-60);ctx.lineTo(62,-7);ctx.lineTo(74,-2);ctx.lineTo(61,5);ctx.lineTo(68,60);ctx.lineTo(-140,60);ctx.closePath();ctx.clip();ctx.rotate(-.28-q);ctx.translate(-X[0],-X[1]);lance(X[0],X[1],.28+q,1.12,2,1);ctx.restore();for(let i=0;i<2;i++)CK.fente(X[0]+64,X[1]+18,[-.5,1.0][i],[34,28][i],1.8,v/.08,1,80+i)}
      if(v<.3)CK.chasse(V.x+8,V.y,v,{dir:-.05,ev:.75,R:130,n:7,e:10,sd:44,d:.28});
      if(v>=R){const z=v-R;miroir(V,z,.9,-.25,24);CK.bris(X[0],X[1],z,{n:17,dir:-2.3,ev:2.8,v:300,r:8,long:1,pal:'verre',pal2:'violet',eau:1,sd:71,lx:120,ly:26,trait:1})}}}
  /* ---- plainte : sa vague de larmes fait demi-tour. Violette au départ, l'ambre y monte ; elle se cabre et l'engloutit ---- */
  const vague=(x,h,am,al,t)=>{ctx.save();ctx.translate(x,0);ctx.scale(-1,1);if(am<1)lameOn(ctx,GY,0,h,al,t,'violet');if(am>0)lameOn(ctx,GY,0,h,al*am,t,'amber');ctx.restore()};
  function plainte(M,e,v){const V=face(),X0=HX+92,X1=V.x-34;
    if(v<0){const u=c1(e,0,M.h),mo=sm(c1(u,0,.42)),co=c1(u,.26,1),x=lp(X0,X1,co*co*(1.45-.45*co)),h=lp(26,96,mo)+82*sm(c1(co,.35,1));
      for(let i=0;i<5;i++){const s=c1(u,i*.04,.36+i*.04);if(s>0&&s<1){const A=[HX+260-i*34,GY+3],B=[X0,GY-18];VS.rub(z=>lp(A[0],B[0],z),z=>A[1]-sin(Math.PI*z)*(12+i*6)-z*16,Math.max(0,s-.4),s,1-s*.4,VS.TON.vio,1.4)}}
      CK.flaque(x+20,120*mo,.6*mo);glowC(x+h*.2,GY-h*.5,h*.9,'255,180,80',.35*mo);vague(x,h,sm(c1(u,.12,.6)),c1(u,.02,.2),gt)}
    else{const w=c1(v,0,.5);if(w<1)vague(lp(X1,X1+92,vif(w)),178*(1-w*w),1,1-c1(w,.35,1),gt);
      CK.flots(V.x+4,v,{h:236,e:74,d:.86,g:26,sd:3});glowC(V.x,GY-60,120,'255,190,96',.3*(1-c1(v,.05,.55)));
      for(let i=0;i<14;i++){const a=.12+H(i,81)*.4,u=c1(v,a,a+.5);if(u>0&&u<1)VS.larme(V.x-80+H(i,82)*170,lp(V.y-20+60*H(i,83),GY,u*u),3.6*(1-u*.3),u,1-c1(u,.85,1))}
      CK.flaque(V.x,150,.8*(1-c1(v,.3,1)))}}
  /* derrière elle : la grande verrière se fend et tombe en morceaux */
  function fond(){if(RIP.k!=='vr1')return;const v=RIP.u-RIP_T.vr1.H;if(v<0)return;const A=ARCH_C;ctx.save();ctx.beginPath();ctx.rect(-60,-60,1080,507);ctx.clip();ctx.globalCompositeOperation='source-over';glowC(A.x,A.y+30,210,'255,206,120',.5*(1-c1(v,.05,.7)));
    CK.bris(A.x,A.y+10,v-.04,{n:30,dir:-Math.PI/2,ev:3,v:150,r:11,long:1,pal:'verre',pal2:'verre',eau:0,sol:900,sd:140,lx:230,ly:170,et:.3,g:760});ctx.restore()}
  /* ---- le bras du Veilleur : un geste par contre ---- */
  const BR={volley:{a:[[0,-1.42],[.42,-2.25],[.52,-2.3],[.66,-.55,1],[1,-.75],[1.7,-.9],[2.4,-1.42]],l:[[0,0],[.45,-.10],[.66,.13,1],[1.6,.08],[2.4,0]]},rain:{a:[[0,-1.42],[.3,-1.2],[.60,-2.5],[.72,-.28,1],[1.5,-.45],[2.4,-1.42]],l:[[0,0],[.58,-.15],[.74,.19,1],[1.5,.12],[2.4,0]]},wail:{a:[[0,-1.42],[.12,-.62],[.40,-.55],[.80,-1.75],[1,-1.9],[1.4,-1.7],[2.4,-1.42]],l:[[0,0],[.18,.12],[.45,.10],[.9,-.07],[1.6,-.03],[2.4,0]]}};
  const bras=(c,e,h)=>{const B=BR[c.spell]||BR.volley,u=e/h;return{staffA:cle(u,B.a),lean:cle(u,B.l),jet:cntJet(B)==null?null:B.jet*h}};
  /* ---- elle encaisse : chaque contre la prend ailleurs ---- */
  const mel=(P,i,x,y,w,an)=>{if(w<=0)return;const Z=P.cib[i];Z[0]=x;Z[1]=y;Z[2]=Math.max(Z[2],w);if(an!=null){Z[3]=an;Z[4]=w}};
  const TO={volley(P,u,M){const n=Math.min(4,Math.max(1,M.frz.length)),pk=(d)=>cle(u-d,[[0,0],[.05,1,1],[.42,0]]);let a=0,b=0;for(let i=0;i<n;i++)i%2?b+=pk(i*OB.ecart):a+=pk(i*OB.ecart);const t=cle(u,[[.02,0],[.09,1,1],[.7,.8],[1.35,0]]);P.tete=-.42*Math.min(1,a)+.30*Math.min(1,b);P.buste=-.15*a+.13*b+.05*t;P.x=20*a+26*b+12*t;P.y=-6*a+14*b;P.vent=1.6*t;P.serre=1.4*t;P.choc=Math.max(a,b);const m=cle(u,[[.22,0],[.40,1],[.85,1],[1.3,0]]);mel(P,0,-26,-64,m,-.5);mel(P,1,70,-20+40*t,t*.7);P.tete+=.16*m},
   rain(P,u){const k=cle(u,[[0,0],[.05,1,1],[.24,.9],[.29,1.25,1],[.75,.5],[1.4,0]]),m=cle(u,[[.05,0],[.15,1],[.24,1],[.30,0,1]]),tr=u<.24?sin(gt*70)*2.5:0;P.buste=-.20*k;P.x=38*k+tr;P.y=-4*k;P.tete=-.34*k;P.vent=2*k;P.serre=1.5*k;P.choc=k;mel(P,0,-66,-56,m,.2);mel(P,1,-46,-34,m,-.4);const o=cle(u,[[.24,0],[.32,1,1],[.7,.8],[1.3,0]]);mel(P,0,-120,-132,o);mel(P,1,104,-104,o)},
   wail(P,u){const k=cle(u,[[0,0],[.13,1,1],[.42,.85],[.75,.25],[1.35,0]]),d=cle(u,[[.5,0],[.8,1],[1.4,0]]);P.y=-46*k+22*d;P.x=22*k+3*sin(u*18)*k;P.buste=.16*k-.10*d;P.tete=.30*k+.34*d;P.vent=2.4*k+.4*d;P.serre=1.3*k;P.choc=.8*k;mel(P,0,-112,-120-14*sin(u*16),k);mel(P,1,98,-128+12*sin(u*15),k);mel(P,0,-88,54,d*.9);mel(P,1,74,50,d*.9)},
   echo(P,u){const k=cle(u,[[0,0],[.06,1,1],[.45,.8],[1.4,0]]),a=cle(u,[[-.24,0],[-.19,1,1],[-.10,.35],[0,0]]),b=cle(u,[[-.12,0],[-.08,1,1],[0,.4],[.06,0]]);P.y=-34*k;P.x=26*k-20*a+18*b;P.buste=-.17*k+.12*a-.10*b;P.tete=-.34*k+.25*cle(u,[[.4,0],[.8,1],[1.4,0]]);P.vent=2.2*k;P.serre=1.6*k;P.choc=k;mel(P,0,-126,-96,k);mel(P,1,96,-122,k)},
   cri(P,u){const k=cle(u,[[-.16,0],[-.1,.25,1],[-.07,.15],[0,.3],[.07,1,1],[.55,.9],[1.5,0]]),t=k*sin(gt*62)*(1-c1(u,.3,.8))*3;P.x=46*k+t;P.y=8*k;P.buste=-.23*k;P.tete=-.36*k;P.vent=3*k;P.serre=1.5*k;P.choc=k;mel(P,0,52,-104+t,k*.9);mel(P,1,128,-66-t,k)}};
  const touche=P=>{const M=CK.cours();if(!M||M.k!==2)return false;const u=gt-M.t-M.h;if(u<(M.sp==='cri'?-.16:M.sp==='echo'?-.24:0)||u>1.5)return false;(TO[M.sp]||TO.volley)(P,u,M);P.mains=false;return true};
  const D={volley:salve,rain:pluie,wail:plainte};
  /* le coup final n'a pas de riposte : le miroir cède sous la dernière parade */
  const dernier=()=>{if(S.mode==='ko'||S.cine&&S.cine.k==='out'){const v=gt-S.koT;if(v<0||v>1.4)return;const V=S.koV||(S.koV=face());miroir(V,v,1.3,-.2,27)}};
  /* ses morceaux finissent de tomber pendant les premières images de la défaite */
  function contre(){if(S.phase!==2||S.cine&&S.cine.k!=='out')return;const M=CK.cours();ctx.save();ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;if(M&&M.k===2){if(M.rage){ctx.restore();return}const e=gt-M.t;(D[M.sp]||salve)(M,e,e-M.h)}else dernier();ctx.restore()}
  return{contre,fond,perles,bras,touche}})();
/* ride de la lanterne, à chaque éclat bu */
const frzOnde=(x,y,r,e,al,fl)=>{if(al<=0||r<=0||e<=.2)return;ctx.save();ctx.globalAlpha*=al;ctx.lineWidth=e*2;ctx.strokeStyle='#d9781e';ctx.beginPath();ctx.ellipse(x,y,r,r*(fl||1),0,0,TAU);ctx.stroke();ctx.lineWidth=e;ctx.strokeStyle='#ffe6a4';ctx.beginPath();ctx.ellipse(x,y,r*1.01,r*(fl||1)*1.01,0,0,TAU);ctx.stroke();ctx.restore()};
/* ce que le joueur esquive reste à lui : perles autour du Veilleur (volée), étincelles bues par la lanterne (pluie) */
function frzDraw(){const L=S.frz;if(!L||!L.length||S.mode!=='play')return;const off=S.frzOff==null?1:clamp(1-(gt-S.frzOff)/FRZ.fadeOff,0,1);if(off<=0)return;const k=S.cnt&&S.cnt.k===2?cnt2k(S.cnt,(gt-S.cnt.t)/S.cnt.dur):-1,h=hitPt(),sn=Math.sin,cs=Math.cos;
  if(L[0].kd==='p'){if(!S.cnt)RV.perles(false);return}
  if(S.cnt&&S.cnt.k===2&&S.cnt.spell==='rain'&&k>=KH)return;
  const lp=frzLamp();let n=0;
  for(const q of L){const u=clamp((gt-q.t)/FRZ.glide,0,1);if(u<1){const B=v=>bz(h,{x:h.x+46,y:h.y+30},lp,v),e=VO.ez(u),p=B(e);ctx.save();ctx.globalAlpha*=off;VS.rub(v=>B(v).x,v=>B(v).y,Math.max(0,e-.45),e,1,VS.TON.orfin,1.3);VS.lame(p.x,p.y,10*(1-u*.5),gt*16,gt*11,1,VS.lameOr());ctx.restore()}else n++}
  /* la lanterne se charge : halo, éclats dorés en orbite, un anneau à chaque arrivée */
  const al=off*(k>=0?1-clamp(k/(KH*.7),0,1):1);if(al>0&&n){const c=Math.min(n,FRZ.cap);glowC(lp.x,lp.y,FRZ.halo[0]+FRZ.halo[1]*c,'255,190,90',al*Math.min(.7,.2+.08*c));for(let j=0;j<c;j++){const a=gt*2.6+j*2.4,r=20+(j%3)*5;ctx.save();ctx.globalAlpha*=al;VS.rub(v=>lp.x+cs(a-(1-v)*.9)*r,v=>lp.y+sn(a-(1-v)*.9)*r*.7,0,1,.5,VS.TON.orfin);VS.lame(lp.x+cs(a)*r,lp.y+sn(a)*r*.7,5.5,a,gt*6+j,1,VS.lameOr());ctx.restore()}
    for(const q of L){const u=(gt-q.t-FRZ.glide)/FRZ.ring;if(u>=0&&u<1)frzOnde(lp.x,lp.y,12+26*u,3*(1-u),al*(1-u))}}}
