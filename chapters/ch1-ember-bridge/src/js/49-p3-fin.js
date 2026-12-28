/* ===== fin de la phase III (planche docs/planches/c1-colosse-fin.html) : la foudre décroche sa masse, il tombe à genoux, le Veilleur tranche les deux ailes et frappe au cœur, le feu déborde puis s'éteint, il s'écroule,
   reprend sa masse et la laisse, la pierre monte. Tout est une fonction du temps t (s) ; instants : FIN (40-p3-logic.js) ; poses : CORPS. Outils communs : 27-fins-kit.js. ===== */
const FINV=(()=>{
const CORPS=(()=>{const T=FIN,[S1,S2,S3,S4,S5]=T.sursaut,debF=[-56,-35.5,0],debP=[66,-25,0];
 return piste([
  /* ---- bassin et tronc ---- */
  [T.debut,{hx:0,hy:34,b:.07,v:.12,a:.15,te:.55,ja:16,el:1}],
  [T.debut+.16,{hx:6,hy:22,b:.1,v:.16,a:.22,te:.72,ja:18},'o'],
  [T.pas+.16,{hx:26,hy:30,b:.1,v:.1,a:.06,te:.3}],
  [2.72,{hx:20,hy:20,b:-.02,v:-.06,a:-.12,te:-.05,ja:10}],
  [T.genou,{hx:4,hy:60,b:-.1,v:-.06,a:-.02,te:.2},'i'],
  [T.genou+.13,{hy:66,b:-.13,v:-.16,a:-.22,te:-.22,ja:14},'o'],
  [3.62,{hx:2,hy:58,b:-.04,v:-.02,a:-.02,te:.16,ja:7}],
  [T.saut[1],{hy:58,a:-.02,te:.05}],[T.saut[1]+.1,{hy:65,a:-.12,te:-.06},'o'],
  [T.coupe[0]-.03,{hx:0,hy:59,b:-.05,v:-.06,a:-.1,te:-.1,ja:10}],
  [T.coupe[0]+.12,{hx:12,hy:55,b:.04,v:.12,a:.2,te:.42,ja:17},'o'],
  [4.74,{hx:4,hy:60,b:-.03,v:.02,a:.04,te:.22,ja:12}],
  [T.coupe[1],{hx:-2,hy:54,b:.02,v:.08,a:.12,te:.44,ja:9}],
  [T.coupe[1]+.13,{hx:-14,hy:63,b:-.1,v:-.16,a:-.2,te:-.22,ja:17},'o'],
  [T.epaule+.1,{hx:-6,hy:66,a:-.1,te:-.12,ja:10}],
  [T.elan-.02,{hx:0,hy:62,b:-.02,v:0,a:0,te:.1}],
  [5.86,{hx:4,hy:57,b:.02,v:.1,a:.12,te:.6,ja:8}],
  [T.coup-.02,{hx:4,hy:58,b:.02,v:.08,a:.1,te:.56}],
  [T.coup+.08,{hx:22,hy:66,b:.15,v:.1,a:.2,te:.2,ja:18},'o'],
  [T.coup+.2,{hx:20,hy:66,b:.12,v:.09,a:.17,te:.16}],
  [S1+.06,{hx:16,hy:58,b:.04,v:.06,a:.02,te:.5,ja:12},'o'],
  [S2+.06,{hx:18,hy:50,b:.15,v:.1,a:.2,te:.3,ja:17},'o'],
  [S3+.06,{hx:10,hy:50,b:.02,v:.1,a:.1,te:.62},'o'],
  [S4+.05,{hx:18,hy:42,b:.18,v:.1,a:.2,te:.5,ja:18},'o'],
  [S5+.06,{hx:16,hy:36,b:.24,v:.1,a:.2,te:.8,ja:20},'o'],
  [T.vide-.04,{hx:16,hy:36,b:.24,v:.1,a:.2,te:.82,ja:20}],
  [T.vide+.12,{hx:14,hy:42,b:.06,v:.08,a:.08,te:.3,ja:6}],
  [T.plie,{hx:2,hy:62,b:-.12,v:-.12,a:-.12,te:-.16,ja:3},'i'],
  [T.main,{hx:-16,hy:60,b:-.38,v:-.26,a:-.22,te:-.2,ja:9,el:.96},'i'],
  [T.main+.1,{hx:-18,hy:64,b:-.42,v:-.3,a:-.26,te:-.3},'o'],
  [T.cede-.04,{hx:-20,hy:61,b:-.44,v:-.3,a:-.24,te:-.08,ja:6,el:.94}],
  [T.choc,{hx:-30,hy:72,b:-.74,v:-.38,a:-.36,te:.42,ja:4,el:.74},'i'],
  [T.choc+.09,{hy:78,a:-.4},'o'],
  [T.tete,{te:.74,hy:73,a:-.37,ja:2},'i'],
  [T.tete+.1,{te:.6,ja:7},'o'],[T.tete+.24,{te:.76,ja:2},'i'],
  [T.queue,{hy:74,b:-.72,te:.76}],
  [9.3,{hy:71,a:-.32,v:-.36,te:.74,ja:4}],[T.pousse-.04,{hx:-30,hy:74,b:-.74,v:-.38,a:-.38,te:.76,ja:2}],
  [T.pousse+.3,{hx:-26,hy:68,b:-.6,v:-.34,a:-.28,te:.44,ja:8,el:.82}],
  [T.prend,{hx:-22,hy:64,b:-.5,v:-.3,a:-.26,te:.26,ja:6,el:.86}],
  [T.prend+.3,{hx:-16,hy:62,b:-.42,v:-.27,a:-.2,te:.18,ja:11}],
  [T.ouvre,{hx:-16,hy:64,b:-.44,v:-.28,a:-.24,te:.12,ja:3,el:.9}],
  [T.pied-.18,{hx:-10,hy:50,b:-.26,v:-.2,a:-.16,te:.08,ja:7}],
  [T.pied+.06,{hx:-4,hy:60,b:-.16,v:-.14,a:-.12,te:.04,ja:5}],
  [T.dresse,{hx:0,hy:57,b:-.03,v:-.04,a:-.02,te:.16,ja:2,el:1}],
  [T.salut,{hx:-4,hy:61,b:-.08,v:-.1,a:-.12,te:-.3,ja:0}],[T.salut+.28,{hx:-4,hy:61,b:-.08,v:-.1,a:-.12,te:-.32}],
  [T.regard,{hx:0,hy:58,b:-.037,v:-.065,a:-.068,te:.85}],
  /* ---- pieds, genoux : posés, ils ne glissent pas ---- */
  [T.debut,{F:debF,P:debP,kf:[0,0,0],kn:[50,-33,0]}],
  [T.pas-.16,{P:debP}],[T.pas,{P:[94,-46,-.3]}],[T.pas+.14,{P:[112,-25,0]},'i'],
  [2.84,{P:[112,-25,0]}],[T.genou,{P:[92,-44,-1.02],kn:[50,-33,1]},'i'],
  [2.8,{F:debF}],[2.98,{F:[-76,-46,-.12]}],[T.genou-.04,{F:[-88,-35.5,0]},'i'],
  [S4,{F:[-88,-35.5,0]}],
  [T.vide+.1,{F:[-88,-35.5,0],kf:[-62,-34,0]}],[T.plie+.06,{F:[-36,-38,-1.02],kf:[-72,-32,1]},'i'],
  [T.pied-.4,{F:[-36,-38,-1.02],kf:[-72,-32,1]}],[T.pied-.2,{F:[-64,-52,-.5],kf:[-88,-70,.3]}],[T.pied,{F:[-88,-35.5,0],kf:[-92,-80,0]},'i'],
  /* ---- main lointaine ---- */
  [T.debut,{H:[-100,-176],hg:0,ho:.6}],[T.debut+.16,{H:[-112,-238],ho:1},'o'],[T.lache-.04,{H:[-124,-196],ho:.9}],[T.lache+.06,{hg:0,ho:1}],
  [T.lache+.2,{H:[-178,-196],ho:.95},'o'],[2.8,{H:[-150,-110],ho:.5}],[T.genou+.02,{H:[-138,-34],ho:.6}],[T.genou+.14,{H:[-134,-26],ho:.4},'o'],
  [3.6,{H:[-120,-54],ho:.4}],[T.saut[1],{H:[-126,-52]}],[T.coupe[0]-.04,{H:[-142,-40],ho:.5}],[T.coupe[0]+.14,{H:[-176,-96],ho:1},'o'],
  [4.7,{H:[-168,-64],ho:.95}],[4.84,{H:[-176,-150],ho:1}],[4.98,{H:[-104,-256],ho:1}],[T.coupe[1]+.12,{H:[-70,-262],ho:.9},'o'],[T.epaule+.12,{H:[-160,-150],ho:.8}],
  [T.elan,{H:[-150,-120],ho:.7}],[5.84,{H:[-134,-256],ho:1}],[T.coup-.02,{H:[-124,-262],ho:1}],[T.coup+.12,{H:[-184,-170],ho:1},'o'],
  [S1+.06,{H:[-150,-110],ho:.9},'o'],[S2+.06,{H:[-190,-170],ho:1},'o'],[S4+.05,{H:[-184,-216],ho:1},'o'],[S5+.06,{H:[-166,-256],ho:1},'o'],[T.vide-.04,{H:[-164,-258],ho:1}],
  [T.vide+.18,{H:[-172,-176],ho:.5}],[T.plie,{H:[-150,-84],ho:.35}],[T.debut,{hs:-1}],[T.main-.14,{hs:-1}],[T.main-.12,{H:[-216,-62],ho:.9}],[T.main,{H:[-222,-14],ho:.9},'i'],[T.main+.1,{hs:1}],
  [T.cede-.04,{H:[-222,-14]}],[T.choc,{H:[-234,-12],ho:.7},'i'],[T.choc+.6,{H:[-234,-12],ho:.55}],[T.pousse,{H:[-234,-12],ho:.4}],
  [T.pousse+.16,{H:[-222,-30],ho:.9}],[T.prend-.06,{H:[-190,-21],hg:0,ho:.8}],[T.prend+.04,{H:[-188,-21],hg:1,ho:.2}],
  [T.prend+.32,{H:[-184,-34]}],[T.ouvre-.06,{H:[-188,-21],hg:1}],[T.ouvre+.08,{hg:0,ho:.9,H:[-188,-22]}],[T.pied-.36,{hs:1}],[T.debut,{ht:0}],[T.pied-.3,{ht:0}],[T.pied+.1,{ht:1}],[T.pied-.24,{H:[-206,-56],ho:.6}],[T.pied-.08,{hs:-1}],[T.pied+.1,{H:[-134,-84],ho:.35}],
  [T.dresse+.1,{H:[-124,-72],ho:.4}],[T.salut,{H:[-122,-58],ho:.5}],[T.regard,{H:[-116,-50],ho:.75}],
  /* ---- main proche ---- */
  [T.debut,{N:[-46,-182],ng:0,no:.6}],[T.debut+.16,{N:[78,-262],no:1},'o'],[T.lache-.04,{N:[92,-206],no:.9}],[T.lache+.06,{ng:0,no:1}],
  [T.lache+.22,{N:[150,-236],no:1},'o'],[2.84,{N:[150,-120],no:.6}],[T.genou+.02,{N:[128,-70],no:.5}],[T.genou+.16,{N:[118,-34],no:.6},'o'],
  [3.6,{N:[96,-44],no:.35}],[T.saut[1]+.06,{N:[92,-42]}],[4.22,{N:[24,-150],no:.95}],[T.coupe[0],{N:[-26,-164],no:1}],[T.coupe[0]+.16,{N:[156,-186],no:1},'o'],
  [4.76,{N:[126,-80],no:.6}],[T.coupe[1],{N:[118,-70],no:.6}],[T.coupe[1]+.14,{N:[150,-110],no:1},'o'],[T.epaule+.16,{N:[128,-52],no:.6}],
  [5.84,{N:[132,-70],no:.7}],[T.coup-.02,{N:[132,-74]}],[T.coup+.12,{N:[184,-164],no:1},'o'],
  [S1+.06,{N:[128,-90],no:.9},'o'],[S2+.06,{N:[178,-150],no:1},'o'],[S4+.05,{N:[196,-190],no:1},'o'],[S5+.06,{N:[196,-240],no:1},'o'],[T.vide-.04,{N:[195,-243],no:1}],
  [T.vide+.2,{N:[170,-150],no:.5}],[T.plie+.04,{N:[112,-70],no:.3}],[T.main,{N:[74,-60],no:.5}],[T.cede,{N:[70,-100],no:.7}],
  [T.claque-.12,{N:[0,-60],no:1}],[T.claque,{N:[-22,-4],no:.9},'i'],[T.pousse+.3,{N:[-22,-4],no:.8}],[T.ouvre+.1,{N:[-22,-4],no:.8}],
  [T.pied-.16,{N:[14,-34],no:.5}],[T.pied+.1,{N:[46,-60],no:.35}],[T.dresse,{N:[60,-62]}],[T.salut,{N:[52,-56],no:.35}],[T.regard,{N:[57,-61],no:.45}],
  /* ---- épaulières ---- */
  [T.debut,{pl:.1,pr:-.1}],[T.lache+.2,{pl:.3,pr:-.34},'o'],[T.genou,{pl:0,pr:0}],[T.genou+.12,{pl:-.12,pr:.14},'o'],[3.6,{pl:0,pr:0}],
  [T.coupe[0]+.13,{pl:.24,pr:-.26},'o'],[4.7,{pl:.1,pr:0}],[4.98,{pl:.5,pr:0}],[T.coupe[1]+.13,{pl:.4,pr:.2},'o'],[T.epaule+.08,{pl:.1,pr:.22},'o'],[T.elan,{pl:.05,pr:.02}],
  [5.84,{pl:.42,pr:0}],[T.coup+.1,{pl:.25,pr:-.3},'o'],[S1+.06,{pl:0,pr:0},'o'],[S2+.06,{pl:.26,pr:-.24},'o'],[S5+.06,{pl:.42,pr:-.44},'o'],[T.vide,{pl:.42,pr:-.44}],[T.plie,{pl:-.04,pr:.06}],
  [T.main,{pl:.12,pr:.1}],[T.main+.1,{pl:.26,pr:.02},'o'],[T.choc,{pl:.1,pr:.06},'i'],[T.claque+.06,{pl:.2,pr:.18},'o'],[T.pousse,{pl:.08,pr:.08}],[T.prend+.2,{pl:.14,pr:0}],[T.dresse,{pl:0,pr:0}],
  /* ---- queue : racine au bassin, elle suit en retard et tombe la dernière ---- */
  [T.debut,{q:[130,-56,120,18,196,-30]}],[2.1,{q:[150,-130,230,-120,250,-230]},'o'],[2.7,{q:[150,-60,140,10,214,-60]}],[T.genou+.1,{q:[130,-50,130,14,232,-16]}],
  [T.coupe[0]+.2,{q:[140,-90,190,-50,250,-130]},'o'],[4.8,{q:[136,-54,134,14,226,-24]}],[T.coupe[1]+.2,{q:[140,-80,200,-30,244,-96]},'o'],[5.6,{q:[132,-50,132,14,228,-14]}],
  [T.coup+.16,{q:[150,-120,220,-130,262,-226]},'o'],[S5,{q:[150,-140,232,-150,240,-262]}],[T.vide,{q:[150,-140,232,-146,244,-256]}],[T.plie+.1,{q:[140,-90,190,-60,250,-140]}],
  [T.main+.1,{q:[120,-130,190,-170,250,-120]}],[T.choc,{q:[110,-170,170,-220,240,-226]}],[T.queue-.12,{q:[116,-120,190,-130,262,-110]}],[T.queue,{q:[118,-40,170,2,262,-8]},'i'],[T.queue+.12,{q:[118,-50,172,-12,262,-26]},'o'],[T.queue+.26,{q:[118,-38,170,4,264,-7]},'i'],
  [T.pousse,{q:[118,-38,170,4,264,-7]}],[T.prend+.3,{q:[124,-48,160,6,256,-10]}],[T.dresse,{q:[128,-46,140,14,238,-12]}],[T.regard,{q:[130,-42,138,16,236,-10]}],
  /* ---- feu : il déborde, se vide d'un coup, reprend un instant quand il serre sa masse, puis ne reste qu'au cœur ---- */
  [T.debut,{feu:1.1,foy:1,ca:1,ra:1,rl:.6,yeux:1,clos:0,froid:0,sou:1}],[T.genou,{feu:.9,ca:.8,ra:.6,rl:.2,yeux:.7}],[T.coup,{feu:.85,foy:1,ca:.75,ra:.5,rl:0,yeux:.8}],[T.coup+.1,{feu:.3,ca:1,ra:1,yeux:1}],
  [S1,{feu:.9,rl:.2}],[S5,{feu:1.55,foy:1,ca:1,ra:1,rl:1,yeux:1}],[T.vide-.02,{froid:0,feu:1.6,foy:1,ca:1,ra:1,rl:1,yeux:1}],[T.vide+.2,{feu:.3,ca:.6,ra:.2,rl:.15,yeux:.3,froid:.12},'o'],
  [T.choc,{clos:0,feu:.26,foy:.6,ca:.5,ra:.08,rl:.05,yeux:.2}],[T.tete+.1,{feu:.07,yeux:0,clos:.2},'o'],[9.0,{feu:0,foy:.42,ca:.3,ra:0,rl:0,clos:1,froid:.3}],[T.pousse,{yeux:0,clos:1,foy:.42}],
  [T.pousse+.26,{yeux:.45,clos:0,foy:.6,feu:.05}],[T.prend+.3,{feu:.36,yeux:.7,ca:.5,foy:.8}],[T.ouvre,{feu:.3,yeux:.45}],[T.ouvre+.45,{feu:0,yeux:.3,ca:.24,foy:.62}],
  [T.dresse,{yeux:.42,froid:.34,foy:.6}],[T.salut,{yeux:.1,clos:.8,ca:.14}],[T.salut+.28,{yeux:.1,clos:.8}],[T.regard-.1,{yeux:.6,clos:0,ca:.08,foy:.6,froid:.4}],[T.pierre[1]-.1,{yeux:.6}],[T.pierre[1],{ca:.05,yeux:0}],[T.braise,{foy:.6,sou:1}],[T.braise+.4,{foy:0,sou:0}]])})();
 const T=FIN,[S1,,,,S5]=T.sursaut,ez=k3ez,cl=k3cl,lerp=k3l,bosse=k3bump,choc=COLFX.choc,TAU=K3TAU,PI=Math.PI,BX3=BX+C3X,CS=C3,D=DECK,FAN=[68,376+DY3],{X,jaillit:gerbe}=DEF,sin=Math.sin,cos=Math.cos;
 const Wd=q=>[BX3+q[0]*CS,D+q[1]*CS],pose=t=>{const p=CORPS(t);p.t=t;p.enclume=true;p.bl=R.bl;p.nDev=t>T.claque-.2&&t<T.pied-.1;return p},os=t=>COLOSSE.os(CORPS(t)),memo={};
 const fixe=(n,t)=>memo[n]||(memo[n]=os(t)),ombre=(c,x,rx,a,ry)=>{if(a<=.01||rx<2)return;c.fillStyle='rgba(3,2,10,'+a+')';c.beginPath();c.ellipse(x,D+4,rx,ry||Math.max(4,rx*.12),0,0,TAU);c.fill()};
 const PIER=['#8d90bc','#5d6092','#3c3a68','#d5dcf6'],OR=[[1,'#c9731c'],[.7,'#ffb84a'],[.42,'#ffe58a'],[.18,'#fffbea']];

 /* ---- cadrage : lent, jamais plus serré que la scène ne le demande ; toujours dans l'image ---- */
 const S=[[T.foudre+.06,20,.55],[T.masse,8,.25],[T.genou,12,.3],[T.coupe[0],7,.2],[T.coupe[1],7,.2],[T.coup,15,.35],...T.sursaut.map((a,i)=>[a,5+i*2,.2]),[T.main,9,.25],[T.choc,22,.55],[T.tete,9,.25],[T.queue,6,.22],[T.ouvre+.16,4,.2],[T.pied,5,.22]],CAM=piste([[0,{z:1,x:480,y:270}],[3.3,{z:1,x:480,y:270}],[4.3,{z:1.13,x:600,y:242}],[4.72,{z:1.08,x:612,y:240}],[4.95,{z:1.03,x:560,y:252}],[5.3,{z:1.03,x:560,y:252}],[5.5,{z:1.06,x:610,y:248}],[5.92,{z:1.07,x:616,y:253}],[6.12,{z:1.24,x:640,y:230}],[6.36,{z:1.34,x:642,y:232}],[7.3,{z:1.1,x:560,y:256}],[7.9,{z:1.06,x:540,y:270}],[8.52,{z:1.1,x:540,y:290}],[9.5,{z:1.2,x:560,y:310}],[10.6,{z:1.2,x:545,y:306}],[11.3,{z:1.02,x:480,y:270}],[11.9,{z:1,x:480,y:270}],[12.4,{z:1,x:480,y:270}],[13.7,{z:1.06,x:486,y:258}],[14.6,{z:1.03,x:480,y:262}],[16,{z:1,x:480,y:270}]]);
 /* ---- ailes : attachées à la poitrine, elles traînent derrière chaque mouvement ; tranchées, elles planent, se couchent et restent au sol ---- */
 /* l'aile ne cède qu'une fois la lame passée (CEDE s après le coup) ; elle part exactement de la pose qu'elle avait */
 const CEDE=.12,AT=[T.coupe[0]+CEDE,T.coupe[1]+CEDE],retard=t=>{const a=CORPS(t),b=CORPS(t-.09);return Math.max(-.16,Math.min(.16,(a.b+a.v+a.a)-(b.b+b.v+b.a)))};
 /* avant sa coupe, chaque aile se dresse et s'ouvre en grand : on la voit entière quand la lame la traverse */
 const hautA=(t,sd)=>choc(t,T.foudre,.8,.1)*.5+(sd<0?bosse(t,4.0,AT[0]+.3,.2)*.75:bosse(t,3.7,4.3,.2)*.2+bosse(t,4.56,AT[1]+.3,.24)*1.3),rotA=(t,sd)=>.14+sin(t*1.9)*.05+(sd>0?.5:.62)-hautA(t,sd)*.7-retard(t)*sd*.9,
  ailP=(t,sd)=>{const d=retard(t),h=hautA(t,sd);return{l1:.05*sin(t*1.9-.7)+.1-d*sd*1.4-h*.3,l2:.08*sin(t*1.9-1.5)+.18-d*sd*2.4-h*.45,pli:.42-Math.min(1,h)*.36,creux:.18,t}};
 function ailes(t){return(c,M)=>{[1,-1].forEach(sd=>{if(t>=AT[sd<0?0:1])return;const A=M.A;c.save();c.transform(A[0],A[1],A[2],A[3],A[4],A[5]);c.translate(sd*34,-238);c.scale(sd,1);c.rotate(rotA(t,sd));const k=sd>0?.66:.68;c.scale(k,k*.9);
   COLOSSE.aileV(c,sd<0,true,ailP(t,sd));c.restore()})}}
 function aileSol(c,t,sd){const T0=AT[sd<0?0:1],v=t-T0;if(v<0)return;const o=fixe('a'+sd,T0),r=Wd(o.A(sd*34,-238)),a0=o.ang,du=1.05,u=cl(v/du),e=Math.pow(u,1.7),x1=sd<0?BX3-104:BX3+128,y1=D-(sd<0?16:12),cen=ez((t-T.pierre[0]-.1)/1.5);if(cen>=1)return;
  const saut=11*sin(PI*cl((t-T.choc)/.3)),pl=(1-u)*sin(v*8.5+(sd>0?1:0));c.save();c.globalAlpha*=1-cen;c.translate(lerp(r[0],x1,ez(u*.95+.05*u))+pl*20*ez(u/.3),lerp(r[1],y1,e)-46*sin(u*PI)*(1-u*.4)-saut);c.scale(sd,1);
  c.rotate(lerp(a0*sd+rotA(T0,sd),sd<0?.12:.2,ez(u))+pl*.24*ez(u/.3));const k=(sd>0?.66:.68)*CS*lerp(1,.94,u);c.scale(k,k*lerp(.9,.34,e)*(1-cen*.5));COLOSSE.aileV(c,sd<0,true,(()=>{const a=ailP(T0,sd),k=ez(u/.55),z={l1:.1-pl*.35+saut*.01,l2:.18+pl*.5-.2*u,pli:.42-.1*u,creux:.24+.1*(1-u)};for(const n in z)z[n]=lerp(a[n],z[n],k);z.t=Math.min(t,T0+2);return z})());c.restore();
  if(cen>0){const q=k3rnd(300+sd);for(let i=0;i<34;i++){const f=cl(cen*1.7-q()*.7),xx=x1+sd*(q()*170-14),h=q(),w=q();if(f<=0||f>=1)continue;c.fillStyle=i%4?'rgba(96,84,120,'+(1-f)*.85+')':'rgba(255,164,84,'+(1-f)+')';const px=xx+f*(50+90*w),py=y1-h*22-f*f*120*(.4+w),z=2.6+2*w;c.beginPath();c.ellipse(px,py,z,z*.55,f*8+i,0,TAU);c.fill()}}}

 /* ---- la masse : lâchée, elle tourne, frappe les dalles, rebondit et reste ; il la reprend un instant, puis la laisse ---- */
 const HX=440,HY=D-18,HA=PI+.08;
 function masse(c,t,dev){if(t<T.lache)return;const u=cl((t-T.lache)/(T.masse-T.lache));if((u>.26&&u<1)!==!!dev)return;const v=t-T.masse;let x,y,a,k=CS*lerp(1,.82,ez(u));
  if(u<1){/* elle part de son dos, là où elle était rangée, bascule par-dessus sa tête et retombe devant lui */const o=fixe('m',T.lache),a0=o.ang-62*PI/180,q=o.A(94,-256),d0=Wd([q[0]+50*cos(a0),q[1]+50*sin(a0)]);x=lerp(d0[0],HX+16,u);y=lerp(d0[1],HY,u*u)-4*132*u*(1-u);a=lerp(a0,HA+.02-TAU,u*(1.5-.5*u))}else{const b=v<.3?26*sin(v/.3*PI):v<.46?6*sin((v-.3)/.16*PI):0;x=HX+16-16*ez(v/.46);y=HY-b;a=HA+(v<.3?.13*sin(v/.3*PI):0)}
  const pr=ez((t-T.prend-.02)/.3)*(1-Math.pow(cl((t-T.ouvre)/.16),2)),tr=pr*.012*sin(t*41);a-=pr*.1+tr;y-=pr*3;y-=9*sin(PI*cl((t-T.choc)/.26));
  ombre(c,x+60,(u>=1?96:40+50*u),.5*Math.min(1,u));c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);COLOSSE.marteauSeul(c);c.restore()}

 /* ---- le Veilleur ---- */
 const VP=(()=>{const kn=fixe('k',T.saut[1]),kn2=fixe('k2',T.coupe[0]+.08),ep=fixe('e',T.epaule),ep2=fixe('e2',T.elan),co=fixe('c',T.coup),k=q=>Wd([q[0]-4,q[1]-24]),s=q=>Wd([q.near[0]+2,q.near[1]-40]),h=q=>{const w=Wd(q.coeur);return[w[0]-78,w[1]+66]};return{gen:t=>k(os(t).genF),gen0:k(kn.genF),gen1:k(kn2.genF),ep:t=>s(os(t)),ep0:s(ep),ep1:s(ep2),co:t=>h(os(t)),co0:h(co)}})();
 
 const GEST=piste([[0,{hx:28,hy:-126,sa:-1.6,ro:0,le:0,gl:1,ca:.2,cu:0,ve:1}],[T.foudre+.5,{hx:28,hy:-94,sa:-1.5,le:0,ca:.9,ve:2.2}],[3.12,{le:0,ca:.2,ve:1,sa:-1.5,hx:28,hy:-94}],[3.3,{le:.16,hx:24,hy:-76,sa:-2.1}],[3.58,{le:.2,hx:20,hy:-66,sa:-2.45,ca:.8}],
  [3.72,{le:.06,hx:30,hy:-90,sa:-1.3,ro:.1,cu:.5}],[T.saut[1],{ro:0,hx:30,hy:-72,sa:-.9,cu:.1}],[T.coupe[0]-.2,{hx:16,hy:-104,sa:-2.5,le:-.08}],[T.coupe[0]-.04,{hx:14,hy:-108,sa:-2.6,ca:.4}],[T.coupe[0]+.07,{hx:42,hy:-88,sa:-.35,le:.12},'i'],
  [4.5,{hx:36,hy:-60,sa:.2,ro:.12,le:.06,cu:.6}],[4.72,{hx:14,hy:-106,sa:-2.3,ro:-.12,cu:.3}],[T.coupe[1]-.05,{hx:10,hy:-108,sa:-2.7,ro:-.14}],[T.coupe[1]+.07,{hx:42,hy:-78,sa:.1,ro:.12},'i'],[T.epaule,{ro:0,le:.1,hx:34,hy:-70,sa:-.2,cu:.4}],[T.elan-.08,{le:.16,hx:22,hy:-66,sa:-1.9,cu:0}],
  [5.7,{le:.04,ro:.1,hx:26,hy:-100,sa:-1.5,cu:0}],[5.92,{ro:-.34,le:-.1,hx:10,hy:-108,sa:-1.75,cu:.7}],[6.0,{ro:-.26,le:-.06,hx:12,hy:-108,sa:-1.8,cu:.8}],[T.coup-.03,{ro:.3,hx:36,hy:-72,sa:-.3,cu:.9},'i'],[T.coup+.05,{ro:.24,hx:40,hy:-70,sa:-.42},'o'],[S1,{ro:.2,hx:36,hy:-70,sa:-.42,ca:1,ve:3.4,cu:.6}],
  [6.6,{ro:-.5,hx:30,hy:-78,sa:-.9,cu:0,ve:2}],[6.95,{ro:-.12,hx:34,hy:-70,sa:-.7}],[7.04,{ro:0,le:.24,hx:34,hy:-62,sa:-.5},'o'],[7.4,{le:.12,hx:30,hy:-76,sa:-1.1,ca:.5,ve:1.4}],[8.2,{le:-.02,hx:28,hy:-94,sa:-1.45,ve:1}],[T.choc+.05,{le:-.02,ve:1,ca:.4}],[T.choc+.24,{le:.13,ve:5,ca:1.4,hx:24,hy:-92}],[9.0,{le:.05,ve:2.4,ca:.8}],[9.5,{le:0,ve:1,ca:.2,hx:28,hy:-94,sa:-1.5}],
  [11.1,{hx:28,hy:-94,sa:-1.5,le:0}],[11.4,{hx:30,hy:-104,sa:-1.0,le:.02}],[T.feu,{hx:38,hy:-88,sa:-.1,le:.1}],[T.feu+.28,{hx:38,hy:-88,sa:-.1,le:.1}],[T.feu+.75,{hx:28,hy:-94,sa:-1.5,le:0,gl:1}],[13,{gl:.7}],[13.5,{hx:28,hy:-94,sa:-1.5,le:0}],[14.1,{hx:28,hy:-94,sa:-1.5,le:0,gl:.5}]]);
 const LAND=226,FX_=176;
 function place(t){const P=PX,arc=(a,b,u,h)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)-h*4*u*(1-u)];
  if(t<3.16)return[P,D,1];if(t<T.saut[0]){const u=(t-3.16)/(T.saut[0]-3.16);return[P+128*u*u*(1.6-.6*u),D,1]}
  const s0=[P+128,D];if(t<T.saut[1])return[...arc(s0,VP.gen0,(t-T.saut[0])/(T.saut[1]-T.saut[0]),82),0];
  if(t<4.44)return[...VP.gen(t),2];const g1=VP.gen(4.44);if(t<T.epaule){const u=(t-4.44)/(T.epaule-4.44);return[...arc(g1,VP.ep0,ez(u)*.35+u*.65,50),0]}
  if(t<T.elan)return[...VP.ep(t),2];const ap=[622,186];if(t<5.92){const u=(t-T.elan)/(5.92-T.elan);return[lerp(VP.ep1[0],ap[0],1-(1-u)*(1-u)),lerp(VP.ep1[1],ap[1],1-Math.pow(1-u,2.4)),0]}
  if(t<T.coup){const u=(t-5.92)/(T.coup-5.92);return[lerp(ap[0],VP.co0[0],u),lerp(ap[1],VP.co0[1],u*u),0]}if(t<S1)return[...VP.co(t),2];
  if(t<7.0){const u=(t-S1)/(7-S1);return[...arc(VP.co(S1),[LAND+46,D],u,70),0]}
  if(t<7.55){const u=(t-7)/.55;return[LAND+46*Math.pow(1-u,2.2),D,1]}
  const r=t>T.choc+.12?10*ez((t-T.choc-.12)/.4):0;if(t<T.marche)return[LAND-r,D,1];const u=cl((t-T.marche)/.86);return[lerp(LAND-10,FX_,u),D,1]}
 
 function heros(c,t){const q=place(t),g=GEST(t),N=LB.watcherTour(1);if(t>=T.tour)N.va(-1,T.tour);if(t>=12.75){N.va(1,12.75)}const sol=q[2]===1,marche=t>T.marche&&t<T.marche+.86,court=t>3.16&&t<T.saut[0];
  if(q[2]!==2)ombre(c,q[0],36*Math.max(.25,1-(D-q[1])/420),.58*Math.max(.3,1-(D-q[1])/420));
  const o={sy:1,rot:g.ro,glow:g.gl,id:41,lit:true,breath:sol&&!marche&&!court,anim:{lean:g.le,cape:g.ca,capeUp:g.cu,vent:g.ve}};let r;
  if(marche){r=LB.drawWatcherTour(c,q[0],q[1],1,N,'walk',t,{glow:1,lit:1,id:41})}else{o.hand=[g.hx,g.hy];o.sa=g.sa;o.L=76;r=LB.drawWatcherTour(c,q[0],q[1],1,N,court?'walk':'idle',t,o)}
  return{x:q[0],y:q[1],lant:[r.lx,r.ly],sol}}

 /* ---- effets ---- */
 const jaillit=(c,p,a,u,h,w,seed,t)=>gerbe(c,p,a,u,h,w,seed,t,D+5,(x,y,v,n,s)=>k3fumee(c,x,y,v,n,s)),rouleau=(c,x,u,k,seed,sens,du)=>DEF.rouleau(c,D,x,u,k,seed,sens,du,['#5a5688','#8f8abb']);
 /* un choc au sol : poussière qui roule au ras des dalles des deux côtés, éclats de pierre, neige soulevée */
 function heurt(c,x,u,k,seed,sens){if(u<0||u>2)return;k3pas(c,x,u,Math.min(1.35,1.1*k),seed);rouleau(c,x,u,k,seed,sens);if(k>1.5)rouleau(c,x,u-.09,k*1.25,seed+5,sens,1.5)}
 /* ce que le choc décroche du beffroi : neige et gravats */
 function chuteNeige(c,t0,t,n,seed,k){const u0=t-t0;if(u0<0||u0>1.9)return;const q=k3rnd(seed);for(let i=0;i<n;i++){const x=262+q()*272,y0=128+q()*10,d=q()*.5,z=(1.1+q()*2.3)*k,w=q(),u=u0-d;if(u<0)continue;const y=y0+290*u*u*(.6+w*.5);if(y>D+w*22)continue;c.fillStyle=i%4?'rgba(232,230,252,.9)':'#4d4a7c';c.beginPath();c.ellipse(x+sin(u*5+i)*4,y,z,z*(i%4?1.5:.9),0,0,TAU);c.fill()}}
 /* un filet de fumée : mince, il ondule et se perd */
 function filetF(c,p,t,a,sd){if(a<=.02)return;const N=11,L=[],R_=[];for(let i=0;i<=N;i++){const u=i/N,x=p[0]+sin(t*1.5-u*4.2+sd*2)*(2+15*u)+u*u*24,y=p[1]-u*100,w=(2.2+8*u)*(1-u)*1.1+.3;L.push([x-w,y]);R_.unshift([x+w,y])}const Q=[...L,...R_],g=c.createLinearGradient(0,p[1],0,p[1]-100);g.addColorStop(0,'rgba(136,128,172,0)');g.addColorStop(.2,'rgba(136,128,172,.6)');g.addColorStop(1,'rgba(136,128,172,0)');c.save();c.globalAlpha*=a;c.fillStyle=g;c.beginPath();Q.forEach((q,i)=>{const n=Q[(i+1)%Q.length],m=[(q[0]+n[0])/2,(q[1]+n[1])/2];i?c.quadraticCurveTo(q[0],q[1],m[0],m[1]):c.moveTo(m[0],m[1])});c.closePath();c.fill();c.restore()}
 const tranche=(c,a,b,bo,u)=>{if(u<0||u>.42)return;FXN.lame(c,a[0],a[1],b[0],b[1],bo,cl((u-.08)/.3),cl(u/.09),24*(1-ez((u-.14)/.28)),OR)};
 /* le feu ravalé : tout ce qui brûlait rentre dans la poitrine, puis s'éteint */
 function avale(c,p,t){const u=(t-T.vide+.1)/.34;if(u<=0||u>=1.25)return;for(let i=0;i<11;i++){const a=i*TAU/11+.4,r0=150+(i*37)%70,v=cl(u*1.25-(i%4)*.07),f=q=>{const e=q*q,r=r0*(1-e),b=a+e*1.7;return[p[0]+cos(b)*r,p[1]+sin(b)*r*.9]};if(v<=0||v>=1)continue;X.ruban(c,q=>f(q)[0],q=>f(q)[1],Math.max(0,v-.34),v,.8*(1-v*.5),t*6)}}
 /* la lumière du fanal : elle roule sur les dalles, jusqu'à lui */
 function lueur(c,t){const u=ez((t-T.lueur[0]+.2)/(T.lueur[1]-T.lueur[0]+.2)),al=Math.min(1,(t-T.feu)/.4);if(al<=0)return;const r=120+u*700,vac=1+.03*sin(t*9)+.02*sin(t*14.3);c.save();c.beginPath();c.rect(-140,344,1240,104);c.clip();c.translate(FAN[0],D);c.scale(1,.15);const g=c.createRadialGradient(0,0,20,0,0,r);g.addColorStop(0,'rgba(255,190,92,.6)');g.addColorStop(.45,'rgba(244,150,70,.3)');g.addColorStop(.86,'rgba(236,140,72,.17)');g.addColorStop(1,'rgba(236,140,72,0)');c.globalAlpha*=al*vac;c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,TAU);c.fill();c.restore()}
 function fanal(c,t,dev){const u=t-T.feu;if(u<=0)return;const m=ez(u/.4),v=1+.5*choc(t,T.feu+.06,.4,.05);if(!dev){colGlow(c,FAN[0],FAN[1]-8,210*m*v,'255,206,116',.6*m);return}FXN.flamme(c,FAN[0],FAN[1]+10,16*m,58*m*v*(1+.06*sin(t*13)),4*sin(t*3),t*9);const q=k3rnd(9);for(let i=0;i<9;i++){const w=(t*.6+q())%1;c.fillStyle='rgba(255,190,96,'+(1-w)*m+')';c.beginPath();c.arc(FAN[0]+(q()-.5)*26+sin(t*2+i)*7+w*14,FAN[1]-20-w*120,1.7*(1-w*.5),0,TAU);c.fill()}}

 /* ---- la pierre : la lumière monte sur lui, et tout ce qu'elle a dépassé est figé. Bord déchiré, encore rouge ---- */
