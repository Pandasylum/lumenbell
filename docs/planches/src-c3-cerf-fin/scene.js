/* ================= La fin du Cerf : la scène ================= */
const FIN_=(()=>{const FC=BN.FC,T=FC.T,osc=FC.osc,B=.84,wx=p=>[700+p[0]*B,498+p[1]*B];
const D=13.2;                          /* durée de la scène, depuis le contre (aujourd'hui 11,6) */
const L0=FC.lanterneTient(T.l3),LR=[446,503];   /* la lanterne : d'où elle part, où elle s'arrête */
const lx=FC.piste([[T.l3,L0[0]],[T.lant,L0[0]-22],[5.9,L0[0]-74],[6.3,560],[6.75,482],[7.25,LR[0]-8],[7.55,LR[0]]]);
function lanterne(c,v){if(v<T.l3)return;const f=cl((v-T.l3)/(T.lant-T.l3),0,1),b1=v>T.lant&&v<5.91?Math.sin((v-T.lant)/.28*Math.PI)*17:0,b2=v>5.91&&v<6.07?Math.sin((v-5.91)/.16*Math.PI)*6:0,x=lx(v),y=(f<1?lerp(L0[1],LR[1]-13,f*f):LR[1]-13)-b1-b2+osc(v,T.flanc,-5,18,.3);
  /* elle roule : l'angle suit la distance ; puis elle se redresse et se balance sur son socle */
  const ro=-(L0[0]-22-Math.min(L0[0]-22,x))/17,set=sm(pg(v,6.9,7.5)),tr=Math.round(ro/TAU)*TAU-.3,a=f<1?-.3-.5*f:lerp(ro-.8,tr,set)+osc(v,7.45,.22,11,.12);
  const h=cl((LR[1]-13-y)/170,0,1);c.fillStyle='rgba(6,18,26,'+(.55-.4*h)+')';c.beginPath();c.ellipse(x,LR[1]+3,15+10*h,3.6,0,0,TAU);c.fill();LB.drawLantern(c,x,y,0,null,a,0);
  /* la flamme du Veilleur se reflète sur le laiton quand il approche */const w=sm(pg(v,9.7,10.9));if(w>0){c.save();c.translate(x,y);c.rotate(a);c.globalAlpha=.75*w;c.strokeStyle='#ffd58a';c.lineWidth=1.6;c.lineCap='round';c.beginPath();c.moveTo(-10,-8);c.lineTo(-8.4,10);c.stroke();c.lineWidth=1;c.beginPath();c.moveTo(-11,-10);c.lineTo(-4,-15);c.stroke();c.restore()}}
/* le bois brisé qui gisait au sol : la tornade du contre l'emporte et le repose plus près de nous */
const AX=FC.piste([[.9,478],[1.12,520],[1.38,480],[1.95,404],[2.2,394]]),AY=FC.piste([[.9,494],[1.14,350],[1.36,300],[1.95,490,'c'],[2.07,482],[2.2,490,'c']]),AR=FC.piste([[.9,-1.42],[1.95,-1.1-TAU],[2.2,-1.16-TAU]]);
function boisTombe(v){return v<.9?ANT_REST:{x:AX(v),y:AY(v),rot:AR(v)}}
function morceau(c,v){const a=boisTombe(v),S=BN.SP();c.save();if(v>1.8){c.fillStyle='rgba(8,24,34,.4)';c.beginPath();c.ellipse(a.x-60,a.y+13,120,7,0,0,TAU);c.fill()}c.translate(a.x,a.y);c.rotate(a.rot);c.scale(B*1.22,B*1.22);c.translate(12,14);const e=S.rN2;c.drawImage(e.e,e.x0,e.y0,e.w,e.h);c.restore()}
/* poussière de sous-bois : volutes en trois tons plats, sans halo */
let BF=null;const bf=()=>BF||(BF=[0,1,2,3].map(k=>BN.spr(-46,-40,46,40,c=>{const r=rnd(60+k*17),bl=(x,y,R,col,a)=>{const g=c.createRadialGradient(x,y,R*.15,x,y,R);g.addColorStop(0,'rgba('+col+','+a+')');g.addColorStop(.55,'rgba('+col+','+a*.62+')');g.addColorStop(1,'rgba('+col+',0)');c.fillStyle=g;c.beginPath();c.arc(x,y,R,0,TAU);c.fill()};
  for(let i=0;i<6;i++){const a=i/6*TAU+r();bl(Math.cos(a)*15,Math.sin(a)*11+4,15+r()*6,'62,86,90',.5)}for(let i=0;i<5;i++)bl(-14+r()*30,-10+r()*12,11+r()*6,'116,138,134',.4);for(let i=0;i<3;i++)bl(-4+r()*20,-13+r()*7,7+r()*4,'170,180,160',.34)},1.4)));
function volute(c,x,y,R,a,al,k){if(al<=.01)return;const s=bf()[k&3];c.save();c.globalAlpha*=al;c.translate(x,y);c.rotate(Math.sin(a)*.5);c.scale(R/27,R/27);c.drawImage(s.e,s.x0,s.y0,s.w,s.h);c.restore()}
function nuage(c,x,y,d,w,h,n,seed,o){o=o||{};const du=o.d||1.5;if(d<0||d>du)return;const r=rnd(seed);for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,dl=r()*.12,e=cl((d-dl)/(du-dl),0,1),k=ez(Math.min(1,e*1.6)),X=x+u*w*(.35+.75*k)+(o.vx||0)*d,Y=y-Math.sin(Math.min(1,e*1.2)*Math.PI*.6)*h*(.3+r()*.7)*(1-.5*Math.abs(u)),R=(12+r()*17)*(.5+.9*k);volute(c,X,Y,R,r()*6+u*d*1.4,(o.a||.85)*Math.min(1,e*9)*(1-sm(pg(e,.35,1))),i)}}
/* feuilles que le choc décroche de la voûte, et vague de feuilles qui passe quand il s'éteint */
function voute(c,v,t0,n,seed){const d=v-t0;if(d<0||d>6)return;const r=rnd(seed);for(let i=0;i<n;i++){const x0=r()*W*1.1-30,dl=r()*.7,sp=70+r()*60,yS=452+r()*84,y0=20+r()*70,e=d-dl,ph=r()*6,s=5+r()*5;if(e<0)continue;const y=y0+e*sp,al=y<yS?1:1-pg((y-yS)/sp,.6,2);if(al<=0)continue;c.save();c.globalAlpha=al*Math.min(1,e*6);leafA(c,x0+Math.sin(Math.min(y,yS)*.03+ph)*22-e*8,Math.min(y,yS),s,ph+(y<yS?e*2.2:(yS-y0)/sp*2.2),LEAF[i%4]);c.restore()}}
function souffle(c,v){const t0=7.35,d=v-t0;if(d<0||d>4.6)return;const r=rnd(77);for(let i=0;i<46;i++){const dl=r()*1.1,e=d-dl,sp=150+r()*150,x0=760-r()*230,y0=486-r()*70,ph=r()*6,s=4+r()*5,am=20+r()*40;if(e<0)continue;const u=e/3.2;if(u>1)continue;const x=x0-ez(u)*sp*2.6+Math.sin(e*2+ph)*14,y=y0-Math.sin(u*2.4)*am*2.6-u*u*120+Math.sin(e*3+ph)*8;c.save();c.globalAlpha=Math.min(1,e*4)*(1-sm(pg(u,.7,1)));if(i%4)leafA(c,x,y,s,ph+e*3,LEAF[i%4]);else SN.petale(c,x,y,s*.9,ph+e*3,i,1);c.restore()}}
/* le sève quitte le corps : gouttes lentes qui suivent les racines, rentrent en terre et y dessinent un réseau */
const RES=[[610,506,430,520],[640,508,560,534],[720,510,700,538],[800,508,860,534],[840,504,948,516]];
function sevSol(c,v){const g=v-7.25;if(g<=0)return;const a=sm(pg(g,0,1.2))*(1-.72*sm(pg(g,3.2,5.6)));RES.forEach(([x0,y0,x1,y1],i)=>{const k=ez(cl((g-i*.14)/2,0,1)),P=[];for(let j=0;j<=16*k;j++){const u=j/16;P.push([lerp(x0,x1,u),lerp(y0,y1,u)+Math.sin(u*9+i*2)*4*(1-u*.4)])}if(P.length>2){c.globalAlpha=1;BN.tr(c,P,'rgba(150,190,86,'+.42*a+')',1.7);const h=P[P.length-1];if(k<1){c.fillStyle='rgba(214,236,142,'+.9*a+')';c.beginPath();c.ellipse(h[0],h[1],4,1.6,0,0,TAU);c.fill()}}})}
/* pousses qui lèvent autour de lui */
function pousses(c,v,t){const r=rnd(31);for(let i=0;i<15;i++){const x=606+r()*330,y=503+r()*26,g=v-8.6-r()*2,h=8+r()*11,q=r();if(g<=0)continue;const k=ez(cl(g/1.1,0,1)),w=Math.sin(t*1.4+i)*1.4;c.strokeStyle='#5f8a3c';c.lineWidth=1.5;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+w*.4,y-h*k*.6,x+w,y-h*k);c.stroke();FC.feuille(c,x+w*.6,y-h*k*.6,4.6*k,-.5,i);FC.feuille(c,x+w*.6,y-h*k*.7,4.6*k,-2.6,i+1);if(q>.66)BN.poser(c,x+w,y-h*k-1,.42*cl((g-.7)/.6,0,1),i,i%3,0)}}
/* lucioles qui montent du corps, une à une */
function lucioles(c,v,t){const r=rnd(91);for(let i=0;i<14;i++){const x=600+r()*300,g=v-7.95-r()*3.1,sp=16+r()*18;if(g<=0)continue;const y=470-g*sp,bl=.45+.55*Math.max(0,Math.sin(t*2.1+i*1.9)),al=Math.min(1,g*2)*bl*(1-pg(g,3.6,5));if(al>.02)SN.firefly(c,x+Math.sin(t*.8+i)*16,y,al)}}
/* éclats de bois : poitrail, sabots qui retombent, flanc */
let ECL=null;const eclats=(c,v)=>{ECL=ECL||[[makeChunks(811,11,650,330,360,506,0),T.hit],[makeChunks(821,9,640,470,260,508,0),T.pose],[makeChunks(831,6,740,470,460,512,0),T.flanc]];for(const [L,t0] of ECL)if(v>=t0){c.save();const k=1-.0;c.globalAlpha=k;BN.chunks(c,L,v-t0);c.restore()}};
/* le Brame muet : la gueule s'ouvre, il ne sort qu'une haleine */
function haleine(c,v){const r=rnd(12);for(let i=0;i<10;i++){const g=v-T.brame-.32-i*.085;if(g<0||g>1.5)continue;const P=FC.pose(T.brame+.32+i*.085,0),q=wx(P.hp([-92,60])),u=g/1.5;volute(c,q[0]-60*ez(u)-10*r(),q[1]-34*u+(r()-.5)*16,6+20*ez(u),i+g,.5*Math.min(1,g*8)*(1-u),i)}}
const secousse=v=>bump(v,T.pose-.01,T.pose+.03,T.pose+.5)*6+bump(v,T.genou-.01,T.genou+.03,T.genou+.35)*4+bump(v,T.flanc-.01,T.flanc+.03,T.flanc+.8)*11+bump(v,T.tete-.01,T.tete+.03,T.tete+.4)*5;
/* la secousse ne doit jamais découvrir le bord du décor : on garde une marge */const borne=(p,L,z)=>{const m=(L-L/z)/2,g=Math.min(14,m*.9),h=L/2/z;return Math.max(h+g,Math.min(L-h-g,p))};
/* caméra : un seul trajet, sans coupe. Elle se serre pendant qu'il lutte, s'ouvre pour la chute, descend sur la lanterne morte, puis recule */
const cz=FC.piste([[2.05,1],[2.5,1.035],[4.45,1.16],[5.55,1.14],[6.5,1.06],[7.4,1.07],[9.5,1.9],[10,1.92],[12.8,1.08],[D,1.07]]),cx=FC.piste([[2.2,480],[4.45,548],[5.55,560],[6.5,507],[7.4,507],[9.5,560],[10,556],[12.8,500],[D,499]]),cy=FC.piste([[2.2,270],[4.45,290],[5.55,304],[6.5,286],[7.4,288],[9.5,432],[10,430],[12.8,290],[D,289]]);
/* le Veilleur : il se campe à chaque choc, protège sa flamme, puis marche jusqu'à la lanterne morte */
const PAS=[9.0,11.2],dxH=FC.piste([[PAS[0],0],[PAS[0]+.25,8],[PAS[1]-.25,104],[PAS[1],112]]);
function hero(v){if(v<1.8)return null;
  if(v>=PAS[0]&&v<PAS[1])return{pose:'walk',o:{vit:52},dx:dxH(v)};
  const dx=v>=PAS[1]?112:0;
  if(v>T.flanc-.12&&v<7.9)return{pose:'block',o:{k:sm(pg(v,T.flanc-.12,T.flanc+.02))*(1-sm(pg(v,7.35,7.85)))},dx};
  return{pose:'idle',o:{},dx}}
