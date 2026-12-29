/* ===== le décor garde les coups des rages (planche docs/planches/c1-spectacle.html, validée le 24 décembre) : 1 après la première rage, 2 après la suivante, jusqu'à la fin de la phase, scène de fin comprise.
   L'état vit dans le combat (G.marque, Q.marque : n, t0 l'instant du choc, vus : les paliers déjà joués) : une nouvelle partie repart d'un décor neuf ; une rage rejouée après un raté n'abîme rien de plus.
   Le pont abîmé est cuit une fois par état ; à la Fonderie, quelques aplats posés entre les calques (36-p2-decor.js). ===== */
const MARQUES_T={pont:.98,fond:.45};   /* du cri de rage au choc (s) */
const MARQUES=(()=>{const {ez,cl,lerp,sin,TAU,heurt}=DEF,rn=s=>k3rnd(s),HZ=LB.grands.HZ,P=BRD.outils,{poly,FY,NY}=P,CX=BX-24,TC=.62;   /* TC : le pan de voûte touche la lave (s après le choc) */
const etat=S=>S&&S.marque?S.marque.n-(S.time<S.marque.t0?1:0):0;
/* une rage commence : palier = les PV du boss, qui ne comptent qu'une fois */
function rage(S,palier,d){const m=S.marque||(S.marque={n:0,t0:-9,vus:[]});if(m.vus.includes(palier)||m.n>1)return;m.vus.push(palier);m.n++;m.t0=S.time+d;/* les flammes de l'ultime se cuisent dès la première rage, entre deux sorts : 4 Mo, inutiles avant */if(m.n===1)LB.prep.ajoute(()=>LB.matiere.dresseCuit());if(S===G){cuit(m.n);braises(m.n)}}
/* le pont abîmé, un calque par état ; celui d'avant est rendu dès que le suivant paraît */
const CUIT={};let braise=null;const neuf=()=>{for(const n in CUIT){LB.mem.zero(CUIT[n]);delete CUIT[n]}if(braise){LB.mem.zero(braise.o);LB.mem.zero(braise.f);braise=null}};LB.mem.set('c1-marques',{uses:['p1'],free:neuf});
/* le pont et les traces de ses chocs (27-casse.js) : la boule de l'entrée ; le trou de l'intro, si elle vient d'être vue */
const traces=c=>{if(G&&G.suite)TRACES.pose(c,'intro');TRACES.pose(c,'e1')};
const cuit=n=>{LB.mem.use('c1-marques');const s=!!(G&&G.suite);const br=!!G.breche;if(CUIT[n]&&(CUIT[n].suite!==s||CUIT[n].breche&&!br))neuf();if(!CUIT[n]||!CUIT[n].width){CUIT[n]=LB.ailes.layer(W,H,c=>{c.drawImage(pBridge(),0,0,W,H);traces(c);abime(c,n);TRACES.pose(c,'r'+n);if(br)RIP.scenes.bras.perce(c)},P.LAYER);CUIT[n].suite=s;CUIT[n].breche=br}return CUIT[n]};
/* la rage 1 a arraché un pan du parapet (29-contres-pont.js) : percé une seule fois, dans le calque déjà cuit */
const perce=()=>{const o=CUIT[etat(G)];if(!o||!o.width||o.breche)return;const q=o.getContext('2d'),k=LB.ailes.k(o);q.save();q.setTransform(k,0,0,k,-LB.ailes.XL*k,0);RIP.scenes.bras.perce(q);q.restore();o.breche=true};
/* le calque du pont tel qu'il est maintenant */
const image=()=>{const n=etat(G);return n?cuit(n):pBridge()};
/* le sol du combat : pont neuf et ses traces, ou pont abîmé, tout cuit */
function pont(c){const n=etat(G);if(!n){c.drawImage(pBridge(),0,0,W,H);traces(c);return}if(n>1&&CUIT[1]){LB.mem.zero(CUIT[1]);delete CUIT[1]}c.drawImage(cuit(n),0,0,W,H)}
/* la braise de la rage : au fond des joints ouverts et des fentes, entre les dalles déjà cassées ; un calque à part et sa lueur, qui s'éteignent */
const feuJoint=k=>k>.25?'#e0651f':'#b83c16';   /* un seul ton par zone : deux dalles voisines ne font pas un damier */
/* la lave a sa matière : croûtes sombres, courants clairs, tirés par la perspective ; plus un damier de tons unis. Cuit avec elle */
const coule=(c,[x0,x1,y0,y1])=>{const M=LB.matiere,L=(n,sd,r0,r1)=>Array.from({length:n},(_,i)=>[lerp(x0,x1,HZ(i,sd)),lerp(y0,y1,HZ(i,sd+1))/.3,(r0+r1*HZ(i,sd+2))]);c.save();c.globalCompositeOperation='source-atop';c.scale(1,.3);M.nuage(c,'feu',L(56,301,14,26),.2,.95);M.nuage(c,'feu',L(40,311,9,16),.66,.8);M.nuage(c,'feu',L(26,321,5,9),.95,.9);M.nuage(c,'suie',L(60,331,6,14),.2,.95);c.restore()};
const braises=n=>{LB.mem.use('c1-marques');if(braise&&braise.n===n)return braise;const d=TRACES.m('r'+n),b=CASSE.calque(...CASSE.etendue(d),LB.ailes.k(pBridge()),c=>{sol(c,n,feuJoint);CASSE.sol(c,d,1,.8);coule(c,CASSE.etendue(d))}),f=LB.mem.watch(document.createElement('canvas'));f.width=Math.max(1,b.o.width>>3);f.height=Math.max(1,b.o.height>>3);const x=f.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(b.o,0,0,f.width,f.height);return braise={...b,f,n}};
function rougit(c){for(const n of [1,2]){const u=depuis(G,n);if(u<0||u>3.4)continue;const k=(1-ez((u-.5)/2.7))*ez(u/.06)*(.9+(reduce?0:.1*sin(u*11)));if(k<=.01)continue;const b=braises(n);c.save();c.globalAlpha=k;CASSE.pose(c,b);c.globalCompositeOperation='lighter';c.globalAlpha=.26*k;CASSE.pose(c,{...b,o:b.f});c.restore()}}
const lit=(c,q,w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.lineJoin='round';c.beginPath();q.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));c.stroke()};
const TOMBE={1:[506],2:[506,568,630,692,754]},BRE={1:[],2:[[520,642]]};
const gravat=(c,x,y,s,sd)=>RIP.outils.gravat(c,x,y,s,sd);
/* fe : teinte du fond des joints ; donnée, on ne garde que lui, les dalles sont évidées */
function sol(c,n,fe){const R=n>1?285:175;c.save();c.beginPath();c.rect(LB.ailes.XL,FY+4,LB.ailes.XR-LB.ailes.XL,NY-FY-4);c.clip();
 /* la lune passe maintenant par la brèche et se pose sur les dalles */
 if(n>1&&!fe){const pj=(x,y)=>P.LU[0]+(x-P.LU[0])*(y-250)/(FY-250);poly(c,[[524,FY+4],[638,FY+4],[pj(638,NY),NY],[pj(524,NY),NY]],'rgba(255,214,184,.17)')}
 let i=0;P.dalles((q,m,y)=>{i++;const d=Math.hypot((m-CX)/R,(y-412)/(R*.2))+.3*(HZ(i,2)-.5);if(d>1)return;const k=1-d,h=HZ(i,3),ro=(HZ(i,4)-.5)*(.05+.18*k),dy=(HZ(i,5)-.55)*(2+10*k),z=1-.13*k-.07*h,l=Math.max(0,1-Math.abs(m-P.LU[0])/330);
  poly(c,[[q[0][0]-1.4,q[0][1]-1.4],[q[1][0]+1.4,q[1][1]-1.4],[q[2][0]+2,q[2][1]+1.6],[q[3][0]-2,q[3][1]+1.6]],fe?fe(k,i):'#150a1c');if(fe)c.globalCompositeOperation='destination-out';
  if(h<.1+.2*k&&!fe){/* la dalle a sauté : son lit de moellons, plus bas, dans l'ombre du bord du fond ; pas un vide */
   RIP.outils.lit(c,q,i*17+3);return}
  if(h<.1+.2*k){for(let g=0;g<7;g++){const x=lerp(q[0][0]+5,q[1][0]-5,HZ(i,20+g)),Y=lerp(q[0][1]+3,q[2][1]-1,HZ(i,30+g)),s=3+5*HZ(i,40+g);poly(c,[[x-s,Y],[x-s*.3,Y-s*.5],[x+s*.8,Y-s*.4],[x+s,Y+s*.1],[x,Y+s*.3]],['#6d4a62','#8d6472','#4a3050'][g%3])}c.globalCompositeOperation='source-over';return}
  const pt=p=>{const X=(p[0]-m)*z,Y=(p[1]-y)*z;return[m+X-Y*ro*2,y+Y+X*ro+dy]},Q=q.map(pt);
  poly(c,[Q[3],Q[2],[Q[2][0],Q[2][1]+3+3*k],[Q[3][0],Q[3][1]+3+3*k]],'#2a1833');poly(c,Q,['#8a6172','#6f4c62','#9a6c78','#5f4058'][i%4]);if(l>.25)poly(c,Q,'rgba(255,206,172,'+.2*l+')');
  if(h>.45){const a=pt([lerp(q[0][0],q[1][0],.3+.4*HZ(i,6)),q[0][1]]),b=pt([m+8*(HZ(i,7)-.5),y+2]),e=pt([lerp(q[3][0],q[2][0],.25+.5*HZ(i,8)),q[2][1]]);c.globalCompositeOperation='source-over';lit(c,[a,b,e],fe?1.5:1.8,fe?fe(k,i):'#150a1c')}
  c.globalCompositeOperation='source-over';if(fe)return;
  lit(c,[[Q[0][0]+1,Q[0][1]+.4],[Q[1][0]-1,Q[1][1]+.4]],1.1,'rgba(255,226,198,'+(.25+.35*l)+')')});
 if(fe){c.restore();return}
 /* brûlé sous lui */c.save();c.translate(CX,412);c.scale(1,.2);const r=n>1?215:165,G=c.createRadialGradient(0,0,16,0,0,r);G.addColorStop(0,'rgba(18,6,12,.84)');G.addColorStop(.55,'rgba(26,8,18,.6)');G.addColorStop(1,'rgba(26,10,26,0)');c.fillStyle=G;c.fillRect(-r,-r,2*r,2*r);c.restore();c.restore()}