/* le Colosse est peint dans un calque à sa taille (BOX, monde), pas à celle de l'écran ; une fois la pierre montée, le calque ne bouge plus : il est posé tel quel */
 const BOX=[BX3-250,D-370,600,412];let L1=null,L2=null,fige=null;LB.mem.onLost(()=>{L1=L2=null;fige=null});
 const toile=(o,k)=>{const w=Math.ceil(BOX[2]*k),h=Math.ceil(BOX[3]*k);o=o||document.createElement('canvas');const x=o.getContext('2d');if(o.width!==w||o.height!==h){o.width=w;o.height=h}else{x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.clearRect(0,0,w,h)}x.setTransform(k,0,0,k,-BOX[0]*k,-BOX[1]*k);return o};
 const pose_=(c,o)=>c.drawImage(o,BOX[0],BOX[1],BOX[2],BOX[3]),plein=x=>x.fillRect(BOX[0],BOX[1],BOX[2],BOX[3]);
 const rendre=()=>{for(const o of [L1,L2])if(o)o.width=o.height=0;L1=L2=null;fige=null};
 function colosse(c,t,p){const des=x=>{x.translate(BX3,D);x.scale(CS,CS);return COLOSSE.vif(x,p)};
  if(t<T.lueur[0]){c.save();const g=des(c);c.restore();fige=null;return g}
  const u=cl((t-T.pierre[0])/(T.pierre[1]-T.pierre[0]));
  if(u<1)fige=null;
  if(u>=1&&fige&&fige.dpr===dpr){pose_(c,L2);return fige.g}
  const k=dpr*(u<1?1.06:2.2),chaud=.3*ez((t-T.lueur[0]-.25)/.7);
  L1=toile(L1,k);const x=L1.getContext('2d');x.save();const g=des(x);x.restore();
  /* le fanal l'éclaire d'en bas à gauche */
  x.globalCompositeOperation='source-atop';const lg=x.createLinearGradient(BX3-190,D-40,BX3+70,D-150);lg.addColorStop(0,'rgba(255,166,82,'+chaud+')');lg.addColorStop(1,'rgba(255,150,80,0)');x.fillStyle=lg;plein(x);x.globalCompositeOperation='source-over';
  if(u<1)pose_(c,L1);if(t<T.pierre[0])return g;
  L2=toile(L2,u<1?k*.75:k);const y=L2.getContext('2d'),F=lerp(D+70,D-400,u*u*(3-2*u)*.6+u*.4);
  y.save();y.setTransform(1,0,0,1,0,0);y.filter='grayscale(1) brightness(.7) contrast(1.22)';y.drawImage(L1,0,0,L2.width,L2.height);y.filter='none';y.restore();
  y.globalCompositeOperation='source-atop';y.fillStyle='rgba(66,52,124,.34)';plein(y);const l2=y.createLinearGradient(BX3-190,D-40,BX3+40,D-140);l2.addColorStop(0,'rgba(255,166,92,.15)');l2.addColorStop(1,'rgba(255,170,100,0)');y.fillStyle=l2;plein(y);
  if(u<1){/* la couleur se retire de bas en haut, sans trait : une bande douce, penchée, mouchetée par les derniers points de braise */
   y.globalCompositeOperation='destination-in';const m=y.createLinearGradient(BX3-14,F+52,BX3+14,F-52);m.addColorStop(0,'rgba(0,0,0,1)');m.addColorStop(.35,'rgba(0,0,0,.86)');m.addColorStop(.7,'rgba(0,0,0,.3)');m.addColorStop(1,'rgba(0,0,0,0)');y.fillStyle=m;plein(y)}
  y.globalCompositeOperation='source-over';pose_(c,L2);
  if(u<1){/* les points de braise, sur le corps seulement */
   y.save();y.setTransform(1,0,0,1,0,0);y.globalCompositeOperation='copy';y.drawImage(L1,0,0,L2.width,L2.height);y.restore();y.globalCompositeOperation='source-in';const q=k3rnd(64);y.beginPath();for(let i=0;i<220;i++){const a=BX3-150+q()*330,b=D-q()*345,z0=1+q()*2.2,d=(b-F+(q()-.5)*50)/46;if(d<-1||d>1)continue;const z=z0*(1-d*d);y.moveTo(a+z*1.5,b);y.ellipse(a,b,z*1.5,z,.4,0,TAU)}y.fillStyle='#ffb45a';y.fill();y.globalCompositeOperation='source-over';pose_(c,L2)}
  else fige={g,dpr};
  return g}

 function ombres(c,t,p,o){/* sous lui : large sous le bassin et la poitrine, d'autant plus nette qu'il est bas */
  const B=Wd(o.B(0,-110)),A=Wd(o.coeur),H=Wd(o.tete),h=y=>cl(1-(D-y)/300);ombre(c,BX3+8,150,.42,15);ombre(c,(B[0]+A[0])/2,90+Math.abs(B[0]-A[0])*.7,.2+.4*h(A[1]),15);ombre(c,H[0],56,.55*Math.pow(h(H[1]),2),9);
  [p.H,p.N].forEach(q=>{const w=Wd(q);ombre(c,w[0],30,.55*Math.pow(cl(1-(D-w[1])/150),2),6)});[p.F,p.P].forEach(q=>{const w=Wd(q);ombre(c,w[0]-12,52,.5*cl(1-(-q[1]-35)/60),7)});const q=p.q;ombre(c,BX3+(q[2]+q[4])/2*CS,70,.5*cl(1-(D-(D+q[3]*CS))/110),7)}

 let MAIN_=null;   /* la main ouverte, où est l'anneau (monde) */
 /* nu : vu de plus près par approche(), sans vignette ni éclair ; sa valeur est la grosseur des flocons */
 function scene(c,t,nu){const sv=R.bx,tm=reduce?0:R.time;R.bx=4000;   /* le Clocher garde l'horloge du combat ; l'ombre du Colosse est dessinée ici */
  const p=pose(t),o=os(t),cu=RIP.fin(t),CL=RIP.scenes.cloche;   /* cu : l'heure du contre, que la scène continue (49-contres-clocher.js) */
  c.save();DEF.cadre(c,t,CAM,S);CL.cam(c,cu);BEL3.draw(c,tm);R.bx=sv;CL.derriere(c,cu);
  lueur(c,t);fanal(c,t);ombres(c,t,p,o);
  aileSol(c,t,-1);aileSol(c,t,1);masse(c,t);
  if(t<T.lache)p.dosM=true;CL.fin(p,CORPS(T.genou+.14),t<T.genou+.14?cl((cu-RIP_T.cloche.choc)/.07):0);p.dos=ailes(t);
  let g;CL.corps(c,x=>{g=colosse(x,t,p)},cu);masse(c,t,true);const co=Wd(g.coeur),tt=Wd(g.tete),A=(x,y)=>Wd(g.A(x,y)),B=(x,y)=>Wd(g.B(x,y));
  /* le cœur bat encore sous la pierre : deux coups, le second plus faible, puis plus rien */
  if(t>T.pierre[0]+.3&&t<T.braise+1.6){const k=Math.max(.35*(1-ez((t-T.braise)/.3)),choc(t,12.92,.3,.03),.65*choc(t,13.32,.3,.03))*(1-ez((t-T.braise-.2)/.25));if(k>0){colGlow(c,co[0],co[1],62*k+10,'255,150,60',.75*k);X.foyer(c,co[0],co[1],5+8*k,t,['#d4501f','#ff9a35','#ffe08a'])}filetF(c,[co[0],co[1]-4],t,ez((t-T.braise-.1)/.3)*(1-ez((t-T.braise-.8)/.7)),7)}
  CL.liens(c,cu);RIP.enLair(c);const h=heros(c,t);BEL3.fanal(c);fanal(c,t,true);
  /* 1. la cloche de lumière s'en va */
  CL.devant(c,cu);
  heurt(c,BX3+112*CS,t-T.pas-.14,.7,31);heurt(c,HX,t-T.masse,1.1,81);k3contact(c,[HX-6,HY+8],t-T.masse,34,82,PIER);
  /* 2. le genou */
  heurt(c,BX3+50*CS,t-T.genou,1.15,95);heurt(c,BX3-88*CS,t-T.genou+.04,.8,96);chuteNeige(c,T.genou,t,14,520,.8);
  rouleau(c,PX+128,t-T.saut[0],.4,12,-1);
  /* 3. les ailes : une lame de lumière à chaque racine */
  [[0,-1],[1,1]].forEach(([i,sd])=>{const u=t-T.coupe[i],w=u-CEDE;if(u<-.02||u>1.5)return;const o0=fixe('l'+sd,T.coupe[i]),r=Wd(o0.A(sd*52,-246));tranche(c,sd<0?[r[0]-96,r[1]-66]:[r[0]-86,r[1]-60],sd<0?[r[0]+58,r[1]+62]:[r[0]+62,r[1]+70],-.32,u+.03);jaillit(c,A(sd*38,-240),sd*.75,w,92,15,130+i,t);FXN.eclats(c,r[0],r[1],w,20,['#6a3050','#2c1534','#ff9a35','#ffe58a'],300,140+i,D+5)});
  heurt(c,BX3-150,t-AT[0]-1.03,.6,150,0);heurt(c,BX3+170,t-AT[1]-1.03,.6,151,0);
  /* 4. le bond, la lanterne qui prend toute la lumière, la frappe */
  if(t>5.55&&t<T.coup){const k=ez((t-5.55)/.4);X.foyer(c,h.lant[0],h.lant[1],10+15*k,t*3,['#ffb84a','#ffe58a','#fffbea']);for(let i=0;i<7;i++){const a=i*TAU/7+t*2.2,v=(t*2.1+i/7)%1;X.ruban(c,q=>h.lant[0]+cos(a+q*1.3)*(1-q)*78,q=>h.lant[1]+sin(a+q*1.3)*(1-q)*78,Math.max(0,v-.3),v,.5*k*sin(PI*v),t*6)}}
  if(t>5.93&&t<T.coup+.12){const a=[606,110];const k1=cl((t-5.93)/(T.coup-5.93));if(k1<1)X.ruban(c,q=>lerp(a[0]+58,h.lant[0],q),q=>lerp(a[1]-40,h.lant[1],q),.25,1,1.5*k1,t*6)}
  {const u=t-T.coup;if(u>=0&&u<1.2){k3contact(c,co,u,104,41,['#fffbea','#ffe58a','#ff9a35','#2c1534']);X.onde(c,co[0],co[1],20+u*360,20+u*330,u/.5,18,['#ff9a35','#ffe9a8'],.4)}
   if(t>T.coup&&t<T.vide){const k=ez((t-T.coup)/.2);/* la lumière court dans ses fissures, de la plaie vers les membres */colGlow(c,co[0],co[1],130+40*sin(t*30),'255,190,90',.5*k*(1-ez((t-T.vide+.1)/.1)))}}
  /* 5. le feu déborde : cinq fissures cèdent l'une après l'autre, du ventre à la gueule */
  [[()=>B(-34,-150),-1.15,104],[()=>A(66,-176),1.15,120],[()=>B(30,-112),1.9,96],[()=>A(-84,-232),-.85,140],[()=>A(48,-262),.5,168]].forEach(([f,a,H],i)=>jaillit(c,f(),a,t-T.sursaut[i],H,20+i*2.4,50+i*9,t));
  if(t>S5-.02&&t<T.vide+.05){const G=Wd(g.gueule),m=ez((t-S5)/.1)*(1-ez((t-T.vide+.06)/.1));const an=g.ang+p.te-.8,l=200*m*(1+.05*sin(t*37));colGlow(c,G[0]+sin(an)*70,G[1]-cos(an)*70,150*m,'255,140,50',.5*m);if(l>8)COLFX.jet(c,G,[G[0]+sin(an)*l,G[1]-cos(an)*l],54*m,t,1)}
  avale(c,co,t);{const v0=fixe('v',T.vide+.1),a=Wd(v0.coeur),b=Wd(v0.tete);k3fumee(c,a[0]-10,a[1]-40,t-T.vide-.02,7,210);k3fumee(c,b[0],b[1]-40,t-T.vide-.06,6,211)}if(t>T.vide)FXN.eclats(c,co[0],co[1],t-T.vide-.12,22,['#ff9a35','#d4501f','#6a3050'],150,213,D+5);
  rouleau(c,LAND+34,t-6.98,.6,14,1);rouleau(c,LAND+16,t-7.1,.4,15,1);
  /* 6. la chute : la main, puis la poitrine et tout le poids, la tête, la queue */
  heurt(c,BX3-222*CS,t-T.main,.9,220);{const q=fixe('ch',T.choc);heurt(c,Wd(q.coeur)[0]+10,t-T.choc,3,230);heurt(c,Wd(fixe('te',T.tete).tete)[0],t-T.tete,1,240)}heurt(c,BX3+230*CS,t-T.queue,.8,250);chuteNeige(c,T.choc,t,54,530,1.15);
  /* souffle de neige et de poussière qui passe sur le Veilleur */
  {const u=(t-T.choc-.1)/.95;if(u>0&&u<1){const q=k3rnd(61);for(let i=0;i<26;i++){const d=q()*.35,v=cl((u-d)/(1-d)),y0=q(),w=q();if(v<=0||v>=1)continue;const x=470-v*(300+260*w),y=D-6-y0*90*Math.sqrt(v)-w*10,a=(1-v)*.55,l=(12+20*w)*(1-v)+3;c.fillStyle=i%3?'rgba(226,224,250,'+a+')':'rgba(150,146,196,'+a+')';c.beginPath();c.ellipse(x,y,l,1.6+1.6*w,.06,0,TAU);c.fill()}}}
  if(t>T.queue-.5&&t<13.1)[A(-60,-232),A(20,-236),A(70,-120)].forEach((q,i)=>filetF(c,q,t+i*.9,(1-ez((t-12.5)/.6))*ez((t-T.queue+.5)/.6),i));
  /* 7. il serre sa masse, son feu revient ; il la laisse, le feu s'en va avec elle */
  {const w=Wd(g.loin);k3contact(c,w,t-T.prend-.03,20,270,PIER);if(t>T.prend&&t<T.ouvre+.5){const k=ez((t-T.prend)/.3)*(1-ez((t-T.ouvre)/.4));colGlow(c,w[0],w[1],70*k,'255,140,60',.4*k)}heurt(c,HX+20,t-T.ouvre-.16,.55,280)}
  heurt(c,BX3-88*CS,t-T.pied,.7,285);
  /* 8. la pierre : ce qui se détache de lui en montant */
  if(t>T.pierre[0]&&t<T.pierre[1]+1){const q=k3rnd(88);for(let i=0;i<60;i++){const s=q(),x=q(),w=q(),t0=lerp(T.pierre[0],T.pierre[1],s),u=(t-t0)/(.7+.5*w);if(u<=0||u>=1)continue;const y=lerp(D,D-330,s),hw=s<.3?110:s<.75?92:46;c.fillStyle=i%3?'rgba(255,170,84,'+(1-u)+')':'rgba(120,112,150,'+(1-u)*.9+')';const px=BX3-8+(x-.5)*2*hw+u*u*46+sin(u*6+i)*5,py=y-u*(46+40*w),z=(1.3+2*w)*(1-u*.5);c.beginPath();c.ellipse(px,py,z,z*.7,u*5+i,0,TAU);c.fill()}}
  {const k=ez((t-T.braise-.25)/.5);if(k>0){c.save();c.globalAlpha*=k;FINCINE.anneau(c,MAIN_=Wd(g.loin));c.restore()}}
  /* 9. le glas, les tours répondent */
  {const u=t-T.glas;if(u>0&&u<2.4)for(let i=0;i<4;i++){const v=(u-i*.28)/1.4,r=46+v*250;if(v>0)X.onde(c,BELL[0],BELL[1]+60,r,r,v,15,K3SON,i*1.6)}}
  FINCINE.FENETRES.forEach(({x,y,k},i)=>{if(x>520&&x<860)return;   /* cachée par le Colosse */const a=T.glas+FIN.echo[0]+i*FIN.echo[1],q=choc(t,a,.9,.25);if(t>a&&q>0)colGlow(c,x,y,70*k/.66,'255,214,130',.8*q)});
  c.restore();HIVER.flocons(c,tm,reduce?{z:1,x:480,y:270}:CAM(t),S,t,nu);if(!nu)BEL3.vig(c)}
 /* la caméra s'approche de l'anneau et s'arrête là où l'image suivante le montre, à la même place et à la même taille ; la neige avance avec le lieu, seule la vignette reste à l'écran (repère de c : 960x540) */
 const VISE={outro:[419.9,303.7,3.480],statue:[464.8,285.2,3.796]};
 function approche(c,t){const [X1,Y1,Z]=VISE[avecOutro()||R.outro?'outro':'statue'],z=Math.pow(Z,ez((t-T.approche[0])/(T.approche[1]-T.approche[0]))),k=(z-1)/(Z-1),x=MAIN_?MAIN_[0]-4:BX3-150,y=MAIN_?MAIN_[1]+4:D-60;
  c.save();c.translate(lerp(x,X1,k),lerp(y,Y1,k));c.scale(z,z);c.translate(-x,-y);scene(c,t,HIVER.gros(z));c.restore();BEL3.vig(c)}
 /* ce que la mort laisse, pour la statue et l'outro (SOMMET, 78-cine-kit.js), au repère du combat : le corps de la dernière image, plaies comprises, sans ailes ; derrière lui les morceaux et la masse ; devant, les dalles dressées par la cloche de lumière */
 const FINI=T.fin+4,bles=()=>R&&R.bl&&R.bl.pl?R.bl:{g:1,s:1,b:1,t:1,pl:R?[2,3,4,5,6]:[0,1,2,3,4,5,6]};
 const reste={corps:x=>COLOSSE.vif(x,{...CORPS(FINI),t:FINI,enclume:true,bl:bles()}),derriere(c){RIP.reste(c);masse(c,FINI)},devant(c){RIP.scenes.cloche.dalles(c,RIP.fin(FINI),1)}};
 return{reste,/* court : en Épreuve, la scène s'arrête là, au noir */
 render(c,t,court){c.setTransform(dpr,0,0,dpr,0,0);if(t>=T.approche[0]&&!court){approche(c,t);return}
  c.save();scene(c,t);c.restore();RACCORD.pose(c,t-T.debut);if(court)DEF.noir(c,cl((t-T.debut-court+.5)/.5))},
 approche,rendre}})();
