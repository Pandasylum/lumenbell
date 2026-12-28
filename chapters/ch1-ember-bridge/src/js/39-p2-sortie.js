/* ===== fin de la phase II, second temps (planche docs/planches/c1-spectacle.html, validée le 24 décembre) : la surface est lisse, une lueur nage vers le Veilleur ; une main sort et s'accroche à son bloc, le Colosse se hisse,
   son visage ruisselant remplit l'écran, il s'arrache à la lave, crève la voûte et la lune entre. Suite de FONDE (39-p2-fin.js) à partir de FF.suite ; instants : FF. ===== */
const SORTIE=(()=>{const T=FF,{X,ez,cl,lerp,choc,TAU,sin,cos,mix,heurt,ailes,noir}=DEF,{calque,colle,cam,borne,eclair}=SCN,rn=s=>k3rnd(s),{gouttes}=FONDE,{gerbe}=LAVES,rides=(c,...a)=>surLac(c,()=>FONDE.rides(c,...a)),L=QLAKE,FL=QFLOOR,Z0=FD_S,X0=QB[0]+17,TA=T.suite;
/* X, Y : où sont ses pieds ; hw, nw : la main est tenue par la pierre (monde) */
const MA=[296,QH[1]+46],MB=[350,FL+4];
const CORPS=piste([
 [TA,{X:560,Y:L+470,hx:0,hy:0,b:.6,v:.3,a:.3,te:.1,ja:0,el:1,F:[-60,-40,-.5],P:[60,-30,-.5],kf:[0,0,0],kn:[0,0,0],H:[-80,-420],ho:.8,hg:0,hs:-1,N:[160,-160],no:.6,ng:0,ns:-1,pl:.2,pr:0,q:[70,-40,90,50,80,130],feu:0,foy:.6,ca:.9,ra:.6,rl:.4,yeux:0,clos:1,froid:0,sou:1,wL:1.1,wR:.9,pL:.95,pR:.95,hw:0,nw:0}],
 /* il remonte couché sur le dos, comme il a coulé : un bras d'abord */
 [T.sort-.1,{X:380,Y:L+330,H:[-10,-420],ho:.3}],[T.sort+.02,{X:372,Y:L+232}],[T.sort+.16,{X:368,Y:L+176,H:[30,-430],ho:1,hw:0},'o'],[T.prise-.1,{hw:.08,ho:1}],[T.prise,{hw:1,ho:.9,X:356,Y:L+180,pl:.4},'i'],
 [T.prise+.1,{Y:L+192,ho:.3}],[T.pousse-.14,{Y:L+188,b:.6,v:.3,a:.3}],
 /* il se hisse : le corps se redresse autour de la main */
 [T.monte+.1,{X:372,Y:L+180,b:.5,v:.26,a:.26,te:-.2}],[T.monte+.55,{X:446,Y:L+124,b:.04,v:.02,a:.02,te:-.12,ja:2,wL:.8,wR:.8,N:[60,-60]}],[T.oeil,{X:448,Y:L+116,te:-.04,clos:1,yeux:0,ja:2,b:-.02,a:-.02}],[T.oeil+.07,{clos:0,yeux:1},'o'],[T.cri-.08,{X:462,Y:L+128,b:.08,a:.06,te:-.1,ja:1,feu:.2}],
 [T.cri+.08,{X:440,Y:L+66,b:-.12,v:-.08,a:-.1,te:.18,ja:21,feu:1.4,ra:1,rl:1,ca:1,foy:1,N:[150,-190],no:1},'o'],[T.cri+.45,{X:438,Y:L+63,te:.24,ja:19}],
 /* il se ramasse sur ses bras et s'arrache d'un coup d'ailes */
 [T.bond-.12,{X:452,Y:L+140,b:-.16,v:-.14,a:-.16,te:.04,ja:6,N:[90,-70],wL:.9,wR:.9,pL:.8,pR:.8,hw:1}],[T.bond,{wL:-.5,wR:-.5,pL:.3,pR:.3,hw:1}],[T.bond+.07,{hw:0,nw:0,H:[-150,-60],N:[110,-70],ho:.7,no:.7}],
 [T.bond+.16,{X:560,Y:L+50,b:.06,v:.06,a:.1,te:.16,wL:.7,wR:.7,pL:0,pR:0},'o'],[T.ouvre,{X:X0-6,Y:L-34,b:.08,v:.1,a:.16,te:.4,ja:20,H:[-196,-206],ho:1,N:[196,-220],no:1,wL:-.1,wR:-.36,pL:-.05,pR:-.05,pl:.4,pr:-.4,feu:1.7,F:[-72,-56,-.4],P:[84,-46,-.4],q:[100,-60,160,0,226,-60]},'o'],
 [T.ouvre+.24,{X:X0,Y:L-20,te:.44,wL:.2,wR:0,H:[-188,-190],N:[188,-204]}],[T.elan,{X:X0+4,Y:L+6,b:-.08,v:-.06,a:-.1,te:.42,ja:5,wL:-.86,wR:-.86,H:[-140,-150],N:[146,-150],ho:.6,no:.6,F:[-64,-74,-.1],P:[88,-66,-.1],feu:1.5}],
 [T.part,{X:X0+6,Y:L-6}],[T.part+.08,{wL:.62,wR:.62,b:.02,v:.02,a:.03,te:.6,F:[-40,-22,-1],P:[46,-14,-1],q:[50,-10,60,80,40,170],H:[-104,-128],N:[112,-120],ho:.1,no:.1},'i'],[T.voute,{X:X0+10,Y:190,te:-.1,pL:.5,pR:.5,H:[-70,-330],N:[70,-330],hg:1,ng:1},'i'],[T.voute+.05,{Y:178}],[T.voute+.42,{X:X0+12,Y:-420,wL:.9,wR:.9,pL:.7,pR:.7},'i']]);
const pose=t=>{const p=CORPS(t),O=[p.X,p.Y],lo=w=>[(w[0]-O[0])/Z0,(w[1]-O[1])/Z0];p.t=t;p.brise=0;p.dosM=1;p.bas=1e9;p.bl=Q.bl;const a=lo(MA),b=lo(MB);p.H=mix(p.H,a,cl(p.hw));p.N=mix(p.N,b,cl(p.nw));if(t>T.oeil&&t<T.bond+.05){p.ha=-2.75;p.hak=ez((t-T.cri+.1)/.16)}if(p.nw>.05){p.nDev=1;p.ns=-1}if(t>T.cri&&t<T.bond-.2){p.te+=sin(t*47)*.014}if(t>T.monte&&t<T.monte+.5){p.H[1]+=sin(t*53)*1.4;p.N[1]+=sin(t*49)*1.4}return p};
const CAM=piste([[TA,{z:2.5,x:560,y:400,o:0}],[T.lueur+.1,{z:2.25,x:560,y:414}],[T.sort-.25,{z:2.3,x:420,y:410}],[T.sort+.12,{z:2,x:390,y:360},'o'],[T.prise,{z:2.4,x:340,y:366}],[T.prise+.4,{z:2.3,x:352,y:370}],[T.monte+.15,{z:2.2,x:372,y:366,o:0}],[T.oeil-.12,{z:3.3,o:1,x:410,y:340}],[T.cri-.05,{z:3.7,o:1}],[T.cri+.12,{z:2.5,o:.35,x:320,y:326},'o'],[T.bond-.12,{z:2.4,o:.3,x:330,y:320}],[T.bond+.2,{z:1.12,x:520,y:280,o:0},'o'],[T.ouvre+.3,{z:1.06,x:540,y:270}],[T.part,{z:1.1,x:560,y:274}],[T.voute,{z:1.02,x:490,y:266}],[T.fin,{z:1.12,x:470,y:246}]]);
const SEC=[[T.sort,6,.3],[T.prise,14,.3],[T.pousse,10,.28],[T.cri+.04,10,.6],[T.bond+.02,18,.5],[T.part+.05,12,.3],[T.voute,26,.7]];
const vise=(k,o,O)=>{const w=o.T(-52,-232),z=k.z,x=lerp(k.x,O[0]+w[0]*Z0,k.o),y=lerp(k.y,O[1]+w[1]*Z0,k.o);return borne(z,x,y)};
const GEST=piste([[TA,{hx:24,hy:-31,sa:-1.45,le:.06,ro:0,gl:.6,ca:.3,cu:0,ve:1.2,dx:10}],[T.sort-.05,{hx:26,hy:-29,sa:-1.3,le:.1,dx:12}],[T.sort+.14,{hx:16,hy:-40,sa:-1.15,le:-.12,ca:1.2,ve:3.6,dx:-4,gl:1},'o'],[T.prise+.12,{hx:18,hy:-40,sa:-.95,le:-.16,dx:-14}],[T.oeil,{hx:20,hy:-40,sa:-.8,le:-.14,ca:.4,ve:1.6}],[T.cri+.12,{hx:12,hy:-36,sa:-1.3,le:.2,ca:1.6,ve:5.4,dx:-22},'o'],[T.bond+.2,{hx:18,hy:-38,sa:-1.25,le:-.1,ca:1.2,ve:4,dx:-20}],[T.part,{hx:22,hy:-34,sa:-1.35,le:-.06,ve:2,ca:.8}],[T.voute+.2,{hx:22,hy:-34,sa:-1.45,le:-.14,ve:1.4,ca:.4,dx:-12}],[T.fin,{hx:24,hy:-33,sa:-1.5,le:-.12,ca:.2,ve:1,dx:-8}]]);
function heros(c,t){const g=GEST(t),x=QH[0]+g.dx;c.fillStyle='rgba(6,3,14,.4)';c.beginPath();c.ellipse(x,QH[1]+46,26,4,0,0,TAU);c.fill();LB.drawWatcher(c,x,QH[1],'idle',t,{sy:1,rot:g.ro,glow:g.gl,breath:true,body:{dy:44,s:.8},hand:[g.hx,g.hy],sa:g.sa,L:78,anim:{lean:g.le,cape:g.ca,capeUp:g.cu,vent:g.ve}})}
/* le trou dans la voûte : la nuit, ses bords de pierre rompus */
const TROU=[[628,-20],[640,14],[632,30],[662,40],[676,58],[700,50],[722,66],[748,54],[770,62],[784,40],[812,34],[804,12],[822,-20]];
/* les rais de lune : de x à x au bord du trou, force ; ils partent du bord rompu et s'écartent en descendant */
const RAIS=[[640,662,.45],[666,704,1],[709,722,.35],[726,772,.85],[779,804,.5]];
const bordTrou=x=>{for(let i=2;i<11;i++){const a=TROU[i],b=TROU[i+1];if(x<=b[0])return lerp(a[1],b[1],cl((x-a[0])/(b[0]-a[0])))}return 34};
const rai=(c,[a,b,f],k,n)=>{const G=c.createLinearGradient(0,30,0,lerp(L-90,L,f));G.addColorStop(0,'rgba(176,190,255,'+.15*k*f+')');G.addColorStop(.55,'rgba(170,186,255,'+.07*k*f+')');G.addColorStop(1,'rgba(170,186,255,0)');c.fillStyle=G;
 /* quatre nappes emboîtées : le bord du rai se fond */for(let j=0;j<4;j++){const e=(j-1.6)*(1+n%2*.5),bas=x=>560+(x-650)*1.53,P=[[a-e,bordTrou(a)-4]];TROU.forEach(q=>{if(q[0]>a+2&&q[0]<b-2&&q[1]>20)P.push([q[0],q[1]-4])});P.push([b+e,bordTrou(b)-4],[bas(b)+e*7,L],[bas(a)-e*7,L]);c.beginPath();P.forEach((q,i)=>c[i?'lineTo':'moveTo'](q[0],q[1]));c.closePath();c.fill()}};
function voute(c,t){const u=t-T.voute;if(u<0)return;c.save();c.beginPath();TROU.forEach((q,i)=>c[i?'lineTo':'moveTo'](q[0],q[1]));c.closePath();c.fillStyle='#0d0a1e';c.fill();c.lineJoin='round';c.strokeStyle='#1a1030';c.lineWidth=10;c.stroke();c.save();c.clip();const g=c.createLinearGradient(0,-20,0,64);g.addColorStop(0,'#3a4690');g.addColorStop(1,'#8c9be0');c.fillStyle=g;c.beginPath();TROU.forEach((q,i)=>c[i?'lineTo':'moveTo'](725+(q[0]-725)*.9,q[1]-7));c.fill();const s=rn(5);c.fillStyle='#eef0ff';for(let i=0;i<16;i++)c.fillRect(640+s()*170,-10+s()*58,1.6,1.6);c.restore();
 /* pierres du bord : la tranche prend la lune */for(let i=1;i<TROU.length-1;i++){const a=TROU[i],b=TROU[i+1]||a;c.strokeStyle=i%2?'rgba(190,200,250,.8)':'rgba(140,130,196,.7)';c.lineWidth=1.8;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
 /* les briques rompues du conduit */[[640,34,.3],[676,62,-.2],[742,60,.15],[792,42,-.35],[708,58,.4]].forEach(([x,y,a],i)=>{c.save();c.translate(x,y);c.rotate(a);c.fillStyle=i%2?'#4a2c50':'#6a3f58';c.fillRect(-13,-6,26,11);c.fillStyle='rgba(200,206,250,.55)';c.fillRect(-13,-6,26,2);c.restore()});c.restore();
 /* le rayon de lune, avec la neige du dehors */const k=ez((u-.25)/.7);if(k>0){RAIS.forEach((r,i)=>rai(c,r,k*(1+.08*sin(t*1.1+i*2)),i));const n=rn(23);for(let i=0;i<46;i++){const v=((t*(.16+.12*n()))+n())%1,x=655+n()*140-v*70+sin(t*1.3+i)*9,y=36+v*390;if(u<v*1.8)continue;c.fillStyle='rgba(236,240,255,'+.9*k*(1-v*v)+')';c.beginPath();c.arc(x,y,1+n()*1.7,0,TAU);c.fill()}}}
/* la voûte qui retombe dans la lave : pans de maçonnerie, blocs, briques et éclats, avec les pierres taillées du pont (29-contres-pont.js) */
const PANS=[[62,34],[40,24],[24,12],[30,20],[22,11],[15,12],[10,7],[20,13]];
/* une brique : le bloc taillé du pont, réduit, sa tranche éclairée reste fine */
const brique=(c,x,y,l,h,r,i)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(.45,.45);RIP.outils.bloc(c,0,0,l/.45,h/.45,0,i,0);c.restore()};
/* un pan de voûte : des rangs de briques encore liés, au bord rompu */
const pan=(c,x,y,r,i,z)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(z,z);[[-21,-13,22],[2,-13,23],[-30,0,18],[-10,0,21],[13,0,22],[-18,13,23],[6,13,20],[25,-12,15]].slice(0,i?6:8).forEach(([a,b,l],j)=>brique(c,a,b,l,12.4,(q0(i+j)-.5)*.06,j*3+i));c.restore()};
const q0=i=>.5+.5*sin(i*7.3);
function eboulis(c,t){const u=t-T.voute;if(u<0||u>1.6)return;const q=rn(91);for(let i=0;i<34;i++){const x0=640+q()*170,d=q()*.42,vx=(q()-.5)*150,[l,h]=PANS[i<3?i:2+i%6],z=.8+q()*.45,s=l*z/3,w=u-d,tp=.95+q()*.1;if(w<0)continue;const y=40+60*w+360*w*w;if(y>L+4){const f=w-(-60+Math.sqrt(3600+1440*(L-36)))/720;if(f<.5&&s>9)gerbe(c,x0+vx*(w-f),L+6,f/.5,10+s,16+s*2,i,t);continue}const ro=w*(i%2?1:-1)*(l>35?1.3:2.4+q0(i)*3)+i;if(l<16)RIP.outils.eclat(c,x0+vx*w,y,s*1.5,ro,i);else if(l>35)pan(c,x0+vx*w,y,ro,i,z);else brique(c,x0+vx*w,y,l*z,h*z,ro,i)}k3fumee(c,725,60,u,6,31)}
/* ce qui se passe à la surface s'arrête au quai */
const surLac=(c,f)=>{c.save();LAVES.lac(c);f();c.restore()};
function scene(c,t){const p=pose(t),o=COLOSSE.os(p),O=[p.X,p.Y],k=vise(CAM(t),o,O),Wd=q=>[O[0]+q[0]*Z0,O[1]+q[1]*Z0];Q.bx=QB[0];Q.by=QB[1];Q.hx=QH[0];Q.hy=QH[1];p.sol=(L+4-O[1])/Z0;
 c.save();cam(c,k,SEC,t);fdRec();FDN.back();voute(c,t);
 const f=cl((t-T.monte-.12)/1.25)*1.25+cl((t-T.bond)/.5)*.5;
 {const e=Math.max(choc(t,T.sort,.8,.1),choc(t,T.bond,1.1,.15));if(e>.01)colGlow(c,O[0],L,420,'255,150,70',.5*e)}
 /* une lueur nage sous la lave, vers le Veilleur */
 const bat=[T.lueur+.05,T.lueur+.5,T.sort-.3].reduce((s,a)=>Math.max(s,choc(t,a,.32,.05)),0),nx=lerp(690,366,ez((t-T.lueur)/(T.sort-T.lueur-.02)));
 p.dos=t<T.bond-.2?null:ailes(CORPS,t,{x:46,y:-262,k:1.1,ronge:1});let g,corps=null;const visible=t>T.sort-.12,tenue=t<T.bond+.08&&(p.hw>.5||p.nw>.5);   /* tenue : une main est agrippée au rebord */
 const lim=t<T.monte+.38;if(visible){if(f<LAVES.part||tenue){const x=calque('a',c);corps=x;x.save();x.translate(O[0],O[1]);x.scale(Z0,Z0);g=COLOSSE.vif(x,p);x.restore();LAVES.enduit(x,O,f,t,[Wd(p.H),Wd(o.far)]);if(lim){/* tant que seul le bras est sorti, on ne voit que lui ; puis l'épaule et le corps suivent */const a=Wd(o.far),b=Wd(p.H),e=Math.pow(cl((t-T.monte+.04)/.4),2)*520;x.globalCompositeOperation='destination-in';x.lineCap=x.lineJoin='round';x.lineWidth=60+e;x.strokeStyle='#000';x.beginPath();if(e<30)x.moveTo(a[0]-26,a[1]+30);else{x.moveTo(a[0]-8,a[1]+80);x.lineTo(a[0]-8,a[1]+14)}x.lineTo((a[0]+b[0])/2+8,(a[1]+b[1])/2);x.lineTo(b[0],b[1]);x.lineTo(b[0]-20,b[1]-30);x.stroke();x.globalCompositeOperation='source-over'}colle(c,x)}else{c.save();c.translate(O[0],O[1]);c.scale(Z0,Z0);g=COLOSSE.vif(c,p);c.restore()}}
 /* gouttes épaisses sous le menton, les cornes, les bras */
 if(g&&t>T.monte+.1&&t<T.part){const e=ez((t-T.elan+.1)/.3);[[g.gueule,9],[g.T(-60,-196),7],[g.T(18,-250),6],[g.A(-70,-226),12],[g.A(66,-222),13],[g.A(0,-150),14]].forEach(([q,w],i)=>{const a=Wd(q);if(a[1]<L-10&&i!==2&&i!==5)LAVES.coulure(c,a,w,t,i,(1-e)*ez((t-T.monte-.1)/.3))})}
 FDN.dessus();
 {const n=.46*ez((t-TA-.05)/.35)*(1-ez((t-T.sort+.24)/.12));if(n>0){c.fillStyle='rgba(28,5,26,'+n+')';c.fillRect(-200,-100,1400,800)}}
 /* la surface se bombe devant ce qui avance, puis s'ouvre quand le bras la crève */
 if(t<T.sort+.3){const a=ez((t-TA-.1)/.3);[T.lueur+.05,T.lueur+.5].forEach(b=>{if(t>b)rides(c,lerp(690,366,ez((b-T.lueur)/(T.sort-T.lueur-.02))),t-b,.4)});LAVES.bosse(c,nx+16*ez((t-T.sort+.3)/.3),t,bat,a*(1-ez((t-T.sort-.02)/.2)),ez((t-T.sort+.25)/.25))}
 /* la pierre s'écrase sous ses doigts */
 {const m=[304,QH[1]+45],u=t-T.prise;if(u>=0){c.save();c.translate(m[0],m[1]+1);c.lineCap='round';const e=ez(u/.12);[[[0,0],[-14,3],[-30,1],[-46,5]],[[4,0],[9,12],[5,26],[9,40]],[[-4,2],[-8,14],[-5,24]]].forEach(P=>X.brisure(c,P,e,2.6,'#1c1026',1));c.restore();FXN.eclats(c,m[0],m[1],u,16,['#8a6074','#5a3950','#ffb45a'],230,60,L);heurt(c,m[1],m[0],u,.5,70,-1)}}
 /* la main agrippée passe devant le rebord */
 if(visible&&tenue){c.save();c.beginPath();c.rect(180,120,166,L-120);c.clip();colle(c,corps);c.restore()}
 /* gerbes */
 {const u=t-T.sort,x0=Wd(o.far)[0]-28;gerbe(c,x0,L+7,(u+.07)/.42,40,120,3,t);gouttes(c,x0,L-6,u+.05,9,330,61);if(u>0)rides(c,366,u,.5);/* tant que le bras pèse sur le rebord, la lave bouillonne autour de lui */for(let j=0;j<8;j++){const b=T.sort+.22+j*.13;if(b<T.monte+.05)gerbe(c,x0+26+15*sin(j*2.4),L+9,(t-b)/.55,52+10*sin(j*4),46+16*sin(j*1.7+1),50+j,t)}const m=t-T.monte-.06;gerbe(c,448,L+7,m/.62,84,92,7,t);gouttes(c,430,L-10,m,20,380,65);if(m>0)rides(c,440,m,.7)}
 /* la lave remonte autour de ce qui en sort : son bras, puis lui */
 if(visible&&t<T.bond+.1&&p.Y<L+250)surLac(c,()=>{const q=ez((t-T.monte)/.45);LAVES.pied(c,lerp(Wd(o.far)[0]-20,O[0]-6,q),L-2,t-T.sort,t,1+.75*q,(t-T.bond+.02)/.12)});
 if(g&&t>T.cri+.04&&t<T.bond){const G=Wd(g.gueule),u=t-T.cri-.04,m=ez(u/.08)*(1-ez((u-.4)/.15));colGlow(c,G[0],G[1],70*m,'255,190,90',.7*m);const q=rn(47);for(let i=0;i<40;i++){const t0=q()*.4,w=q(),e=q(),v=(u-t0)/(.35+.2*w);if(v<=0||v>=1)continue;const an=Math.PI+(e-.5)*1.7,d=v*(120+190*w),x=G[0]+cos(an)*d,y=G[1]+sin(an)*d*.8+v*v*40,r=(1.2+2.2*w)*(1+v*.6);c.save();c.translate(x,y);c.rotate(Math.atan2(sin(an)*.8+v*.5,cos(an)));[['#c2431c',1],['#ff9a35',.72],['#ffe08a',.38]].forEach(([col,z])=>{c.fillStyle=col;c.beginPath();c.ellipse(0,0,r*z*(3.2-v),r*z*.62,0,0,TAU);c.fill()});c.restore()}}
 {const u=t-T.bond;LAVES.arrache(c,u,t,T.ouvre-T.bond,X0);gouttes(c,540,L-20,u,34,540,62);if(u>0)rides(c,540,u,1.1);const v=t-T.ouvre;if(g&&v>-.1&&v<1.2){const a=Wd(g.A(-150,-300)),b=Wd(g.A(150,-300));gouttes(c,a[0],a[1],v+.1,16,330,63);gouttes(c,b[0],b[1],v+.1,16,330,64)}
  if(g&&t>T.ouvre-.05&&t<T.elan){const G=Wd(g.gueule),m=ez((t-T.ouvre+.05)/.1)*(1-ez((t-T.elan+.2)/.18)),an=g.ang+p.te-.8,l=150*m*(1+.05*sin(t*37));if(l>8)COLFX.jet(c,G,[G[0]+sin(an)*l,G[1]-cos(an)*l],46*m,t,1)}
  const w=t-T.part-.04;gerbe(c,X0,L+8,w/.7,200,60,8,t);if(w>0)rides(c,X0,w,1.3);if(w>-.04){const s=rn(71);for(let i=0;i<26;i++){const v=(w-s()*.4)/.7,x=X0+10+(s()-.5)*(70+60*v);if(v<=0||v>=1)continue;FXN.lambeau(c,x,L-70-s()*340-v*60,9*(1-v),54*(1-v),sin(i)*7,t*9+i)}}}
 {const u=t-T.voute;if(u>-.02&&u<.5){k3contact(c,[725,52],u,120,41,['#fffbea','#ffe58a','#ff9a35','#2c1534'])}}
 eboulis(c,t);heros(c,t);drawPfx();c.restore();
 c.drawImage(pVig(),0,0,W,H);{const u=t-T.voute;if(u>0&&u<.12)eclair(c,'#dfe4ff',.4*(1-u/.12))}noir(c,ez((t-T.noir[0])/(T.noir[1]-T.noir[0])))}
return{scene}})();