function abime(c,n){/* parapet : créneaux arrachés, brèche ouverte sur le ciel */
 c.save();c.globalCompositeOperation='destination-out';for(const x of TOMBE[n]){const e=n===1;poly(c,e?[[x+9,330],[x+13,344],[x+22,341],[x+26,348],[x+36,346],[x+38,330]]:[[x-6,330],[x-6,348],[x+4,350.5],[x+20,349],[x+28,351],[x+37,350],[x+37,330]],'#000')}
 for(const [a,b] of BRE[n])poly(c,[[a,340],[a+3,353],[a+11,357],[a+13,364],[a+30,367],[a+44,372],[a+70,370],[a+88,373],[b-20,367],[b-15,358],[b-5,355],[b,340]],'#000');c.restore();
 for(const x of TOMBE[n])if(n===1){poly(c,[[x+9,338],[x+13,344],[x+22,341],[x+26,348],[x+34,347],[x+34,351],[x+9,351]],'#5d3f58');lit(c,[[x+9,336],[x+13,344],[x+22,341],[x+26,348],[x+34,347]],1.4,'rgba(255,214,184,.7)')}
 for(const [a,b] of BRE[n]){const B=[[a,349],[a+3,353],[a+11,357],[a+13,364],[a+30,367],[a+44,372],[a+70,370],[a+88,373],[b-20,367],[b-15,358],[b-5,355],[b,349]];/* l'épaisseur du mur rompu */for(let i=0;i<B.length-1;i++){const p=B[i],q=B[i+1];poly(c,[p,q,[q[0]+(i>7?1:-1),q[1]+5],[p[0]+(i>7?1:-1),p[1]+5]],i%2?'#6d4a62':'#543853')}lit(c,B,1.1,'rgba(255,214,186,.42)')}
 sol(c,n);
 const G=n===1?[[498,381,.7],[534,384,.9],[552,380,.5]]:[[498,381,.8],[528,386,1.15],[552,380,.8],[574,388,1.3],[604,383,.9],[628,389,1.1],[656,382,.7],[846,386,1],[868,381,.7],[884,390,.9]];G.forEach(([x,y,s],i)=>gravat(c,x,y,s,i));
 if(n>1){/* le rebord proche : un morceau est parti dans le vide. La maçonnerie du tablier à nu, dans l'ombre, puis la tranche des dalles rompues, chacune sa pierre */
  const A=[[564,NY+2],[573,NY-4],[587,NY-3],[597,NY-9],[613,NY-7],[625,NY-13],[643,NY-10],[656,NY-12],[669,NY-6],[684,NY-8],[697,NY-2],[709,NY-4],[720,NY+2]],q=LB.da.rn(57),PO={pal:['#160b20','#452c46','#8a6070'],lis:'255,204,174',nuit:'8,3,18'},
   pierre=(x0,y0,x1,y1,h0,h1,k)=>{const Z=2.5,l=Math.hypot(x1-x0,y1-y0);c.save();c.scale(1/Z,1/Z);LB.pierre(c,(u,v)=>[lerp(x0,x1,u)*Z,lerp(lerp(y0,y1,u)+lerp(h0,h1,u),lerp(y0,y1,u),v)*Z],Math.max(7,l*Z),Math.max(7,(h0+h1)/2*Z),k,q,1,PO);c.restore()};
  c.save();c.beginPath();c.moveTo(562,NY+17);A.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(722,NY+17);c.closePath();c.clip();{const g=c.createLinearGradient(0,NY-12,0,NY+17);g.addColorStop(0,'#0d0615');g.addColorStop(1,'#1f1029');c.fillStyle=g;c.fillRect(560,NY-16,164,36)}
  for(let j=0;j<3;j++)for(let x=558-j*5;x<724;){const l=11+15*q(),h=6.5+2.5*q(),y=NY-3+j*7+(q()-.5)*2;if(q()<.86)pierre(x,y,x+l-1.2,y+(q()-.5)*1.6,h,h+(q()-.5)*1.6,.1+.09*j+.1*q());x+=l}
  {const g=c.createLinearGradient(0,NY-12,0,NY+6);g.addColorStop(0,'rgba(8,3,16,.85)');g.addColorStop(1,'rgba(8,3,16,0)');c.fillStyle=g;c.fillRect(560,NY-16,164,24)}c.restore();
  for(let i=0;i<A.length-1;i++){const p=A[i],r=A[i+1],h=5+3.4*q();pierre(p[0],p[1],r[0],r[1],h,h*(.7+.5*q()),.36+.2*q()+(r[1]>p[1]?-.1:.05));const a=.1+.22*q(),b=.62+.3*q();lit(c,[[lerp(p[0],r[0],a),lerp(p[1],r[1],a)],[lerp(p[0],r[0],b),lerp(p[1],r[1],b)]],.9,'rgba(255,214,184,'+(.16+.2*q()).toFixed(2)+')')}
  for(const[x,y,z]of[[583,NY-8,2.6],[606,NY-13,3.2],[676,NY-12,2.8],[703,NY-7,2.4]])LB.pierre.gravat(c,q,x,y,z,PO)}}
