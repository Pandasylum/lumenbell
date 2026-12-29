/* ---------- La septième tour du hub : sa révélation, puis la tour elle-même (planche validée docs/planches/hub-septieme.html, décision docs/decisions/2026-12-25-hub-septieme-tour.md) ----------
   N'existe que si HUB_CH a une entrée VII (10-hub.js) ; sans elle, le hub a six tours, le point blanc du centre, et rien d'ici n'est peint ni chargé.
   RV : le temps de la scène. Tout se lit dans RV.t (s) : une image ne dépend que de lui. Jouée une fois, au premier retour sur le hub une fois le Chapitre VI fini (septDue, 10-hub.js).
   RV.on : la scène se joue ; RV.out : la tour est là pour de bon ; RV.scelle : choix du Chapitre VI (vrai = tour VI gardée, sa cloche répond) ; RV.doux : mouvement réduit, un simple fondu.
   SEPT(K) : le dessin, appelé par HB (09-hub-scene.js), qui lui prête ses matières et ses calques. Sons : paquet « nuit » (build/build_site.py), chargé avec la scène. */
const RV_T={vi:.7,deja:2.1,mus:3.1,ex:[3.6,4.45,5.3,6.15,7,7.85],exd:.5,noir:8.4,ui:[.8,26,27],   /* deja : départ de la scène quand la tour VI a déjà été fêtée ; ui : les boutons s'effacent en ui[0] s, reviennent de ui[1] à ui[2] */
  voile:[2.9,8.7,17.8,24],                       /* bancs de nuages : arrivent devant la lune, puis finissent leur route */
  bat:[10,11.4,12.7],leve:[13.4,20.6],cloche:22.2,onde:1.15,   /* trois battements ; la tour monte ; sa cloche ; temps de l'onde jusqu'aux six tours (s) */
  zoom:[8.4,13.4,20,25.8,.07],musr:25.4,fin:27.4,
  doux:{fondu:3,cloche:3.2,fin:5.5},             /* mouvement réduit : fondu, cloche, fin (s) */
  passe:[.25,.4]};                               /* « Passer » : noir qui vient, noir qui part (s) */