/* le villageois délivré : assommé, il se relève et file derrière le Veilleur */
function villageoisF(c,v,T_){const x0=SHIELD[0]+114,up=1-sm(pg(v,2.9,3.7)),w=pg(v,3.75,5.9),x=lerp(x0,128,w),m=w>0&&w<1;VIL.villageois(c,x,GYW+(m?4:2),PORT.s,T_,{k:1,ph:x*.11,still:!m,lie:up,a:1})}
function scene(c,u,T_,v){FC.choc.v=osc(v,T.hit,1,20,.12)+osc(v,T.pose,.5,20,.14)+osc(v,T.flanc,1.3,18,.1)+osc(v,T.tete,.5,20,.14);
  DEC.envol(v>=T.pose-.1?T_-v+T.pose-.1:-99);
  const gl=9.2,ag=[0,1,2].map(n=>v-gl-n*1.5);DEC.ringBell(v>=gl?ag:[]);
  const k=v-T.hit,VV=RGT.vc,ca=u-v,imp=ca+CT.hit,vk=Math.min(1,RG.k(u,VV.fin[0],VV.fin[1],imp,VV.fin[2]))*RG.fade('ultc',T_)*VV.finK,z=cz(v);
  frame(c,T_,{mute:1,cu:v,big:1,shake:cShake(v,1)+secousse(v),bars:.38*sm(pg(v,2.3,3.2)),glas:v>gl&&v<gl+4.5?(v-gl)%1.5/1.5:null,cam:z>1.001?[z,borne(cx(v),W,z),borne(cy(v),H,z)]:null,
    hero:null,under:c=>{RG.veil(c,vk);armDown(c,1);sevSol(c,v)},
    boss:c=>{villageoisF(c,v,T_);eclats(c,v);
      /* derrière lui, la poussière du flanc */nuage(c,770,500,v-T.flanc,230,96,20,41,{d:2.1});
      FC.cerf(c,v,T_);lanterne(c,v);morceau(c,v);pousses(c,v,T_);lucioles(c,v,T_);
      /* devant lui */nuage(c,650,506,v-T.pose,90,44,10,42,{d:1.1});nuage(c,660,508,v-T.genou,80,34,9,43,{d:1});nuage(c,730,520,v-T.flanc,250,58,20,44,{d:1.7});nuage(c,540,512,v-T.tete,90,40,10,45,{d:1.3});nuage(c,L0[0]-22,508,v-T.lant,24,14,5,46,{d:.6});haleine(c,v)},
    mid:c=>RG.dim(c,vk),
    over:(c,L)=>{if(k>0&&k<1.5)hardeLeaves(c,k,600,true);const P=v>=.9?FC.pose(v,T_):null,p=P?wx(P.tb([-66,-220])):CHEST;contre(c,u,ca,L,p,'tornade',145,{big:1,dis:[1.15,1.85],gy:CY+4,gx:CX-60,r:56});
      [[T.hit,26,9,340],[T.b2,14,19,280],[T.b3,16,29,300]].forEach(([a,n,s,q])=>{if(v>=a&&v<a+.6)shards(c,p[0],p[1],v-a,n,['#a77f50','#dccba4','#42372b','#2c2621'],q,s)});
      [T.l1,T.l2,T.l3].forEach((a,i)=>shards(c,p[0]-6+i*8,p[1]+8,v-a,7,['#a77f50','#826f50','#42372b'],120,51+i));shards(c,L0[0]-24,504,v-T.lant,7,['#8f855f','#504532'],110,61);
      voute(c,v,T.hit,18,301);voute(c,v,T.flanc+.05,34,302);souffle(c,v)}})}
/* voile sombre derrière la carte de fin, comme aujourd'hui */
/* le bois du chef, resté au sol depuis la phase II : aspiré, puis jeté hors du champ */
function bois2(c,e){const P0=P2.ramure.sol[1],q=cl((e-.6)/1.4,0,1),x=q<.35?lerp(P0[0],690,sm(q/.35)):lerp(690,1330,(q-.35)/.65),y=P0[1]-Math.sin(Math.min(1,q*1.25)*Math.PI*.62)*330;CH.morceau(c,2,x,y,P0[2]+q*9,1)}
return{D,scene,hero,T,bois2}})();
const ULT0=SC.ultc.fn;SC.ultc.fn=(c,lt,T)=>{const v=lt-CA();if(!FINV.on||v<0)return ULT0(c,lt,T);FINV.hero=FIN_.hero;if(v<.9){ULT0(c,lt,T);return}FIN_.scene(c,lt,T,v)};
