/* ---------- kit des cinématiques du Chapitre I (intro 80, outro 88 ; planche docs/planches/c1-fonds.html) ----------
   Calques par plan de profondeur, cuits au premier dessin du plan et rendus au plan suivant (ensemble mémoire c1-cines) ; maisons, falaises, forêts, fumée et poussière mates.
   XA, XB : bords peints, au-delà du cadre 960 x 540 (ailes du téléphone en paysage). */
const CK=(()=>{
  const {TAU,rnd,B,lg,rect,poly}=DK,{tr,ligne,sapin}=KT,{cam}=LB.da,XA=-190,XB=1150;
  let S={},cle='';
  LB.mem.set('c1-cines',{uses:['cine'],legue:['p3'],free:()=>vide()});
  function vide(){for(const k in S)LB.mem.zero(S[k].e||S[k]);S={};cle=''}
  /* plan(scène) : au changement de scène les calques de la précédente sont rendus */
  const scene=k=>{LB.mem.use('c1-cines');if(cle!==k){vide();cle=k}};
  /* calque : [x0,y0,x1,y1] zone utile, k finesse (en plus de LB.dpr) */
  const cal=(n,z,fn,k)=>S[n]||(S[n]=KT.bande(z[0],z[1],z[2],z[3],fn,LB.dpr*(k||1)));
  const put=(c,n,z,fn,k)=>KT.pose(c,cal(n,z,fn,k));
  const spr=(n,w,h,fn,k)=>S[n]||(S[n]=LB.cacheLayer(w,h,fn,{k:k||LB.dpr}));
  /* un plan de profondeur : la caméra (zoom z, visée x, y) l'entraîne d'autant plus qu'il est proche (d = 0 loin, 1 = plan de référence) */
  const plan=(c,z,x,y,d,fn)=>{c.save();cam(c,1+(z-1)*d,480+(x-480)*d,270+(y-270)*d);fn(c);c.restore()};
  const etoiles=(c,n,sd,h,col)=>{const r=rnd(sd);for(let i=0;i<n;i++){c.fillStyle='rgba('+(col||'255,240,226')+','+(.15+r()*.65)+')';c.fillRect(XA+r()*(XB-XA),-60+r()*r()*h,r()<.9?1:2,1)}};
  const scint=(c,t,n,sd,h)=>{const r=rnd(sd);c.fillStyle='#fff0dc';for(let i=0;i<n;i++){const x=r()*960,y=-20+r()*r()*h,f=.7+r()*1.6;c.globalAlpha=.15+.65*(.5+.5*Math.sin(t*f+i*2.1));c.fillRect(x,y,2,2)}c.globalAlpha=1};
  const brosse=(c,y0,h,froid,chaud)=>{B(c,null,[XA-60,y0,XB-XA+60,h*.45],34,froid,41,-.06,260,16);B(c,null,[XA-60,y0+h*.4,XB-XA+60,h*.6],40,chaud,43,-.05,240,12)};
  const voile=(c,y0,y1,rgb,a)=>{c.fillStyle=lg(c,0,y0,0,y1,[[0,'rgba('+rgb+',0)'],[1,'rgba('+rgb+','+a+')']]);c.fillRect(XA,y0,XB-XA,y1-y0+1)};
  /* colline : crête souple à trois tons (clair côté lune, demi-teinte, ombre), pointe au pinceau. o = {y:[x,y,...] ou base/amp, cols, sd, dir, li} */
  function crete(c,pts,cols,sd,dir,bas,li){const p=new Path2D();p.moveTo(pts[0][0],bas);p.lineTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];p.quadraticCurveTo(a[0]+(b[0]-a[0])*.5,a[1]+(b[1]-a[1])*(b[1]<a[1]?.2:.62),b[0],b[1])}p.lineTo(pts[pts.length-1][0],bas);p.closePath();
    let y0=1e9,y1=-1e9;pts.forEach(q=>{y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])});const h=y1-y0+20,x0=pts[0][0],w=pts[pts.length-1][0]-x0;
    c.save();c.fillStyle=cols[0];c.fill(p);c.clip(p);[[.5,.3,1],[1.35,.95,2]].forEach(([u,v,i])=>{c.save();c.translate(-dir*h*u*.8,h*v*.42+2);c.fillStyle=cols[i];c.fill(p);c.restore()});
    B(c,null,[x0,y0,w,bas-y0],w*.13|0,cols[3]||'rgba(255,214,200,.07)',sd+1,dir>0?.4:2.7,46,4);B(c,null,[x0,y0+h*.4,w,bas-y0],w*.11|0,cols[4]||'rgba(16,8,36,.13)',sd+2,dir>0?.35:2.8,56,6);
    c.strokeStyle=li||'rgba(255,222,204,.6)';c.lineWidth=2.2;c.stroke(p);c.restore();return p}
  const onde=(sd,x0,x1,y,am,pas)=>{const r=rnd(sd),o=[];for(let x=x0;x<=x1+pas;x+=pas*(.6+r()*.8))o.push([x,y+(r()-.5)*2*am]);return o};
  /* maison : pignon de face, long pan en fuite, toit épais ; o = {dir côté éclairé, neige, ton} ; rend ses fenêtres pour la vie */
  function maison(c,x,y,s,sd,o){const r=rnd(sd),w=(15+r()*5)*s,h=(12+r()*4)*s,l=(20+r()*14)*s,d=o.dir,g=o.pan||(r()<.5?-1:1),f=o.cols||['#5d4468','#33224a','#8a6078','#1d1230'],tp=y-h-(11+r()*4)*s,xf=x+g*w/2,xl=xf+g*l,lit=g===d;
    c.fillStyle='rgba(12,6,28,.42)';c.beginPath();c.ellipse(x+g*l*.5-d*8*s,y+1.5*s,(w+l)*.62,3.6*s,0,0,TAU);c.fill();
    poly(c,[[xf,y],[xf,y-h],[xl,y-h-2*s],[xl,y-3*s]],lit?f[2]:f[1]);                         /* long pan */
    poly(c,[[x-w/2,y],[x-w/2,y-h],[x,tp],[x+w/2,y-h],[x+w/2,y]],lit?f[1]:f[0]);            /* pignon */
    for(let i=1;i<3;i++)rect(c,x-w/2,y-h*i/3,w,.9*s,'rgba(14,6,28,.3)');
    /* toit : pan visible, about, débord */
    const e=2.6*s,rt=o.neige?(lit?'#e6e2f6':'#8f92c6'):(lit?'#a2707e':'#4a3054');
    poly(c,[[x,tp-e],[x+g*(w/2+e*1.2),y-h+e*.7],[xl+g*e,y-h-1.4*s],[xl-g*w*.36,tp-e-1.6*s]],rt);
    poly(c,[[x,tp-e],[x-g*(w/2+e*1.2),y-h+e*.7],[x-g*(w/2+e*.4),y-h+e*1.3],[x,tp+e*.5],[x+g*(w/2+e*.4),y-h+e*1.3],[x+g*(w/2+e*1.2),y-h+e*.7]],o.neige?'#c9cbec':'#6d4660');
    ligne(c,[[x,tp-e],[xl-g*w*.36,tp-e-1.6*s]],'rgba(255,232,220,.75)',1.2*s);if(!o.neige)for(let i=1;i<4;i++){const u=i/4;ligne(c,[[x+g*(w/2+e)*u,tp-e+(y-h-tp+e*1.5)*u],[xl-g*w*.36+(g*(e+w*.36))*u,tp-e-1.6*s+(y-h-tp+e)*u]],'rgba(18,8,34,.32)',.9*s)}
    const cx_=x+g*(w*.2+l*.55),cy=tp-e-1.2*s;rect(c,cx_-2.2*s,cy-6*s,4.4*s,9*s,f[1]);rect(c,cx_+(d>0?.6:-2.2)*s,cy-6*s,1.6*s,9*s,f[2]);rect(c,cx_-2.8*s,cy-7*s,5.6*s,1.6*s,o.neige?'#dfe0f6':f[2]);
    const W_=[];const fe=(a,b,ww,hh)=>{rect(c,a-.8*s,b-.8*s,ww+1.6*s,hh+1.6*s,'#1a0f28');rect(c,a,b,ww,hh,'#f0a850');rect(c,a,b,ww*.5,hh,'#ffd98a');rect(c,a+ww/2-.35*s,b,.7*s,hh,'#4a2430');W_.push([a,b,ww,hh])};
    if(o.nuit!==0){fe(x-1.9*s,y-h*.78,3.8*s,4.6*s);if(l>26*s){const a=xf+g*l*.42;fe(a-1.8*s,y-h*.74-1*s,3.6*s,4.2*s)}
      poly(c,[[x-3*s,y],[x+3*s,y],[x+7*s,y+4*s],[x-7*s,y+4*s]],'rgba(255,188,110,.22)')}
    return{w:W_,ch:[cx_,cy-7*s],s}}
  /* vie d'un village : les fenêtres vacillent, une cheminée sur deux fume (mat, s'éteint en rapetissant) */
  function vieVillage(c,V,t,col){V.forEach((m,i)=>{const f=.5+.5*Math.sin(t*2.3+i*2.1)*Math.sin(t*1.1+i);c.globalAlpha=.55*f;for(const q of m.w)rect(c,q[0],q[1],q[2],q[3],'#fff0c0');c.globalAlpha=1;
      if(i%2===0)for(let k=0;k<5;k++){const u=(t*.09+k/5+i*.17)%1,r=(1.2+u*5)*m.s*(1-u*u);if(r<.3)continue;c.fillStyle=col[k%2];c.beginPath();c.ellipse(m.ch[0]+(u*16+Math.sin(t*.7+k+i)*2.5*u)*m.s,m.ch[1]-u*30*m.s,r*1.3,r,0,0,TAU);c.fill()}})}
  /* falaise : prismes de roche côte à côte, chacun sa face et son flanc, gradins clairs. zone clippée p, boîte b */
  function falaise(c,p,b,sd,dir,C){const r=rnd(sd);c.save();c.clip(p);c.fillStyle=lg(c,0,b[1],0,b[1]+b[3],[[0,C[0]],[1,C[1]]]);c.fillRect(...b);
    for(let j=0;j<4;j++){const y=b[1]+b[3]*(j*.22-.05);for(let x=b[0]-20;x<b[0]+b[2]+20;){const w=18+r()*34,h=b[3]*(.3+r()*.35),q=y+r()*b[3]*.22,k=.32+r()*.2,xa=dir>0?x+w*(1-k):x+w*k;
        poly(c,dir>0?[[x,q+6],[xa,q],[xa+(r()-.5)*5,q+h],[x+(r()-.5)*6,q+h+14]]:[[xa,q],[x+w,q+6],[x+w,q+h+14],[xa,q+h]],r()<.5?C[2]:C[3]);
        poly(c,dir>0?[[xa,q],[x+w,q+7],[x+w-3,q+h*.8],[xa,q+h]]:[[x,q+7],[xa,q],[xa,q+h],[x+3,q+h*.8]],C[4]);
        if(j<1||r()<.22)poly(c,dir>0?[[x,q+6],[xa,q],[x+w,q+7],[xa-3,q+(j?7:10)]]:[[x,q+7],[xa,q],[x+w,q+6],[xa+3,q+(j?7:10)]],C[5]);x+=w*(.75+r()*.4)}}
    B(c,null,b,b[2]*b[3]/900|0,C[6]||'rgba(255,206,196,.08)',sd+3,1.4,34,4);B(c,null,b,b[2]*b[3]/900|0,'rgba(10,4,28,.16)',sd+4,1.7,44,6);c.restore()}
  /* cap de falaise : colonnes de roche qui suivent la crête (top = points), jusqu'au pied y1 ; face et flanc, dessus en pré ou neige */
  function cap(c,top,y1,sd,dir,C){const r=rnd(sd),f=x=>{for(let i=1;i<top.length;i++)if(x<=top[i][0]){const a=top[i-1],b=top[i],u=(x-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*u}return top[top.length-1][1]},x0=top[0][0],x1=top[top.length-1][0];
    for(let x=x0;x<x1;){const w=Math.min(x1-x,14+r()*30),ya=f(x),yb=f(x+w),k=.3+r()*.25,xa=dir>0?x+w*(1-k):x+w*k,j=r()*5,n=r();poly(c,[[x,ya],[xa,f(xa)],[xa+(r()-.5)*4,y1+4],[x,y1+4]],dir>0?(n<.5?C[0]:C[1]):C[2]);poly(c,[[xa,f(xa)],[x+w,yb],[x+w,y1+4],[xa+(r()-.5)*3,y1+4]],dir>0?C[2]:(n<.5?C[0]:C[1]));
      const h=y1-ya;if(h>26)for(let q=0;q<2;q++){const y=ya+h*(.25+r()*.6);ligne(c,[[x+2,y],[xa-2,y+3+j],[xa-1,y+9+j]],'rgba(20,12,48,.35)',1.4);if(r()<.6)poly(c,dir>0?[[xa,y],[x+w-2,y+4],[x+w-3,y+h*.16],[xa,y+h*.2]]:[[x+2,y+4],[xa,y],[xa,y+h*.2],[x+3,y+h*.16]],C[3])}
      ligne(c,[[xa,f(xa)+3],[xa,y1]],'rgba(255,230,210,.28)',1);x+=w}
    const P2=tr([...top,[x1,y1+4],[x0,y1+4]]);c.save();c.clip(P2);let ym=1e9;top.forEach(q=>ym=Math.min(ym,q[1]));B(c,null,[x0,ym,x1-x0,y1-ym],(x1-x0)*(y1-ym)/700|0,'rgba(255,214,196,.08)',sd+3,1.45,30,4);c.fillStyle=lg(c,0,y1-46,0,y1,[[0,'rgba('+C[5]+',0)'],[1,'rgba('+C[5]+',.75)']]);c.fillRect(x0,y1-46,x1-x0,52);c.restore();
    const e=top.map(q=>[q[0],q[1]-5]),g=top.slice().reverse().map((q,i)=>[q[0],q[1]+4+(i%2?5:0)]);poly(c,[...e,...g],C[4]);ligne(c,e,C[6]||'rgba(255,244,230,.9)',2)}
  /* bouffée mate : boule de fumée à trois tons, éclairée d'un côté (d), ventre chaud (v) */
  const bouffee=(n,col,lit,om,ventre,d,sd)=>spr(n,160,140,c=>{const r=rnd(sd),L=[];for(let i=0;i<11;i++){const a=i/11*TAU,q=.55+r()*.45;L.push([80+Math.cos(a)*38*q,72+Math.sin(a)*26*q,20+r()*13])}L.push([80,70,34],[62,72,30],[98,72,30]);const p=new Path2D();L.forEach(([x,y,s])=>{p.moveTo(x+s,y);p.arc(x,y,s,0,TAU)});
      c.fillStyle=col;c.fill(p);c.save();c.clip(p);L.forEach(([x,y,s],i)=>{if(i%2)return;c.fillStyle=om;c.beginPath();c.arc(x-d*s*.25,y+s*.45,s*.9,0,TAU);c.fill()});L.forEach(([x,y,s])=>{c.fillStyle=lit;c.beginPath();c.arc(x+d*s*.42,y-s*.42,s*.5,0,TAU);c.fill()});if(ventre){c.fillStyle=ventre;c.beginPath();c.ellipse(80,126,70,30,0,0,TAU);c.fill()}c.restore()},LB.dpr*.8);
  /* poussière du choc : bouffées mates qui roulent au sol et se vident ; u avancement */
  function poussiere(c,x,y,u,n,sd,sp,noms){if(u<=0||u>=1)return;const r=rnd(sd),e=1-(1-u)*(1-u);for(let i=0;i<n;i++){const dir=i%2?1:-1,q=r(),d=(24+q*230)*sp*e,h=r()*r()*46*e*sp,s=(11+r()*25)*sp*(.45+e*.55)*(1-u*u*u);if(s<3)continue;const S_=S[noms[i%noms.length]];c.globalAlpha=Math.min(1,(1-u)*2.4);c.drawImage(S_.e||S_,x+dir*d-s*1.25,y-h-s*1.05,s*2.5,s*1.8)}c.globalAlpha=1}
  /* éclats de pierre à deux faces, qui tournent et retombent ; ceux qui touchent le sol (sol = y) y restent */
  function eclats(c,x,y,u,n,sd,K){if(u<=0)return;const r=rnd(sd);for(let i=0;i<n;i++){const vx=(r()-.5)*420*(K.v||1),vy=-(120+r()*320)*(K.v||1),s=3+r()*8,w=r()*9-4.5,ys=K.sol+r()*30,tf=(-vy+Math.sqrt(vy*vy+4*520*(ys-y)))/(1040),q=Math.min(u,tf);if(u>=tf&&K.vide)continue;const X=x+vx*q,Y=y+vy*q+520*q*q;c.save();c.translate(X,Y);c.rotate(u<tf?u*w:Math.round(tf*w));poly(c,[[-s*.6,s*.3],[-s*.4,-s*.4],[s*.35,-s*.5],[s*.65,s*.1],[s*.2,s*.45]],K.om||'#3a2440');poly(c,[[-s*.4,-s*.4],[s*.35,-s*.5],[s*.65,s*.1],[0,-s*.05]],K.cl||'#b27a7e');c.restore()}}
  /* téléphone en paysage : la légende est posée sur le bas de l'image (trois lignes : dès y = 413) ; les plans dont les pieds descendent plus bas se remontent */
  const legende=()=>document.documentElement.classList.contains('cine-land');
  const foret=(c,x0,x1,y,h,pas,sd,dir,col,lit,ne)=>{const r=rnd(sd);for(let x=x0;x<x1;x+=pas*(.5+r()))sapin(c,x,(typeof y==='function'?y(x):y)+r()*4,h*(.6+r()*.7),col,dir,sd+(x|0)+300,lit)};
  return{XA,XB,scene,cal,put,spr,plan,etoiles,scint,brosse,voile,crete,onde,maison,vieVillage,falaise,cap,bouffee,poussiere,eclats,foret,legende,vide,S:()=>S}})();