/* pierres du parapet chassées dans le vide, dalles qui sautent, joints rougis qui refroidissent */
function choPont(c,u,n){if(u<0)return;const q=rn(40+n);
 if(u<1.5)for(let i=0;i<(n>1?34:12);i++){const x0=n>1?510+q()*280:512+q()*30,vx=(q()-.3)*170-40,vy=-(110+q()*260),X=x0+vx*u,Y=346+vy*u+460*u*u,s=3+q()*7;if(Y<372||X<PX)FXN.pierre(c,X,Math.min(Y,600),s,u*(i%2?6:-5)+i,'feu',0,i)}
 if(u<1.1)for(let i=0;i<(n>1?26:14);i++){const s=q()<.5?-1:1,x0=CX+s*(20+q()*(n>1?230:130)),v=130+q()*190,y0=396+q()*34,Y=y0-v*u+520*u*u;if(Y<y0)FXN.pierre(c,x0+s*40*u,Y,3+q()*6,u*7*s+i,'feu',0,i+9)}
 heurt(c,DECK,CX,u,n>1?1.5:1.1,50+n);
 if(u>.5&&u<5){const f=ez((u-.5)/.8)*(1-ez((u-3)/2));for(let i=0;i<4;i++)FXN.fumee(c,CX-110+i*76,DECK+6-i%2*14,(u*.5+i*.25)%1.1,3,70+i,{l:20,vent:-26,h:70*f,r0:3,r1:11*f,c:'#3a2742',k:'#6d4d68',pas:.09})}}
