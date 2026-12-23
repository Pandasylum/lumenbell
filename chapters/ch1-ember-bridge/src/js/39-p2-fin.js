/* ===== fin de la phase II (planche docs/planches/c1-colosse-defaites.html) : la main contre le rayon, trois fissures, une aile qui ne porte plus, la chute sur le dos dans la lave, le silence, puis il en renaît et part par la cheminée.
   Repère du corps comme au sol, déplacé par rx, ry ; la surface de la lave est à y = SURF. ===== */
const FF={tir:1.25,coup:1.42,main:1.95,plaque:2.52,creve:[2.6,2.96,3.32],fini:3.46,bat:[3.72,4.14,4.52],lache:4.74,choc:5.18,coule:6.12,calme:6.4,pouls:[6.55,6.95],jaillit:7.22,ouvre:7.52,cri:7.66,elan:8.2,part:8.36,sorti:8.8,noir:[9,9.6],fin:9.7,epreuve:6.5,chrono:3.9};
const FONDE=(()=>{const T=FF,{X,ez,cl,lerp,choc,TAU,sin,cos,mix,cadre,ailes,charge,rayon,gicle,jaillit,fumee,noir,EB}=DEF,X0=QB[0]+17,Y0=QB[1]+185*FD_S,S=FD_S,L=QLAKE,[C1,C2,C3]=T.creve,PI=Math.PI;
 const CORPS=piste([
  /* déplacement du corps entier */
  [0,{rx:0,ry:0}],[.9,{rx:16,ry:-16}],[T.coup-.02,{rx:-34,ry:4}],[T.coup+.16,{rx:34,ry:-6},'o'],[T.main,{rx:24,ry:-2}],[2.3,{rx:2,ry:2}],[T.plaque,{rx:22,ry:2}],[C1+.08,{rx:38,ry:-6},'o'],[C2+.08,{rx:26,ry:4},'o'],[C3+.1,{rx:44,ry:-4},'o'],
  [3.66,{rx:40,ry:24}],[T.bat[0]+.14,{rx:36,ry:4},'o'],[4.08,{rx:22,ry:46}],[T.bat[1]+.14,{rx:14,ry:30},'o'],[4.46,{rx:-2,ry:66}],[T.bat[2]+.12,{rx:-6,ry:52},'o'],[T.lache,{rx:-6,ry:62}],[T.choc,{rx:-26,ry:168},'i'],[T.choc+.2,{rx:-28,ry:196},'o'],[5.6,{rx:-30,ry:192}],[T.coule,{rx:-34,ry:312}],[6.36,{rx:-34,ry:560}],[6.6,{rx:-10,ry:620}],[T.jaillit-.03,{rx:0,ry:440}],[T.ouvre,{rx:6,ry:-26},'o'],[T.cri+.2,{rx:8,ry:-10}],[T.elan,{rx:12,ry:22}],[T.part,{rx:14,ry:6}],[T.sorti,{rx:19,ry:-690},'i'],[T.fin,{rx:19,ry:-900}],
  /* bassin, tronc, tête */
  [0,{hx:0,hy:3,b:0,v:-.01,a:-.01,te:0,ja:0,el:1}],[.9,{b:.05,v:.06,a:.12,te:-.08,ja:14}],[T.coup-.02,{b:-.12,v:-.08,a:-.14,te:.02,ja:16}],[T.coup+.1,{b:.24,v:-.08,a:-.2,te:-.36,ja:19},'o'],[1.72,{b:.12,v:.08,a:.12,te:.36,ja:17}],
  [T.main,{b:-.02,v:-.04,a:-.1,te:-.08,ja:12}],[2.3,{b:-.12,v:-.08,a:-.16,te:-.04,ja:15}],[T.plaque,{b:.02,v:-.02,a:-.06,te:.1,ja:13}],
  [C1+.07,{b:.1,v:.12,a:.22,te:.5,ja:18},'o'],[C1+.26,{b:.02,v:-.02,a:-.06,te:.02,ja:12}],[C2+.07,{b:-.14,v:-.14,a:-.24,te:-.3,ja:17},'o'],[C2+.26,{b:0,v:0,a:0,te:.1}],[C3+.08,{b:.14,v:.14,a:.26,te:.62,ja:20},'o'],
  [3.66,{b:.04,v:-.06,a:-.14,te:-.2,ja:9}],[T.bat[0]+.14,{b:-.1,v:-.06,a:-.08,te:.22,ja:10}],[4.08,{b:-.2,v:-.08,a:-.12,te:.06,ja:7}],[T.bat[1]+.14,{b:-.12,v:-.06,a:-.06,te:.3,ja:11}],[4.46,{b:-.2,v:-.08,a:-.1,te:.14}],[T.bat[2]+.12,{b:-.04,v:0,a:0,te:.3,ja:10}],
  [T.lache,{b:.14,v:.06,a:.06,te:.3,ja:6}],[T.choc,{b:.74,v:.16,a:.14,te:-.22,ja:14},'i'],[T.choc+.16,{b:.6,v:-.02,a:-.12,te:-.5,ja:20},'o'],[5.6,{b:.56,v:.06,a:.04,te:.08,ja:16}],[T.coule,{b:.42,v:.14,a:.18,te:.5,ja:9}],
  [6.4,{b:.4,v:.14,a:.18,te:.5}],[6.62,{b:-.1,v:-.16,a:-.24,te:-.4,ja:0}],[T.jaillit,{b:-.1,v:-.16,a:-.24,te:-.36,ja:8}],[T.ouvre,{b:.1,v:.12,a:.22,te:.4,ja:20},'o'],[T.cri+.3,{b:.08,v:.1,a:.2,te:.46,ja:20}],[T.elan,{b:-.08,v:-.06,a:-.1,te:.42,ja:5}],[T.part,{b:.02,v:.02,a:.02,te:.6}],[T.part+.16,{b:.04,v:.02,a:.04,te:.62,ja:12}],
  /* jambes pendantes : elles suivent en retard */
  [0,{F:[-69,-51,-.42],P:[77,-40,-.55],kf:[0,0,0],kn:[0,0,0]}],[.9,{F:[-58,-64,-.3],P:[86,-58,-.4]}],[T.coup,{F:[-40,-58,-.1],P:[104,-50,-.2]}],[T.coup+.18,{F:[-128,-82,-.8],P:[10,-52,-.9]},'o'],[1.8,{F:[-60,-46,-.3],P:[84,-34,-.4]}],[2.3,{F:[-48,-62,-.2],P:[100,-54,-.3]}],[C1+.1,{F:[-96,-76,-.6],P:[44,-46,-.7]},'o'],[C1+.28,{F:[-60,-48,-.3],P:[86,-36,-.4]}],[C2+.1,{F:[-64,-74,-.2],P:[80,-70,-.2]},'o'],[C3+.1,{F:[-108,-70,-.8],P:[30,-40,-.8]},'o'],[3.66,{F:[-52,-34,-.5],P:[74,-22,-.6]}],
  [T.bat[0]+.1,{F:[-66,-60,-.3],P:[66,-38,-.4]}],[4.08,{F:[-30,-40,-.5],P:[98,-34,-.5]}],[T.bat[1]+.1,{F:[-54,-66,-.3],P:[72,-46,-.3]}],[4.46,{F:[-34,-40,-.5],P:[92,-36,-.5]}],[T.lache,{F:[-76,-54,-.4],P:[62,-38,-.6]}],[T.choc,{F:[-98,-124,.1],P:[-36,-98,.1]},'i'],[T.choc+.2,{F:[-104,-146,.3],P:[-60,-134,.3]},'o'],[T.coule,{F:[-92,-110,.1],P:[-40,-90,0]}],
  [6.4,{F:[-92,-110,.1],P:[-40,-90,0]}],[6.62,{F:[-60,-60,-.3],P:[60,-50,-.3]}],[T.jaillit,{F:[-52,-26,-.9],P:[52,-16,-.9]}],[T.ouvre,{F:[-46,-26,-.9],P:[56,-16,-.9]}],[T.cri+.2,{F:[-72,-56,-.4],P:[84,-46,-.4]}],[T.elan,{F:[-64,-74,-.1],P:[88,-66,-.1]}],[T.part+.14,{F:[-40,-22,-1],P:[46,-14,-1]},'o'],
  /* main lointaine */
  [0,{H:[-133,-114],hg:0,ho:.6,hs:-1}],[.9,{H:[-138,-226],ho:1}],[T.coup-.02,{H:[-196,-180],ho:1}],[T.coup+.12,{H:[-168,-120],ho:1},'o'],[1.72,{H:[-138,-150],ho:.8}],[T.main,{H:[-146,-168],ho:1}],[2.3,{H:[-164,-168],ho:1}],[T.plaque,{H:[-112,-170],ho:.9}],[C1+.09,{H:[-170,-226],ho:1},'o'],[C1+.28,{H:[-132,-130],ho:.7}],[C2+.09,{H:[-96,-124],ho:.4},'o'],[C3+.1,{H:[-180,-232],ho:1},'o'],[3.68,{H:[-126,-96],ho:.5}],
  [T.bat[0]+.14,{H:[-176,-150],ho:.9}],[4.08,{H:[-170,-120],ho:.8}],[T.bat[1]+.14,{H:[-172,-196],ho:1}],[4.46,{H:[-176,-150],ho:.8}],[T.lache,{H:[-164,-222],ho:1}],[T.choc,{H:[-116,-268],ho:1},'i'],[T.choc+.2,{H:[-104,-296],ho:1},'o'],[5.6,{H:[-84,-300],ho:.9}],[5.84,{H:[-92,-318],ho:1}],[T.coule,{H:[-62,-326],ho:.45}],[6.4,{H:[-60,-330],ho:.3}],
  [6.62,{H:[-92,-300],ho:.5}],[T.jaillit,{H:[-96,-318],ho:1}],[T.jaillit+.12,{H:[-112,-326],ho:1}],[T.ouvre+.06,{H:[-190,-236],ho:1},'o'],[T.cri+.34,{H:[-184,-218],ho:1}],[T.elan,{H:[-140,-150],ho:.6}],[T.part+.12,{H:[-104,-108],ho:.3},'o'],
  /* main proche */
  [0,{N:[118,-99],ng:0,no:.6,ns:-1}],[.9,{N:[160,-190],no:1}],[T.coup-.02,{N:[138,-170],no:1}],[T.coup+.14,{N:[66,-150],no:1},'o'],[1.72,{N:[166,-170],no:.8}],[T.main,{N:[152,-160],no:.6}],[2.3,{N:[136,-138],no:.3}],[T.plaque,{N:[132,-130],no:.6}],[C1+.09,{N:[186,-214],no:1},'o'],[C1+.28,{N:[134,-110],no:.6}],[C2+.09,{N:[62,-150],no:.6},'o'],[C3+.1,{N:[190,-236],no:1},'o'],[3.68,{N:[116,-90],no:.4}],
  [T.bat[0]+.14,{N:[172,-150],no:.8}],[4.08,{N:[150,-110],no:.6}],[T.bat[1]+.14,{N:[176,-170],no:.9}],[4.46,{N:[158,-128]}],[T.lache,{N:[166,-220],no:1}],[T.choc,{N:[120,-318],no:1},'i'],[T.choc+.2,{N:[104,-330],no:1},'o'],[5.6,{N:[140,-268],no:.8}],[T.coule,{N:[160,-200],no:.4}],
  [6.4,{N:[160,-200]}],[6.62,{N:[66,-318],no:.5}],[T.jaillit,{N:[70,-330],no:1}],[T.jaillit+.12,{N:[88,-330]}],[T.ouvre+.06,{N:[190,-238],no:1},'o'],[T.cri+.34,{N:[186,-222],no:1}],[T.elan,{N:[146,-150],no:.6}],[T.part+.12,{N:[112,-100],no:.3},'o'],
  /* ailes : la lointaine cède à la troisième fissure, la proche bat seule */
  [0,{wL:.17,wR:.17,pL:0,pR:0}],[.3,{wL:.06,wR:.06}],[.9,{wL:-.4,wR:-.4}],[T.coup-.04,{wL:.32,wR:.32}],[T.coup+.2,{wL:-.45,wR:-.4},'o'],[1.84,{wL:.42,wR:.42}],[2.06,{wL:-.24,wR:-.24}],[2.28,{wL:.38,wR:.38}],[2.5,{wL:-.16,wR:-.16}],[C1+.12,{wL:.3,wR:.34}],[C2,{wL:-.1,wR:-.1}],[C2+.16,{wL:.34,wR:.3}],[C3,{wL:-.3,wR:-.26}],[C3+.1,{wL:-.5,wR:-.42,pL:0},'o'],[C3+.34,{wL:.66,pL:.46},'i'],
  [T.bat[0]-.1,{wR:-.5,wL:.62,pL:.46}],[T.bat[0]+.1,{wR:.5,wL:.5}],[T.bat[1]-.12,{wR:-.5,wL:.7}],[T.bat[1]+.1,{wR:.5,wL:.5,pL:.42}],[T.bat[2]-.12,{wR:-.36,wL:.72}],[T.bat[2]+.1,{wR:.44,wL:.6}],[T.lache,{wR:.2,wL:.3,pR:.1,pL:.4}],[T.choc,{wR:-.5,wL:-.6,pR:.3,pL:.42}],[T.choc+.24,{wR:-.2,wL:-.3}],[5.62,{wR:.3,wL:.1,pR:.5,pL:.5}],[5.92,{wR:1,wL:1.1,pR:.9,pL:.9}],[6.4,{wR:1,wL:1.1,pR:.95,pL:.95}],
  [6.6,{wR:-.3,wL:-.3,pR:.95,pL:.95}],[T.jaillit+.06,{wR:-.5,wL:-.5,pR:.95,pL:.95}],[T.ouvre+.08,{wR:-.42,wL:-.42,pR:-.02,pL:-.02},'o'],[T.cri+.1,{wR:.18,wL:.18}],[T.cri+.34,{wR:-.1,wL:-.1}],[T.elan,{wR:-.86,wL:-.86,pR:0,pL:0}],[T.part+.02,{wR:-.9,wL:-.9}],[T.part+.18,{wR:.62,wL:.62},'i'],[T.sorti-.02,{wR:.1,wL:.1}],
  [0,{pl:0,pr:0}],[.9,{pl:.24,pr:-.16}],[T.coup+.1,{pl:.1,pr:.16},'o'],[T.main,{pl:.1,pr:0}],[C1+.08,{pl:.3,pr:-.3},'o'],[C2+.08,{pl:-.06,pr:.1},'o'],[C3+.08,{pl:.38,pr:-.4},'o'],[3.7,{pl:-.08,pr:.1}],[T.lache,{pl:.2,pr:-.2}],[T.choc,{pl:.4,pr:-.5}],[T.coule,{pl:.4,pr:-.2}],[6.6,{pl:.3,pr:-.3}],[T.ouvre,{pl:.4,pr:-.4}],[T.elan,{pl:0,pr:0}],
  [0,{q:[90,-60,150,11,202,-20]}],[.9,{q:[110,-90,190,-60,230,-150]}],[T.coup+.2,{q:[60,-20,90,40,60,90]},'o'],[1.8,{q:[100,-60,160,10,224,-30]}],[2.3,{q:[110,-80,190,-40,250,-110]}],[C1+.14,{q:[80,-30,120,50,140,90]},'o'],[C2+.14,{q:[110,-100,190,-120,230,-200]},'o'],[C3+.16,{q:[80,-20,110,60,110,120]},'o'],[3.8,{q:[90,-40,130,40,170,60]}],[4.5,{q:[84,-40,120,40,170,50]}],[T.lache,{q:[90,-70,150,-20,210,-60]}],[T.choc,{q:[60,-170,40,-250,60,-330]}],[T.coule,{q:[60,-160,60,-230,100,-300]}],[6.62,{q:[70,-40,90,50,80,130]}],[T.ouvre,{q:[60,-20,70,70,40,150]}],[T.cri+.3,{q:[100,-60,160,0,226,-60]}],[T.elan,{q:[100,-80,180,-40,240,-120]}],[T.part+.2,{q:[50,-10,60,80,40,170]},'o'],
  /* feu : crevé, il s'épuise, s'éteint sous la lave, puis revient plus vif */
  [0,{feu:1.1,foy:1,ca:.6,ra:.3,rl:0,yeux:.5,clos:0,sou:1}],[T.coup+.1,{ca:.9,ra:.5,yeux:.8}],[C1,{ca:.9,ra:.6}],[C3+.1,{feu:1.3,ca:1,ra:1,rl:.5,yeux:1}],[3.7,{feu:.55,foy:.6,ca:.6,ra:.2,rl:.1,yeux:.4}],[T.lache,{feu:.3,foy:.4,ca:.4,ra:0,rl:0,yeux:.35}],[T.choc,{feu:.4,yeux:.6}],[T.coule,{feu:.3,foy:.5,yeux:.1}],[T.jaillit,{feu:1.4,foy:1,ca:1,ra:1,rl:1,yeux:1}],[T.cri,{feu:1.75}],[T.elan,{feu:1.5,ca:1,ra:.8,rl:.7}],[T.sorti,{feu:1.7,ca:.9,ra:.7,rl:.5}]]);
 const CAM=piste([[0,{z:1,x:480,y:270}],[T.coup,{z:1.04,x:500,y:268}],[T.main,{z:1.12,x:560,y:268}],[C3,{z:1.12,x:560,y:268}],[3.8,{z:1.08,x:560,y:280}],[T.lache,{z:1.1,x:570,y:290}],[T.choc,{z:1.08,x:560,y:300}],[5.7,{z:1.22,x:560,y:330}],[T.calme,{z:1.24,x:530,y:330}],[T.jaillit-.06,{z:1.24,x:530,y:326}],[T.ouvre,{z:1,x:480,y:270}],[T.fin,{z:1,x:480,y:270}]]);
 const SEC=[[T.coup,14,.35],[C1,9,.22],[C2,10,.22],[C3,15,.3],[T.choc,20,.5],[T.jaillit,18,.6],[T.ouvre,10,.35],[T.part+.1,12,.35]];
 const orig=t=>{const p=CORPS(t),b=reduce?0:sin(t*2)*6*(1-ez((t-T.lache+.3)/.3));return[X0+p.rx*S,Y0+p.ry*S+b]};
 function pose(t){const p=CORPS(t);p.t=t;p.brise=0;p.dosM=1;p.bas=1e9;p.bl=Q.bl;const tr=t>T.main&&t<T.plaque?sin(t*61)*3*ez((t-T.main)/.2):0;p.H[0]+=tr;p.H[1]+=tr*.6;p.ha=-1.75;p.hak=ez((t-T.main+.2)/.2)*(1-ez((t-T.plaque)/.08));return p}
 /* ---- le Veilleur, sur son bloc ---- */
 const GEST=piste([[0,{hx:23,hy:-31,sa:-1.5,le:0,ro:0,gl:.6,ca:.2,cu:0,ve:1,dx:0}],[.5,{hx:18,hy:-40,sa:-1.85,le:-.05,gl:1}],[T.tir-.06,{hx:16,hy:-42,sa:-1.9,le:-.07}],[T.tir+.07,{hx:36,hy:-28,sa:-.14,le:.1,ca:1,ve:2.6,dx:10},'i'],[T.main,{hx:34,hy:-26,sa:-.1,le:.04,ca:1.1,ve:3,dx:6}],[T.plaque,{hx:38,hy:-28,sa:-.12,le:.14,dx:16}],[T.fini,{hx:37,hy:-27,sa:-.1,le:.12,dx:16}],[3.9,{hx:25,hy:-31,sa:-1.35,le:.02,ca:.3,ve:1.2,dx:10}],
  [T.choc,{hx:24,hy:-31,sa:-1.45,le:.02}],[T.choc+.16,{hx:18,hy:-26,sa:-1.7,le:.18,ca:1.2,ve:3.6,dx:2},'o'],[5.8,{hx:24,hy:-31,sa:-1.45,le:0,ca:.3,ve:1.2,dx:2}],[6.3,{hx:26,hy:-29,sa:-1.3,le:.08,dx:12,gl:.6}],[T.jaillit-.02,{hx:26,hy:-29,sa:-1.3,le:.1,dx:14}],[T.jaillit+.16,{hx:16,hy:-40,sa:-1.15,le:-.14,ca:1.4,ve:4.4,dx:-8,gl:1},'o'],[T.cri+.3,{hx:20,hy:-38,sa:-1.2,le:-.1,ve:3.4,dx:-8}],[T.part,{hx:22,hy:-34,sa:-1.35,le:-.06,ve:2,ca:.8}],[T.sorti,{hx:24,hy:-33,sa:-1.5,le:-.12,ve:1.2,ca:.3,dx:-4}],[T.fin,{hx:24,hy:-33,sa:-1.5,le:-.1}]]);
 function heros(c,t){const g=GEST(t),y=t>T.tir-.4&&t<T.fini+.3,x=QH[0]+g.dx;c.fillStyle='rgba(6,3,14,.4)';c.beginPath();c.ellipse(x,QH[1]+46,26,4,0,0,TAU);c.fill();const r=LB.drawWatcher(c,x,QH[1],'idle',t,{sy:1,rot:g.ro,glow:g.gl,breath:!y,body:{dy:44,s:.8},hand:[g.hx,g.hy],sa:g.sa,L:78,anim:{lean:g.le,cape:g.ca,capeUp:g.cu,vent:g.ve}});return[r.lx,r.ly]}
 /* gouttes : arrachées au corps, elles suivent leur parabole et finissent dans le lac */
 function gouttes(c,x,y,u,n,v0,seed){if(u<0||u>1.6)return;const q=k3rnd(seed);for(let i=0;i<n;i++){const a=-PI/2+(q()-.5)*2.3,v=v0*(.45+.75*q()),r=2.4+q()*4.4,px=x+(q()-.5)*90+cos(a)*v*u,vy=sin(a)*v+640*u,py=y+sin(a)*v*u+320*u*u;if(py>L+6)continue;const l=Math.min(3.4,1+Math.hypot(cos(a)*v,vy)/220),b=Math.atan2(vy,cos(a)*v);c.save();c.translate(px,py);c.rotate(b);[['#c2431c',1],['#ff9a35',.72],['#ffe08a',.38]].forEach(([k,z])=>{c.fillStyle=k;c.beginPath();c.moveTo(r*z,0);c.quadraticCurveTo(r*z*.4,r*z,-r*l*z,0);c.quadraticCurveTo(r*z*.4,-r*z,r*z,0);c.fill()});c.restore()}}
 /* gerbe de lave : une nappe épaisse qui se dresse en couronne, doigts ronds inégaux qui s'écartent, s'étirent et retombent */
 function gerbeL(c,x,y,u,w,h,sd,t,creux){if(u<=0||u>=1)return;const m=u<.3?1-Math.pow(1-u/.3,2.2):1-Math.pow((u-.3)/.7,1.9),N=Math.max(5,Math.round(w/15)),q=k3rnd(sd*37+5),R=[];for(let i=0;i<N;i++)R.push([q(),q(),q()]);const o=.7+.5*Math.pow(u,.6);
  [['#b03a1c',1,0],['#e2621f',.9,3],['#ffa23c',.7,6],['#ffdf93',.42,9]].forEach(([col,k,dy])=>{const P=[[x-w*o*1.16,y+dy],[x-w*o*1.04,y+dy-h*m*.07*k]];for(let i=0;i<N;i++){const v=(i+.5)/N*2-1,[a,b,d]=R[i],hh=h*m*(.26+.84*Math.pow(a,1.25))*(1-.38*v*v)*(1-(creux||0)*(1-v*v))*k,bw=w*o/N*(.42+.42*b)*(1-.3*u)*(.55+.45*k),X1=x+v*w*o+(d-.5)*w/N*.9,l=v*w*(.1+.34*u)*(.6+d)+sin(t*7+i*2)*2,cr=y+dy-h*m*(.16+.1*d)*(1-.3*v*v)*k*(1-.6*u);P.push([X1-w*o/N*.92,cr],[X1-bw*.75+l*.35,y+dy-hh*.5],[X1-bw*.8+l*.8,y+dy-hh*.86],[X1-bw*.5+l,y+dy-hh],[X1+bw*.6+l*1.06,y+dy-hh*1.01],[X1+bw+l*.86,y+dy-hh*.84],[X1+bw*.8+l*.35,y+dy-hh*.46])}
   P.push([x+w*o*1.04,y+dy-h*m*.07*k],[x+w*o*1.16,y+dy]);c.fillStyle=col;c.beginPath();P.forEach((p,i)=>{const n=P[(i+1)%P.length],e=[(p[0]+n[0])/2,(p[1]+n[1])/2];i?c.quadraticCurveTo(p[0],p[1],e[0],e[1]):c.moveTo(p[0],p[1])});c.lineTo(x+w*o*1.16,y+dy);c.closePath();c.fill()})}
 /* rides de la lave autour d'un corps ou d'un choc : ovales qui s'élargissent à la surface */
 const rides=(c,x,u,k)=>{for(let i=0;i<3;i++){const v=(u-i*.22)/1.3;if(v<=0||v>=1)continue;const r=(40+230*(1-Math.pow(1-v,2)))*k;c.strokeStyle='rgba(255,236,176,'+.7*(1-v)+')';c.lineWidth=5*(1-v)+.6;c.beginPath();c.ellipse(x,L+13,r,r*.1,0,0,TAU);c.stroke()}};
 function scene(c,t){const p=pose(t),O=orig(t);p.sol=(L+4-O[1])/S;Q.bx=QB[0];Q.by=QB[1];Q.hx=QH[0];Q.hy=QH[1];
  const Wd=q=>[O[0]+q[0]*S,O[1]+q[1]*S];c.save();cadre(c,t,CAM,SEC);fdRec();FDN.back();
  /* la lave éclaire tout le fond quand il la frappe et quand il en sort */
  {const k=Math.max(choc(t,T.choc,.9,.1),choc(t,T.jaillit,1.2,.2));if(k>.01)colGlow(c,X0,L,420,'255,150,70',.5*k)}
  p.dos=ailes(CORPS,t,{x:46*1.0,y:-262,k:1.1,ronge:t>T.calme});
  c.save();c.translate(O[0],O[1]);c.scale(S,S);const g=COLOSSE.vif(c,p);c.restore();
  const co=Wd(g.coeur),A=(x,y)=>Wd(g.A(x,y)),B=(x,y)=>Wd(g.B(x,y)),vu=t<T.coule||t>T.jaillit-.1;
  if(t<T.choc)BLES.chute(c,Q,{pt:g.A,hpt:g.T,fa:{W:g.loin,E:g.far},na:{W:g.proche,E:g.near}},Wd,S,L+4,true);
  /* la lave ruisselle de lui : épaules, bras, ailes ; elle se tarit en montant */
  if(t>T.jaillit&&t<T.sorti){const e=t-T.jaillit,f=ez((t-T.cri+.02)/.5);[[A(-60,-226),13],[A(66,-222),14],[A(-10,-150),17],[Wd(p.H),9],[Wd(p.N),9],[B(-40,-100),12],[B(36,-100),12]].forEach(([q,w],i)=>{const fin=q[1]+(i===3||i===4?62:120);if(q[1]<L-14)X.coulee(c,q,[q[0]-6+i%3*5,fin],Math.max(0,f*1.05-i%3*.05),Math.min(.97,e/.3+.2),w*(1-.4*f),t+i*.37)})}
  if(t>5.0&&t<6.6)for(let i=0;i<4;i++){const v=((t*1.6+i*.27)%1);FXN.lambeau(c,co[0]-40+i*30,L-8-v*70,8*(1-v),40*(1-v),sin(i)*8,t*10+i)}
  FDN.dessus();
  /* il perce la surface : la lave remonte sur lui, bourrelet clair au contact */
  if(vu&&(t>T.choc-.02&&t<T.coule+.05||t>T.jaillit-.1&&t<T.ouvre+.05)){const w=t<T.coule?lerp(120,34,ez((t-5.3)/.7)):70,x=t<T.coule?lerp(co[0],Wd(p.H)[0],ez((t-5.4)/.5)):O[0];c.fillStyle='#ffe9ac';c.beginPath();c.ellipse(x,L+4,w,6+2*sin(t*17),0,0,TAU);c.fill();c.fillStyle='#ffb14e';c.beginPath();c.ellipse(x,L+8,w*1.25,7,0,0,TAU);c.fill()}
  /* 5. la chute dans la lave : couronne épaisse, seconde gerbe plus haute, gouttes, rides */
  {const u=t-T.choc,x=co[0]+10;gerbeL(c,x,L+6,u/.72,150,120,3,t);gerbeL(c,x-8,L+10,(u-.1)/.74,96,185,5,t);gouttes(c,x,L-10,u,34,430,61);if(u>0)rides(c,x,u,1)}
  {const u=t-T.coule+.04;gerbeL(c,Wd(p.H)[0],L+6,u/.5,22,24,9,t);if(u>0)rides(c,O[0]-30*S,u,.45)}
  /* 6. le silence : deux battements sous la surface, puis elle se bombe */
  T.pouls.forEach((a,i)=>{const k=choc(t,a,.34,.05)*(1+i*.4);if(k>.01){colGlow(c,X0,L+26,130*k+30,'255,226,150',.45*k);c.fillStyle='rgba(255,246,208,'+.7*k+')';c.beginPath();c.ellipse(X0,L+18,70*k+20,5*k+2,0,0,TAU);c.fill()}if(t>a)rides(c,X0,t-a,.4+i*.15)});
  if(t>7&&t<T.jaillit+.12){const k=ez((t-7)/.24),h=44*k;[['#e27435',1.15],['#f9a54c',1],['#ffdc98',.7]].forEach(([k2,z],j)=>{c.fillStyle=k2;c.beginPath();c.moveTo(X0-130*z,L+8);c.bezierCurveTo(X0-70*z,L+6,X0-54*z,L-h*z,X0,L-h*z+j*5);c.bezierCurveTo(X0+54*z,L-h*z,X0+70*z,L+6,X0+130*z,L+8);c.closePath();c.fill()})}
  /* 7. il en jaillit : colonne de lave autour de lui, puis gerbe lâchée par les ailes */
  {const u=t-T.jaillit;gerbeL(c,X0,L+6,u/.75,150,250,2,t,.72);gerbeL(c,X0,L+10,(u-.06)/.8,195,110,4,t,.5);gouttes(c,X0,L-20,u,30,560,62);if(u>0)rides(c,X0,u,1.1);const v=t-T.ouvre;if(v>0&&v<1.3){gouttes(c,A(-90,-250)[0]-40,A(0,-250)[1],v,14,330,63);gouttes(c,A(90,-250)[0]+40,A(0,-250)[1],v,14,330,64)}
   if(t>T.cri&&t<T.elan){const G=Wd(g.gueule),m=ez((t-T.cri)/.1)*(1-ez((t-T.elan+.2)/.18)),an=g.ang+p.te-.8,l=150*m*(1+.05*sin(t*37));if(l>8)COLFX.jet(c,G,[G[0]+sin(an)*l,G[1]-cos(an)*l],46*m,t,1)}
   /* le coup d'aile creuse la lave, puis sa traînée de feu monte dans la cheminée */
   const w=t-T.part-.1;gerbeL(c,X0,L+8,w/.7,200,54,8,t);if(w>0)rides(c,X0,w,1.3);if(w>-.04&&t<9.4){const s=k3rnd(71);for(let i=0;i<22;i++){const v=(w-s()*.5)/.8,x=X0+18+(s()-.5)*(70+60*v);if(v<=0||v>=1)continue;FXN.lambeau(c,x,L-70-s()*330-v*60,9*(1-v),54*(1-v),sin(i)*7,t*9+i)}}}
  const l=heros(c,t);
  /* 1. le rayon, tenu ; 2. la paume le reçoit et l'écarte ; elle est repoussée contre le torse */
  if(t<T.tir+.05)charge(c,l,ez(t/1),t);
  if(t>T.tir&&t<T.fini+.16){const f=cl((t-T.tir)/.06)*(1-ez((t-T.fini+.02)/.16)),a=1-Math.pow(1-cl((t-T.tir)/(T.coup-T.tir)),1.6),km=ez((t-T.main+.14)/.16)*(1-ez((t-T.plaque-.02)/.1)),V=A(-22,-168),M=Wd(p.H),P=mix(V,[M[0]-14,M[1]-10],km),e=1+.4*ez((t-T.plaque)/.2);rayon(c,l,P,a,f,20*e+3*sin(t*50),t);X.foyer(c,l[0],l[1],9*f+3,t*3,['#ffb84a','#ffe58a','#fffbea']);if(t>T.coup)gicle(c,P,f,t,lerp(80,120,km))}
  {const u=t-T.coup;if(u>=0&&u<1)FXN.eclats(c,co[0],co[1],u,30,['#ffe58a','#6a3a50','#ff9a35','#2c1534'],400,41,L)}
  /* 3. trois fissures : le ventre, le flanc, la racine de l'aile */
  [[B(-30,-150),-1.0,120],[A(72,-170),1.1,140],[A(-66,-240),-.75,170]].forEach(([q,a,h],i)=>jaillit(c,q,a,t-T.creve[i],h,20+i*4,50+i*9,t,L));
  /* 4. il fume, il ne tient plus que d'une aile */
  if(t>T.fini&&t<T.choc+.2)[0,1,2,3].forEach(i=>fumee(c,co[0]-30+i*22,co[1]-30-i%2*24,t-T.fini-i*.3,4,210+i));
  drawPfx();c.restore();c.drawImage(pVig(),0,0,W,H);noir(c,ez((t-T.noir[0])/(T.noir[1]-T.noir[0])))}
 return{gerbeL,gouttes,rides,/* court : en Épreuve, la scène s'arrête là, au noir */
 render(c,t,court){c.setTransform(dpr,0,0,dpr,0,0);if(t>=(court||T.noir[1])){noir(c,1);return}   /* sous la carte : rien à dessiner */
  c.save();scene(c,t);c.restore();RACCORD.pose(c,t);if(court)noir(c,ez((t-court+.5)/.45))}}})();