/* ---------- le sommet du Clocher en plan fixe : tableau final de la phase III (49, de nuit) et outro 1 (88, à l'aube) ----------
   Mêmes pierres qu'en combat (BEL3.pieces), abîmées par l'ultime (DEGATS), terrasse au cadrage du combat, à l'échelle de la statue (combat) ; DT : de combien elle descend ; le fanal brûle.
   o = {fond(c) : ciel et lointain ; beff [x, y, s] : pivot de la cloche et échelle ; voileBeff, voileSol : teinte de l'heure, ombre de la statue ; robe : tons de la cloche ; main [x, y] : zone cuite plus fine pour le gros plan ; feu {vent, h} : le vent couche les flammes (0 à 1), h leur hauteur} */
const SOMMET=(()=>{
  const {rect,oiseaux}=DK,{XA,XB}=CK,DT=42,SOL=452,FX=150,CL=BEL3.pieces,XW=XB-XA;
  const au=(c,o,fn)=>{c.save();c.beginPath();c.rect(XA,-120,XW,760);c.clip();c.translate(o.beff[0],o.beff[1]);c.scale(o.beff[2],o.beff[2]);c.translate(-398,-108);fn(c);c.restore()};
  const beffroi=(c,o)=>{au(c,o,x=>DEGATS.avec(2,()=>CL.beffroi(x)));if(o.voileBeff){c.save();c.globalCompositeOperation='source-atop';o.voileBeff(c);c.restore()}};
  /* o.stat [x, échelle] : où pose la statue. Le sol défoncé, la masse, les morceaux et les dalles dressées du combat y sont à leur place autour d'elle (FINV.reste, 49-p3-fin.js) */
  const combat=(c,o,fn)=>{const k=o.stat[1]/C3;c.save();c.translate(o.stat[0],SOL);c.scale(k,k);c.translate(-BX-C3X,-DECK);fn(c);c.restore()};
  const trou=c=>{const M=c.getTransform().inverse(),e=LB.da.mk(c.canvas.width,c.canvas.height);e.getContext('2d').drawImage(c.canvas,0,0);CASSE.sol(c,{...TRACES.m('e3'),src:x=>{x.save();x.transform(M.a,M.b,M.c,M.d,M.e,M.f);x.drawImage(e,0,0);x.restore()}});LB.mem.zero(e)};
  const teinte=(c,o)=>{if(o.voileSol){c.save();c.globalCompositeOperation='source-atop';o.voileSol(c);c.restore()}};
  /* la terrasse au cadrage du combat ; à droite, où la statue l'a décalée, la même glissée de trois créneaux */
  const sol=(c,o)=>{combat(c,o,c=>{c.save();c.translate(138,0);DEGATS.avec(0,()=>CL.terrasse(c));c.restore();DEGATS.avec(2,()=>CL.terrasse(c));trou(c);FINV.reste.derriere(c)});teinte(c,o)};
  /* le beffroi : de près (z0, début du plan), à sa place du combat, pour que le fondu ne montre rien en double ; la caméra recule, il gagne sa place du tableau */
  const vers=(o,z)=>{const k=o.stat[1]/C3,q=LB.da.ez((z-1.04)/(o.z0-1.04)),l=LB.da.lp,B=[o.stat[0]+(BELL[0]-BX-C3X)*k,SOL+(BELL[1]-18-DECK)*k,DK.T.p3.recul.s*k];return o.beff.map((v,i)=>l(v,B[i],q))};
  /* z : zoom de la caméra (déjà posée) ; ang : angle de la cloche */
  function draw(c,t,z,ang,o){const S=CK.S();
    CK.put(c,'fond',[XA,-60,XB,430],o.fond);if(!reduce)oiseaux(c,DK.T.p3.birds,t,'rgba(50,40,86,.8)');
    const b=vers(o,z);c.save();c.translate(b[0],b[1]);c.scale(b[2]/o.beff[2],b[2]/o.beff[2]);c.translate(-o.beff[0],-o.beff[1]);CK.put(c,'beff',[XA,-60,o.beff[0]+224*o.beff[2],o.beff[1]+322*o.beff[2]],c=>beffroi(c,o));c.restore();
    {const r=R;R={time:t};au(c,{beff:b},c=>CL.vieBeff(c,t));c.save();c.translate(b[0],b[1]);c.scale(b[2],b[2]);c.translate(-BELL[0],-BELL[1]+18);CL.cloche(c,ang,1,S.clo||(S.clo=CL.spCloche(o.robe)));c.restore();R=r}
    CK.put(c,'sol',[XA,300,XB,600],c=>sol(c,o));
    if(z>1.3){const [x,y]=o.main;c.save();c.globalAlpha=Math.min(1,(z-1.3)/.4);CK.put(c,'pres',[x-140,y-96,x+176,y+88],c=>sol(c,o),2.3);c.restore()}
    /* le fanal du Clocher, allumé : feu mat, lumière posée sur les dalles */
    const N=S.nap||(S.nap=LB.da.nappe(CL.dalles,FX+20,428,250,52,['rgba(255,176,96,.42)','rgba(246,140,88,.27)','rgba(224,112,104,.15)'],{y0:362,y1:454}));
    c.globalAlpha=reduce?.9:.86+.1*Math.sin(t*7)*Math.sin(t*4.3);c.drawImage(N.e,N.x,N.y+DT,N.w,N.h);c.globalAlpha=1;
    c.save();c.translate(FX-FANAL3[0],SOL-FANAL3[1]-6);KT.pose(c,CK.cal('fanal',[24,326,112,448],CL.fanal));c.restore();
    const y=SOL-90,{vent:V,h:FH}=o.feu||{vent:0,h:1};c.save();c.translate(FX,y);c.transform(1,0,-1.5*V-.12*V*Math.sin(t*31),1,0,0);c.translate(-FX,-y);[[0,20,58,2,0],[-11,11,34,-4,1.7],[12,11,38,5,3.1]].forEach(([dx,w,hh,l,ph])=>LB.fx.flamme(c,FX+dx,y+2,w*(1+.15*V),hh*FH*(1+(reduce?0:.08*Math.sin(t*9+ph))),l+(reduce?0:4*Math.sin(t*2.3+ph)),reduce?ph:t*9+ph));c.restore();if(!reduce)LB.fx.braises(c,{n:9,life:2.2,rise:120,spread:26},t,FX+46*V,y-30+12*V,.9,3,31);c.globalAlpha=1;
    rect(c,FX-28,y-1,56,5,'#4a3244');rect(c,FX-28,y-1,56,1.6,'#ffc48a')}
  /* les dalles dressées, devant la statue */
  const devant=(c,o)=>CK.put(c,'devant',[o.stat[0]-460,SOL-70,o.stat[0]+460,SOL+70],c=>{combat(c,o,FINV.reste.devant);teinte(c,o)},2);
  return{draw,devant,DT,SOL}})();
