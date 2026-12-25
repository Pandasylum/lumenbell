/* Phase I : les deux contres de rage validés le 24 déc. 2026 (« P1 ok »), gardés à côté de la version avec le bras de lumière jusqu'au choix de Kevin. À retirer ensuite. */
const AVANT5={};
AVANT5.bras={dur:2.2,
  fond(c,u,d,t,o,X,P){KC5.voile(c,.34*ez(KC5.S(u,0,.4))*(1-ez(KC5.S(d,.5,1.4))))},
  habit:(u,d,P)=>({k:.42*ez(KC5.S(u,.3,.9))*(1-ez(KC5.S(d,.35,1))),b:[-2,3,.8*Math.exp(-Math.max(0,d)*3)*KC5.S(d,-.02,.02)]}),
  devant(c,u,d,t,o,X,P){const q=FT.bras,a=KC5.S(u,...q.monte),M=X.main;KC5.charge(c,X.L,u,.5);
    if(M&&a>0&&u<.62){const f=arc(X.L,M,60);KC5.trait(c,f,ez(KC5.S(u,.26,.6)),so5(a),t,1.35)}
    if(M){const e=KC5.S(u,.36,.44)*(1-KC5.S(u,.72,.95));if(e>0){KC5.clarte(c,M[0],M[1],120*e,.6*e);LB.fx.etoile(c,M[0],M[1],24*e*(1+.2*Math.sin(u*50)),6,u*4,'#fff3d2',.34);KC5.braises(c,M[0],M[1],u-.38,34,230,5,PI/2,4,.8)}}
    if(d>=0){/* la dalle prend le poids : la cendre part en deux nappes, les pavés sautent */for(const s of [-1,1]){CD.bouffee(c,P[0]+s*46,HY+8,d-.01,150,92,31+s,{vx:s*170,dur:1.35,n:26});CD.bouffee(c,P[0]+s*110,HY+10,d-.09,110,56,35+s,{vx:s*150,dur:1.2,n:18})}
      if(d<1.5)for(let i=0;i<12;i++){const s=i%2?1:-1,z=H2(i,12),vx=s*(90+260*H2(i,13)),vy=-(210+240*z),y=HY+2+vy*d+900*d*d/2,sol=HY+6+18*H2(i,14);KC5.pierre(c,P[0]+s*22+vx*Math.min(d,1.1),Math.min(y,sol),(.22+.4*z)*(1-KC5.S(d,1,1.5)),i+(y<sol?d*7*s:s),i)}
      KC5.braises(c,P[0],P[1]-10,d,44,430,8,-PI/2,3.6,1.1)}}};

/* ---- phase I, rage 2 (Difficile) : la chaîne rougit et le fer le fauche ----
   La lumière court au sol jusqu'au fer, monte maillon après maillon jusqu'au mur ; la chaîne se tend, se cabre, et le collier de fer balance de tout son poids dans sa poitrine. Le mouvement est dans le plan (pRage2, KY). */
AVANT5.chaine={dur:2.6,
  fond(c,u,d){KC5.voile(c,.4*ez(KC5.S(u,0,.4))*(1-ez(KC5.S(d,.6,1.6))))},
  habit:(u,d,P)=>({k:.3*ez(KC5.S(u,.3,.9))*(1-ez(KC5.S(d,.4,1))),P:[P[0]-26,P[1]],r:120,ch:.7*KC5.S(d,0,.03)*(1-ez(KC5.S(d,.06,.5))),b:[3,2,.8*KC5.S(d,-.25,0)*Math.exp(-Math.max(0,d)*3)]}),
  devant(c,u,d,t,o,X,P){const q=FT.chaine;KC5.charge(c,X.L,u,.42);const M=X.maille;if(!M)return;const n=M.length-1,E=M[n],a=KC5.S(u,...q.sol);
    if(u<.42){const D=X.bas||E,f=KC5.courbe([[X.L[0],X.L[1]],[X.L[0]+34,HY-24],[X.L[0]+80,HY+3],[(X.L[0]+D[0])/2+30,HY+5],D]);KC5.trait(c,f,ez(KC5.S(u,.16,.42)),so5(a),t,1.3)}
    /* les maillons s'allument du fer vers le mur, puis refroidissent par le même chemin */const m=KC5.S(u,...q.monte),r=KC5.S(d,.25,1.5);if(m>0&&r<1){c.save();c.lineCap='round';const i0=Math.round(n*(1-m)),i1=Math.round(n*(1-r));for(const [col,w,al] of [['#8a3d16',13,.55],['#e08a30',8.5,.85],['#ffdc94',4.6,.95]]){c.strokeStyle=col;c.globalAlpha=al;c.lineWidth=w;c.setLineDash([11,12.5]);c.beginPath();for(let i=n;i>=i0;i--){if(i>i1)continue;i===Math.min(n,i1)?c.moveTo(M[i][0],M[i][1]):c.lineTo(M[i][0],M[i][1])}c.stroke()}c.restore();
      if(m<1){const p=M[i0];LB.fx.etoile(c,p[0],p[1],20,6,u*9,'#fffaf0',.34);KC5.braises(c,p[0],p[1],(u*3)%.4,10,90,3,PI/2,5,.4)}
      KC5.clarte(c,E[0],E[1]+20,110,.5*m*(1-r));for(let i=0;i<8;i++){const p=M[Math.round(n*(i+.5)/8)];if(n*(i+.5)/8>=i0)KC5.braises(c,p[0],p[1],(t*1.3+i*.21)%.8,5,50,i*3,PI/2,3,.8)}}
    if(d>=0){KC5.braises(c,P[0]-20,P[1],d,60,560,14,-.25,2.2,1.1);for(let i=0;i<9;i++){const z=H2(i,22),x=P[0]+(120+260*z)*Math.min(d,1),y=P[1]+10-(120+90*H2(i,23))*d+520*d*d;if(y<HY+8&&d<1.2)CD.flocon(c,x,y,i+d*8,.8+.7*z)}CD.bouffee(c,P[0]+70,HY+6,d-.12,170,64,24,{vx:190,dur:1.3,n:24})}}};
const APRES5={bras:C5F.bras,chaine:C5F.chaine};
/* montre l'une ou l'autre version ; les plans sont à refaire, la chaîne ne suit pas le même chemin */
const choixContre=n=>{ESPRIT.on=n;/* la version gardée montre aussi l'armure telle qu'elle a été validée */if(!!DZ.casse!==!!n){DZ.casse=n?1:0;delete DZ.Q[0];DZ.prep(0);DV.init();for(const k in DOR)delete DOR[k]}Object.assign(C5F,n?APRES5:AVANT5)};