/* ---- la Fonderie : la brèche s'élargit, un pan de voûte tombe et fond dans le lac, le bloc du Veilleur est fendu ---- */
const TR=[[384,-20],[378,14],[392,25],[388,37],[410,44],[424,36],[440,41],[452,27],[474,30],[486,14],[481,-4],[490,-20]],IL=[[-46,8],[-40,-8],[-30,-15],[-22,-34],[-8,-40],[4,-31],[14,-36],[26,-18],[38,-12],[46,8]],IX=466;
const trace=(c,q)=>{c.beginPath();q.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));c.closePath()};
function fond(c,z,t){const m=Q&&Q.marque,n=etat(Q);if(!n)return;c.save();
 if(z===0){/* la voûte : la roche a cédé à droite du trou ; le même ciel, et la tranche cassée de la roche, à facettes, claire où elle regarde la nuit */const T=n>1?TR:TR.map(p=>[384+(p[0]-384)*.52,p[1]*.8]),q=rn(6),mx=T.reduce((s,p)=>s+p[0],0)/T.length,O=T.map((p,i)=>{const dx=p[0]-mx,dy=p[1]+18,l=Math.hypot(dx,dy)||1,e=(n>1?11:8)+7*q();return[p[0]+dx/l*e,p[1]+dy/l*e]}),V=['#120a26','#4a3e70','#a29ad2'],tn=v=>LB.pierre.ton(V,Math.max(0,Math.min(1,v)));
  const g=c.createLinearGradient(0,-26,0,47);g.addColorStop(0,'#2c387a');g.addColorStop(.6,'#5a5fa6');g.addColorStop(1,'#8480bc');trace(c,T);c.fillStyle=g;c.fill();c.fillStyle='#fffaff';for(let i=0;i<9;i++)c.fillRect(392+q()*88,-4+q()*30,1,1);
  for(let i=1;i<T.length-1;i++){const a=T[i],b=T[i+1],d=O[i+1],e=O[i],h=.5+.34*(q()-.5)+(a[0]>mx+20?-.16:.06),m=[lerp(e[0],d[0],.3+.4*q()),lerp(e[1],d[1],.5)];
   for(const [L,v] of [[[a,b,m],h+.2],[[a,m,e],h-.12],[[b,d,m],h-.26]]){poly(c,L,tn(v));c.strokeStyle=tn(v);c.lineWidth=.5;c.stroke()}
   lit(c,[a,b],.9,i%3?'rgba(222,216,255,.75)':'rgba(180,172,232,.6)');lit(c,[e,d],1.1,'rgba(10,4,24,.55)')}
  const k=n>1?1:.55,G=c.createLinearGradient(0,30,0,QLAKE);G.addColorStop(0,'rgba(176,184,250,'+.2*k+')');G.addColorStop(1,'rgba(176,184,250,0)');c.fillStyle=G;c.beginPath();c.moveTo(T[2][0],36);c.lineTo(T[8][0],32);c.lineTo(T[8][0]+34,QLAKE);c.lineTo(T[2][0]-20,QLAKE);c.globalAlpha=.4;c.fill();c.beginPath();c.moveTo(T[2][0]+14,38);c.lineTo(T[8][0]-12,34);c.lineTo(T[8][0]+8,QLAKE);c.lineTo(T[2][0]+6,QLAKE);c.fill();c.globalAlpha=1}
 else if(z===1){/* le pan de voûte s'enfonce et fond : rien ne reste sur le lac */const g=Q.time-m.t0-TC;if(g<0||g>2.6)return c.restore();const s=n<2?.72:1.15,bas=58*Math.pow(g/2.6,1.4);c.translate(IX,QLAKE+9);c.scale(s,s);c.fillStyle='rgba(255,236,170,.9)';c.beginPath();c.ellipse(0,8,(60+2*sin(t*2))*(1-.7*ez((g-1.6)/1)),7*(1-ez((g-1.9)/.7)),0,0,TAU);c.fill();c.beginPath();c.rect(-90,-80,180,90);c.clip();c.translate(0,bas);c.rotate(.12*g/2.6);
  poly(c,IL,'#2c1738');poly(c,[IL[1],IL[2],[-14,-6],[-24,10],IL[0]],'#4a2a4c');poly(c,[IL[2],IL[3],IL[4],[-6,-14],[-14,-6]],'#7d6a9c');poly(c,[IL[4],IL[5],[8,-10],[-6,-14]],'#5c4678');poly(c,[IL[5],IL[6],IL[7],[18,-4],[8,-10]],'#6d3a50');poly(c,[IL[7],IL[8],IL[9],[20,8],[18,-4]],'#b0503c');poly(c,[[-24,10],[-14,-6],[-6,-14],[8,-10],[18,-4],[20,8]],'#3b1f42');
  lit(c,IL.slice(1,7),1.6,'rgba(226,220,255,.85)');lit(c,IL.slice(6),1.6,'rgba(255,180,110,.9)');lit(c,[[-40,8-bas],[-22,5-bas],[-4,8-bas],[16,5-bas],[40,8-bas]],3,'#ff9a3c')}
 else{/* le bloc : fendu le long de ses joints, un coin parti */const x1=QH[0]+64,t1=QH[1]+54,F=n>1?[[[x1-4,t1+12],[x1-4,t1+32],[x1-26,t1+32],[x1-26,t1+52],[x1-14,t1+52],[x1-14,t1+72]],[[x1-26,t1+32],[x1-50,t1+32],[x1-50,t1+14]]]:[[[x1-4,t1+12],[x1-4,t1+32],[x1-26,t1+32]]];
  F.forEach((q,i)=>LB.fx.fente(c,LB.fx.casse(q,7,4.6,71+i),(j,u)=>(n>1?3.4:2.6)*Math.pow(1-u,.6)+.5,['#170a20','#5a3956','rgba(244,214,236,.6)'],73+i,1));
  /* le coin éclaté, puis ses morceaux au pied */const a=n>1?1:.6;poly(c,[[x1-22*a,t1],[x1-14*a,t1+6*a],[x1-9*a,t1+15*a],[x1+2,t1+22*a],[x1+14,t1+8*a],[x1+14,t1-8],[x1-14*a,t1-3]],'#3a2140');poly(c,[[x1-22*a,t1],[x1-14*a,t1+6*a],[x1-9*a,t1+15*a],[x1+2,t1+22*a],[x1+2,t1+15*a],[x1-4*a,t1+6*a],[x1-14*a,t1-1]],'#80618c');poly(c,[[x1+2,t1+22*a],[x1+14,t1+8*a],[x1+14,t1+1*a],[x1+2,t1+15*a]],'#e0683a');lit(c,[[x1-22*a,t1],[x1-14*a,t1+6*a],[x1-9*a,t1+15*a],[x1+2,t1+22*a],[x1+14,t1+8*a]],1.4,'rgba(255,224,204,.85)')}
 c.restore()}
