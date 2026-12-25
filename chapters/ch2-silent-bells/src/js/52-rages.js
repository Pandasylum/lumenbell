/* ================= Les réveils de rage de la Voix, de l'Ancien et du Phare =================
   Planche docs/planches/c2-spectacle.html (point 2), décision docs/decisions/2026-12-25-c2-reveils-films.md. Dessin seul : la rage part à S.roarT et dure S.roarD, comme avant.
   Il prend son élan, il éclate (ECLAT), le lieu répond, puis il retombe en garde. La Sans-Fond garde son réveil d'avant.
   RAGE.salle, heros, devant : appelés par draw (50-counters.js) ; les corps passent par VA.pose, AG.corps, PHG.tour. */
const RAGE_T={fin:2.6,vue:2.1,          /* fin du geste et de la caméra (s, à la durée pleine) */
  plein:1.6,vite:1.5,                   /* durée de rage pour laquelle les clés sont écrites ; la seconde rage, deux fois plus brève, les joue au plus « vite » fois plus vite */
  eclat:{1:.46,2:.42,3:.92},            /* l'instant où il éclate, par phase interne */
  vise:{1:[640,292],2:[640,262],3:[640,236]},zoom:.17,
  gong:[.46,.80],hurle:1.02};           /* l'Ancien : ses deux coups sur le torse, puis son cri */