const lp7=(a,b,k)=>a+(b-a)*k;
const RV={on:false,doux:false,t:0,t0:0,frais:true,scelle:true,noir:null,bt:null,
  get out(){return !this.on&&!!shown[7]&&shown[7]!=='closed'},
  seg(a,b){return vsm((this.t-a)/(b-a))},
  garde(n){return n===1||n===3||(n===6&&this.scelle)},
  monte(t){const [a,b]=RV_T.leve,u=vcl((t-a)/(b-a));/* départ lourd, long glissement, arrêt posé */return u<.5?.5*Math.pow(2*u,2.1):1-.5*Math.pow(2-2*u,2.3)},
  /* lumière d'une des six tours : 1 allumée, 0 éteinte */
  L(n){if(!this.on&&FIN7.nuit)return FIN7.v==='porter'?this.garde(n)?1:.16:0;if(!this.on||this.doux)return 1;const t=this.t,e=RV_T.ex[n-1];const v=t<e?1:1-vsm((t-e)/RV_T.exd),r=vsm((t-RV_T.cloche-RV_T.onde)/.8);
    /* un dernier sursaut avant de s'éteindre */
    return Math.max(v*(t>e-.35&&t<e?.75+.25*Math.cos((t-e)*38):1),r)},
  nuit(){if(!this.on&&FIN7.nuit)return FIN7.v==='briser'?.62:.5;if(!this.on||this.doux)return 0;let s=0;for(let n=1;n<=6;n++)s+=1-vsm((this.t-RV_T.ex[n-1])/1);const f=1-s/6;return f*(1-.42*this.seg(RV_T.cloche-2.4,RV_T.cloche+.6))*(1-this.seg(RV_T.cloche+.1,RV_T.cloche+2.3))},
  up(){return this.on&&!this.doux?this.monte(this.t):this.on||this.out?1:0},
  /* mouvement réduit : part du fondu de la tour */
  fondu(){return this.on&&this.doux?this.seg(0,RV_T.doux.fondu):1},
  /* lumière blanche : point du hub, trois battements, puis pleine */
  blanc(){const t=this.t,b=(k,q)=>rm()?0:k*Math.sin(T*TAU/HUB_T.beat*q);if(!this.on&&FIN7.v)return{partager:.5+b(.06,1),briser:0,porter:.5+b(.22,.5)}[FIN7.v];if(!this.on||this.doux)return this.on||this.out?(rm()?.85:.72+.28*Math.sin(T*TAU/HUB_T.beat)):0;const B=RV_T.bat,A=[.36,.64,1],R=[.12,.26,.72];let v=0;
    for(let i=0;i<3;i++)if(t>=B[i]){const d=t-B[i];v=R[i]+(A[i]-R[i])*Math.min(1,d/.16)*Math.exp(-Math.max(0,d-.16)*2.4)}
    {const l=RV_T.leve[0]+1;if(t>l)v=Math.max(v,.72+.2*vsm((t-l)/4))};if(t>RV_T.cloche){const d=t-RV_T.cloche;v=Math.max(v,.92+.4*Math.exp(-d*1.3))}
    const f=RV_T.cloche+2.2;return t>f?lp7(v,.72+.28*Math.sin(T*TAU/HUB_T.beat),vsm((t-f)/2)):v},
  onde(){return this.on&&!this.doux&&this.t>RV_T.cloche?(this.t-RV_T.cloche)/RV_T.onde:0},
  vue(){if(!this.on||this.doux)return null;const Z=RV_T.zoom,t=this.t,k=vsm((t-Z[0])/(Z[1]-Z[0]))*(1-vsm((t-Z[2])/(Z[3]-Z[2]))),[a,b]=RV_T.leve,e=vsm((t-a+.5)/1.2)*(1-vsm((t-b+1.3)/1.6));
    return{z:1+Z[4]*k,x:Math.sin(t*41)*1.1*e,y:Math.sin(t*53+1)*1.5*e}},
  /* reporte la scène sur les horloges du hub : allumage de la VI, fil qui ferme le cercle, cloches qui se balancent */
  cale(){const t=this.t,C=RV_T,A=n=>T-(t-n);if(this.doux){if(t>=C.doux.cloche)ringAt[7]=A(C.doux.cloche);return}
    if(this.frais&&t<C.vi+3)lightAt[6]=A(C.vi);else delete lightAt[6];
    if(this.frais&&t<C.vi+4){vfx.wire[6]=A(C.vi+1.4);vfx.wireDone[6]=1}else delete vfx.wire[6];
    for(let n=1;n<=6;n++){delete ringAt[n];const e=C.ex[n-1];if(n===6&&this.frais&&t>=C.vi&&t<C.vi+3)ringAt[n]=A(C.vi);if(this.garde(n)){if(t>=e-.5&&t<e+2.2)ringAt[n]=A(e-.5);if(t>=C.cloche+C.onde)ringAt[n]=A(C.cloche+C.onde)}}
    if(t>=C.cloche)ringAt[7]=A(C.cloche);else delete ringAt[7];
    this.bt.hidden=t>=C.ui[1];   /* les boutons du hub reviennent à sa place */
    face=geo&&geo.aff?1:t>C.ex[0]-.4&&t<C.ex[3]-.5?-1:1;
    this.ui(Math.max(1-vsm((t-this.t0)/C.ui[0]),vsm((t-C.ui[1])/(C.ui[2]-C.ui[1]))))},
  ui(o){document.documentElement.style.setProperty('--ui7',o.toFixed(3))},
  sons(a,b){const C=RV_T,j=(q,f)=>{if(q>=a&&q<b)f()},P=(k,o)=>{const x=LB.audio.ctx;if(x&&LB.audio.has(k))LB.audio.play(k,o)},
    gong=()=>{P('grosse-cloche',{vol:1.25,rate:.75});P('cloche',{vol:1,rate:.5})};
    if(this.doux){j(C.doux.cloche,gong);return}
    if(this.frais)j(C.vi,()=>bell(6,0));j(C.mus,()=>this.mus(0,1.4));
    for(let n=1;n<=6;n++){if(this.garde(n))j(C.ex[n-1]-.5,()=>bell(n,0,1));j(C.ex[n-1],()=>P('lampe-eteinte',{vol:.5}))}
    j(C.noir,()=>this.vent(.25,1.2));C.bat.forEach((q,i)=>j(q,()=>P('sourd-profond',{vol:.45+.25*i,rate:.8})));
    j(C.leve[0]-.2,()=>P('grondement',{vol:.9,rate:.62}));j(C.leve[0]+1.6,()=>P('grondement',{vol:1,rate:.5}));j(C.leve[0]+3.6,()=>P('grondement',{vol:1,rate:.55}));j(C.leve[0]+5.2,()=>P('grondement',{vol:.6,rate:.5}));j(C.leve[0]+1.5,()=>this.vent(1,3));
    j(C.cloche,gong);for(let n=1;n<=6;n++)if(this.garde(n))j(C.cloche+C.onde+n*.09,()=>bell(n,0,.7));
    j(C.musr,()=>this.mus(1,2.5))},
  /* musique et vent du hub : chacun sa sortie, pour les baisser séparément */
  gn:{},bus(k,g){const x=g.ctx,n=x.createGain();n.connect(g.amb);this.gn[k]=n;return n},
  niv(k,v,d){const n=this.gn[k],x=LB.audio.ctx;if(!n||n.context!==x)return;n.gain.cancelScheduledValues(x.currentTime);n.gain.setTargetAtTime(v,x.currentTime,d/3)},
  mus(v,d){this.niv('musique',v,d)},vent(v,d){this.niv('vent',v,d)},
    /* une image de plus ; « Passer » : la fin arrive dans le noir */
  pas(dt){if(!this.on)return;const a=this.t,fin=this.doux?RV_T.doux.fin:RV_T.fin;
    if(this.noir!=null){if(T-this.noir>=RV_T.passe[0])this.finir();return}
    this.t=Math.min(fin,a+dt);this.sons(a,this.t);this.cale();if(this.t>=fin)this.finir()},
  /* noir de « Passer » (0 à 1) */
  ombre(){if(this.noir==null)return 0;const [a,b]=RV_T.passe,u=T-this.noir;if(u>a+b){this.noir=null;return 0}return u<a?u/a:1-(u-a)/b},
  /* frais : la tour VI vient d'être finie, elle est fêtée au début de la scène */
  jouer(frais){this.frais=frais;this.doux=rm();this.t=this.t0=frais||this.doux?0:RV_T.deja;this.scelle=LB.choixVharos()!=='sacrifier';this.noir=null;this.on=true;vfx.spark=null;LB.audio.scene('nuit');close(false);
    document.documentElement.classList.add('r7');this.inerte(true);
    if(!this.bt){const b=this.bt=document.createElement('button');b.type='button';b.id='r7pass';b.className='btn ghost';b.addEventListener('click',e=>{e.stopPropagation();this.passe()});$('hub').appendChild(b)}
    this.bt.textContent=LB._('Skip ›','Passer ›');this.bt.hidden=false;this.cale()},
  passe(){if(this.on&&this.noir==null)this.noir=T},
  inerte(v){for(const e of document.querySelectorAll('#figwrap,.hfoot,#setBtn,#featBtn'))e.inert=v},
  /* fin de la scène, vue ou passée : elle ne se rejoue plus, la tour est là et se touche */
  finir(){if(!this.on)return;const o=this.noir==null?ringAt[7]:null;this.on=false;for(let n=1;n<=7;n++){delete ringAt[n];delete lightAt[n];delete vfx.wire[n]}if(o!=null)ringAt[7]=o;
    LB.store.set(SEPT_VU,'1');document.documentElement.classList.remove('r7');document.documentElement.style.removeProperty('--ui7');this.bt.hidden=true;this.inerte(false);
    this.mus(1,.5);this.vent(1,.5);LB.audio.scene([]);vfxPoke();apply(states());toursFeats();layout();try{tw[7].focus({preventScroll:true})}catch(e){}carteSeptieme()}};
/* ---------- le dessin. Même matière que les six (LB.vol), silhouette à elle : la salle du sommet du Chapitre VII vue du dehors (arcade ouverte, balustrade, grande cloche, dôme bleu crevé).
   Elle est juste devant la lune : corps à l'ombre, liseré des deux côtés. Repère : pied en 0, y vers le haut négatif. K : ce que HB prête (matières, can, M, amas, twr(i), fg()). ---------- */
