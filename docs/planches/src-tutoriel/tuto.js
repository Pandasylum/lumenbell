/* planche « Tutoriel refait » : remplace le contenu de LB.tuto dans la page du hub (rien dans le jeu) */
(function(){
const _=(e,f)=>LB._(e,f),TAU=Math.PI*2,cl=v=>v<0?0:v>1?1:v,es=v=>{v=cl(v);return v*v*(3-2*v)},lerp=(a,b,u)=>a+(b-a)*u;
const IMG={};for(const k in TUTO_IMG){const i=new Image();i.src=TUTO_IMG[k];IMG[k]=i}
const T=LB.TUTO2_T={ids:['block','dodge','riposte','parfait','tot','still','hold','release','jump'],ch:{block:1,dodge:1,riposte:1,parfait:1,tot:1,still:2,hold:2,release:3,jump:4},
  haut:262,larg:960,sol:.85,v:380,r:15,vue:{pc:268,tel:250}};
/* gestes : tap, hold, rel (tenir puis relâcher), non (ne rien faire) */
const G={block:'tap',dodge:'tap',riposte:'non',parfait:'tap',tot:'tap',still:'non',hold:'hold',release:'rel',jump:'tap'};
const TX={
 block:[['Block','Bloquer'],['The blow stops dead against your light.',"Le coup s'arrête net contre ta lumière."]],
 dodge:[['Dodge','Esquiver'],['You slip aside, and the blow lands beside you.','Tu fais un pas de côté, et le coup tombe à côté de toi.']],
 riposte:[['Strike back','Riposter'],['Stop every blow of a series: your lantern answers.','Arrête tous les coups d\'une série : ta lanterne répond.']],
 parfait:[['The perfect block','Le geste parfait'],['A shard of light stays in the air. A whole series of them, and you strike twice.',"Un éclat de lumière reste en l'air. Une série entière, et tu frappes deux fois."]],
 tot:[['Too early','Trop tôt'],['Press at nothing and you are left open. If your lantern smokes, wait.',"Un appui dans le vide te laisse à découvert. Si ta lanterne fume, attends."]],
 still:[['Stand still','Rester en place'],['Some blows are only decoys: they fade before they reach you.',"Certains coups ne sont que des leurres : ils se dissipent devant toi."]],
 hold:[['Hold','Tenir'],['A dome wraps around you. Held too long, it gives way.',"Un dôme t'enveloppe. Tenu trop longtemps, il cède."]],
 release:[['Release','Relâcher'],['Your light swallows the spell, then throws it back.','Ta lumière avale le sort, puis le renvoie.']],
 jump:[['Jump','Sauter'],['You leap, and the obstacle passes beneath your feet. For a long jump, hold, then let go.',"Tu bondis, et l'obstacle passe sous tes pieds. Pour un saut long, maintiens, puis relâche."]]};
const CMD={
 tap:{pc:['*Click* or press *{t}* as the blow lands.','*Clique* ou appuie sur *{t}* au moment du coup.'],tel:['*Tap* the screen as the blow lands.',"*Touche* l'écran au moment du coup."],pad:['Press *A* as the blow lands.','Appuie sur *A* au moment du coup.']},
 hold:{pc:['*Hold* the click or {t} until the blow is over.',"*Maintiens* le clic ou {t} jusqu'à la fin du coup."],tel:['*Hold* your finger on the screen until the blow is over.',"*Maintiens* le doigt sur l'écran jusqu'à la fin du coup."],pad:['*Hold* A until the blow is over.',"*Maintiens* A jusqu'à la fin du coup."]},
 rel:{pc:['*Hold* the click or {t}, then *let go* at the moment of contact.','*Maintiens* le clic ou {t}, puis *relâche* au moment du contact.'],tel:['*Hold* your finger on the screen, then *let go* at the moment of contact.',"*Maintiens* le doigt sur l'écran, puis *relâche* au moment du contact."],pad:['*Hold* A, then *let go* at the moment of contact.','*Maintiens* A, puis *relâche* au moment du contact.']},
 parfait:{pc:['*Click* or press *{t}* at the very last instant.','*Clique* ou appuie sur *{t}* au tout dernier instant.'],tel:['*Tap* the screen at the very last instant.',"*Touche* l'écran au tout dernier instant."],pad:['Press *A* at the very last instant.','Appuie sur *A* au tout dernier instant.']},
 jump:{pc:['*Click* or press *{t}* at the edge.','*Clique* ou appuie sur *{t}* arrivé au bord.'],tel:['*Tap* the screen at the edge.',"*Touche* l'écran arrivé au bord."],pad:['Press *A* at the edge.','Appuie sur *A* arrivé au bord.']},
 tot:{all:['One blow, *one press*.','Un coup, *un appui*.']},riposte:{all:['*Nothing to press*: it strikes on its own.','*Aucun appui* : elle part toute seule.']},still:{all:['*Do not press.*',"*N'appuie pas.*"]}};
const FERME={t:['To unlock','À débloquer'],c:n=>_('Chapter '+LB.ROMAN[n],'Chapitre '+LB.ROMAN[n])};
LB.TUTO2_TX={TX,CMD,G};
const dev=()=>window.PLN.dev,cmdDe=id=>{const C=CMD[id]||CMD[G[id]];return(C.all||C[dev()])};
/* pictogrammes, au trait comme les boutons du hub */
const IC={block:'M8 3.5c5 2 5 15 0 17M12.5 6.5c2.6 3 2.6 8 0 11M20 12h-4M19 6.5l-3 2M19 17.5l-3-2',dodge:'M17 3.5v17M12.5 19.5C6 19 4 14 5.5 8.5M2.8 11.2l2.7-3.4 3.4 2.6',
 riposte:'M4 19.5l6.5-6.5M9 9.5l5.5 5.5M13 11l7-7M20 4h-5M20 4v5',parfait:'M12 2.8l2.2 7 7 2.2-7 2.2-2.2 7-2.2-7-7-2.2 7-2.2z',tot:'M8.5 12h7l1.2 7.5H7.300zM9.500 12l1-2.500h3l1 2.500M10 6.500c-1.500-1.500 1.500-2 0-4M14 6.500c-1.500-1.500 1.500-2 0-4',
 still:'M9 20.500V12c0-5 6-5 6 0v8.500zM10.800 11.500h2.400M4 8.500v2M4 13v2M4 17.500v2M20 8.500v2M20 13v2M20 17.500v2',hold:'M3 19.500c0-19 18-19 18 0zM10 19.500V14c0-3.500 4-3.500 4 0v5.500',release:'M12 12m-3.200 0a3.200 3.200 0 1 0 6.400 0a3.200 3.200 0 1 0-6.400 0M12 5.500V2.500M12 21.500v-3M5.500 12h-3M21.500 12h-3M7.400 7.400L5.300 5.300M18.700 18.700l-2.100-2.100M16.600 7.400l2.100-2.100M5.300 18.700l2.100-2.100',
 jump:'M2.500 19.500H8v-4M21.500 19.500H16v-4M4.500 12C6.500 3 16 3 18.800 10.500M20.800 7.200l-2 3.600-3.700-1.500',lock:'M6.500 11h11v9h-11zM8.500 11V8a3.500 3.500 0 0 1 7 0v3M12 14.500v2'};
const svg=(d,c)=>'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"'+(c?' class="'+c+'"':'')+'><path d="'+d+'"/></svg>';
/* ---------- scènes ---------- */
const lames=(c,x,y,d,t)=>{if(d<0||d>.3)return;LB.fx.lames(c,x,y,4,14+52*es(d/.12),11,.4,7*(1-d/.3),t||['#3f96bf','#c9f0f2','#fbfff6'])};
const AMB=['#d4501f','#ffb45c','#fff3cf'];
function boule(c,px,py,k,t,r){r=r||T.r;const x=px(k),y=py(k);LB.fx.ruban(c,px,py,Math.max(0,k-.36),k,r/11,t,[[13,'#8e2418',1],[9,'#d4501f',.82],[5,'#ff9a35',.6],[2.4,'#ffe08a',.4]]);LB.fx.foyer(c,x,y,r,t*3,['#8e2418','#d4501f','#ff9a35','#ffe9a8'])}
const ombre=(c,x,y,k)=>LB.watcherShadow(c,x,y,.38*(k==null?1:k));
const V=(c,x,y,p,t,o)=>LB.drawWatcher(c,x,y,p,t,Object.assign({id:77},o));
/* un coup de feu qui arrive de x0 sur la garde, à l'instant ti */
const MUR={x:692,w:147.4,h:193.9,b:71.0};
const HX=250,BO=[HX+118,-72];
function coup(c,u,ti,sol,t,x0,y0,vol){vol=vol||.75;const k=(u-ti+vol)/vol;if(k<=0||k>=1)return;const q=v=>v*v*.35+v*.65;boule(c,v=>lerp(x0,HX+BO[0]-HX+0,q(v)),v=>lerp(y0,sol+BO[1],q(v)),k,t)}
const garde=(u,a,d)=>u>=a&&u<a+(d||.333);
function colosse(c,u,t,hit){const I=IMG.colosse,s=.9*708/1180*0+.6,w=590,h=450;let dx=0,r=0;if(hit!=null&&u>hit){const d=u-hit;dx=26*es(d/.09)*(1-es((d-.25)/.7));r=.05*es(d/.09)*(1-es((d-.25)/.7))}
  const b=1+.006*Math.sin(t*1.7);c.save();c.translate(655+dx,416);c.rotate(r);c.scale(.8,.8*b);c.drawImage(I,-285,-420,590,450);c.restore()}
const SC={
 block:{im:'pont',sol:410,cx:385,dur:2.6,press:[[1.22,1.4]],f(c,u,t){const s=410,ti=1.36;ombre(c,HX,s);const a=garde(u,1.22);
   V(c,HX,s,a?'block':'idle',t,{k:cl((u-1.22)/.08)});if(a)LB.drawBlock(c,HX,s,u-1.22,.333);coup(c,u,ti,s,t,860,s-150,.95);
   lames(c,HX+116,s-72,u-ti,AMB);LB.fx.gerbe(c,HX+112,s-72,Math.max(0,(u-ti)/.6),16,95,'#ffb45c',4)}},
 dodge:{im:'fonderie',sol:344,cx:330,dur:2.7,press:[[1.2,1.38]],f(c,u,t){const s=300,ti=1.42,k=es((u-1.2)/.14)*(1-es((u-1.78)/.34)),B={dy:44,s:.8};
   const q=(u-ti+.8)/.8;V(c,HX+14-22*k,s,k>.01?'dodgeSide':'idle',t,{k:.75*k,dx:-26*k,dy:0,rot:0,body:B,glow:.35});
   if(q>0&&q<1){const X=v=>lerp(470,306,v),Y=v=>lerp(60,338,v*v);boule(c,X,Y,q,t,17)}
   const d=u-ti;lames(c,304,336,d,AMB);if(d>0)LB.fx.gerbe(c,304,332,d/.7,18,80,'#ff9a35',9);LB.fx.eclabousse(c,304,344,d/.75,60,44,7)}},
 riposte:{im:'pont',sol:410,cx:500,z:1.24,dur:5,press:[[.98,1.12],[1.68,1.82],[2.38,2.52]],f(c,u,t){const s=410,B=[1.1,1.8,2.5],p0=2.95,hit=p0+1.42;colosse(c,u,t,hit);ombre(c,HX,s);
   const i=B.findIndex(b=>garde(u,b-.12)),o=u>=p0&&u<p0+2;V(c,HX,s,o?'orb':i>=0?'block':'idle',t,{k:o?u-p0:cl((u-B[i]+.12)/.08),fx:!o||u<p0+.98});if(i>=0)LB.drawBlock(c,HX,s,u-B[i]+.12,.333);
   for(const b of B){coup(c,u,b,s,t,560,s-215,.62);lames(c,HX+116,s-72,u-b,AMB);LB.fx.gerbe(c,HX+112,s-72,Math.max(0,(u-b)/.6),12,80,'#ffb45c',b*9)}
   const k=(u-p0-.98)/.44;if(k>0&&k<1){const X=v=>lerp(HX+62,600,v),Y=v=>s-150-60*Math.sin(Math.PI*v)+10*v;LB.fx.ruban(c,X,Y,Math.max(0,k-.45),k,1.5,t);LB.fx.foyer(c,X(k),Y(k),19,t*4,['#ffbf4d','#ffe58a','#fffbea'])}
   LB.impact.draw(c,u-hit,[600,s-142],.9,3)}},
 parfait:{im:'pont',sol:410,cx:500,z:1.24,dur:4.6,press:[[1.02,1.18],[1.92,2.08]],f(c,u,t,ev){const s=410,B=[1.1,2],p0=2.55,hit=p0+.55;colosse(c,u,t,hit);ombre(c,HX,s);
   const i=B.findIndex(b=>garde(u,b-.08)),o=u>=p0&&u<p0+.9;V(c,HX,s,o?'cast':i>=0?'block':'idle',t,{k:o?1:cl((u-B[i]+.08)/.05)});if(i>=0)LB.drawBlock(c,HX,s,u-B[i]+.08,.333);
   for(const b of B){coup(c,u,b,s,t,560,s-215,.62);ev('a'+b,b,()=>LB.parfait.arret(HX+116,s-76,s,true,true))}
   const k=(u-p0-.2)/.34;if(k>0&&k<1){const X=v=>lerp(HX+58,600,v),Y=v=>s-160-40*Math.sin(Math.PI*v)+18*v;LB.fx.ruban(c,X,Y,Math.max(0,k-.45),k,1.4,t);LB.fx.foyer(c,X(k),Y(k),17,t*4,['#ffbf4d','#ffe58a','#fffbea'])}
   LB.impact.draw(c,u-hit,[600,s-142],.8,3);ev('c',hit,()=>{const F=LB.feats.crit;LB.feats.crit=()=>{};LB.parfait.contre(true);LB.feats.crit=F});LB.parfait.draw(c)}},
 tot:{im:'pont',sol:410,cx:385,dur:3.3,press:[[.7,.82],[1.12,1.24],[1.36,1.48]],f(c,u,t){const s=410,ti=1.62;ombre(c,HX,s);const a=garde(u,.7),h=u>ti&&u<ti+.6,dn=u>1.12&&u<1.62||u>ti&&u<ti+.25,rec=u>=1.03&&u<2.1;
   V(c,HX-14*es((u-ti)/.08)*(1-es((u-ti-.4)/.4)),s,h?'hurt':a?'block':'idle',t,{k:h?1-cl((u-ti)/.6):cl((u-.7)/.08),lanternCol:dn?LB.watcherLanternCol({deny:1}):rec?LB.WATCHER_T.lantern.recover:undefined});
   if(a)LB.drawBlock(c,HX,s,u-.7,.333);const vol=1.05,k=(u-ti+vol)/vol;if(k>0&&k<1)boule(c,v=>lerp(860,HX+26,v*v*.3+v*.7),v=>lerp(s-150,s-78,v),k,t);
   lames(c,HX+22,s-78,u-ti,['#8e2418','#ff9a35','#ffe9a8']);LB.fx.gerbe(c,HX+20,s-78,Math.max(0,(u-ti)/.6),16,80,'#ff9a35',5)}},
 still:{im:'miroirs',sol:430,cx:385,dur:2.9,press:[],f(c,u,t){const s=430,ti=1.75,k=(u-.35)/(ti-.35);ombre(c,230,s);V(c,230,s,'idle',t);
   const I=IMG.leurre,z=1.5,cell=(n,l)=>[(60+n*130-60)*I.width/910,(l===2?370-62:70+l*140-62)*I.height/440,120*I.width/910,124*I.height/440];
   const d=(n,l,x,y,a)=>{if(!I.width)return;c.save();c.globalAlpha=a;const q=cell(n,l);c.drawImage(I,q[0],q[1],q[2],q[3],x-60*z,y-62*z,120*z,124*z);c.restore()};
   if(k>0&&k<1){const n=Math.floor(t*16)%14;d(n%7,n/7|0,lerp(690,340,k*k*.3+k*.7),lerp(s-190,s-84,k),cl(k*5))}
   else if(k>=1){const e=(u-ti)/.62;if(e<1)d(Math.min(6,Math.floor(e*7)),2,340-24*e,s-84,1)}}},
 hold:{im:'recifs',sol:462,cx:400,dur:3.8,press:[[.75,2.75]],f(c,u,t){const s=462,hx=270,a0=1,a1=2.65,a=u>=.75&&u<2.75,al=a?LB.domeAlpha(u-.75):1-es((u-2.75)/.2),R=LB.DOME_FX.r;ombre(c,hx,s);
   const on=es((u-a0)/.16)*(1-es((u-a1)/.2)),an=es((u-.35)/.6)*(1-on),O=[866,196],P=[hx+Math.cos(-.62)*R,s+Math.sin(-.62)*R];
   if(an>.02||on>.02){const w=on>.02?1:.12*an,nx=.52,ny=.85,J=[[46,'rgba(150,226,206,.22)'],[31,'rgba(196,244,226,.42)'],[17,'rgba(240,255,244,.86)']];const A=c.globalAlpha;c.globalAlpha=A*Math.max(on,.5*an);
     for(const [h,col] of J){const m=1+.07*Math.sin(t*31+h);c.fillStyle=col;c.beginPath();c.moveTo(O[0]-nx*5,O[1]-ny*5);c.lineTo(P[0]-nx*h*w*m,P[1]-ny*h*w*m);c.lineTo(P[0]-9,P[1]+6);c.lineTo(P[0]+nx*h*w*m,P[1]+ny*h*w*m);c.lineTo(O[0]+nx*5,O[1]+ny*5);c.closePath();c.fill()}c.globalAlpha=A}
   V(c,hx,s,a?'hold':'idle',t);if(u>=.75&&al>0)LB.drawDome(c,hx,s,{a:al,t});
   if(on>.1){for(let i=0;i<3;i++){const q=(t*2.6+i/3)%1;LB.fx.lames(c,P[0],P[1],6,16+44*q,9,i*2+Math.floor(t*2.6+i/3),6*(1-q)*on,['#4fb59b','#c4f4e2','#fbfff6'])}
     LB.fx.gerbe(c,P[0],P[1],(t*1.7)%1||.01,14,90,'#d9fff0',Math.floor(t*1.7))}}},
 release:{im:'bois',sol:462,cx:400,dur:4,press:[[.8,2.45]],f(c,u,t){const s=462,hx=270,t0=.95,tr=2.45,a=u>=.8&&u<tr,rel=u-tr,C=[hx+96,s-84];ombre(c,hx,s);
   const src=(i,h,w)=>[lerp(700,820,h),s-30-150*w];
   if(u<2)for(let i=0;i<22;i++){const h=(i*.618)%1,w=(i*.377)%1,q=(u-.1-h*.5)/1.05;if(q<=0||q>=1)continue;const x=lerp(860,470,q)+20*Math.sin(q*7+i),y=s-34-150*w+16*Math.sin(q*9+i*2);feuille(c,x,y,q*8+i,.5+.35*w,Math.min(1,q*5,(1-q)*5),i)}
   V(c,hx,s,a?'hold':rel>0&&rel<.7?'counter':'idle',t,{k:rel>0?es(rel/.1)*(1-es((rel-.35)/.35)):1});
   const al=a?LB.domeAlpha(u-.8):1-es(rel/.18);if(u>=.8&&al>0)LB.drawDome(c,hx,s,{a:al,t});
   VX.charge(c,u,{t0,tp:2.1,tr,C,src,seed:7,mat:'leaf',R:21,sillage:'rgba(201,160,80,.6)',puce:(c,x,y,r,z)=>feuille(c,x,y,r,z*1.7,1,Math.round(x*7+z*90)&7),eclate(c,d){const v=d/.45;if(v<1)LB.fx.lames(c,C[0],C[1],6,24+80*es(v*2),12,.3,9*(1-v),['#c9701c','#ffc15a','#fffbea'])}});
   if(rel>0&&rel<1.1){LB.fx.onde(c,C[0]+120*rel,C[1],20+210*rel,20+120*rel,Math.max(.01,cl(rel/.7)),13,['#eba63e','#fff0b8'],1);
     for(let i=0;i<26;i++){const an=-.95+1.5*((i*.618)%1),v=330+360*((i*.377)%1),e=1-Math.exp(-rel*2.4);feuille(c,C[0]+Math.cos(an)*v*e,C[1]+Math.sin(an)*v*e*.7+70*rel*rel,i+rel*11,.5+.4*((i*.51)%1),1-es((rel-.55)/.5),i)}}}},
 /* deux sauts : la crevasse d'un appui, puis le mur de glace, appui tenu et relâché */
 jump:{im:'terrasse',autres:['mur'],sol:410,cx:500,z:1.15,dur:5.2,fixe:1.6,press:[[1.24,1.42],[2.5,3.36]],f(c,u,t){const s=410,X=[[0,262],[1.24,408],[1.94,566],[2.75,618],[3.4,628],[4.12,858],[5.2,925]],i=Math.max(1,X.findIndex(p=>p[0]>u)),x=lerp(X[i-1][1],X[i][1],(u-X[i-1][0])/(X[i][0]-X[i-1][0])),
     j=cl((u-1.28)/.62),J=cl((u-3.4)/.72),h=72*4*j*(1-j)+104*4*J*(1-J),b=(a,d)=>Math.sin(Math.PI*cl((u-a)/d)),ch=es((u-2.5)/.25)*(1-es((u-3.36)/.07)),sq=1-.1*b(1.2,.1)-.13*b(1.88,.2)-.15*ch-.13*b(4.06,.2),e=Math.sin(Math.PI*j)+Math.sin(Math.PI*J);
   const M=IMG.mur,mur=n=>{const g=es((u-1.7-.1*n)/.8);if(g>0&&M.width)c.drawImage(M,n*M.width/2,0,M.width/2,M.height,MUR.x,s+MUR.b-MUR.h*g,MUR.w,MUR.h*g)};mur(0);
   if(!(x>424&&x<526))ombre(c,x,s,1-h/130);V(c,x,s-h,u>2.75&&u<3.4?'idle':'walk',t,{vit:118,anim:{sy:sq,sx:2-sq,capeUp:.5*e,cape:.4*e}});mur(1);
   const C=[x+62,s-92];VG.charge(c,u,{t0:2.5,tp:3.05,tr:3.36,C,src:(i,h,w)=>[MUR.x+MUR.w*(.3+.4*h),s-20-110*w],seed:3,mat:'givre',R:15,sillage:'rgba(134,207,224,.75)',puce:eclat,eclate(c,d){const v=d/.4;if(v<1)LB.fx.lames(c,C[0],C[1],4,16+58*es(v*2),11,.4,7*(1-v),['#3f96bf','#c9f0f2','#fbfff6'])}});
   for(const [a,px] of [[1.92,566],[4.12,858]]){const d=u-a;if(d>0&&d<.5){c.fillStyle='rgba(235,248,255,'+.8*(1-d/.5)+')';for(let i=0;i<9;i++){const an=-Math.PI*(i+.5)/9;c.beginPath();c.arc(px+Math.cos(an)*(14+90*d),s+Math.sin(an)*(5+44*d),4.5*(1-d/.5)+.6,0,TAU);c.fill()}}}}}};
const VX=LB.vortex.make({rim:a=>'rgba(244,236,192,'+a+')'}),VG=LB.vortex.make({rim:a=>'rgba(214,240,246,'+a+')'});VG.NOY.t.givre=['#0f3a68','#2b77a8','#7fc8dc','#f4fff8'];VG.NOY.sh.givre='leaf';
/* éclat de givre rangé dans la boule */
function eclat(c,x,y,r,z){c.save();c.translate(x,y);c.rotate(r);c.scale(z,z);for(const [k,col] of [[[-26,0,0,-11,26,0,0,11],'#2b77a8'],[[-26,0,0,-11,26,0,2,3],'#eafaf6'],[[-13,-1,-4,-6,16,-1,1,2],'#86cfe0']]){c.fillStyle=col;c.beginPath();c.moveTo(k[0],k[1]);for(let i=2;i<8;i+=2)c.lineTo(k[i],k[i+1]);c.closePath();c.fill()}c.restore()}
const FE=[['#4f3618','#7a5a28','#c9a050'],['#2e4418','#4f6b26','#9cb45a'],['#5a2f14','#9a5522','#dc9a48']];
function feuille(c,x,y,r,z,a,n){if(a<=0)return;const F=FE[(n%3+3)%3],q=.35+.65*Math.abs(Math.cos(r*1.3));c.save();c.globalAlpha*=cl(a);c.translate(x,y);c.rotate(r);c.scale(z*16,z*16*q);
  c.fillStyle=F[1];c.beginPath();c.moveTo(-1,0);c.quadraticCurveTo(-.2,-.75,1,0);c.quadraticCurveTo(-.2,.75,-1,0);c.fill();c.fillStyle=F[0];c.beginPath();c.moveTo(-1,0);c.quadraticCurveTo(-.2,.75,1,0);c.closePath();c.fill();c.fillStyle=F[2];c.beginPath();c.moveTo(-.7,-.08);c.quadraticCurveTo(-.1,-.55,.8,-.05);c.quadraticCurveTo(0,-.24,-.7,-.08);c.fill();c.restore()}
/* ---------- panneau ---------- */
let el=null,cur=null,raf=0,t0=0,cv=null,cx=null,fait={},fin=0,sens=0;
const vus=()=>LB.tuto.seen2();
LB.tuto.seen2=()=>window.PLN.vus();
function css(){if(document.getElementById('tu2css'))return;const s=document.createElement('style');s.id='tu2css';const U=':root ',tel='@media (max-height:520px)';
 s.textContent=`
${U}#htuto{place-items:center;padding:8px}
${U}#htuto .hsbox{width:min(860px,100%);max-height:calc(100dvh - 16px);padding:20px 34px 24px;gap:0;overflow:visible;display:block;text-align:center}
${U}#htuto h2{padding:0 44px;font-size:30px;line-height:1.1;margin:0 0 12px}
${U}#htList{display:block;overflow:visible;margin:0;padding:0;list-style:none}
.tu-sc{position:relative;aspect-ratio:2.62;margin:0 auto;isolation:isolate}
.tu-sc::before{content:"";position:absolute;inset:-2px;z-index:-1;background:linear-gradient(100deg,color-mix(in srgb,var(--lis) 55%,var(--matter)),var(--lis));clip-path:${LB.FRAME_T.cv}}
.tu-sc canvas{display:block;width:100%;height:100%;clip-path:${LB.FRAME_T.cv}}
.tu-tx{display:grid;justify-items:center;align-content:start;min-height:122px;padding:14px 0 0}
.tu-tx h3{margin:0;font:800 27px/1.1 var(--font-display);letter-spacing:.03em;color:var(--acc);text-shadow:0 2px 0 var(--night)}
.tu-tx p{margin:5px 0 0;font-size:18px;line-height:1.3;color:var(--fg);text-wrap:balance}
.tu-cmd{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:9px;min-height:38px;font:700 17px/1.2 var(--font-display);letter-spacing:.02em;color:var(--fg)}
.tu-cmd b{color:var(--lantern,#ffe066)}
.tu-k{display:inline-flex;align-items:center;gap:8px;flex:none}
.tu-k svg{width:30px;height:34px;fill:none;stroke:var(--lis);stroke-width:1.7;stroke-linejoin:round;stroke-linecap:round;transition:transform .07s}
.tu-k .plein{fill:transparent;stroke:none;transition:fill .07s}
.tu-k kbd{font:700 15px/1 var(--font-display);color:var(--ink);background:var(--lis);padding:7px 13px 9px;clip-path:${LB.FRAME_T.cut};box-shadow:inset 0 -4px 0 rgba(20,24,50,.35);transition:transform .07s,background .07s}
.tu-k kbd.rond{width:32px;height:32px;padding:0;display:grid;place-items:center;border-radius:50%;clip-path:none;font-size:17px}
.tu-k.on kbd{transform:translateY(2.5px);background:var(--lantern,#ffe066);box-shadow:none}
.tu-k.on svg{transform:translateY(2px) scale(.93)}.tu-k.on .plein{fill:var(--lantern,#ffe066)}
.tu-k.non{opacity:.45}
.tu-li{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:7px;margin:12px 0 0}
.tu-li button{all:unset;box-sizing:border-box;position:relative;isolation:isolate;min-height:76px;padding:9px 3px 8px;display:grid;justify-items:center;align-content:center;gap:4px;cursor:pointer;text-align:center;font:700 14px/1.05 var(--font-display);letter-spacing:.01em;color:var(--fg);filter:drop-shadow(0 3px 0 color-mix(in srgb,var(--night) 72%,transparent));transition:transform .07s;-webkit-tap-highlight-color:transparent}
.tu-li button::before,.tu-li button::after{content:"";position:absolute;inset:0;z-index:-2;clip-path:${LB.FRAME_T.cut};background:linear-gradient(100deg,color-mix(in srgb,var(--lis) 62%,var(--matter)),var(--lis))}
.tu-li button::after{z-index:-1;inset:2px 1px 0 0;background:var(--ch-tx) 0 0/260px 84px,var(--matter)}
.tu-li button:active{transform:translateY(2.5px)}
.tu-li svg{width:27px;height:27px;fill:none;stroke:var(--lantern,#ffe066);stroke-width:1.7;stroke-linejoin:round;stroke-linecap:round}
.tu-li button[aria-pressed=true]{color:var(--ink)}.tu-li button[aria-pressed=true] svg{stroke:var(--ink)}
.tu-li button[aria-pressed=true]::after{background:var(--ch-tl) 0 0/260px 84px,var(--lis)}
.tu-li .off{color:color-mix(in srgb,var(--fg) 74%,var(--matter))}.tu-li .off svg{stroke:color-mix(in srgb,var(--lis) 75%,var(--matter));width:21px;height:21px}
.tu-li .off::before{opacity:.42}.tu-li .off::after{background:var(--ch-tx) 0 0/260px 84px,color-mix(in srgb,var(--matter) 45%,var(--night))}
.tu-li button.off[aria-pressed=true]{color:var(--ink)}.tu-li button.off[aria-pressed=true]::after{background:color-mix(in srgb,var(--lis) 78%,var(--matter))}.tu-li button.off[aria-pressed=true] span,.tu-li button.off[aria-pressed=true] svg{color:var(--ink)!important;stroke:var(--ink)}
.tu-li .off span{font-size:11px;letter-spacing:0;color:color-mix(in srgb,var(--fg) 66%,var(--matter))}
.tu-li .off b{font-weight:700;font-size:12.5px;letter-spacing:0;white-space:nowrap}
html.kbd .tu-li button:focus-visible{outline:2px solid var(--lis);outline-offset:3px}
@media (min-width:1500px) and (min-height:800px){${U}#htuto .hsbox{width:1010px;padding:26px 44px 30px}${U}#htuto h2{font-size:36px}.tu-tx{min-height:142px}.tu-tx h3{font-size:32px}.tu-tx p{font-size:21px}.tu-cmd{font-size:20px;margin-top:12px}.tu-li button{min-height:90px;font-size:16px}.tu-li .off span{font-size:12.5px}.tu-li .off b{font-size:14px}.tu-li svg{width:32px;height:32px}}
${tel}{${U}#htuto{padding:4px}${U}#htuto .hsbox{width:min(760px,100%);max-height:none;padding:9px 24px 13px}${U}#htuto h2{font-size:21px;margin:0 0 5px}${U}#htuto .hsx{top:0;right:4px}
 .tu-sc{aspect-ratio:auto;height:calc(100dvh - 240px);min-height:112px;width:calc((100dvh - 240px)*3.2);max-width:100%}
 .tu-tx{min-height:87px;padding-top:7px}.tu-tx h3{font-size:21px}.tu-tx p{margin-top:2px;font-size:15.5px;line-height:1.2}.tu-cmd{margin-top:3px;min-height:32px;font-size:15.5px;gap:9px}.tu-k svg{width:25px;height:29px}
 .tu-li{gap:5px;margin-top:5px}.tu-li button{min-height:62px;padding:6px 2px 6px;gap:2px;font-size:13px}.tu-li svg{width:22px;height:22px}.tu-li .off svg{width:17px;height:17px}.tu-li .off span{font-size:9.8px}.tu-li .off b{font-size:11.3px}}
`;document.head.appendChild(s)}
const KEY={pc:()=>'<svg viewBox="0 0 24 27"><path class="plein" d="M12 2.500C7.500 2.500 5 5.500 5 9.500V11h7z"/><path d="M12 2.500c4.500 0 7 3 7 7v8c0 4-3 7-7 7s-7-3-7-7v-8c0-4 2.500-7 7-7zM5 11h14M12 2.500V11"/></svg><kbd></kbd>',
 tel:()=>'<svg viewBox="0 0 24 27"><circle class="plein" cx="10" cy="7" r="6"/><path d="M8 17V7.200c0-2.600 3.800-2.600 3.800 0V13l5.200 1.200c1.700.4 2.500 1.500 2.200 3.200l-1 6.600H10L5.200 17.800c-1-1.500.6-2.900 1.900-1.800z"/></svg>',pad:()=>'<kbd class="rond">A</kbd>'};
function cmdHtml(p,s){p.textContent='';const t=LB.touches.nom('act');const k=document.createElement('span');k.className='tu-k'+(G[cur]==='non'&&cur!=='riposte'?' non':'');k.setAttribute('aria-hidden','true');k.innerHTML=KEY[dev()]();const kb=k.querySelector('kbd:not(.rond)');if(kb)kb.textContent=t;
  const q=document.createElement('span');s.split('*').forEach((m,i)=>{m=m.replace('{t}',t);if(i%2){const b=document.createElement('b');b.textContent=m;q.append(b)}else q.append(m)});p.append(k,q)}
function choisir(id){if(cur!==id){cur=id;t0=0;fait={};LB.parfait.reset()}
  const ok=vus().includes(id);el.querySelectorAll('.tu-li button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===id)));
  const h=el.querySelector('h3'),p=el.querySelector('.tu-tx p'),m=el.querySelector('.tu-cmd');
  if(ok){h.textContent=_(...TX[id][0]);p.textContent=_(...TX[id][1]);m.hidden=false;cmdHtml(m,_(...cmdDe(id)))}
  else{h.textContent=_(...FERME.t);p.textContent=FERME.c(T.ch[id]);m.hidden=true}
  LB.parfait.init({cible:()=>[600,268]});lance()}
function peint(ts){if(!cv||!cv.getClientRects().length){raf=0;LB.parfait.reset();return}
  if(!t0)t0=ts;const S=SC[cur],ok=vus().includes(cur),t=window.PLN.fige!=null?500+window.PLN.fige:ts/1000;let u=(ts-t0)/1000;if(window.PLN.fige!=null)u=window.PLN.fige;if(u>=S.dur){t0=ts;u=0;fait={};LB.parfait.reset()}
  const r=cv.getBoundingClientRect(),d=Math.min(2.5,devicePixelRatio||1),w=Math.round(cv.clientWidth*d),h=Math.round(cv.clientHeight*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  const as=w/h,vh=(as>3?T.vue.tel:T.vue.pc)*(ok&&S.z||1),vw=Math.min(960,vh*as),k=w/vw,vhh=h/k,x0=Math.max(0,Math.min(960-vw,S.cx-vw/2)),y0=S.sol-vhh*T.sol;
  cx.setTransform(k,0,0,k,-x0*k,-y0*k);cx.clearRect(x0,y0,vw,vhh);const I=IMG[S.im];if(I.complete&&I.width)cx.drawImage(I,0,S.sol-(S.im==='pont'?330:262)+(S.im==='fonderie'?1:0),960,I.height*960/I.width);
  if(ok){S.f(cx,u,t,(n,at,f)=>{if(u>=at&&!fait[n]){fait[n]=1;f()}});
    const f=Math.max(1-es(u/.22),es((u-S.dur+.25)/.25));if(f>0&&window.PLN.fige==null){cx.fillStyle='rgba(9,12,22,'+.85*f+')';cx.fillRect(x0,y0,vw,vhh)}
    const kk=el.querySelector('.tu-k');if(kk)kk.classList.toggle('on',S.press.some(p=>u>=p[0]&&u<p[1]))}
  else{cx.fillStyle='rgba(9,12,22,.9)';cx.fillRect(x0,y0,vw,vhh);const mx=x0+vw/2,g=cx.createRadialGradient(mx,S.sol-70,10,mx,S.sol-70,190);g.addColorStop(0,'rgba(201,212,240,.17)');g.addColorStop(1,'rgba(201,212,240,0)');cx.fillStyle=g;cx.fillRect(x0,y0,vw,vhh);
    LB.drawWatcher(cx,mx,S.sol,'idle',t,{id:78,ink:'#0b0e19',lamp:0})}
  raf=window.PLN.fige!=null?0:requestAnimationFrame(peint)}
function lance(){if(!raf)raf=requestAnimationFrame(peint)}LB.tuto.redessine=()=>{raf=0;peint(performance.now())};
function rendu(){const v=vus();if(!cur)cur=v.length?v[0]:'block';
  el.innerHTML='<li><div class="tu-sc"><canvas aria-hidden="true"></canvas></div><div class="tu-tx" aria-live="polite"><h3></h3><p></p><div class="tu-cmd"></div></div><div class="tu-li"></div></li>';cv=el.querySelector('canvas');cx=cv.getContext('2d');
  const L=el.querySelector('.tu-li');for(const id of T.ids){const b=document.createElement('button');b.type='button';b.dataset.id=id;const ok=v.includes(id);
    if(ok)b.innerHTML=svg(IC[id])+'<span>'+_(...TX[id][0])+'</span>';else{b.className='off';b.innerHTML=svg(IC.lock)+'<span>'+_(...FERME.t)+'</span><b>'+FERME.c(T.ch[id])+'</b>'}
    b.addEventListener('click',()=>choisir(id));L.append(b)}
  choisir(cur)}
if(!window.PLN.apres){const S0=LB.tuto.seen;LB.tuto.seen=()=>window.PLN.vus().filter(x=>LB.TUTO_T.ids.includes(x));return}
LB.tuto.mount=e=>{el=e;css();rendu();return rendu};
LB.tuto.choisir=choisir;window.PLN.dessine=()=>LB.tuto.redessine();window.PLN.refait=()=>{cur=null;if(el)rendu()};
})();