/* ce qu'on entend, à l'instant où on le voit */
const FIN_SON=[
  [FIN.pas+.14,()=>thud(.9)],[FIN.lache,()=>{whoosh(.7,.1,true);painCry(.7,.12)}],[FIN.masse,()=>{anvil();thud(1.3);boom(.5,.14)}],
  [FIN.genou,()=>{thud(1.2);boom(.4,.1)}],[FIN.saut[0],()=>whoosh(.7,.1,false)],
  ...FIN.coupe.flatMap(T=>[[T,()=>whoosh(.5,.12,true)],[T+.12,()=>{thud(1);roar(true)}],[T+1.15,()=>thud(.4)]]),
  [FIN.elan,()=>{snd('souffle-c1',.9,{rate:.8});whoosh(.8,.1,false)}],[FIN.coup,()=>{thud(1.8);painCry(2,.2)}],
  ...FIN.sursaut.map((T,i)=>[T,()=>{boom(.6+.1*i,.12+.03*i);if(i===1||i===4)roar(true)}]),
  [FIN.vide,()=>snd('souffle-c1',.8,{rate:.6})],[FIN.plie,()=>{boom(1.1,.12);whoosh(1,.07,false)}],[FIN.main,()=>thud(.8)],
  [FIN.choc,()=>{thud(1.8);boom(1.2,.22);R.bellAt=R.time;R.bellA=.2}],[FIN.tete,()=>thud(.9)],[FIN.queue,()=>thud(.6)],
  [FIN.prend,()=>snd('impact-lourd-c1',.35,{rate:1.3})],[FIN.ouvre+.16,()=>thud(.5)],[FIN.pied,()=>thud(.7)],
  [FIN.feu,()=>{snd('souffle-c1',.6,{rate:1.1});snd('tintement-c1',.6,{rate:1.4,layer:true});say(_("The Watcher lights the Bell Tower's beacon.","Le Veilleur allume le fanal du Clocher."))}],
  [FIN.pierre[0],()=>painCry(2.6,.12)],[FIN.glas,()=>{snd('glas');R.bellAt=R.time;R.bellA=.36}]];