const SEPT=K=>{
const {TAU,cl,lp,rn,mk,lg,poly,mx,css,ramp,teinte,revol}=LB.vol,{PIERRE,ROC,MER,MER2,can,M,amas}=K;
const DOME=['#070b1e','#0f1a40','#1b2d66','#34498f','#7a90cd','#dbe5fb'],OR=['#3a2a1c','#7a5a30','#c49a52','#f3dca0'];
const A7={R:35,sol:-250,nais:-281,cle:-302,cor:-311,dome:-364,hw:.3,pas:Math.PI/4,cl:-270};
let P7=()=>0,on7=null,nu7=null,nuS=null,lm=null,fgN=null,te7=null,cal=null;
const pt7=(eye,a,y,R,f)=>[Math.sin(a)*R,y+(f||1)*Math.cos(a)*R*(y-eye)/430];
/* ouverture d'une arche (a : angle de son milieu) : pied, naissance, clé en pointe */
function arche7(eye,a,f,g){const p=new Path2D(),h=A7.hw-(g||0)/A7.R,N=10,P=(u,y)=>pt7(eye,a+u*h,y,A7.R,f);p.moveTo(...P(-1,A7.sol+2));for(let i=0;i<=N;i++){const u=i/N*2-1;p.lineTo(...P(u,A7.nais-(A7.nais-A7.cle-(g||0))*Math.pow(1-Math.abs(u),.6)))}p.lineTo(...P(1,A7.sol+2));p.closePath();return p}
function tour7(t){const s=t.s,eye=(geo.hz-t.y)/s,D_=430,w=170,h=490,oy=378,R=teinte(teinte(PIERRE,'#c9cfe4',.05),'#5d6b93',.1),RD=teinte(DOME,'#5d6b93',.06),seed=77;
  const lum=k=>(a,y)=>{const m=Math.abs(Math.sin(a));return(.17+.1*Math.cos(a)+.05*Math.sin(a)+.74*Math.pow(Math.max(0,(m-.55)/.45),1.7))*(k||1)},o={eye,D:D_,side:1,R},vide=f=>can(w*s,h*s,c=>{c.scale(s,s);c.translate(w/2,oy);f(c)});
  const pt=(a,y,r)=>pt7(eye,a,y,r),cordon=(c,y,r,k,l)=>{for(let i=0;i<18;i++){const a=-Math.PI/2+Math.PI*i/18,b=a+Math.PI/18,m=Math.abs(Math.sin((a+b)/2));c.strokeStyle=css(ramp(R,(.42+.58*Math.pow(m,2))*k));c.lineWidth=l;c.lineCap='round';c.beginPath();c.moveTo(...pt(a,y,r));c.lineTo(...pt(b,y,r));c.stroke()}};
  const bord=(c,f,y0,y1,l)=>{for(const z of[-1,1]){c.strokeStyle=css('#eef3ff',z>0?.92:.74);c.lineWidth=l||1.3;c.lineCap='round';c.beginPath();for(let i=0;i<=10;i++){const y=lp(y0,y1,i/10);c[i?'lineTo':'moveTo'](z*f(y),y)}c.stroke()}};
  /* derrière : rocher, contreforts, trois étages de fût, galerie, fond de l'arcade */
  const e=vide(c=>{const ru=ramp(teinte(MER,'#101628',.16),.42);LB.vol.rocher(c,{seed:431,w:58,h:104,y:6,n:13,side:1,R:teinte(ROC,'#5d6b93',.12),fond:ru});
    const f1=y=>43+(y+40)/46*3,f2=y=>31+(y+140)/96*4.5,f3=y=>26+(y+222)/76*2.5;
    /* contreforts de côté, derrière le fût : ils élargissent le pied */
    const contrefort=(a,k)=>{const q=(r,y)=>pt(a,y,r),z=Math.sin(a)<0?-1:1,l=5.5*Math.cos(a)+2.2;
      for(let i=0;i<9;i++){const y0=lp(4,-128,i/9),y1=lp(4,-128,(i+1)/9),r0=lp(60,34,Math.pow(i/9,.7)),r1=lp(60,34,Math.pow((i+1)/9,.7)),A=q(r0,y0),B_=q(r1,y1);
        poly(c,[[A[0]-l,A[1]],[B_[0]-l,B_[1]+.5],[B_[0]+l,B_[1]+.5],[A[0]+l,A[1]]],css(ramp(R,k+(i%2)*.035)));poly(c,[[A[0]+z*l,A[1]],[B_[0]+z*l,B_[1]+.5],[B_[0]+z*(l+1.8),B_[1]+1.2],[A[0]+z*(l+1.8),A[1]]],css(ramp(R,.86)));
        c.strokeStyle='rgba(6,9,22,.5)';c.lineWidth=.7;c.beginPath();c.moveTo(B_[0]-l,B_[1]);c.lineTo(B_[0]+l,B_[1]);c.stroke()}
      const H_=q(34,-128);poly(c,[[H_[0]-l-1,H_[1]],[H_[0],H_[1]-15],[H_[0]+l+1,H_[1]]],css(ramp(R,k+.12)));c.strokeStyle=css(ramp(R,1),.7);c.lineWidth=.9;c.beginPath();c.moveTo(H_[0],H_[1]-15);c.lineTo(H_[0]+z*(l+1),H_[1]);c.stroke()};
    contrefort(-1.18,.24);contrefort(1.18,.28);
    revol(c,{...o,prof:f1,y0:8,y1:-40,hh:8,sw:13,seed,lum:lum()});revol(c,{...o,prof:y=>46,y0:-40,y1:-44,hh:4,sw:12,seed:seed+1,lum:lum(1.5)});cordon(c,-44,46,.95,1.1);bord(c,f1,6,-38);
    revol(c,{...o,prof:f2,y0:-44,y1:-140,hh:8,sw:11,seed:seed+2,lum:lum()});bord(c,f2,-46,-138);
    revol(c,{...o,prof:y=>34.5,y0:-140,y1:-146,hh:3.4,sw:10,seed:seed+3,lum:lum(1.5)});cordon(c,-146,34.5,.95,1.1);
    revol(c,{...o,prof:f3,y0:-146,y1:-224,hh:7.6,sw:10,seed:seed+4,lum:lum()});bord(c,f3,-148,-222);
    contrefort(-.5,.2);contrefort(.5,.23);
    /* six meurtrières, éteintes, sur l'hélice de l'escalier : une par palier */
    [[-.72,-70],[-.1,-92],[.62,-114],[-.62,-164],[0,-184],[.66,-204]].forEach(([a,y])=>{const q=pt(a,y,y>-140?33:27),l=3*Math.cos(a);c.fillStyle='#04060e';c.beginPath();c.moveTo(q[0]-l,q[1]+7);c.lineTo(q[0]-l,q[1]-5);c.quadraticCurveTo(q[0],q[1]-12,q[0]+l,q[1]-5);c.lineTo(q[0]+l,q[1]+7);c.closePath();c.fill();c.strokeStyle=css(ramp(R,.66),.8);c.lineWidth=.9;c.stroke();poly(c,[[q[0]-l-1.4,q[1]+7],[q[0]+l+1.4,q[1]+7],[q[0]+l+.8,q[1]+9.4],[q[0]-l-.8,q[1]+9.4]],css(ramp(R,.7)))});
    /* porte et ses marches : la seule chose à la taille d'un homme */
    {c.fillStyle=css(ramp(R,.46));c.beginPath();c.moveTo(-10,3);c.lineTo(-10,-15);c.quadraticCurveTo(-9,-24,0,-30);c.quadraticCurveTo(9,-24,10,-15);c.lineTo(10,3);c.closePath();c.fill();c.fillStyle='#04060e';c.beginPath();c.moveTo(-6.4,3);c.lineTo(-6.4,-14);c.quadraticCurveTo(-5.5,-20,0,-24);c.quadraticCurveTo(5.5,-20,6.4,-14);c.lineTo(6.4,3);c.closePath();c.fill()}
    /* encorbellement et galerie */
    revol(c,{...o,prof:y=>25.5+(-222-y)/18*13.5,y0:-222,y1:-240,hh:18,sw:60,seed:seed+9,lum:()=>.07,bruit:.02});
    for(let i=0;i<13;i++){const a=-1.45+i*2.9/12,q=pt(a,-222,25.5),z=pt(a,-240,40),l=2.3*Math.cos(a)+.7;poly(c,[[q[0]-l,q[1]],[z[0]-l,z[1]],[z[0]+l,z[1]],[q[0]+l,q[1]]],css(ramp(R,.2+.5*Math.pow(Math.abs(Math.sin(a)),2.5)+(i%2)*.05)))}
    revol(c,{...o,prof:y=>42.5,y0:-239,y1:-248,hh:4.6,sw:9,seed:seed+5,lum:lum(1.15)});cordon(c,-239,42.5,.6,.9);
    /* fond de l'arcade : le mur du loin, percé des mêmes arches (on voit le ciel à travers) */
    const k=can(w*s,h*s,q=>{q.scale(s,s);q.translate(w/2,oy);const N=20,b=new Path2D();for(let i=0;i<=N;i++){const p=pt7(eye,-Math.PI/2+Math.PI*i/N,A7.sol,A7.R-1,-1);i?b.lineTo(...p):b.moveTo(...p)}for(let i=N;i>=0;i--)b.lineTo(...pt7(eye,-Math.PI/2+Math.PI*i/N,A7.cor,A7.R-1,-1));b.closePath();q.fillStyle=css(ramp(R,.1));q.fill(b);q.globalCompositeOperation='destination-out';for(let i=-2;i<=2;i++)q.fill(arche7(eye,i*A7.pas,-1,.6))});c.drawImage(k,-w/2,-oy,w,h);k.width=0;
    /* le pied se perd dans la brume */
    c.globalCompositeOperation='source-atop';c.fillStyle=lg(c,0,-40,0,26,[[0,css('#7484b0',0)],[1,css('#7484b0',.5)]]);c.fillRect(-w/2,-40,w,160)});
  /* devant : arcade, balustrade, corniche, pinacles, dôme crevé */
  const av=vide(c=>{const k=vide(q=>{revol(q,{...o,prof:y=>A7.R,y0:A7.sol+1,y1:A7.cor,hh:6,sw:7,seed:seed+6,lum:lum(1.1)});q.globalCompositeOperation='destination-out';for(let i=-2;i<=2;i++)q.fill(arche7(eye,i*A7.pas,1))});c.drawImage(k,-w/2,-oy,w,h);k.width=0;
    for(let i=-2;i<=2;i++){c.strokeStyle=css(ramp(R,.62+.14*Math.abs(i)),.95);c.lineWidth=1.3;c.stroke(arche7(eye,i*A7.pas,1,-.4))}
    /* chapiteaux */
    for(const a of[-1.178,-.393,.393,1.178]){const q=pt(a,A7.nais,A7.R+1),l=3.4*Math.cos(a)+.8;poly(c,[[q[0]-l*.7,q[1]+3],[q[0]-l,q[1]-1.6],[q[0]+l,q[1]-1.6],[q[0]+l*.7,q[1]+3]],css(ramp(R,.72)));poly(c,[[q[0]-l*.7,q[1]+4],[q[0]+l*.7,q[1]+4],[q[0]+l*.7,q[1]+5.2],[q[0]-l*.7,q[1]+5.2]],css(OR[2],.9))}
    /* balustrade */
    for(let i=0;i<=26;i++){const a=-1.5+i*3/26,q=pt(a,-248,41.5),z=pt(a,-257,41.5);c.strokeStyle=css(ramp(R,.44+.4*Math.pow(Math.abs(Math.sin(a)),2)));c.lineWidth=.6+1.2*Math.cos(a);c.beginPath();c.moveTo(...q);c.lineTo(...z);c.stroke()}
    cordon(c,-248,42.5,.9,1.3);cordon(c,-258,42,1.05,2);
    /* corniche, frise d'or */
    revol(c,{...o,prof:y=>39,y0:A7.cor+3,y1:A7.cor-4,hh:4,sw:8,seed:seed+7,lum:lum(1.4)});cordon(c,A7.cor+3,39,.7,1);for(let i=0;i<13;i++){const a=-1.4+i*2.8/12,q=pt(a,A7.cor-.4,39.4),l=1.7*Math.cos(a)+.3;poly(c,[[q[0]-l,q[1]],[q[0],q[1]-1.7],[q[0]+l,q[1]],[q[0],q[1]+1.7]],css(OR[2]))}
    /* dôme : crevé en haut à droite. Dedans d'abord (la face du loin), puis la coque percée, puis l'épaisseur du bord */
    const Y0=A7.cor-4,H_=A7.dome-Y0,prof=y=>{const u=cl((y-Y0)/H_);return 36.5*Math.pow(1-Math.pow(u,2.1),.62)+.2},rd=can(w*s,h*s,q=>{q.scale(s,s);q.translate(w/2,oy);
      revol(q,{...o,R:RD,prof,y0:Y0,y1:A7.dome+1,hh:4.4,sw:5,j:.35,bruit:.14,ecaille:1,seed:seed+8,lum:(a,y)=>.2+.14*Math.cos(a)+.1*(Y0-y)/45+.7*Math.pow(Math.max(0,(Math.abs(Math.sin(a))-.55)/.45),1.8)});
      for(const a of[-1.15,-.55,0,.55,1.15]){q.strokeStyle=css(ramp(RD,.7),.9);q.lineWidth=1.7;q.beginPath();for(let i=0;i<=12;i++){const y=lp(Y0,A7.dome+2,i/12);q[i?'lineTo':'moveTo'](...pt(a,y,prof(y)+.4))}q.stroke()}
      const g=rn(23);for(let i=0;i<16;i++){const a=-1.2+g()*2.4,y=lp(Y0-5,A7.dome+12,g()),z=pt(a,y,prof(y));q.fillStyle=css(OR[3],.9);q.beginPath();q.arc(z[0],z[1],.75,0,TAU);q.fill()}});
    const T_7=[[7,-384],[5,-362],[9.5,-355],[4.5,-349],[10,-343],[9.5,-339],[16.5,-342],[20,-336.5],[26.5,-338],[29.5,-330.5],[35,-329],[50,-334],[50,-384]],tr=new Path2D();T_7.forEach((p,i)=>i?tr.lineTo(...p):tr.moveTo(...p));tr.closePath();
    /* face intérieure du loin : plus basse que le bord de devant, vue par le trou */
    {const d=new Path2D();[[3,-352],[9,-353],[12,-347],[18,-347.5],[22,-341],[28,-340],[31,-334],[34,-333],[36,-318],[20,-316],[0,-320]].forEach((p,i)=>i?d.lineTo(...p):d.moveTo(...p));d.closePath();c.save();c.beginPath();c.moveTo(-60,-400);for(let i=0;i<=16;i++)c.lineTo(...pt(-Math.PI/2+Math.PI*i/16,Y0-1,37));c.lineTo(60,-400);c.closePath();c.clip();c.fillStyle=css(ramp(RD,.14));c.fill(d);c.strokeStyle=css(ramp(RD,.55),.8);c.lineWidth=1;c.stroke(d);c.restore()}
    {const q=rd.getContext('2d');q.globalCompositeOperation='destination-out';q.fill(tr)}c.drawImage(rd,-w/2,-oy,w,h);rd.width=0;
    /* tranche de la cassure : pierres claires, puis nervures nues qui continuent dans le vide */
    for(let i=1;i<10;i++){const a=T_7[i],b=T_7[i+1];poly(c,[a,b,[b[0]+1.5,b[1]-2.7],[a[0]+1.5,a[1]-2.7]],css(ramp(R,i%2?.78:.6)))}
    for(const [a,y1] of[[.5,-357],[1.05,-345]]){c.strokeStyle=css(ramp(R,.3));c.lineWidth=3;c.lineCap='butt';c.beginPath();for(let i=0;i<=8;i++){const y=lp(-324,y1,i/8);c[i?'lineTo':'moveTo'](...pt(a,y,prof(y)))}c.stroke();c.strokeStyle=css(ramp(R,.8),.8);c.lineWidth=.8;c.save();c.translate(1.1,-.3);c.stroke();c.restore()}
    c.strokeStyle=css('#eef3ff',.85);c.lineWidth=1.3;c.lineCap='round';c.beginPath();for(let i=0;i<=16;i++){const y=lp(Y0,-363,i/16);c[i?'lineTo':'moveTo'](-prof(y),y)}c.stroke();c.beginPath();for(let i=0;i<=3;i++){const y=lp(Y0,-322,i/3);c[i?'lineTo':'moveTo'](prof(y),y)}c.stroke();
    /* pinacles sur chaque pilier */
    for(const a of[-1.45,-1.178,-.393,.393,1.178,1.45]){const q=pt(a,Y0,39),z=Math.sin(a)<0?-1:1,m=3.4;poly(c,[[q[0]-m,q[1]+1],[q[0]-m,q[1]-7],[q[0],q[1]-22],[q[0]+m,q[1]-7],[q[0]+m,q[1]+1]],css(ramp(R,.3)));poly(c,[[q[0]+z*m,q[1]+1],[q[0]+z*m,q[1]-7],[q[0],q[1]-22],[q[0]+z*m*.2,q[1]-7],[q[0]+z*m*.2,q[1]+1]],css(ramp(R,.78)));c.fillStyle=css(OR[3]);c.beginPath();c.arc(q[0],q[1]-23,1.5,0,TAU);c.fill()}
    bord(c,y=>39,A7.cor+2,A7.cor-3,1.2);bord(c,y=>42.5,-247,-240,1.3)});
  return{e,av,ox:-w/2*s,oy:-oy*s,w:w*s,h:h*s,n:7,side:1,eye}}
/* grande cloche du sommet : or sombre, signes en frise */
const CL7=new Path2D('M-1.6 -3H1.6V1.5Q7 2.6 8 11Q8.8 20 12.6 25H-12.6Q-8.8 20 -8 11Q-7 2.6 -1.6 1.5Z');
function cloche7(c,w){const b=ringAt[7],a=rm()?0:Math.sin(T*.6)*.012+(b!=null&&T>=b?Math.sin((T-b)*2.9)*.2*Math.exp(-(T-b)/3.4):0);c.save();c.translate(0,A7.cor+9);c.rotate(a+(FIN7.v==='briser'?.12:0));c.scale(.86,.92);if(FIN7.v==='briser'){K.fins.fendue(c,CL7,OR);c.restore();return}
  c.fillStyle='#14101d';c.beginPath();c.arc(Math.sin(a*4)*3,26.5,2.7,0,TAU);c.fill();c.fillStyle=css(OR[0]);c.fill(CL7);c.save();c.clip(CL7);c.fillStyle=css(OR[1]);c.fillRect(2,-4,4.4,32);c.fillStyle=css(OR[2],.85);c.fillRect(6,-4,1.6,32);c.fillStyle=css(OR[2],.55+.45*w);c.fillRect(-14,22.4,28,2.8);c.fillStyle=css('#fffdf2',.8*w);c.fillRect(-14,24,28,1.4);c.fillStyle=css(OR[2],.6);c.fillRect(-14,16.6,28,.9);c.restore();c.restore()}
/* deux longues bannières crème, l'emblème de la lanterne : les mêmes que dans la salle du sommet ; plis en long, bas qui bat au vent */
function bannieres(c,eye){for(const [a,k] of[[-.66,0],[.66,1]]){const q=pt7(eye,a,-240,43.2),N=10,L=74,l=5.4,v=i=>Math.sin(T*1.35-i*.55+k*1.7)*Math.pow(i/N,1.4)*3.2,col=(u0,u1,f)=>{const p=new Path2D(),X=(u,i)=>q[0]+v(i)+u*l*(1+.06*Math.sin(T*1.1+i*.7+k));for(let i=0;i<=N;i++)i?p.lineTo(X(u0,i),q[1]+i/N*L-(i===N?(1-Math.abs(u0))*8:0)):p.moveTo(X(u0,0),q[1]);for(let i=N;i>=0;i--)p.lineTo(X(u1,i),q[1]+i/N*L-(i===N?(1-Math.abs(u1))*8:0));p.closePath();c.fillStyle=f;c.fill(p)};
    col(-1,0,'#8d8a92');col(0,1,'#8d8a92');const d=.12*Math.sin(T*1.35+k);[[-1,-.78,'#c9c3b8'],[-.78,-.3+d,'#a39f9f'],[-.3+d,.05+d,'#77778a'],[.05+d,.62,'#aaa5a2'],[.62,1,k?'#e9e3d3':'#8b8995']].forEach(z=>col(...z));
    /* ombre de la galerie en haut, liseré d'or */
    c.fillStyle='rgba(12,16,40,.5)';c.fillRect(q[0]-l,q[1]-.5,l*2,7);c.fillStyle='rgba(12,16,40,.25)';c.fillRect(q[0]-l-.2,q[1]+6.5,l*2+.4,6);
    /* le signe des Veilleurs (LB.signe) : chaque point suit le tissu à sa hauteur */
    c.strokeStyle='#7d5a26';c.lineWidth=1.1;c.lineJoin='round';c.lineCap='butt';c.beginPath();for(const [P,clos] of LB.signe.de(.6,35).l){P.forEach(([x,y],i)=>{const X=q[0]+v(y/L*N)+x,Y=q[1]+y;i?c.lineTo(X,Y):c.moveTo(X,Y)});if(clos)c.closePath()}c.stroke()}}
/* la tour, une image : fond, lumière blanche sous la cloche, cloche, devant */
function dessine7(c,x,y,s,w){const I=K.twr(6),eye=I.eye;c.drawImage(I.e,x+I.ox,y+I.oy,I.w,I.h);c.save();c.translate(x,y);c.scale(s,s);
  {c.save();const u=new Path2D();for(let i=-2;i<=2;i++)u.addPath(arche7(eye,i*A7.pas,1));c.clip(u);c.fillStyle='rgba(19,27,62,.62)';c.fillRect(-44,-340,88,100);const k=cl(w);c.fillStyle=lg(c,0,A7.sol-3,0,A7.cle,[[0,css('#ffffff',k)],[.3,css('#f4f7ff',k)],[.62,css('#b9c8f2',k*.8)],[1,css('#5a70b8',k*.55)]]);c.fillRect(-44,-340,88,100);c.restore()}
  cloche7(c,cl(w));if(FIN7.v==='partager')K.fins.veilleurs(c);if(FIN7.v==='porter')K.fins.lampe(c);c.restore();c.drawImage(I.av,x+I.ox,y+I.oy,I.w,I.h);
  c.save();c.translate(x,y);c.scale(s,s);
  /* la lumière sort des arches : elle prend la balustrade par derrière et le dessous de la corniche, en aplats */
  if(w>.01){c.strokeStyle=css('#ffffff',.75*cl(w));c.lineWidth=1.1;c.beginPath();for(let i=0;i<=12;i++){const q=pt7(eye,-.85+i*1.7/12,-259,42);c[i?'lineTo':'moveTo'](...q)}c.stroke();for(let i=-1;i<=1;i++){c.strokeStyle=css('#ffffff',.6*cl(w));c.lineWidth=1;c.stroke(arche7(eye,i*A7.pas,1))}
    /* la porte s'entrouvre quand sa cloche a sonné */
    const p=FIN7.v==='porter'?.01:RV.on&&!RV.doux?RV.seg(RV_T.cloche+.6,RV_T.cloche+2.2):1;if(p>.01){poly(c,[[1,3],[1,-22.6],[1+3.4*p,-20.2],[1+3.4*p,3]],lg(c,0,-23,0,3,[[0,css('#9db2ea',.55*cl(w))],[.55,css('#e6edff',.85*cl(w))],[1,css('#ffffff',cl(w))]]));poly(c,[[-6.4,3],[-6.4,-14],[-4,-19.5],[1,-22.6],[1,3]],lg(c,-6.4,0,1,0,[[0,'rgba(60,76,130,.25)'],[1,css('#7f95d6',.5*cl(w)*p)]]));poly(c,[[1,3],[1+3.2*p,3],[7+4*p,9],[-1,9]],css('#eef3ff',.4*cl(w)*p))}}
  if(FIN7.v==='porter')K.fins.coeur(c);bannieres(c,eye);c.restore();
  glow(c,x,y-268*s,(FIN7.v==='porter'?140:96)*s,'226,234,255',(FIN7.v==='porter'?.6:.5)*cl(w))}
/* la même tour, prêtée à la carte des Flèches (08-carte.js) : une image, son pied, l'échelle (278 unités de carte du pied au sommet du dôme, sous le nom de la tour IV) ; le chemin va du pied de la VI à elle, par la porte du rempart */
function carte7(){const I=K.twr(6),t=geo&&geo.towers[6];if(!I||!I.e||!t)return null;const s=t.s,D=I.e.width/I.w,m=60*s,w=I.w+2*m,h=I.h+2*m,img=mk(Math.ceil(w*D),Math.ceil(h*D)),q=img.getContext('2d');q.scale(D,D);dessine7(q,m-I.ox,m-I.oy,s,.85);
  return{img,ax:(m-I.ox)*D,ay:(m-I.oy)*D,k:278/(384*s*D),pts:[[[1432,844],[1402,818],[1346,796],[1302,774],[1280,750]]],pied:[1266,772],centre:[1268,712],debout:[96,6]}}
/* ---- nuages de la scène ---- */
const masse=(c,x,y,w,h,...o)=>{const k=c.getTransform().d,e=mk(Math.ceil(w*1.5*k),Math.ceil(h*2*k)),q=e.getContext('2d');q.scale(k,k);const L=o[4];o[4]=[L[0]-x+w*.75,L[1]-y+h*1.6];amas(q,w*.75,h*1.6,w,h,...o);q.globalCompositeOperation='destination-out';q.fillStyle=lg(q,0,h*1.1,0,h*1.58,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);q.fillRect(0,h*1.1,w*1.5,h);c.drawImage(e,x-w*.75,y-h*1.6,w*1.5,h*2);e.width=0};
function sprites7(){libere();const R=teinte(MER2,'#0c1126',.12),t=geo.towers[6],s=t.s,L=[0,-400],BL=['#5d6da6','#8fa2d8','#c3d1f6','#eaf0ff','#ffffff','#ffffff'];
  /* banc au pied : [largeur, haut, décalage x, y] ; version éclairée du dedans par la lumière blanche */
  const B7=[[150,34,-46,10,3],[160,36,50,12,8],[210,40,0,26,5]],banc=lit=>can(400*s,150*s,c=>{c.scale(s,s);c.translate(200,80);for(const [w,h,x,y,q] of B7)masse(c,x,y+h*.2,w,h*1.2,q*31,lit?BL:R,.3,lit?.7:.55,lit?[0,-60]:[x*.4,-300])});
  const bouffee=(lit,q)=>can(64*s,40*s,c=>{c.scale(s,s);masse(c,32,33,44,25,q*53+7,lit?BL:R,lit?.42:.4,lit?.6:.5,[32,-60])});
  const m=M(),CR=['#0c1229','#18224a','#2b3866','#4a5a8a','#8494c0','#cdd8f6'];
  const hz=geo.hz,gw=m.r*6.4,gh=Math.min(hz*1.32,hz-(m.y-m.r)+m.r*.42),masse7=(l,h,B)=>can(l*1.5,h*1.35,c=>{const gx=l*.75,gy=h*1.35;   /* une masse pleine, faite de bosses accolées, jamais une boule */
    for(const [o,a,b,q] of B)amas(c,gx+o*l,gy,l*a,h*b,q,CR,.3,.4,[gx,-hz],'#2b3866');
    c.globalCompositeOperation='destination-out';c.fillStyle=lg(c,0,gy-H*.045,0,gy,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);c.fillRect(0,gy-H*.045,l*1.5,H*.1)});
  nuS=()=>({g:masse7(gw,gh,[[-.05,.4,.98,23],[.17,.38,.9,64],[-.25,.36,.8,57],[.34,.34,.66,91],[-.4,.3,.5,12],[.06,.36,.72,38],[-.16,.34,.56,77],[.24,.34,.46,5],[.5,.24,.4,83],[-.52,.22,.3,29]]),f:masse7(gw*.8,gh*.62,[[.08,.4,1,31],[-.2,.4,.78,44],[.33,.36,.6,8],[-.05,.38,.5,70],[-.42,.24,.42,51]]),p:[1,2,3].map(q=>bouffee(0,q)),q:[1,2,3].map(q=>bouffee(1,q))});nu7={b:banc(0),l:banc(1)}}
/* ce que seule la scène montre : peint à son départ, rendu à la fin */
function scene7(){if(!nu7.g)Object.assign(nu7,nuS());if(!fgN)nuitFg()}
function libere(){if(nu7&&nu7.g){for(const e of[nu7.g,nu7.f,...nu7.p,...nu7.q])e.width=0;for(const k of['g','f','p','q'])delete nu7[k]}for(const e of[on7,lm,fgN,cal])if(e)e.width=0;on7=lm=fgN=cal=null}
/* bancs qui passent devant la lune : ils arrivent d'un côté et finissent leur route de l'autre */
function voile7(c){if(RV.doux)return;const m=M(),r=m.r,V=RV_T.voile,a=RV.seg(V[0],V[1]),b=RV.seg(V[2],V[3]);if(a<=0||b>=1)return;
  /* deux masses pleines qui se croisent : la grande vient de gauche et cache la lune, la basse vient de droite */
  const passe=(k,d,e)=>{const g=m.x+k.w*.5,h=W-m.x+k.w*.5,u=(a-1)*e,v=b*e;c.drawImage(k,m.x+(d>0?u*g+v*h:-u*h-v*g)-k.w/2,geo.hz+H*.02-k.h,k.w,k.h)};passe(nu7.g,1,1);passe(nu7.f,-1,1.15)}
/* pénombre : une petite carte de lumière multipliée sur le décor ; la nuit baisse tout, chaque lumière qui reste rend ce qu'elle touche */
function penombre(c,o){const n=RV.nuit();if(n<=.004)return;const q=6,w=Math.ceil(W/q)+8,h=Math.ceil(H/q)+8;if(!lm||lm.width!==w||lm.height!==h)lm=mk(w,h);const x=lm.getContext('2d'),t=geo.towers[6],s=t.s,k=cl(n*.955);x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.fillStyle=css(mx('#ffffff','#080c1f',k));x.fillRect(0,0,w,h);x.setTransform(1/q,0,0,1/q,4,4);x.globalCompositeOperation='lighter';
  const L=(X,Y,r,e,col,a)=>{if(a<=.003)return;x.save();x.translate(X,Y);x.scale(1,e);const g=x.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,css(col,a));g.addColorStop(.35,css(col,a*.5));g.addColorStop(1,css(col,0));x.fillStyle=g;x.beginPath();x.arc(0,0,r,0,TAU);x.fill();x.restore()};
  for(let i=0;i<6;i++){const a=geo.towers[i],l=RV.L(a.n)*n;L(a.x+o(a),a.y-100*a.s,120*a.s,1,LB.CH_COL[a.n],.5*l)}
  const b=RV.blanc()*n,X=t.x+o(t),sf=t.y+4*s,wy=t.y+(1-RV.up())*H7()*s-268*s,out=cl((sf-wy)/(50*s));
  L(X,sf+10*s,lp(150,330,cl(b))*s,.42,'#c9d6ff',.95*b*(1-.55*out));if(out>0){L(X,wy,330*s,1,'#dfe7ff',.62*b*out);L(X,wy+20*s,130*s,1.3,'#ffffff',.6*b*out)}
  const r=RV.onde();if(r>0){const a=1-cl((r-1.2)/1.2);L(X,t.y,Math.max(1,r*rx7()*1.5),.42,'#ffffff',.5*a*n)}
  c.save();c.globalCompositeOperation='multiply';c.drawImage(lm,-4*q,-4*q,w*q,h*q);c.restore()}