const RAGE=(()=>{const{TAU,c1,vif,lp,H}=CK,cl=v=>v<0?0:v>1?1:v,ez=v=>{v=cl(v);return v*v*(3-2*v)},cle=(t,l)=>CK.cle(t,l),fixe=()=>LB.motion.reduced(),H_=540;
  const src=f=>{ctx.save();ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;f(ctx);ctx.restore()},plie=(X,L,a)=>{if(LB.quality.level>0&&!LB.lowMem&&!fixe())LB.grands.plie(ctx,X,L,a)};
  const u_=()=>{if(S.mode!=='play'||S.cine||S.roarT==null||S.roarT<0||S.phase===3&&S.form!==1)return null;const d=S.finalDone?RAGE_T.plein:S.roarD,u=(gt-S.roarT)*Math.min(RAGE_T.vite,Math.max(1,RAGE_T.plein/(d||RAGE_T.plein)));return u<0||u>RAGE_T.fin?null:u};
  /* la vue se serre sur le boss quand il éclate, puis se rouvre */
  const VISE=RAGE_T.vise,ECLAT=RAGE_T.eclat;let vu=false;
  const vue=u=>{const p=S.phase,E=ECLAT[p],z=1+RAGE_T.zoom*cle(u,[[0,0],[E-.06,.42],[E+.07,1,1],[1.25,.86],[2.1,0]]),hw=W/2/z,hh=H_/2/z,v=u-E,k=v>0?6*Math.exp(-3.2*v)*Math.sin(v*44):0;const f=ez((z-1)/.1);return{z,x:Math.max(hw,Math.min(W-hw,lp(W/2,VISE[p][0],f)+k)),y:Math.max(hh,Math.min(H_-hh,lp(H_/2,VISE[p][1],f)+k*.6))}};
  const dc=DYN.cam;DYN.cam=function(){dc.apply(this,arguments);const u=u_();if(u==null||u>RAGE_T.vue||fixe()){if(vu){vu=false;Object.assign(VUE,{x:W/2,y:H_/2,z:1})}return}const c=vue(u);ctx.translate(W/2,H_/2);ctx.scale(c.z,c.z);ctx.translate(-c.x,-c.y);if(S.phase===2){Object.assign(VUE,c);vu=true}};
  /* le Veilleur encaisse le souffle : il se courbe derrière son bâton, puis se redresse */
  const heros=dh=>{const u=u_();if(u==null||S.heroPose||S.cnt)return dh();const E=ECLAT[S.phase],l=cle(u,[[E,0],[E+.16,1,1],[1.25,.8],[1.9,0]]);if(l<=.01)return dh();const a=S.heroPose;S.heroPose={staffA:-1.42+.34*l,lean:-.17*l+.012*l*Math.sin(u*37)};ctx.save();ctx.translate(-9*l,0);dh();ctx.restore();S.heroPose=a};

  /* ---- la Voix ---- */
  const E2=ECLAT[2];
  const vp=VA.pose;VA.pose=(i,cast,ko,ill)=>{const P=vp(i,cast,ko,ill),u=u_();if(u==null||i!==0||ill||S.phase!==2)return P;const f=ez(u/.12)*(1-ez((u-1.35)/.6)),m=(k,l)=>{P[k]=P[k]*(1-f)+f*cle(u,l)};
    /* elle se referme, les mains sur le visage, puis s'ouvre d'un coup et hurle vers lui */
    m('bg',[[0,0],[.30,-1.05],[E2,-1.1],[E2+.09,1.05,1],[1.3,.9],[1.9,0]]);m('bd',[[0,0],[.30,.95],[E2,1.0],[E2+.09,-2.45,1],[1.3,-2.2],[1.9,0]]);
    m('serre',[[0,0],[.28,1.3],[E2,1.4],[E2+.08,-1,1],[.9,1.5],[1.4,1.2],[1.9,0]]);m('tete',[[0,0],[.30,.52],[E2,.56],[E2+.08,-.52,1],[.75,-.34],[1.3,-.42],[1.9,0]]);
    m('buste',[[0,0],[.32,.26],[E2,.28],[E2+.09,-.24,1],[.8,-.14],[1.3,-.2],[1.9,0]]);m('vent',[[0,0],[.3,.1],[E2,0],[E2+.1,2.4,1],[1.3,1.9],[2,0]]);m('choc',[[E2-.02,0],[E2+.06,1,1],[1.2,.6],[1.8,0]]);
    m('y',[[0,0],[.34,40],[E2,42],[E2+.12,-12,1],[1.2,-8],[1.9,0]]);P.x=f*(cle(u,[[0,0],[E2,14],[E2+.1,-26,1],[1.2,-16],[1.9,0]])+(u>E2&&u<1.35?Math.sin(u*58)*2.2:0));return P};
  /* les seize éclats pivotent, un temps chacun, et le visent ; ils tremblent tant qu'elle crie */
  const vise=(i,u)=>{const d=.10+.22*H(i,41);return u<d?0:u<1.35?1-Math.exp(-(u-d)*9)*Math.cos((u-d)*17):1-ez((u-1.35-.3*H(i,42))/.7)};
  const mir=(s)=>[s.x+Math.sin(rt*.4+s.o)*12,s.y+Math.cos(rt*.5+s.o)*8];
  const salle=()=>{const b2=bg2,u=u_();if(u==null||S.phase!==2)return b2();const o=SHARDS.map(s=>({...s}));SHARDS.forEach((s,i)=>{const k=vise(i,u),m=mir(s),an=Math.atan2(HY-20-m[1],HX+10-m[0])+Math.PI/2,a0=s.r+rt*s.v,d=Math.atan2(Math.sin(an-a0),Math.cos(an-a0)),q=u>E2&&u<1.4?Math.sin(u*70+i*2)*.05:0;s.r+=d*k+q*k;s.s=lp(s.s,Math.min(38,s.s*1.4),cl(k))});
    try{b2();SHARDS.forEach((s,i)=>{const k=cl(vise(i,u));if(k>.02){const m=mir(s);mirAllume(i,{x:m[0],y:m[1]},k*(u>E2?.72:.35))}})}finally{SHARDS.forEach((s,i)=>Object.assign(s,o[i]))}
    /* la salle retient son souffle : elle s'assombrit, puis la verrière prend le violet du cri */
    const n=.42*cle(u,[[0,0],[.3,1],[E2,1],[E2+.12,.35,1],[1.3,.5],[2.1,0]]);src(c=>{c.fillStyle=`rgba(9,3,24,${n})`;c.fillRect(-40,-40,W+80,H_+80)});};
  /* l'eau se creuse sous elle et file vers le Veilleur, en crêtes couchées sur le sol */
  const eau=u=>{const v=u-E2;if(v<0||v>1.3)return;const c=bossCore(),X=c.x-10;src(o=>{for(let j=0;j<5;j++){const q=c1(v,j*.13,j*.13+.62);if(q<=0||q>=1)continue;const d=40+520*vif(q);for(const s of[-1,1]){const x=X+s*d,h=(26-3*j)*Math.sin(Math.PI*Math.min(1,q*1.15+.08))*(s<0?1:.7);if(h<1)continue;
        o.globalAlpha=.9*(1-q);o.fillStyle='#1c4f63';o.beginPath();o.moveTo(x-s*70,GY+13);o.quadraticCurveTo(x-s*16,GY+10-h*.35,x+s*4,GY+9-h);o.quadraticCurveTo(x+s*15,GY+10-h*.55,x+s*6,GY+16);o.closePath();o.fill();o.fillStyle='#a9e6dc';o.beginPath();o.moveTo(x-s*40,GY+9-h*.22);o.quadraticCurveTo(x-s*10,GY+8-h*.62,x+s*4,GY+9-h);o.quadraticCurveTo(x+s*2,GY+9-h*.55,x-s*40,GY+9-h*.22);o.fill()}}
      /* gouttes arrachées à la surface, couchées par le cri */
      o.globalAlpha=1;for(let i=0;i<60;i++){const d=.02+.5*H(i,21),q=(v-d)/(.5+.35*H(i,22));if(q<=0||q>=1)continue;const x0=X-30-430*H(i,23),x=x0-190*q,y=GY+6-(70+150*H(i,24))*4*q*(1-q)*.55;o.globalAlpha=.85*(1-q);o.fillStyle=i%4?'#bfeee4':'#d9c2ff';o.save();o.translate(x,y);o.rotate(Math.atan2((q-.5)*260,-190));o.beginPath();o.ellipse(0,0,4.2,1.5,0,0,TAU);o.fill();o.restore()}})};

  /* ---- l'Ancien ---- */
  const G1=RAGE_T.gong,E1=RAGE_T.hurle;/* deux coups de poing sur son torse, puis il hurle bras ouverts */
  const ca=AG.corps;AG.corps=st=>{const u=u_();const base=ca(st);if(u==null||S.phase!==1||S.cnt)return base;const f=1-ez((u-1.45)/.6);if(f<=0)return base;const P={ps:0,sp:0,hx:0,bb:0,tete:0,eL:0,eN:0,batt:0},A=G1[0],B=G1[1],k=l=>cle(u,l);
    P.ps+=f*k([[0,0],[A-.10,-.42],[A+.05,.34,1],[B-.10,-.30],[B+.05,.40,1],[E1,-.05],[E1+.12,-.12,1],[1.5,0]]);P.sp+=f*k([[0,0],[A-.08,.20],[A+.05,-.14,1],[B-.08,.16],[B+.05,-.18,1],[E1-.05,.02],[E1+.10,.20,1],[1.5,.12]]);
    P.bb+=f*k([[0,0],[A-.08,-8],[A+.06,14,1],[B-.08,-6],[B+.06,18,1],[E1+.1,-12,1],[1.5,0]]);P.hx+=f*(k([[0,0],[A-.08,10],[A+.05,-12,1],[B-.08,8],[B+.05,-14,1],[E1+.1,6,1],[1.5,0]])+(u>E1&&u<1.5?Math.sin(u*52)*1.6:0));
    P.tete+=f*k([[0,0],[A-.08,.26],[A+.05,-.24,1],[B-.08,.22],[B+.05,-.28,1],[E1+.1,.42,1],[1.5,.3]]);P.eL+=f*k([[A,0],[A+.05,-.35,1],[B-.05,0],[B+.05,-.4,1],[E1+.1,-.5,1],[1.6,0]]);P.eN+=f*k([[A,0],[A+.05,.35,1],[B-.05,0],[B+.05,.4,1],[E1+.1,.5,1],[1.6,0]]);
    P.batt+=[A,B,E1].reduce((a,q)=>{const v=u-q;return v>0?a+Math.exp(-v*2.6)*Math.sin(v*15)*.8:a},0);
    const m=(n,w,l)=>{const x=cle(u,l.map(q=>[q[0],q[1],q[4]])),y=cle(u,l.map(q=>[q[0],q[2],q[4]])),w1=f*cle(u,l.map(q=>[q[0],q[3]]));P[n]=[x,y];P[w]=w1};
    m('hN','wN',[[0,150,-150,0],[.20,214,-236,1],[A-.07,220,-250,1],[A,34,-176,1,1],[A+.08,44,-172,1],[B-.10,226,-262,1],[B-.06,226,-262,1],[B,30,-182,1,1],[B+.08,40,-178,1],[E1,190,-250,1],[E1+.14,232,-272,1,1],[1.5,212,-240,1],[1.9,170,-160,0]]);
    m('hF','wF',[[0,-150,-130,0],[A-.05,-176,-150,.7],[A+.05,-164,-120,.8,1],[B+.05,-168,-120,.9,1],[E1,-172,-190,1],[E1+.14,-196,-268,1,1],[1.5,-186,-230,1],[1.9,-150,-140,0]]);P.main=u<E1?1:.05;return P};
  let torse=null;ANCIEN.vibre=(c,key,s,im)=>{const u=u_();if(u==null||S.phase!==1||!s.e)return false;if(key==='buste')torse=c.getTransform();if(!/^(buste|epL|epN|teteA|epLf|epNf)$/.test(key))return false;let j=0;for(const q of G1)if(u>q)j+=Math.exp(-(u-q)*4)*Math.sin((u-q)*88)*(key==='buste'?4:2);if(Math.abs(j)<.05)return false;c.save();c.translate(j*.6,0);c.rotate(j*.005);im(c,s);c.restore();return true};
  const po=()=>{if(!torse)return[680,235];const q=ctx.getTransform().inverse().multiply(torse),p=[30,-168];return[q.a*p[0]+q.c*p[1]+q.e,q.b*p[0]+q.d*p[1]+q.f]};
  const ROU=['#2a1610','#6d3820','#b0703c'];
  function gong(u){const p=po();src(c=>{G1.forEach((q,n)=>{const v=u-q,g=1+.3*n;if(v<0||v>1.2)return;
      /* la rouille saute de tout le corps, le son sort par les côtés */
      for(let i=0;i<16;i++){const r_=v/(.6+.5*H(i,51+n));if(r_>=1)continue;const a=i/16*TAU,d=40+130*H(i,52+n)*vif(r_),r=(20+22*H(i,53))*(.5+r_);c.globalAlpha=.5*(1-r_)*Math.min(1,r_*7);c.drawImage(LB.grands.bouffee(ROU,i%4),p[0]+Math.cos(a)*d*1.2-r,p[1]+20+Math.sin(a)*d*.9-r,2*r,2*r)}c.globalAlpha=1;
      CK.bris(p[0],p[1],v,{n:16,dir:-1.9,ev:2.6,v:330*g,r:4.6,pal:'rouille',pal2:'or',sd:61+n*9,lx:70,ly:40,sol:GY+8});
      for(let j=0;j<3;j++){const z=c1(v,.02+j*.09,.42+j*.09);if(z>0&&z<1)for(const s of[-1,1]){c.save();c.globalAlpha=(1-z)*.85;c.translate(p[0]+s*(120+190*vif(z)),p[1]);c.scale(s,1);VS.croissant(70+70*z,(13*(1-z)+1),22,'#7a4a2a');VS.croissant(68+69*z,(7*(1-z)+.6),24,'#e8b06a');c.restore()}}});
    /* la cale répond : poussière et échardes tombent des joints du pont */
    for(const[q,g]of[[G1[0],.6],[G1[1],.8],[E1,1]]){const v=u-q;if(v<0||v>1.5)continue;for(let i=0;i<Math.round(34*g);i++){const x=40+880*H(i,31+q*10),d=.25*H(i,32),z=v-d;if(z<0)continue;const y=58+300*z*z+40*z;if(y>GY+6)continue;c.globalAlpha=.75*(1-v/1.5);c.fillStyle=i%3?'#8c7a5c':'#3a2c20';c.save();c.translate(x+Math.sin(z*6+i)*4,y);c.rotate(z*7+i);c.fillRect(-1.4,-3,2.8,i%5?3:9);c.restore()}}});
    if(u>E1&&u<1.5){const v=u-E1;plie(p[0]-90-820*v,70,10*(1-v/.5))}}

  /* ---- le Phare ---- */
  const E3=ECLAT[3];let LQ_=null;
  const noir=u=>u<.10?0:u<.16?.8:u<.22?.25:u<E3?Math.min(1,.7+.3*(u-.22)/.1):0;/* il vacille une fois, puis s'éteint */
  const lo=NV.lampeOuv;NV.lampeOuv=(s,t,i)=>{const o=lo(s,t,i),u=u_();if(u==null||S.phase!==3||S.form!==1)return o;return Math.max(cle(u,[[0,0],[.3,-.2],[E3-.02,0],[E3+.05,1,1],[1.35,.95],[1.8,0]]),o*(u>.1&&u<E3?.15:1))};
  const pt=PHG.tour;PHG.tour=(c,s,pose,LQ)=>{pt(c,s,pose,LQ);const u=u_();if(u==null||S.phase!==3||S.form!==1)return;LQ_=LQ;const k=noir(u);if(k>.5){s.eteinte=()=>true}
    /* dans le noir il se tasse et ses bras serrent la fonte ; il se détend comme un ressort quand tout se rallume */
    const e=cle(u,[[.1,0],[.5,.8],[E3-.06,1],[E3+.06,-.55,1],[E3+.28,.18],[1.6,0]]),tr=u>.35&&u<E3?Math.sin(u*63)*ez((u-.35)/.4):0;NV.serre+=.9*Math.max(0,e);NV.tord+=.55*e+.05*tr;
    ['rL0','rR0','rL1','rR1','rL2','rR2'].forEach((n,i)=>{const q=pose[n];if(q&&Math.abs(q.x-NV.TX)<24){q.y+=e*(3+i*3.4)+tr*1.2;q.r=(q.r||0)+(i%2?1:-1)*(.05*e+.012*tr)}});
    for(const[n,h]of[['t1',5],['t2',10],['cage',17],['tete',22],['veilleuse',17]]){const q=pose[n];if(q)q.y+=e*h+tr*.8}if(pose.tete){pose.tete.r=(pose.tete.r||0)-.13*Math.max(0,e)+.10*Math.max(0,-e)+.012*tr}
    for(let i=0;i<2;i++){LQ[i].y+=e*15;LQ[i].r+=(i?-1:1)*(.55*Math.max(0,e)+.30*Math.max(0,-e))}};
  let VB=null,MT=null;const nt=NV.tour;NV.tour=(c,t,s,V)=>{VB=V.bouche;if(c===ctxMain)MT=c.getTransform();nt(c,t,s,V)};const bouches=()=>LQ_&&VB?[0,1].map(i=>{const b=VB(LQ_[i]);if(!MT)return[...b];const q=ctx.getTransform().inverse().multiply(MT);return[q.a*b[0]+q.c*b[1]+q.e,q.b*b[0]+q.d*b[1]+q.f]}):[];
  const t3=P3DA.tour;P3DA.tour=function(){t3.apply(this,arguments);const u=u_();if(u==null||S.phase!==3||S.form!==1)return;src(c=>{const k=noir(u);if(k>0){c.fillStyle=`rgba(2,6,16,${.74*k})`;c.fillRect(-60,-160,W+120,H_+260);/* les filaments rougeoient avant de prendre */const q=c1(u,.5,E3);if(q>0)for(const p of bouches())NV.lueur(c,p[0],p[1],14+20*q,'170,248,255',q*(.55+.35*Math.sin(u*57)))}
      const v=u-E3;if(v>=0&&v<1.2){const f=1-ez(v/1.1),B=bouches();
        /* deux vrais faisceaux, sortis des lampes, qui balaient le ciel et l'épave */
        B.forEach((p,i)=>{NV.lueur(c,p[0],p[1],80,'190,250,255',.8*f);const a=(i?-.10:Math.PI+.10)+(i?-1:1)*(.62*vif(cl(v/.95))),L=900;c.save();c.translate(p[0],p[1]);c.rotate(a);for(const[o,al]of[[.15,.26],[.10,.24],[.05,.30]]){const g=c.createLinearGradient(0,0,L,0);g.addColorStop(0,`rgba(214,254,255,${al*f*1.5})`);g.addColorStop(.35,`rgba(170,240,250,${al*f*.8})`);g.addColorStop(1,'rgba(150,230,250,0)');c.fillStyle=g;c.beginPath();c.moveTo(0,-9);c.lineTo(L,-9-L*o);c.lineTo(L,9+L*o);c.lineTo(0,9);c.fill()}c.restore()});
        /* écailles de rouille et embruns chassés par la détente */CK.bris(NV.TX,NV.G-190,v,{n:22,dir:-1.57,ev:5.2,v:360,r:4.4,pal:'rouille',pal2:'verre',sd:88,lx:110,ly:210,sol:NV.G+6})}})};

  /* devant tout : l'eau, le gong, l'air qui plie */
  const devant=()=>{const u=u_();if(u==null)return;if(S.phase===2){eau(u);const v=u-E2;for(const d of[0,.24])if(v>d&&v<d+.5)plie(bossCore().x-215-1000*(v-d),70,8*(1-(v-d)/.5))}else if(S.phase===1)gong(u);else if(S.form===1){const v=u-E3;if(v>0&&v<.45)plie(NV.TX-60-1700*v,80,11*(1-v/.45))}};
  return{ton:ROU,u:u_,heros,salle,devant}})();
