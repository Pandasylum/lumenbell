/* ===== entrée de la phase II : il tombe du pont sur le dos, ouvre ses ailes au ras de la lave, remonte en deux battements ; le Veilleur se reçoit sur son bloc, il le trouve des yeux et rugit.
   Repère du corps comme dans FONDE : posé au sol, déplacé par rx, ry ; la surface de la lave est à y = QLAKE. ===== */
const E2={noir:.45,pierres:.2,tombe:.5,vire:1.3,ouvre:1.56,creux:1.8,bat:[2.12,2.64],pose:2.86,voit:3.1,arme:3.44,cri:3.76,finCri:4.89,garde:5.6,fin:5.85};
const ENT2=(()=>{const T=E2,{X,ez,cl,lerp,choc,TAU,sin,cos,cadre,ailes,fumee}=DEF,{gerbeL,gouttes,rides}=FONDE,X0=QB[0]+17,Y0=QB[1]+185*FD_S,S=FD_S,L=QLAKE,PI=Math.PI,[B1,B2]=T.bat,RECU=T.pose-1.8;
 const CORPS=piste([
  /* le corps entier : chute, freinage au ras de la lave, deux montées */
  [0,{rx:-96,ry:-760}],[T.tombe,{rx:-96,ry:-650}],[.9,{rx:-86,ry:-390}],[T.vire,{rx:-62,ry:-130}],[T.ouvre,{rx:-34,ry:36}],[T.creux,{rx:-16,ry:92},'o'],[B1-.06,{rx:-10,ry:84}],[B1+.2,{rx:-4,ry:34},'o'],[B2-.08,{rx:0,ry:56}],[B2+.2,{rx:4,ry:-10},'o'],[T.voit,{rx:0,ry:4}],[T.arme+.16,{rx:26,ry:18}],[T.cri+.12,{rx:-30,ry:-20},'o'],[T.cri+.6,{rx:-20,ry:-4}],[T.finCri,{rx:-14,ry:-12}],[T.garde,{rx:0,ry:0}],
  /* bassin, tronc, tête : sur le dos, puis il se retourne d'un coup de reins ; l'ouverture des ailes le plie en deux */
  [0,{hx:0,hy:3,b:.7,v:.14,a:.12,te:-.1,ja:8,el:1}],[1,{b:.76,v:.16,a:.16,te:-.2,ja:13}],[T.vire,{b:.62,v:.2,a:.24,te:-.46,ja:9}],[T.ouvre,{b:.16,v:.12,a:.12,te:-.3,ja:12}],[T.ouvre+.14,{b:-.2,v:-.17,a:-.26,te:-.42,ja:19},'o'],[T.creux+.12,{b:-.16,v:-.12,a:-.18,te:-.16,ja:12}],
  [B1-.04,{b:-.12,v:-.12,a:-.18,te:-.12,ja:7}],[B1+.14,{b:.08,v:.05,a:.06,te:.3,ja:14},'o'],[B2-.08,{b:-.07,v:-.08,a:-.12,te:.08,ja:6}],[B2+.16,{b:.06,v:.05,a:.07,te:.16,ja:8},'o'],[T.pose+.06,{te:.02}],[T.voit,{b:-.02,v:-.04,a:-.08,te:-.26,ja:4}],[T.voit+.18,{b:-.06,v:-.08,a:-.14,te:-.14,ja:8}],
  [T.arme+.18,{b:.08,v:.12,a:.22,te:-.22,ja:2}],[T.cri-.03,{b:.09,v:.13,a:.24,te:-.26,ja:3}],[T.cri+.11,{b:-.12,v:-.1,a:-.14,te:.3,ja:20},'o'],[T.cri+.55,{b:-.1,v:-.1,a:-.13,te:.42,ja:20}],[T.finCri,{b:-.07,v:-.07,a:-.1,te:.28,ja:17}],[T.garde,{b:0,v:-.01,a:-.01,te:0,ja:0}],
  /* jambes : au-dessus de lui dans la chute, projetées vers le bas par le freinage, puis elles pendent et traînent */
  [0,{F:[-100,-134,.1],P:[-44,-112,.1],kf:[0,0,0],kn:[0,0,0]}],[1,{F:[-96,-142,.3],P:[-50,-128,.3]}],[T.vire,{F:[-108,-118,.2],P:[-20,-126,.1]}],[T.ouvre,{F:[-66,-92,-.2],P:[60,-84,-.3]}],[T.ouvre+.18,{F:[-36,-26,-.9],P:[92,-12,-1]},'o'],[T.creux+.2,{F:[-62,-52,-.4],P:[74,-34,-.5]}],
  [B1+.2,{F:[-86,-34,-.8],P:[54,-20,-.9]},'o'],[B2-.1,{F:[-60,-56,-.3],P:[80,-44,-.4]}],[B2+.22,{F:[-82,-42,-.7],P:[62,-28,-.8]},'o'],[T.voit+.1,{F:[-68,-54,-.4],P:[78,-40,-.5]}],[T.arme+.2,{F:[-52,-68,-.2],P:[92,-60,-.3]}],[T.cri+.18,{F:[-98,-46,-.7],P:[52,-28,-.8]},'o'],[T.cri+.7,{F:[-80,-54,-.5],P:[70,-40,-.6]}],[T.garde,{F:[-69,-51,-.42],P:[77,-40,-.55]}],
  /* main lointaine */
  [0,{H:[-92,-290],hg:0,ho:.9,hs:-1}],[1,{H:[-112,-276],ho:1}],[T.vire,{H:[-70,-300],ho:1}],[T.ouvre,{H:[-150,-236],ho:1}],[T.ouvre+.16,{H:[-196,-150],ho:1},'o'],[T.creux+.14,{H:[-184,-196],ho:1}],[B1+.12,{H:[-150,-122],ho:.7},'o'],[B2-.06,{H:[-178,-178],ho:.9}],[B2+.14,{H:[-146,-112],ho:.6},'o'],[T.voit+.16,{H:[-142,-128],ho:.7}],[T.arme+.2,{H:[-108,-152],ho:.2}],[T.cri+.12,{H:[-198,-196],ho:1},'o'],[T.cri+.6,{H:[-190,-180],ho:1}],[T.finCri,{H:[-184,-168],ho:.9}],[T.garde,{H:[-133,-114],ho:.6}],
  /* main proche */
  [0,{N:[96,-322],ng:0,no:.9,ns:-1}],[1,{N:[116,-308],no:1}],[T.vire,{N:[66,-300],no:.8}],[T.ouvre,{N:[150,-250],no:1}],[T.ouvre+.16,{N:[192,-168],no:1},'o'],[T.creux+.14,{N:[182,-206],no:1}],[B1+.12,{N:[146,-112],no:.7},'o'],[B2-.06,{N:[172,-168],no:.9}],[B2+.14,{N:[140,-104],no:.6},'o'],[T.voit+.16,{N:[136,-112],no:.7}],[T.arme+.2,{N:[106,-142],no:.2}],[T.cri+.12,{N:[196,-206],no:1},'o'],[T.cri+.6,{N:[190,-190],no:1}],[T.finCri,{N:[180,-172],no:.9}],[T.garde,{N:[118,-99],no:.6}],
  /* ailes : claquées contre lui par le vent, puis grandes ouvertes ; deux vrais battements */
  [0,{wL:-.5,wR:-.5,pL:.72,pR:.72}],[1,{wL:-.72,wR:-.7,pL:.8,pR:.8}],[T.ouvre-.05,{wL:-.4,wR:-.4,pL:.75,pR:.75}],[T.ouvre+.08,{wL:-.3,wR:-.3,pL:-.02,pR:-.02},'o'],[T.creux,{wL:-.62,wR:-.6}],[B1-.12,{wL:-.72,wR:-.7}],[B1+.12,{wL:.52,wR:.5},'i'],[B2-.12,{wL:-.56,wR:-.54,pL:0,pR:0}],[B2+.12,{wL:.44,wR:.42},'i'],[T.voit,{wL:-.12,wR:-.12}],[T.voit+.24,{wL:.16,wR:.16}],[T.arme+.24,{wL:.46,wR:.46,pL:.34,pR:.34}],[T.cri+.12,{wL:-.5,wR:-.46,pL:-.02,pR:-.02},'o'],[T.cri+.36,{wL:-.3,wR:-.28}],[T.cri+.6,{wL:-.42,wR:-.4}],[T.cri+.86,{wL:-.24,wR:-.22}],[T.finCri,{wL:-.3,wR:-.3}],[T.garde,{wL:.17,wR:.17,pL:0,pR:0}],
  [0,{pl:.4,pr:-.4}],[T.ouvre+.12,{pl:-.1,pr:.14},'o'],[B1,{pl:.3,pr:-.28}],[B1+.2,{pl:.02,pr:0},'o'],[B2,{pl:.2,pr:-.2}],[T.voit,{pl:.05,pr:-.05}],[T.arme+.2,{pl:-.06,pr:.08}],[T.cri+.12,{pl:.36,pr:-.34},'o'],[T.finCri,{pl:.26,pr:-.24}],[T.garde,{pl:0,pr:0}],
  [0,{q:[60,-170,40,-250,60,-330]}],[1,{q:[64,-168,60,-246,90,-320]}],[T.ouvre,{q:[80,-140,120,-190,170,-240]}],[T.ouvre+.24,{q:[70,-20,86,50,70,120]},'o'],[B1,{q:[96,-70,160,-10,220,-50]}],[B1+.26,{q:[74,-16,106,46,130,96]},'o'],[B2,{q:[94,-60,156,4,212,-30]}],[B2+.26,{q:[80,-26,120,36,160,70]},'o'],[T.voit+.2,{q:[92,-60,154,8,208,-26]}],[T.arme+.2,{q:[86,-40,130,30,190,20]}],[T.cri+.22,{q:[110,-104,186,-110,236,-190]},'o'],[T.finCri,{q:[104,-84,176,-60,226,-120]}],[T.garde,{q:[90,-60,150,11,202,-20]}],
  /* feu : soufflé par la chute, il reprend avec les ailes */
  [0,{feu:.5,foy:.7,ca:.1,ra:0,rl:0,yeux:.3,clos:0,sou:1}],[T.ouvre,{feu:.6}],[T.ouvre+.2,{feu:1.5,foy:1.1,yeux:.7,ca:.4}],[T.pose,{feu:1.05,foy:.8,yeux:.2,ca:.1}],[T.voit+.12,{yeux:1,feu:1.2},'o'],[T.arme+.2,{feu:.75,foy:1.2,yeux:.8}],[T.cri+.1,{feu:1.75,foy:1.3,yeux:1,ca:.75,ra:.3},'o'],[T.finCri,{feu:1.5,ca:.5,ra:.15}],[T.garde,{feu:1,foy:.8,yeux:.15,ca:0,ra:0}]]);
 const CAM=piste([[0,{z:1.14,x:590,y:240}],[T.tombe,{z:1.14,x:594,y:240}],[T.ouvre,{z:1.12,x:590,y:290}],[T.creux,{z:1.14,x:580,y:300}],[T.pose-.2,{z:1.07,x:500,y:278}],[T.voit+.2,{z:1.05,x:500,y:272}],[T.arme+.2,{z:1.08,x:530,y:270}],[T.cri+.14,{z:1.01,x:484,y:270}],[T.finCri,{z:1.04,x:496,y:270}],[T.fin,{z:1,x:480,y:270}]]),SEC=[[T.ouvre+.03,13,.4],[T.creux,8,.3],[T.pose,5,.25],[T.cri+.04,10,.9]];
 const orig=t=>{const p=CORPS(t),b=reduce?0:sin(t*2)*6*ez((t-T.finCri)/.6);return[X0+p.rx*S,Y0+p.ry*S+b]};
 function pose(t){const p=CORPS(t);p.t=t;p.brise=0;p.dosM=1;p.bas=1e9;p.bl=Q.bl;if(t>T.cri&&t<T.finCri){const k=ez((t-T.cri)/.1)*(1-ez((t-T.finCri+.2)/.2)),w=reduce?0:sin(t*47)*1.6*k;p.te+=w*.012;p.H[0]+=w;p.N[1]+=w*1.4;p.ja+=w}return p}
 /* le Veilleur : la réception du jeu, décalée, puis le souffle du cri */
 function heros(c,t){const h={x:QH[0],y:QH[1],rot:0},o={k:0,dx:0,dy:0,rot:0,rot2:0,sx:1,sy:1,breath:true,body:{dy:44,s:.8},aura:0,glow:.35+.5*ez((t-T.voit+.1)/.2)*(1-ez((t-T.finCri)/.5)),lanternCol:LB.watcherLanternCol(Q.pl,false)};RET.entree(h,o,t-RECU);
  const k=ez((t-T.cri-.08)/.16)*(1-ez((t-T.finCri+.05)/.55));if(k>0){const a=o.anim;h.x-=9*k;a.lean=.2*k;a.cape=(a.cape||0)+(1.2+.1*sin(t*19))*k;a.capeUp=(a.capeUp||0)+(.4+.05*sin(t*23))*k;a.vent=(a.vent||1)+3.4*k;a.q=(a.q||0)-.1*k;a.iy-=.05*k;a.lampe=(a.lampe||0)+(-.34+.08*sin(t*15))*k;a.tete=(a.tete||0)+.1*k}
  if(h.y>-90){const v=1-ez((QH[1]-h.y)/220);if(v>.02){c.fillStyle='rgba(6,3,14,'+.4*v+')';c.beginPath();c.ellipse(h.x,QH[1]+46,26*v,4,0,0,TAU);c.fill()}LB.drawWatcher(c,h.x,h.y,'idle',t,o)}
  const s=t-T.pose;if(s>0&&s<1)RET.poussEntree(t-RECU)}
 /* le tablier du pont pleut avant lui et avec lui : chaque pierre tourne, tombe dans la lave et la fait sauter */
 /* un morceau de tablier : bloc taillé, cassé d'un côté, dessus éclairé par la lune, dessous par la lave */
 const dalleT=(c,x,y,r,a,k)=>{const q=k3rnd(k+500),e=.55+.3*q(),j=()=>1+(q()-.5)*.35,P=[[-r*1.15,-r*e*j()],[r*.7*j(),-r*e],[r*1.2*j(),-r*e*.2],[r*.85,r*e*j()],[-r*.3,r*e*1.15],[-r*1.1*j(),r*e*.7]];c.save();c.translate(x,y);c.rotate(a);k3poly(c,P,'#5a3950');k3poly(c,[P[0],P[1],P[2],[r*.45,-r*e*.3],[-r*.8,-r*e*.35]],cos(a)>0?'#a87b8c':'#3a2440');k3poly(c,[P[3],P[4],P[5],[-r*.75,r*e*.35],[r*.5,r*e*.45]],cos(a)>0?'#a5502f':'#7a5068');c.strokeStyle='#2a1630';c.lineWidth=1.3;c.beginPath();c.moveTo(-r*.2,-r*e*.32);c.lineTo(-r*.05,r*e*.1);c.lineTo(-r*.3,r*e*.42);c.stroke();c.restore()};
 const PI2=(()=>{const q=k3rnd(19);return Array.from({length:13},(_,i)=>({t:T.pierres+i*.085+q()*.05,x:[560,700,640,820,600,760,690,540,790,650,850,610,730][i]+q()*20,r:7+q()*13,a:q()*6,w:(q()-.5)*9,k:i}))})();
 const chute=(o,t)=>{const u=t-o.t;return-40+90*u+760*u*u},DUREE=(()=>{let u=0;while(-40+90*u+760*u*u<L)u+=.005;return u})();
 function pierres(c,t){for(const o of PI2){const u=t-o.t;if(u<0||u>=DUREE)continue;const y=chute(o,t),r=o.r;for(let j=1;j<4;j++){c.globalAlpha=.2/j;c.fillStyle='#c9a2a0';FXN.fuseau(c,o.x-r*.4+j*r*.2,y-r*1.4,o.x-r*.4+j*r*.2,y-r*(3+j*1.6),r*.16,'#8c6679')}c.globalAlpha=1;dalleT(c,o.x,y,r,o.a+o.w*u,o.k)}}
 const plouf=(c,t)=>{PI2.forEach((o,i)=>{const u=t-o.t-DUREE;if(u<=0||u>1.4)return;gerbeL(c,o.x,L+7,u/.5,o.r*1.5,o.r*3.2,20+i,t);rides(c,o.x,u,.18+o.r*.012);gouttes(c,o.x,L-4,u,5,170+o.r*7,300+i)})};
 /* le souffle du cri : cendres et étincelles qui partent de la gueule vers le bloc */
 function souffle(c,g,t){const a=t-T.cri;if(a<0||t>T.finCri+.5||reduce)return;const q=k3rnd(43);for(let i=0;i<46;i++){const t0=q()*1.1,w=q(),e=q(),z=q(),u=(a-t0)/(.5+.35*w);if(u<=0||u>=1)continue;const an=PI+(e-.42)*1.15,d=u*(340+280*w),x=g[0]+cos(an)*d,y=g[1]-sin(an)*d*.55+u*u*(40+60*e),l=(18+34*w)*(1-u),dx=cos(an),dy=-sin(an)*.55+.2;c.globalAlpha=(1-u)*.9*Math.min(1,u*6);c.fillStyle=i%3?'rgba(206,140,130,.55)':z>.4?'#ff9a35':'#ffd98a';c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));c.beginPath();c.moveTo(-l,0);c.quadraticCurveTo(0,-1.8-(i%3?1.4:0),l*.4,0);c.quadraticCurveTo(0,1.8+(i%3?1.4:0),-l,0);c.fill();c.restore()}c.globalAlpha=1}
 function scene(c,t){const p=pose(t),O=orig(t);Q.bx=QB[0];Q.by=QB[1];Q.hx=QH[0];Q.hy=QH[1];const Wd=q=>[O[0]+q[0]*S,O[1]+q[1]*S];
  c.save();cadre(c,t,CAM,SEC);fdRec();FDN.back();
  /* sa lueur sur la lave : il la voit venir, elle le voit venir */
  {const k=cl((p.ry+500)/560)*(1-ez((t-T.voit)/.6));if(k>0)colGlow(c,O[0],L,240,'255,150,70',.32*k)}
  pierres(c,t);
  /* l'air le brûle dans la chute : filets de feu et de cendre arrachés vers le haut */
  if(t>T.tombe&&t<T.creux){const v=ez((t-T.tombe)/.2)*(1-ez((t-T.ouvre-.02)/.18)),q=k3rnd(88);for(let i=0;i<16;i++){const x=O[0]-120+q()*230,l=(70+130*q())*v,o=(t*(3+q()*2)+q())%1,y=O[1]-250*S-60-o*170;if(l>8)FXN.fuseau(c,x,y,x+4,y-l,(2.6+2*q())*(1-o),i%3?'#ff9a35':'#ffe0a0')}}
  p.dos=ailes(CORPS,t,{x:46,y:-262,k:1.1});c.save();c.translate(O[0],O[1]);c.scale(S,S);const g=COLOSSE.vif(c,p);c.restore();
  const co=Wd(g.coeur),gu=Wd(g.gueule);
  FDN.dessus();
  plouf(c,t);
  /* ses ailes claquent au ras de la lave : elle se creuse, se dresse de part et d'autre, et chaque battement la fouette encore */
  {const u=t-T.ouvre-.05;if(u>0){gerbeL(c,O[0],L+7,u/.95,215,130,31,t,.85);gerbeL(c,O[0],L+11,(u-.09)/.95,255,66,32,t,.7);gouttes(c,O[0]-150,L-24,u,14,400,331);gouttes(c,O[0]+150,L-24,u,14,400,332);rides(c,O[0],u,1.25)}
   T.bat.forEach((b,i)=>{const v=t-b-.1;if(v<=0)return;gerbeL(c,O[0],L+8,v/.62,190-i*20,58-i*22,34+i,t,.7);rides(c,O[0],v,1.1-i*.2);gouttes(c,O[0],L-8,v,9-i*3,280-i*50,340+i)})}
  if(t>T.creux&&t<T.arme)[0,1,2].forEach(i=>fumee(c,co[0]-34+i*30,co[1]-20-i%2*24,t-T.creux-i*.14,4,250+i));
  heros(c,t);
  if(t>T.cri&&t<T.finCri+.2){const m=ez((t-T.cri)/.1)*(1-ez((t-T.finCri)/.2));colGlow(c,gu[0],gu[1],150*m,'255,150,60',.45*m);rides(c,O[0],(t-T.cri)%.62+.1,.9*m)}
  souffle(c,gu,t);drawPfx();c.restore();c.drawImage(pVig(),0,0,W,H);
  if(t<T.noir){c.fillStyle='rgba(0,0,0,'+(1-ez(t/T.noir))+')';c.fillRect(-130,0,1220,540)}
  const reste=T.fin-t;LB.scene.plan(c,[1,480,270,0],reste/LB.SCENE_T.efface);LB.scene.nom(c,t-T.cri,LORE[2].eye,CHAPTER.boss(),CHAPTER.color,reste)}
 return{render(c,t){c.setTransform(dpr,0,0,dpr,0,0);c.save();scene(c,Math.min(t,T.fin));c.restore()},duree:T.fin,CORPS}})();