/* le point blanc du hub : la nuit ne l'éteint pas ; aux battements il se perd dans la lueur qui monte des nuages */
function point7(c,o){const k=RV.doux?1-RV.fondu():1-vsm((RV.t-RV_T.bat[1]+.1)/1.4);if(k<=0)return;const n=RV.nuit(),p=.5+.5*Math.sin(T*TAU/HUB_T.beat),u=geo.cen.u,x=geo.cen.x+o*.6,y=geo.cen.y;glow(c,x,y,(20+10*n)*u,'255,255,255',(.08+.12*p+.22*n)*k);c.fillStyle='rgba(255,255,255,'+(.35+.35*p+.25*n*p)*k+')';c.beginPath();c.arc(x,y,Math.max(2,2.6*u),0,TAU);c.fill()}
const H7=()=>380,rx7=()=>Math.max(...geo.towers.slice(0,6).map(t=>Math.abs(t.x-geo.towers[6].x))),ry7=()=>Math.max(...geo.towers.slice(0,6).map(t=>Math.abs(t.y-geo.towers[6].y)));
/* onde de la cloche : une crête de nuages qui court sur la mer, en perspective ; y0, y1 : bande à dessiner */
const PIED7=78;
function onde7(c,y0,y1){const r=RV.onde();if(r<=.3||r>2.6)return;const t=geo.towers[6],N=200,RX=rx7()*r,RY=ry7()*r,gr=1-vsm((r-.85)/.75),al=vsm((r-.3)/.4)*cl(gr*1.25),X0=t.x+P7(t),L=[];if(gr<.03)return;
  for(let i=0;i<N;i++){const a=i/N*TAU+.03,y=t.y+Math.sin(a)*RY+6*t.s;if(y<y0||y>=y1||y<geo.hz+H*.03)continue;const d=cl((y-geo.hz)/(H-geo.hz));L.push([y,i,X0+Math.cos(a)*RX,(.5+1.9*d)*(1+.38*Math.sin(i*2.4)+.2*Math.sin(i*5.1))])}
  if(!L.length)return;const m=c.getTransform(),cv=c.canvas;if(!on7||on7.width!==cv.width||on7.height!==cv.height)on7=mk(cv.width,cv.height);const q=on7.getContext('2d');q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,cv.width,cv.height);q.setTransform(m);
  /* du fond vers l'avant : chaque tour efface ce qui passe derrière elle, jusqu'au pied de son rocher */
  const pied=geo.towers.slice(0,6).map((o,i)=>[o.y+PIED7*o.s,-1-i]);
  for(const [y,i,x,k] of [...L,...pied].sort((a,b)=>a[0]-b[0])){if(i<0){const o=geo.towers[-1-i],g=K.twr(-1-i);q.globalAlpha=1;q.globalCompositeOperation='destination-out';q.drawImage(g.e,o.x+P7(o)+g.ox,o.y+g.oy,g.w,g.h);q.globalCompositeOperation='source-over';continue}
    let bas=1;for(let j=0;j<6;j++){const o=geo.towers[j];if(Math.abs(x-o.x-P7(o))<58*o.s)bas=Math.min(bas,vsm(Math.abs(y-o.y-PIED7*o.s)/(13*o.s)))}
    if(bas<.05)continue;const e=nu7.q[i%3],g=nu7.p[i%3],wd=e.w*k*2.1,hd=(.75+.25*gr)*(.25+.75*bas)*e.h*k*(.7+.3*Math.min(1,r));q.globalAlpha=cl(bas*2);q.drawImage(g,x-wd/2,y-hd*.8,wd,hd);q.globalAlpha=.7*cl(bas*2);q.drawImage(e,x-wd/2,y-hd*.8,wd,hd)}
  c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=al;c.drawImage(on7,0,0);c.restore()}