/* ce qu'on entend, et ce que le coup change : dégât, blessures */
const FF_SON=[
  [.15,()=>snd('orbe')],[.8,()=>snd('ailes',.9,{rate:.75})],
  [FF.coup,()=>{blesse(Q,'b');blesse(Q,'t');Q.bhp=0;sRock();sOrbHit();painCry(1,.12);say(_(`The lantern's beam pierces the Colossus's chest.`,`Le rayon de la lanterne transperce le torse du Colosse.`))}],
  ...FF.creve.map((t,i)=>[t,()=>{snd('impact-lourd-c1',.9,{rate:.9-i*.05,layer:true});snd('tintement-c1',.6,{rate:1.3+i*.2,layer:true})}]),
  ...FF.bat.map((t,i)=>[t,()=>snd('ailes',.7-i*.12,{rate:.8-i*.06})]),
  [FF.lache,()=>{painCry(.9,.13);say(_('The Colossus plunges toward the great furnace.','Le Colosse plonge vers le grand four.'))}],
  [FF.choc,()=>snd('plongeon')],
  ...FF.pouls.map(t=>[t,()=>snd('coup-sourd',.9,{rate:.6})]),
  [FF.jaillit,()=>{boom(1.2,.2);snd('feu-jet',1,{rate:.8});say(_('The Colossus bursts from the furnace, wings spread!','Le Colosse jaillit du four, ailes déployées !'))}],
  [FF.cri,()=>roar()],[FF.part,()=>snd('ailes',1,{rate:.7})]];
