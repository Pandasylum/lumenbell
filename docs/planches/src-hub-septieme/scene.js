/* ---------- La septième tour : le temps de la scène (planche docs/planches/hub-septieme.html) ----------
   Tout se lit dans RV.t (s) : une image ne dépend que de lui, on peut donc aller à n'importe quel instant.
   RV.on : la scène se joue ; RV.out : la tour est là pour de bon ; RV.scelle : fin du C6 (vrai = tour VI gardée, sa cloche répond). */
const RV_T={vi:.7,mus:3.1,ex:[3.6,4.45,5.3,6.15,7,7.85],exd:.5,noir:8.4,ui:[0,.8,26,27],
  voile:[2.9,8.7,17.8,24],                       /* bancs de nuages : arrivent devant la lune, puis finissent leur route */
  bat:[10,11.4,12.7],leve:[13.4,20.6],cloche:22.2,onde:1.15,   /* trois battements ; la tour monte ; sa cloche ; temps de l'onde jusqu'aux six tours (s) */
  zoom:[8.4,13.4,20,25.8,.07],musr:25.4,fin:27.4};
const RV={on:false,play:false,t:0,out:false,scelle:true,vit:1,
  seg(a,b){return vsm((this.t-a)/(b-a))},
  garde(n){return n===1||n===3||(n===6&&this.scelle)},
  monte(t){const [a,b]=RV_T.leve,u=vcl((t-a)/(b-a));/* départ lourd, long glissement, arrêt posé */return u<.5?.5*Math.pow(2*u,2.1):1-.5*Math.pow(2-2*u,2.3)},
  /* lumière d'une des six tours : 1 allumée, 0 éteinte */
  L(n){if(!this.on)return 1;const t=this.t,e=RV_T.ex[n-1];const v=t<e?1:1-vsm((t-e)/RV_T.exd),r=vsm((t-RV_T.cloche-RV_T.onde)/.8);
    /* un dernier sursaut avant de s'éteindre */
    return Math.max(v*(t>e-.35&&t<e?.75+.25*Math.cos((t-e)*38):1),r)},
  nuit(){if(!this.on)return 0;let s=0;for(let n=1;n<=6;n++)s+=1-vsm((this.t-RV_T.ex[n-1])/1);const f=1-s/6;return f*(1-.42*this.seg(RV_T.cloche-2.4,RV_T.cloche+.6))*(1-this.seg(RV_T.cloche+.1,RV_T.cloche+2.3))},
  up(){return this.on?this.monte(this.t):this.out?1:0},
  /* lumière blanche : point du hub, trois battements, puis pleine */
  blanc(){const t=this.t;if(!this.on)return this.out?(rm()?.85:.72+.28*Math.sin(T*TAU/HUB_T.beat)):0;const B=RV_T.bat,A=[.36,.64,1],R=[.12,.26,.72];let v=0;
    for(let i=0;i<3;i++)if(t>=B[i]){const d=t-B[i];v=R[i]+(A[i]-R[i])*Math.min(1,d/.16)*Math.exp(-Math.max(0,d-.16)*2.4)}
    {const l=RV_T.leve[0]+1;if(t>l)v=Math.max(v,.72+.2*vsm((t-l)/4))};if(t>RV_T.cloche){const d=t-RV_T.cloche;v=Math.max(v,.92+.4*Math.exp(-d*1.3))}
    const f=RV_T.cloche+2.2;return t>f?lp7(v,.72+.28*Math.sin(T*TAU/HUB_T.beat),vsm((t-f)/2)):v},
  onde(){return this.on&&this.t>RV_T.cloche?(this.t-RV_T.cloche)/RV_T.onde:0},
  vue(){if(!this.on||rm())return null;const Z=RV_T.zoom,t=this.t,k=vsm((t-Z[0])/(Z[1]-Z[0]))*(1-vsm((t-Z[2])/(Z[3]-Z[2]))),[a,b]=RV_T.leve,e=vsm((t-a+.5)/1.2)*(1-vsm((t-b+1.3)/1.6));
    return{z:1+Z[4]*k,x:Math.sin(t*41)*1.1*e,y:Math.sin(t*53+1)*1.5*e}},
  /* reporte la scène sur les horloges du hub : allumage de la VI, fil qui ferme le cercle, cloches qui se balancent */
  cale(){const t=this.t,C=RV_T,A=n=>T-(t-n);if(t>=C.vi&&t<C.vi+3)lightAt[6]=A(C.vi);else delete lightAt[6];
    if(t<C.vi+4){vfx.wire[6]=A(C.vi+1.4);vfx.wireDone[6]=1}else delete vfx.wire[6];
    for(let n=1;n<=6;n++){delete ringAt[n];const e=C.ex[n-1];if(n===6&&t>=C.vi&&t<C.vi+3)ringAt[n]=A(C.vi);if(this.garde(n)){if(t>=e-.5&&t<e+2.2)ringAt[n]=A(e-.5);if(t>=C.cloche+C.onde)ringAt[n]=A(C.cloche+C.onde)}}
    if(t>=C.cloche)ringAt[7]=A(C.cloche);else delete ringAt[7];
    face=geo&&geo.aff?1:t>C.ex[0]-.4&&t<C.ex[3]-.5?-1:1;
    const o=Math.max(1-vsm((t-C.ui[0])/(C.ui[1]-C.ui[0])),vsm((t-C.ui[2])/(C.ui[3]-C.ui[2])));document.documentElement.style.setProperty('--ui7',o.toFixed(3));document.documentElement.classList.add('r7')},
  sons(a,b){const C=RV_T,j=(q,f)=>{if(q>=a&&q<b)f()},P=(k,o)=>{const x=LB.audio.ctx;if(x&&LB.audio.has(k))LB.audio.play(k,o)};
    j(C.vi,()=>bell(6,0));j(C.mus,()=>this.mus(0,1.4));
    for(let n=1;n<=6;n++){if(this.garde(n))j(C.ex[n-1]-.5,()=>bell(n,0,1));j(C.ex[n-1],()=>P('lampe-eteinte',{vol:.5}))}
    j(C.noir,()=>this.vent(.25,1.2));C.bat.forEach((q,i)=>j(q,()=>P('sourd-profond',{vol:.45+.25*i,rate:.8})));
    j(C.leve[0]-.2,()=>P('grondement',{vol:.9,rate:.62}));j(C.leve[0]+1.6,()=>P('grondement',{vol:1,rate:.5}));j(C.leve[0]+3.6,()=>P('grondement',{vol:1,rate:.55}));j(C.leve[0]+5.2,()=>P('grondement',{vol:.6,rate:.5}));j(C.leve[0]+1.5,()=>this.vent(1,3));
    j(C.cloche,()=>{P('grosse-cloche',{vol:1.25,rate:.75});P('cloche',{vol:1,rate:.5})});for(let n=1;n<=6;n++)if(this.garde(n))j(C.cloche+C.onde+n*.09,()=>bell(n,0,.7));
    j(C.musr,()=>this.mus(1,2.5))},
  /* musique et vent du hub : chacun sa sortie, pour les baisser séparément */
  gn:{},bus(k,g){const x=g.ctx,n=x.createGain();n.connect(g.amb);this.gn[k]=n;return n},
  niv(k,v,d){const n=this.gn[k],x=LB.audio.ctx;if(!n||n.context!==x)return;n.gain.cancelScheduledValues(x.currentTime);n.gain.setTargetAtTime(v,x.currentTime,d/3)},
  mus(v,d){this.niv('musique',v,d)},vent(v,d){this.niv('vent',v,d)},
  niveaux(){const t=this.t;this.mus(t<RV_T.mus||t>RV_T.musr?1:0,.4);this.vent(t>RV_T.noir&&t<RV_T.leve[0]+1.5?.25:1,.4)},coupe(){this.mus(0,.2);this.vent(0,.2)},
  pas(dt){if(!this.on)return;if(this.play){const a=this.t;this.t=Math.min(RV_T.fin,a+dt*this.vit);this.sons(a,this.t)}this.cale();if(this.t>=RV_T.fin)this.finir()},
  jouer(t){this.out=false;this.on=true;this.play=true;this.t=t||0;close(false);vfx.spark=null;apply(states());this.niveaux()},
  poser(out){this.on=this.play=false;this.out=out;for(let n=1;n<=7;n++){delete ringAt[n];delete lightAt[n];delete vfx.wire[n]}close(false);document.documentElement.style.removeProperty('--ui7');document.documentElement.classList.remove('r7');face=1;this.mus(1,.5);this.vent(1,.5);geo=null;layout();apply(states())},
  finir(){const o=ringAt[7];this.poser(true);if(o!=null)ringAt[7]=o;try{tw[7].focus({preventScroll:true})}catch(e){}}};
const lp7=(a,b,k)=>a+(b-a)*k;