/* instant où chaque ressaut de la tour passe la surface des nuages : de là, le nuage qu'elle a soulevé retombe */
const RES=[[-311,38],[-248,42],[-143,35],[-42,46]];
function passages(){if(te7)return te7;const [a,b]=RV_T.leve;return te7=RES.map(([y])=>{for(let t=a;t<=b;t+=.02)if((1-RV.monte(t))*H7()+y<4)return t;return b})}
function ruisselle(c,x,y,s){const E=passages(),t=RV.t;if(!RV.on||RV.doux||t<E[0]||t>RV_T.leve[1]+3)return;const r=rn(211);RES.forEach(([ly,R],j)=>{for(let i=0;i<19;i++){const e0=r()*2-1,a=Math.sign(e0)*(j?Math.pow(Math.abs(e0),.6)*1.42:1+.42*Math.abs(e0)),b=E[j]+Math.pow(r(),1.4)*2.6,v=.85+r()*.4,z=.6+r()*.6,q=(r()*3)|0,u=t-b;if(u<0||u>1.9)continue;
    const Y0=y+((1-RV.monte(b))*H7()+ly)*s,yy=Y0+(u*14+u*u*95*v)*s,X=x+(Math.sin(a)*R+a*u*13)*s,sf=y+10*s;if(yy>sf+10*s)continue;const fin=Math.min(cl((1.9-u)/.8),cl((sf+10*s-yy)/(30*s))),k=z*(.45+u*.55)*(.25+.75*Math.pow(fin,.6)),al=cl(u*6)*cl(fin*5),g=nu7.p[q],l=nu7.q[q],wd=g.w*k,hd=g.h*k*(1.05+1.1*Math.min(1,u));
    c.globalAlpha=al;c.drawImage(g,X-wd/2,yy-hd*.6,wd,hd);c.globalAlpha=al*.5*cl(1.2-Math.abs(ly+268)/160);c.drawImage(l,X-wd/2,yy-hd*.6,wd,hd)}});c.globalAlpha=1}
