/* ================= Le Dragon : le contre et la mort, d'un seul mouvement =================
   Il s'arrache des dalles pour fuir. Notre esprit, aussi grand que lui, lance le harpon : une chaîne de lumière le tient. Elle se tend, il tire, l'esprit glisse, prend appui, et le ramène au sol de tout son poids.
   La lumière passe par la chaîne et fend son verre du dedans. Un dernier sursaut du cou, il se fige là où il gît ; l'esprit arrache le harpon, il éclate.
   u : secondes depuis le départ du contre ; le harpon touche à DC, comme avant (rien ne bouge pour le jeu). cs = u - DC. */
const C6B=(()=>{const M=LB.matiere,PI=Math.PI,OR=ESP.OR;
/* les instants, depuis le départ du contre */
const I={lance:1,touche:DC,tendue:1.62,arme:2.3,sol:2.62,verre:2.78,dresse:3.34,gel:3.58,arrache:3.86,part:5.35,fin:7};
const TB={souffle:9,tarit:9,verre:I.verre-DC,gel:I.gel-DC,lache:9,cede:I.arrache-DC,part:I.part-DC,fin:I.fin-DC};
/* ---- notre esprit ---- il court, lance, se fait traîner, se cale, abat, puis arrache */
const libre=u=>u>=I.lance&&u<I.arrache+.26;
const E={K:2.55,sol:ZE,L:74,cour:.12,ne:[0,.42],part:[4.5,5.15],arme:{ne:[.2,.5],fn:c=>{}},
 cles:[[0,22,-104,-1.4,0,.3,1,250],[.3,10,-110,-1.2,-.08,.7,2,240],[.64,-22,-114,-.3,-.3,1.2,2.4,206],[.84,-24,-118,-.22,-.26,1.6,3,226],[.92,14,-146,-.1,0,2,-2,248],[I.lance,56,-92,.06,.2,2.2,-5,268,1],[DC,68,-80,.14,.34,2.4,-6,280],[1.42,66,-86,0,.27,1.2,0,282],
  /* la chaîne se tend d'un coup : il part avec elle */[I.tendue,74,-90,-.3,.34,1.8,-4,300,1],[1.84,62,-90,-.5,.02,1.6,3,318],[2.1,40,-94,-.85,-.26,1.2,2.6,302],
  /* le bâton passe derrière l'épaule, puis tout son poids retombe */[I.arme,6,-130,-1.85,-.36,1,2.4,276],[2.46,46,-152,-1.05,.02,2,0,262],[2.55,76,-142,-.4,.24,2.4,-4,262],[I.sol,66,-62,-.06,.44,2.6,-7,262,1],[2.7,64,-60,-.08,.44,2,-2,262],[2.92,56,-88,-.66,.16,1.4,1.4,262],[I.dresse,52,-92,-.74,.06,1.4,2,262],[I.gel,54,-88,-.68,.12,.8,1.4,262],
  /* il arrache le harpon en reculant */[I.arrache,2,-104,-.96,-.34,2.4,6,256,1],[4.12,6,-104,-1.12,-.24,1.2,2,250],[4.5,22,-104,-1.36,-.02,.5,1,252],[9,24,-104,-1.4,0,.3,1,252]],
 pas:{ar:[204,[.34,.62,140,7],[.72,.9,224,14],[I.tendue,1.86,262,0],[1.9,2.1,196,8],[2.36,2.58,240,7],[I.gel+.06,I.arrache-.04,154,9],[4.2,4.45,196,5]],av:[304,[.44,.66,236,6],[.84,I.lance+.05,384,16],[I.tendue,1.86,412,0],[2.02,2.22,344,8],[2.4,I.sol-.02,392,18],[I.arrache-.06,I.arrache+.14,304,8]],
  plie:[[0,1],[.6,8],[.84,2],[I.lance,8],[1.4,9],[1.84,14],[2.2,12],[I.sol-.16,1],[I.sol,15],[2.8,17],[I.gel,13],[I.arrache,9],[4.5,2]],deux:[[0,0],[.36,0],[1.24,0],[1.44,1],[4.3,1],[4.5,0]],recul:[[0,0],[1.5,0],[I.sol,4],[4.5,0]]}};
/* ---- le Dragon ---- depuis la pose du percer : il monte, la chaîne le retient, il revient vers nous et s'écrase */
let MEMP={cle:null};const agonie=(cs,P0)=>{const cle=[P0.dx,P0.alt,P0.hx,P0.hy].map(v=>v.toFixed(1)).join();if(MEMP.cle!==cle)MEMP={cle,p:OM.piste([[-2,{}],[0,{}],
 [.05,{dx:54,ro:.3,hx:-70,hy:-330,ha:.5,g:1,a1:-.5,a2:-.42,q:-60,vi:1,oe:1,ete:0,ouv:1,nx:66,ny:60,fx:20,fy:70},'out'],[.12,{dx:56,vi:1}],
 /* il monte de toutes ses ailes */[.26,{dX:26,dx:44,ro:.36,alt:92,hx:-120,hy:-352,ha:.3,g:.5,a1:.78,a2:.7,q:30,vi:.5},'vif'],[.38,{dX:44,alt:112,a1:-.7,a2:-.62,hy:-372}],
 /* tendue : elle le plie en deux */[I.tendue-DC,{dX:40,dx:30,ro:.5,alt:122,hx:-70,hy:-392,ha:.7,g:1,a1:-.8,a2:-.74,q:-50,vi:1},'out'],[.62,{dX:18,ro:.3,alt:104,hx:-160,hy:-350,ha:.1,g:.7,a1:.72,a2:.64,q:20,vi:.4},'vif'],[.8,{dX:30,ro:.4,alt:120,hx:-130,hy:-376,ha:.4,g:1,a1:-.7,a2:-.62,vi:.8}],[.98,{dX:18,ro:.2,alt:110,hx:-180,hy:-340,ha:0,a1:.7,a2:.62,vi:.4},'vif'],[I.arme-DC,{dX:10,ro:.26,alt:124,hx:-150,hy:-372,ha:.2,g:1,a1:-.76,a2:-.7,q:-30,vi:.8}],
 /* elle l'abat, poitrail en premier, ailes traînées derrière */[I.sol-DC-.05,{dX:34,dx:-6,ro:-.16,alt:36,hx:-214,hy:-236,ha:-.5,g:1,a1:-.84,a2:-.78,q:-50,nx:-40,ny:40,fx:-20,fy:60,vi:0}],[I.sol-DC,{dX:44,ro:-.15,alt:0,vol:0,hx:-214,hy:-92,ha:-.5,g:1,a1:-.7,a2:-.6,q:-40,nx:-60,ny:6,fx:-20,fy:0,oe:.4},'vif'],
 [I.sol-DC+.1,{ro:-.13,hx:-210,hy:-72,ha:-.44,g:.7,a1:.74,a2:.66,q:44,vi:1},'out'],[I.sol-DC+.24,{alt:10,ro:-.09,hx:-206,hy:-104,ha:-.36,a1:.5,a2:.44,q:14,vi:.4}],[I.sol-DC+.38,{alt:0,ro:-.12,hx:-210,hy:-78,ha:-.42,a1:.7,a2:.62,g:.3,vi:.2}],
 /* il ne se relève pas : le cou seul se soulève, tremble, et l'or le fige à terre */[I.dresse-DC-.3,{dX:44,ro:-.12,hx:-214,hy:-74,ha:-.4,a1:.72,a2:.64,g:.2,q:20,vi:.2}],[I.dresse-DC,{ro:-.1,hx:-206,hy:-176,ha:.1,g:.9,a1:.5,a2:.44,q:-10,vi:.9,oe:1},'out'],[I.dresse-DC+.12,{hx:-210,hy:-160,ha:.04,a1:.56,a2:.5}],[I.gel-DC,{ro:-.12,hx:-216,hy:-88,ha:-.3,g:.6,a1:.6,a2:.54,q:-4,vi:0,oe:0}],[9,{}]],P0)};
 return{...MEMP.p(cs),u:cs,tu:Math.max(0,cs-TB.gel),fy:0,fr:0}};
/* ---- le harpon et sa chaîne ---- */
const or=(r,v,a)=>{const L=r==='ombre'?[OR[0],OR[0]]:r==='rouille'?[OR[1],OR[2]]:OR,q=cl(v*1.25)*(L.length-1),i=Math.min(L.length-2,q|0),h=z=>[1,3,5].map(j=>parseInt(z.slice(j,j+2),16)),A=h(L[i]),B=h(L[i+1]);return`rgba(${A.map((x,j)=>Math.round(lp(x,B[j],q-i))).join()},${a==null?1:a})`};let CHO=null;
let CIB=null,PL6=null;/* la dernière place du poitrail à l'écran */
const pointe=u=>{const b=ESP.bout(E,u);return[b[0],b[1],b[2]]};
/* où est le harpon : [x, y, angle, enfoncé] */
const harpon=u=>{const b=pointe(u),F=CIB||[760,280];if(!libre(u))return[b[0],b[1],b[2],0];const v=w(u,I.lance,DC),r=w(u,I.arrache,I.arrache+.26);
 if(u<DC){const s=pointe(I.lance),x=lp(s[0],F[0],v),y=lp(s[1],F[1],v)-26*Math.sin(PI*v);return[x,y,Math.atan2(F[1]-s[1],F[0]-s[0])-.22*Math.cos(PI*v),0]}
 const a=Math.atan2(F[1]-b[1],F[0]-b[0]);if(u<I.arrache)return[F[0],F[1],PL6==null?a:lp(a,PL6,.35),1];
 const e=1-Math.pow(1-r,2);return[lp(F[0],b[0],e),lp(F[1],b[1],e)-70*Math.sin(PI*e),lp(a,b[2],sm(w(r,.6,1))),0]};
const retient=(c,u)=>{if(!libre(u))return;const b=pointe(u),h=harpon(u),dq=(h[3]?26:62*Math.min(1,u<DC?w(u,I.lance,I.lance+.06):1-w(u,I.arrache,I.arrache+.26)))*E.K,q=[h[0]-Math.cos(h[2])*dq,h[1]-Math.sin(h[2])*dq],d=Math.hypot(q[0]-b[0],q[1]-b[1]);if(d<14)return;
 const t=u<DC?1-w(u,I.lance,DC):0,mou=u<DC?60*t+14:u<I.tendue?lp(74,0,sm(w(u,DC+.12,I.tendue))):u<I.arme?0:u<I.sol?-60*Math.sin(PI*w(u,I.arme,I.sol)):u<2.96?60*sm(w(u,I.sol,I.sol+.1))*(1-sm(w(u,2.76,2.96))):0,
  vib=5*Math.exp(-Math.max(0,u-I.tendue)*4)*(u>I.tendue?1:0)+(u>I.tendue&&u<I.arme?1.6:0),L=[];for(let i=0;i<=26;i++){const z=i/26;L.push([lp(b[0],q[0],z),lp(b[1],q[1],z)+4*z*(1-z)*mou+vib*Math.sin(z*PI*3)*Math.sin(u*76)])}
 CHO=CHO||LB.chaine(or);c.save();c.lineCap='round';c.globalCompositeOperation='screen';for(const [l,a] of [[34,.1],[20,.16],[11,.22]]){c.strokeStyle=`rgba(255,190,90,${a})`;c.lineWidth=l;c.beginPath();L.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke()}c.restore();CHO.fil(c,L,10.5,.62);
 /* la lumière qui court vers lui */if(u>I.sol){const P=[];for(let i=0;i<4;i++){const z=((u-I.sol)*2.1-i*.27);if(z>0&&z<1&&u<I.gel){const j=Math.min(25,Math.floor(z*26));P.push(L[j])}}c.save();c.globalCompositeOperation='screen';for(const p of P){LB.da.glow(c,p[0],p[1],58,'255,214,130',.9);LB.da.glow(c,p[0],p[1],20,'255,250,226',1)}c.restore()}};
const fer6=(c,u)=>{const k=sm(w(u,.2,.5))*(1-sm(w(u,E.part[0]-.2,E.part[0]+.14)));if(k<=0)return;const h=harpon(u),K=E.K*(.4+.6*k);c.save();c.globalAlpha*=k;c.translate(h[0],h[1]);c.rotate(h[2]);
 if(h[3]){/* planté : la pointe est dans le corps */c.translate(-22*K,0);c.beginPath();for(const [x,y] of [[-60,-40],[11,-40],[13,-3.4],[18,-1.6],[14,.2],[20,1.4],[12,3.6],[11,40],[-60,40]])c.lineTo(x*K,y*K);c.closePath();c.clip()}else if(libre(u))c.translate(-60*K*(u<DC?w(u,I.lance,I.lance+.06):1-w(u,I.arrache,I.arrache+.26)),0);c.scale(K,K);ESP.ARMES.harpon(c);/* l'anneau où la chaîne s'attache */if(libre(u)){for(const [l,col] of [[3.2,'#b8701e'],[2,'#ffc24e'],[.7,'#fff3c4']]){c.lineWidth=l;c.strokeStyle=col;c.beginPath();c.arc(-9,0,4.6,0,7);c.stroke()}}c.restore();
 if(h[3]){const b=.7+.3*Math.sin(u*30);c.save();c.globalCompositeOperation='screen';LB.da.glow(c,h[0],h[1],96,'255,180,90',.55*b);LB.da.glow(c,h[0],h[1],34,'255,246,214',.9*b);c.restore()}};
/* ---- l'esprit et ce qui tient à lui ---- */
const contre=(c,u,q)=>{if(q&&q.R&&q.R.I&&u-DC<TB.cede){CIB=ecr(q,q.R.I.foyer)}else if(!CIB)CIB=[760,280];
 if(u<0||u>E.part[1]+.1)return;
 /* la nuit reste jusqu'à ce qu'il éclate : la lumière n'est qu'à eux deux */ESP.arme(c,u,E);ESP.corps(c,u,E);retient(c,u);fer6(c,u);
 /* ses bottes raclent les dalles */const g=u-I.tendue;if(g>0&&g<1.2)for(const [x,s] of [[250,31],[404,37]]){M.poussiere(c,x-30,ZE+8,g,150,46,s,{n:'or',dur:1,vx:-60});M.eclats(c,x,ZE+4,g,12,330,s,{n:'or',an:-2.5,ouv:1.1,s:.5,sol:ZE+8,vie:.6})}
 const p=u-I.lance-.03;if(p>0&&p<.9)M.poussiere(c,372,ZE+8,p,190,50,53,{n:'or',dur:.9,vx:-50});const f=u-I.sol+.02;if(f>0&&f<1)M.poussiere(c,404,ZE+8,f,230,60,59,{n:'or',dur:1})};
/* la nuit, puis le jour quand il éclate */
const nuitB=(c,u)=>{const k=ESP.vie(E,u);ESP.nuit(c,u,E,.6*(1-sm(w(u,I.arrache,I.arrache+.12))))};
/* ---- la salle et lui, au même instant ---- */
const POUB=['#2a1c44','#4c3870','#7c66a4','#ab98c8','#d6c8e8','#fbf6ff'];
const jetV=(c,u,a,I_,q,t0,t1,to,L0)=>{const k=w(u,t0,t0+.12),z=1-sm(w(u,t1-.18,t1));if(k<=0||z<=.03)return;const g=ecr(q,I_.gueule);en6(c,h=>{const A=a6(g),F=[A[0]+to[0]*k,A[1]+to[1]*k],L=Array.from({length:9},(_,i)=>[lp(A[0],F[0],i/8),lp(A[1],F[1],i/8)-22*Math.sin(PI*i/8)]),e=v=>lp(12,L0,Math.pow(v,.7))*(.3+.7*z)*Math.min(1,k*2);encre6(h,a,L,v=>e(v)*1.5,Math.min(1,z*1.6));feu6(h,a,L,e,Math.min(1,z*1.6),{libre:1,sp:null})})};
let LX=700;const apres=(c,cs,R,q,a)=>{const u=cs+DC,I_=R&&R.I;if(I_)LX=q.gx+(I_.foyer[0]+20)*EGT;const X=LX,G=ZG,V=F6.R('obsidienne'),F=CIB||[X,300];
 const pou=(v,x,l,h,s,o)=>M.poussiere(c,x,G+4,v,l,h,s,{n:POUB,...o});
 /* le harpon entre : le violet lui sort du poitrail, à l'opposé du coup */F6.ton('obsidienne',()=>{const v=u-DC;F6.boom(c,F,v,150,61,{an:-.3,dur:.6});M.eclats(c,F[0],F[1],v,26,820,71,{n:PEAUB,an:-.6,ouv:2.4,sol:G,s:1.7,vie:1.5});
  if(I_&&u<I.arme+.05)jetV(c,u,a,I_,q,I.tendue+.02,I.arme+.04,[-560,-120],50)});
 if(u>I.sol)cratere(c,X+10,u-I.sol,1);/* tout son poids sur les dalles */const v=u-I.sol;if(v>=0&&v<2.8){/* une poussière lourde court au ras du sol, des deux côtés */for(let i=0;i<7;i++){const d=i%2?1:-1,z=v-.05-.09*i;pou(z,X+20+d*(150+(300+40*i)*(1-Math.exp(-Math.max(0,z)*2))),230,d<0?34:58,61+i,{dur:1.7,dense:1,vx:d*150})}const e=1-Math.exp(-v*2.8);pou(v,X+70,430,84,7,{dur:.8,dense:1});for(const d of [-1,1])pou(v-.03,X+d*(130+290*e),300+90*e,d<0?44:84,8+d,{dur:d<0?.6:1.1,dense:d>0,vx:d*110});
  for(const [x,d] of [[-190,.03],[-40,0],[120,.02],[250,.06]])S6.frappe(c,[X+x,G+27],v-d,1);F6.ton('obsidienne',()=>F6.boom(c,[X+60,G-16],v,170,29,{an:-PI/2,dur:.5}));
  M.eclats(c,X-30,G-14,v,34,1050,43,{n:DAL6,an:-PI/2,ouv:2.6,sol:G+4,s:2.1,vie:1.9,g:1250});M.eclats(c,X,G-10,v-.03,30,640,47,{n:DAL6,an:-PI/2,ouv:3,sol:G+6,s:1,vie:1.5,g:1150});
  /* la voûte lâche sa poussière */for(let i=0;i<54;i++){const z=(v-.1-.7*HZ(i,31))/(.7+.2*HZ(i,33));if(z>0&&z<1){c.fillStyle=`rgba(214,204,238,${.7*(1-z*z)})`;c.fillRect(-60+1100*HZ(i,32),-20+470*z*z,1.6+2*HZ(i,34),4+10*z)}}}
 /* il éclate : l'or d'abord, le violet qu'il gardait part avec */const b=u-I.arrache;if(b>=0){if(b<2){const P=[F[0]+20,F[1]-20];F6.ton('obsidienne',()=>F6.boom(c,P,b,250,31,{dur:.62}));F6.ton('feu',()=>M.boom(c,P[0],P[1],b,210,{ton:'or',bord:V,nuit:V,dur:.46,seed:12}));
   ESP.traits(c,P,b,40,980,23,-PI/2,6.2,['#c79bff','#fff6e0'],260);M.eclats(c,P[0],P[1],b,16,1150,91,{n:PEAUB,sol:G+4,s:1.3,vie:1.9,g:900});M.eclats(c,P[0],P[1]+40,b,26,620,97,{n:PEAUB,sol:G+5,s:1.1,vie:1.7,g:1000});pou(b-.2,X,480,80,17,{dur:1.2,dense:1})}
  /* ce qui le tenait s'en va vers notre lanterne, violet puis or */lueurs(c,cs,X)}};
const PEAUB=['#06040f','#0e0a22','#1a133c','#30265f','#5f56a0','#cfc8ff'];
const lueurs=(c,cs,X)=>GS.lueurs6(c,cs,X);
/* là où il est tombé, le palier s'est creusé : le fond, sombre, puis les vraies dalles arrachées qui le bordent. dev : celles de devant, par-dessus lui. Rien ne se referme */
const cratere=(c,x,d,dev)=>{const e=d<.09?d/.09*1.2:d<.24?lp(1.2,1,(d-.09)/.15):1,y=ZG+4,RX=250,RY=21,B=(a,r)=>[x+Math.cos(a)*RX*r,y+Math.sin(a)*RY*r],tr=L=>{c.beginPath();L.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath()};c.save();c.beginPath();c.rect(-200,-100,1500,582.5);c.clip();
 if(!dev){const L=Array.from({length:30},(_,i)=>B(i/30*6.283,(.74+.3*HZ(i,401))*Math.min(1,e)));tr(L);c.save();c.clip();const g=c.createLinearGradient(0,y-RY,0,y+RY);g.addColorStop(0,'#150c2c');g.addColorStop(.45,'#2a1c4c');g.addColorStop(1,'#5b4688');c.globalAlpha=.86;c.fillStyle=g;c.fillRect(x-RX*1.2,y-60,RX*2.4,120);c.globalAlpha=1;/* des quartiers au fond */for(let i=0;i<34;i++){const a=HZ(i,402)*6.283,r=.8*Math.sqrt(HZ(i,403)),p=B(a,r),z=9+17*HZ(i,404);c.fillStyle=['#3a2a62','#4d3a7a','#2c1f50'][i%3];tr([[p[0]-z,p[1]+1],[p[0]-z*.4,p[1]-z*.24],[p[0]+z*.9,p[1]-z*.14],[p[0]+z*.6,p[1]+z*.2]]);c.fill()}c.restore()}
 const im=S6.image();for(let i=0;i<22;i++){const a=i/22*6.283+.16*(HZ(i,411)-.5),s=Math.sin(a);if((s>.05)!==!!dev)continue;const p=B(a,1.02+.1*HZ(i,412)),o=Math.cos(a),W=(26+26*HZ(i,413))*(.8+.2*s),H=(12+20*HZ(i,414))*e*(dev?.62:1),ep=5+3*HZ(i,415),in_=[-o*W*.34,s>0?-5:6];/* bord du dedans enfoncé, bord du dehors dressé */
  const A=[p[0]-W*.5+in_[0],p[1]+in_[1]*.5],C=[p[0]+W*.5+in_[0],p[1]+in_[1]*.5+2*(HZ(i,416)-.5)],D=[p[0]+W*.46+o*H*.5,p[1]-H],E_=[p[0]+W*.05+o*H*.55,p[1]-H*1.14],F_=[p[0]-W*.44+o*H*.45,p[1]-H*.86];
  c.fillStyle='rgba(12,6,30,.5)';c.beginPath();c.ellipse(p[0]+o*6,p[1]+4,W*.66,4.5,0,0,7);c.fill();
  c.fillStyle='#3b2b63';tr([A,C,D,E_,F_].map(([X,Y])=>[X+ep*.5*(o||1),Y+ep]));c.fill();c.save();tr([A,C,D,E_,F_]);c.clip();c.translate(p[0],p[1]);c.rotate(.5*(HZ(i,417)-.5));c.scale(1,1.7);c.drawImage(im,-170-(560+260*HZ(i,418)),-70-ZG-8,1300,680);c.setTransform(c.getTransform());c.restore();
  tr([A,C,D,E_,F_]);c.fillStyle=o<0?`rgba(30,18,66,${.2+.24*HZ(i,419)})`:`rgba(255,240,250,${.05+.14*HZ(i,419)})`;c.fill();c.strokeStyle='rgba(240,226,255,.75)';c.lineWidth=1.2;c.beginPath();c.moveTo(...F_);c.lineTo(...E_);c.lineTo(...D);c.stroke()}c.restore()};
const avant=(c,cs,q)=>{const u=cs+DC,f=u-I.sol;if(f>0){S6.blessure(c,LX-10,ZG+6,f,215,23,'186,110,255');cratere(c,LX+10,f,0)}if(f>0&&f<1.2)secousse(c,u,I.sol,I.sol+.62,LX-60,{h:34,lum:'#a878f0',po:'#b9a8e0'});const v=u-DC;if(v>0&&v<.5)VI.choc(c,CIB||[760,280],v*1.9+.25,1);if(f>0&&f<1.4)VI.choc(c,[LX,ZG-40],f*1.25+.12,1);const b=u-I.arrache;if(b>0)VI.choc(c,[LX,ZG-160],b*.75,1)};
/* devant tout : le coup seulement, jamais un voile */
const eclair=(c,u)=>{const F=CIB||[760,280];for(const [t,p,k,an] of [[DC,F,2.1,-.3],[I.sol,[LX+40,ZG-24],2.2,-PI/2],[I.arrache,[F[0]+10,F[1]-10],3.2,-PI/2]]){const v=u-t;if(v<0||v>1)continue;ESP.eclat(c,p,v,k,an,5+Math.round(t*3));if(t<3)ESP.traits(c,p,v,26,760,23+t,an,2.4,['#ffd27a','#fffdf0'])}};
const secs=u=>[[DC,7],[I.tendue,6],[I.sol,20],[I.sol+.24,6],[I.arrache,14]].reduce((n,[t,f])=>u>=t&&u<t+.9?n+f*Math.exp(-(u-t)*5.6)*Math.sin((u-t)*56):n,0);
/* la caméra : elle recule un rien quand il lance, plonge avec lui, puis rend la salle */
const cam=OM.piste([[0,{z:1,x:560,y:300}],[.8,{z:1.03,x:470,y:330}],[DC,{z:1.05,x:560,y:280}],[I.tendue,{z:1.02,x:640,y:120}],[I.arme,{z:1.03,x:600,y:160}],[I.sol,{z:1.13,x:640,y:440},'vif'],[I.sol+.5,{z:1.08,x:620,y:420}],[I.dresse,{z:1.04,x:640,y:220}],[I.gel,{z:1.05,x:640,y:200}],[I.arrache,{z:1.08,x:640,y:180}],[I.arrache+.1,{z:1.02,x:640,y:260},'out'],[5,{z:1}],[99,{}]],{z:1,x:560,y:300});
return{I,TB,E,agonie,contre,nuitB,apres,avant,eclair,secs,cam,lie:a=>PL6=a}})();
/* ---- avant / après ---- la planche passe de l'un à l'autre ; ce qui se dessine lit GS.B */
{const A={EK:EK[5],EC:{...GS.EC},DL:GS.DL,TF:GS.TF,agonie:GS.agonie,brise:GS.brise,apres:GS.apres,avant:GS.avant,sec:GS.sec,vent:GS.vent},TBv=C6B.TB,V=u=>{const v=u-(C6B.I.sol-DC)-.04,b=u-TBv.cede;const f=(v>0&&v<1.6?sm(w(v,0,.1))*Math.exp(-v*2.2):0)+(b>0&&b<1.6?sm(w(b,0,.1))*Math.exp(-b*2):0);return f?{souffle:1.3*f,add:{l:-.1*f,n:-.14*f,dx:-6*f}}:{}};
GS.sobre=r=>r.add?{...r,add:Object.fromEntries(Object.entries(r.add).map(([k,v])=>[k,v*.25]))}:r;
GS.version=n=>{GS.B=n;for(const k in MEM)delete MEM[k];if(n){EK[5]=C6B.E;Object.assign(GS,{DL:3.35,TF:TBv,agonie:C6B.agonie,brise:u=>u<TBv.cede?null:u-TBv.cede,apres:C6B.apres,avant:C6B.avant,sec:u=>0,vent:V});Object.assign(GS.EC,{n:5,p:42,t0:-1.05,d:.2,fin:5.6});GS.tf6(TBv,0,1)}else{EK[5]=A.EK;Object.assign(GS,{DL:A.DL,TF:A.TF,agonie:A.agonie,brise:A.brise,apres:A.apres,avant:A.avant,sec:A.sec,vent:A.vent});Object.assign(GS.EC,A.EC);GS.tf6(A.TF,-.46,0)}}}