function choFond(c,u,n){if(u<0||u>2.4)return;const q=rn(80+n),s=n>1?1.15:.72,g=u-TC;
 /* le pan de voûte tombe d'un bloc */if(g<0){const y=34+(QLAKE-60)*Math.pow(u/TC,2);c.save();c.translate(lerp(436,IX,u/TC),y);c.rotate((1-u/TC)*-.5);c.scale(s,s);poly(c,IL,'#2c1738');poly(c,[IL[2],IL[3],IL[4],[-6,-14],[-14,-6]],'#7d6a9c');poly(c,[IL[4],IL[5],[8,-10],[-6,-14]],'#5c4678');poly(c,[IL[7],IL[8],IL[9],[20,8],[18,-4]],'#6d3a50');lit(c,IL.slice(1,8),1.6,'rgba(226,220,255,.85)');c.restore()}
 for(let i=0;i<15;i++){const x=388+q()*96,d=q()*.4,w=u-d,y=30+70*w+430*w*w;if(w>0&&y<QLAKE)FXN.pierre(c,x+(q()-.5)*60*w,y,3+q()*7,w*6+i,i%3?'feu':'nuit',0,i)}
 if(g>0){const G=FONDE;G.gerbeL(c,IX,QLAKE+6,g/.8,120*s,150*s,3,u,.4);G.gouttes(c,IX,QLAKE-12,g,24,420*s,81);G.rides(c,IX,g,1)}
 const x1=QH[0]+64,t1=QH[1]+54;for(let i=0;i<9;i++){const w=u-.1,x=x1-6+(60+90*q())*w,y=t1+4-(60+90*q())*w+440*w*w;if(w>0&&(y<QLAKE))FXN.pierre(c,x,y,3+4*q(),w*8+i,'feu',0,i)}}
const depuis=(S,n)=>S&&S.marque&&S.marque.n===n?S.time-S.marque.t0:-1;
return{rage,pont,perce,image,rougit,fond,chocPont(){for(const n of [1,2]){const u=depuis(G,n);if(u>=0&&u<5){if(!G.marque['s'+n]){G.marque['s'+n]=1;VIVANT.efface(G);snd('impact-lourd-c1',.8,{rate:.75});G.shake=Math.max(G.shake,reduce?0:12)}choPont(ctx,u,n)}}},
 chocFond(){for(const n of [1,2]){const u=depuis(Q,n);if(u>=0&&u<2.4){if(!Q.marque['s'+n]){Q.marque['s'+n]=1;snd('impact-lourd-c1',.7,{rate:.8})}choFond(ctx,u,n)}}}}})();