/* la tour et ses nuages, à sa place dans la profondeur */
function septieme(c,par){if(!RV.on&&!RV.out)return;const f=RV.fondu();if(f>=1)return pose(c,par);if(f<=0)return;
  /* mouvement réduit : la tour entière dans un calque, en fondu */
  const m=c.getTransform(),cv=c.canvas;if(!cal||cal.width!==cv.width||cal.height!==cv.height)cal=mk(cv.width,cv.height);const q=cal.getContext('2d');q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,cv.width,cv.height);q.setTransform(m);pose(q,par);
  c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=f;c.drawImage(cal,0,0);c.restore()}
function pose(c,par){const t=geo.towers[6],x=t.x+par,s=t.s,y=t.y,up=RV.up(),w=RV.blanc(),dy=(1-up)*H7()*s,[a,b]=RV_T.leve,vif=RV.on&&!RV.doux,tt=vif?RV.t:1e3,pre=vsm((tt-RV_T.bat[0]+1.6)/1.4);if(pre<=0)return;
  const wy=y+dy-268*s,out=cl((y-wy)/(50*s)),pousse=vif?vsm((tt-a)/1.6)*(1-vsm((tt-b+.6)/2.4)):0,dans=cl(w)*(1-.8*out)+.14*cl(w),pose7=(e,k,kx,ky,al,oy)=>{if(al<=.004)return;c.globalAlpha=al;c.drawImage(e,x-e.w/2*kx,y+(oy||0)*s-80*s*ky,e.w*kx,e.h*ky)};
  const ar=.72+.12*pousse;pose7(nu7.b,0,.9+.2*pousse,ar,pre,-8);pose7(nu7.l,0,.9+.2*pousse,ar,pre*dans,-8);c.globalAlpha=1;
  if(up>0){c.save();c.beginPath();c.rect(x-W,-H,2*W,y+H+17*s);c.clip();dessine7(c,x,y+dy,s,w);c.restore()}
  ruisselle(c,x,y,s);
  const f=1+.16*pousse;pose7(nu7.b,0,f,f*.92,pre,14);pose7(nu7.l,0,f,f*.92,pre*dans*.9,14);c.globalAlpha=1;
  if(dans>.02&&vif)glow(c,x,y+2*s,lp(40,150,cl(w))*s*(1-.4*out),'214,226,255',.55*dans)}
/* calque du rempart la nuit */
function nuitFg(){const fg=K.fg();fgN=mk(fg.width,fg.height);const q=fgN.getContext('2d');q.drawImage(fg,0,0,fg.width,fg.height);q.globalCompositeOperation='source-atop';q.fillStyle='rgba(6,9,24,.84)';q.fillRect(0,0,fg.width,fg.height)}
/* le rempart, la nuit */
const rempartN=(c,x,y,bx)=>{const n=RV.nuit();if(n<=.004)return;if(!fgN)nuitFg();c.globalAlpha=n;LB.vol.pose(c,fgN,bx,x,y,K.fg().w,K.fg().h);c.globalAlpha=1};
return{carte:carte7,tour7,sprites7,scene7,libere,voile7,onde7,septieme,penombre,point7,rempartN,suis(f){P7=f}}};
