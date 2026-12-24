/* ---------- dessin d'origine, fin de la phase I du Chapitre I ----------
   Planche docs/planches/c1-colosse-defaites.html. Repère : pieds au repos, dalles à 0.
   Ne va ni dans le site, ni dans l'APK, ni dans le .exe : seulement dans la page de tournage (cinematiques/CLAUDE.md). Instants : FP (29-p1-fin.js). */
const HOLE_X=BX-170; /* le trou s'ouvre devant le Colosse, là où frappe le marteau */
/* Brèche de fin de phase I : fissures, blocs de tablier qui basculent, bords de maçonnerie éclairés par dessous, colonne de lumière de la Fonderie.
   Formes fixes (tirées une fois), aucune ombre portée ni filtre ; ouverture en .22 s après le coup (29-p1-fin.js). */
const BREACH=(()=>{
  const HW=125;
  const rn=s=>()=>(s=(s*16807)%2147483647)/2147483647;
  const r=rn(41);
  /* fissures : parties du point de frappe, 4 segments irréguliers chacune */
  const CR=[-2.9,-2.5,-2.1,-1.7,-1.4,-.5,-.1,.25,.65,1.05,1.6].map((an,i)=>{const L=(i%2?110:190)*(.7+r()*.5),pts=[[0,0]];let x=0,y=0;for(let k=1;k<=4;k++){const a2=an+(r()-.5)*.7,l=L/4*(.7+r()*.6);x+=Math.cos(a2)*l;y+=Math.sin(a2)*l*.45;pts.push([x,y])}return pts});
  /* blocs : x relatif à la demi-largeur, largeur, épaisseur, vitesse, rotation, retard, dérive, parapet */
  const BLK=[[-.78,44,30,40,1.2,.02,-26,0],[-.42,52,34,-60,-1.6,.08,-12,1],[-.1,48,30,20,.9,0,8,0],[.2,56,34,-30,-1.1,.06,14,1],[.52,46,30,50,1.5,.03,22,0],[.8,42,34,10,-.8,.1,30,0]];
  const N_EMB=26,N_DUST=18;
  const EMB=Array.from({length:N_EMB},()=>({xo:r()*2-1,ph:r(),sp:.18+r()*.22,w:r()*6.28}));
  const DUS=Array.from({length:N_DUST},()=>({xo:r()*2-1,v:.6+r()*.8,s:1.5+r()*1.8}));
  /* contour de la brèche (dx depuis le bord, y depuis DECK) : parapet cassé en haut, dallage arraché, assises inégales aux angles écornés dessous */
  const ch=rn(77),bord=()=>{const P=[[30,-78],[24,-66],[31,-52],[17,-44],[21,-33],[7,-24],[12,-13],[-3,-5]];let y=-1,l=1;while(y<H-DECK+4){const d=l>0?-4-ch()*7:5+ch()*9,h=17+ch()*9;P.push([d+2.5,y],[d,y+3],[d+(ch()-.5)*4,y+h-3],[d+2.5,y+h-.6]);y+=h;l=-l}return P};
  const BG=bord(),BD=bord(),MX=44,HT=80,ptG=(p,s,o)=>s*(HW-p[0]+(o||0));
  function trou(c,k,ox,oy){c.beginPath();BG.forEach((p,i)=>i?c.lineTo(ox+ptG(p,-1)*k,oy+p[1]):c.moveTo(ox+ptG(p,-1)*k,oy+p[1]));for(let i=BD.length-1;i>=0;i--)c.lineTo(ox+ptG(BD[i],1)*k,oy+BD[i][1]);c.closePath()}
  /* le puits, cuit une fois : fond de fonderie en aplats, du noir au feu, puis l'épaisseur des pierres, pan par pan, éclairée par dessous */
  let puits;
  const FOND=['#1c0d1e','#34131f','#5c1f1f','#96351b','#d4601f','#ff9a3c'];
  function cuire(){return puits||(puits=LB.cacheLayer(2*(HW+MX),H-DECK+HT,c=>{const ox=HW+MX,oy=HT,b=H-DECK;c.save();trou(c,1,ox,oy);c.clip();
      c.fillStyle='#120816';c.fillRect(0,oy-4,2*ox,b+8);
      FOND.forEach((col,j)=>{const w=(HW+26)*(1-j*.125),h=b*(1-j*.165);c.fillStyle=col;c.beginPath();c.moveTo(ox-w,oy+b+4);for(let i=0;i<=8;i++){const u=i/8*2-1,z=(i%2?-7:5)*(1-j*.1);c.lineTo(ox+u*w,oy+b-h*Math.sqrt(Math.max(0,1-u*u*.92))+z)}c.lineTo(ox+w,oy+b+4);c.fill()});
      /* l'autre rive du trou : tranche du tablier arraché, éclairée par dessous */
      for(let j=0;j<3;j++){c.fillStyle=['#e9804a','#5a3148','#3a2440'][j];c.beginPath();c.moveTo(0,oy-22);for(let i=0;i<=11;i++)c.lineTo(i/11*2*ox,oy+[7,12,5,14,8,16,9,13,6,11,15,8][i]-j*[0,2,8][j]);c.lineTo(2*ox,oy-22);for(let i=11;i>=0;i--)c.lineTo(i/11*2*ox,oy-10+[0,-5,2,-7,1,-3,3,-6,0,-4,2,-2][i]);c.closePath();c.fill()}
      [[BG,-1],[BD,1]].forEach(([P,s])=>{for(let i=8,n=0;i+3<P.length;i+=4,n++){const e=[19,27,15,24][n%4],y0=P[i][1],y1=P[i+3][1],v=Math.min(1,Math.max(0,y0/b)),X=(p,o)=>ox+ptG(p,s,-o);
          const face=(col,a,d,m)=>{c.fillStyle=col;c.beginPath();for(let q=0;q<4;q++)c.lineTo(X(P[i+q],0),oy+P[i+q][1]);c.lineTo(X(P[i+3],e-a),oy+y1-d);c.lineTo(X(P[i],e-a+2),oy+y0+m);c.closePath();c.fill()};
          face('#1a0c1c',-1.5,0,-1);face(mixc(n%2?'#4a3250':'#3d2947',n%2?'#b4552a':'#94401f',v*.95),0,1.6,.6);
          c.fillStyle=mixc('#8a5a66','#ffb468',v);c.beginPath();c.moveTo(X(P[i+3],0),oy+y1-1);c.lineTo(X(P[i+3],e-1),oy+y1-2);c.lineTo(X(P[i+3],e-3),oy+y1-4);c.lineTo(X(P[i+2],0),oy+y1-3.4);c.fill()}
        /* tranche claire du dallage et du parapet arrachés */
        for(let i=0;i<8;i++){const p=P[i],q=P[i+1],X=(p,o)=>ox+ptG(p,s,-o);c.fillStyle=i%2?'#7a5068':'#573a58';c.beginPath();c.moveTo(X(p,0),oy+p[1]);c.lineTo(X(q,0),oy+q[1]);c.lineTo(X(q,-(4+i%3*2)),oy+q[1]);c.lineTo(X(p,-(5+(i+1)%3*2)),oy+p[1]);c.closePath();c.fill()}})}))}
  const mixc=(a,b,u)=>{const h=(s,i)=>parseInt(s.slice(i,i+2),16);return 'rgb('+[1,3,5].map(i=>Math.round(h(a,i)+(h(b,i)-h(a,i))*u)).join()+')'};
  const lueur=['rgba(255,176,84,.16)','rgba(255,206,120,.16)'];
  /* morceaux du pont : [contour, plan du dessus, plan d'ombre, joints], largeur 1 ; dalle, claveau, moellons encore jointoyés, couronnement du parapet, coin de dalle, éclat */
  const MA=[.12,-.5,.28,-.2,.75,-.9],MO=[
    [[-.52,-.13,-.3,-.19,.1,-.15,.5,-.2,.46,.03,.52,.12,.2,.17,-.08,.12,-.46,.18],[-.52,-.13,-.3,-.19,.1,-.15,.5,-.2,.47,-.05,.08,-.03,-.34,-.06,-.5,-.02],[-.49,.04,-.1,.06,-.08,.12,-.46,.18],[.1,-.03,.13,.14]],
    [[-.42,-.3,.0,-.4,.4,-.28,.27,.3,.02,.36,-.24,.28],[-.42,-.3,0,-.4,.4,-.28,.37,-.17,0,-.27,-.39,-.18],[.14,-.24,.37,-.17,.27,.3,.1,.34],[-.2,-.2,-.12,.1]],
    [[-.5,-.3,-.16,-.33,-.14,-.42,.3,-.4,.33,-.12,.5,-.1,.46,.3,.05,.34,.02,.24,-.44,.27],[-.14,-.42,.3,-.4,.31,-.3,-.15,-.31],[.33,-.12,.5,-.1,.46,.3,.3,.31],[-.5,-.03,.33,-.08,-.02,-.05,.02,.24]],
    [[-.5,-.2,-.44,-.34,.4,-.36,.52,-.2,.44,-.12,.4,.3,.16,.22,-.06,.34,-.38,.24,-.42,-.1],[-.5,-.2,-.44,-.34,.4,-.36,.52,-.2,.44,-.14,-.44,-.13],[.2,-.12,.43,-.12,.4,.3,.2,.23],[-.4,.06,.18,.05]],
    [[-.48,-.1,.2,-.3,.46,.02,.1,.26,-.2,.18],[-.48,-.1,.2,-.3,.3,-.18,-.3,.02],[-.2,.06,.4,-.06,.46,.02,.1,.26],[]],
    [[-.4,-.16,.12,-.28,.44,.1,.02,.2],[-.4,-.16,.12,-.28,.18,-.14,-.2,-.05],[.18,-.14,.44,.1,.02,.2],[]]];
  function morceau(x,y,w,a,n){const [F,D,O,J]=MO[n],C=Math.cos(a)*w,S=Math.sin(a)*w,tr=(P,k)=>{ctx.beginPath();for(let i=0;i<P.length;i+=2){const X=P[i]*k,Y=P[i+1]*k;ctx.lineTo(x+X*C-Y*S,y+X*S+Y*C)}ctx.closePath();ctx.fill()};
    ctx.fillStyle='#1c0e20';tr(F,1.05);ctx.fillStyle='#5a3950';tr(F,.99);ctx.fillStyle='#3a2440';tr(O,.97);ctx.fillStyle='#94687a';tr(D,.98);
    ctx.save();ctx.translate(x,y);ctx.scale(w,w);ctx.rotate(a);ctx.fillStyle='#e9b59a';ctx.beginPath();ctx.moveTo(D[0]*.98,D[1]*.98);for(let i=2;i<D.length/2+1;i+=2)ctx.lineTo(D[i]*.98,D[i+1]*.98);for(let i=(D.length/2+1&~1)-2;i>0;i-=2)ctx.lineTo(D[i]*.97,D[i+1]*.97+.035);ctx.fill();
    ctx.fillStyle='#2a1830';for(let i=0;i<J.length;i+=4){const X=J[i],Y=J[i+1],U=J[i+2],V=J[i+3],l=Math.hypot(U-X,V-Y),p=-(V-Y)/l*.013,q=(U-X)/l*.013;ctx.beginPath();ctx.moveTo(X-p,Y-q);ctx.lineTo(U-p,V-q);ctx.lineTo(U+p,V+q);ctx.lineTo(X+p,Y+q);ctx.fill()}
    ctx.fillStyle='rgba(255,132,58,.75)';ctx.beginPath();const m=F.length/2,h=m>>1;for(let i=h;i<m;i++)ctx.lineTo(F[i*2]*.98,F[i*2+1]*.98);for(let i=m-1;i>=h;i--)ctx.lineTo(F[i*2]*.95,F[i*2+1]*.98-.03);ctx.fill();ctx.restore()}
  function losange(x,y,r,l){ctx.moveTo(x,y-r*l);ctx.lineTo(x+r*.7,y);ctx.lineTo(x,y+r);ctx.lineTo(x-r*.7,y)}
  function draw(q){
    const k=es(clamp01(q/.22)),hw=HW*k,tt=G.time;
    /* 1. fissures sur le tablier, du point de frappe vers l'extérieur : pleines, effilées, un filet de braise au fond */
    const cg=es(clamp01(q/.18));ctx.save();ctx.translate(HOLE_X,DECK+3);
    CR.forEach(P=>{LB.fx.brisure(ctx,P,cg,3.4,'#1c1026',1);LB.fx.brisure(ctx,P,cg*.8,1.1,'#ffa85a',1)});ctx.restore();
    /* éclair de braise au point de frappe : onde au ras des dalles, gerbe */
    if(q<.3){const u=q/.3,rr=60+240*es(u);LB.fx.onde(ctx,HOLE_X,DECK+2,rr,rr*.13,Math.max(.01,u),16,EO);ctx.save();ctx.globalAlpha=1-u;LB.fx.lames(ctx,HOLE_X,DECK-4,6,60+150*es(u),12,.2,13*(1-u),EL);ctx.restore()}
    if(hw<2)return;
    /* 2. le fond lointain remplace le parapet et le tablier arrachés ; 3. le puits par-dessus */
    const F=pFar(),sk=LB.ailes.k(F),BH=80,pz=cuire();
    ctx.save();trou(ctx,k,HOLE_X,DECK);ctx.clip();ctx.drawImage(F,(HOLE_X-hw)*sk,(DECK-BH)*sk,2*hw*sk,BH*sk,HOLE_X-hw,DECK-BH,2*hw,BH);ctx.restore();
    ctx.drawImage(pz,HOLE_X-(HW+MX)*k,DECK-HT,2*(HW+MX)*k,H-DECK+HT);
    ctx.save();ctx.beginPath();ctx.rect(HOLE_X-hw-20,0,2*hw+40,H);ctx.clip();
    /* 4. le feu du fond respire : langues mates qui restent sous le bord du trou */
    for(let j=0;j<2;j++){const w=hw*(.62-.24*j)*(1+.05*Math.sin(tt*2.1+j)),y=DECK+62+j*26,s=6*Math.sin(tt*.9+j*2);ctx.fillStyle=lueur[j];ctx.beginPath();ctx.moveTo(HOLE_X-w,H);ctx.quadraticCurveTo(HOLE_X-w*.9,y+30,HOLE_X-w*.45+s,y+8);ctx.quadraticCurveTo(HOLE_X-w*.2,y+22,HOLE_X+s,y);ctx.quadraticCurveTo(HOLE_X+w*.25,y+26,HOLE_X+w*.5+s,y+12);ctx.quadraticCurveTo(HOLE_X+w*.9,y+34,HOLE_X+w,H);ctx.fill()}
    /* 5. blocs du tablier qui basculent et tombent, dalles, claveaux et parapet dans la pierre du pont */
    BLK.forEach((b,i)=>{if(reduce&&i%2===0)return;const qq=Math.max(0,q-b[5]);if(qq<=0&&k<.3)return;
      const cx=HOLE_X+b[0]*hw+b[6]*qq,cy=DECK+b[2]/2+b[3]*qq+720*qq*qq,a=Math.min(qq,1.1)*b[4];if(cy>H+70)return;
      morceau(cx,cy,b[1]*(.8+.35*(i%3)/2),a+MA[i%6],i%6);morceau(cx+b[1]*(i%2?.62:-.5),cy-b[2]*.5-26*qq,b[1]*(.34+.1*(i%2)),-a*1.7+i*1.3,(i+2)%6);if(b[7])morceau(cx+b[1]*.2,cy-b[2]*.9-20*qq,b[1]*.5,-a*1.3,3)});
    /* 6. poussière qui retombe dans le trou, braises qui montent */
    const nd=reduce?7:N_DUST,ne=reduce?10:N_EMB;
    if(q<2.4){ctx.fillStyle='rgba(190,140,150,'+.6*Math.min(1,q*5)*Math.max(0,1-q/2.4)+')';ctx.beginPath();for(let i=0;i<nd;i++){const d=DUS[i];losange(HOLE_X+d.xo*hw*.9,DECK-60+q*90*d.v,d.s,2)}ctx.fill()}
    for(let i=0;i<ne;i++){const e=EMB[i],u=(tt*e.sp+e.ph)%1;ctx.globalAlpha=(1-u)*.85*k;ctx.fillStyle=i%3?'#ffb05a':'#ffdc96';ctx.beginPath();losange(HOLE_X+e.xo*hw*.85+Math.sin(tt*1.4+e.w)*10,H+8-u*(H-DECK+170),1.7,2.2);ctx.fill()}
    ctx.restore();
  }
  const EO=['#ff9a35','#ffe08a'],EL=['#d4501f','#ff9a35','#ffe08a'];
  return{draw,BG,BD,ptG,morceau};
})();
const PONT=(()=>{const T=FP,{X,ez,cl,lerp,TAU,sin,cos,mix,cadre,ailes,charge,rayon,gicle,jaillit,fumee,rouleau,heurt,noir}=DEF,D=DECK,X0=BX+COL_V.ox,S=COL_S,Wd=q=>[X0+q[0]*S,D+q[1]*S];
 const CORPS=piste([
  /* bassin, tronc, tête : il arme sa boule, le rayon le cueille, il recule, plie, se redresse sur sa masse, frappe, tombe avec le pont */
  [0,{hx:0,hy:2,b:-.015,v:-.027,a:-.028,te:-.2,ja:0,el:1}],[.52,{hx:14,hy:10,b:.03,v:.04,a:.1,te:-.14,ja:8}],[T.coup-.01,{hx:0,hy:12,b:-.05,v:-.05,a:-.08,te:-.12,ja:14}],
  [T.coup+.1,{hx:28,hy:6,b:-.15,v:-.12,a:-.12,te:-.3,ja:18},'o'],[1.12,{hx:44,hy:14,b:.06,v:.1,a:.16,te:.4,ja:18}],[T.fini,{hx:54,hy:12,b:.1,v:.12,a:.18,te:.5,ja:17}],
  [1.56,{hx:48,hy:26,b:-.02,v:-.06,a:-.08,te:.12,ja:10}],[T.genou,{hx:42,hy:60,b:-.12,v:-.08,a:-.08,te:.14},'i'],[T.genou+.13,{hy:67,b:-.17,v:-.17,a:-.24,te:-.32,ja:13},'o'],
  [2.04,{hx:42,hy:63,b:-.15,v:-.14,a:-.2,te:-.4,ja:5}],[T.regard,{hx:40,hy:61,b:-.12,v:-.08,a:-.1,te:.06,ja:3}],[T.prend-.02,{hx:42,hy:60,b:-.08,v:-.04,a:0,te:-.02,ja:6}],
  [2.76,{hx:44,hy:36,b:-.02,v:.02,a:.08,te:.02,ja:12}],[T.arme,{hx:46,hy:10,b:.08,v:.1,a:.18,te:-.06,ja:20}],[3.03,{hx:44,hy:10,b:.08,v:.11,a:.2,te:-.08,ja:20}],
  [T.frappe,{hx:22,hy:36,b:-.22,v:-.2,a:-.26,te:.12,ja:16},'i'],[T.frappe+.08,{hx:20,hy:42,b:-.25,v:-.22,a:-.28,te:-.02},'o'],[T.cede,{hx:16,hy:42,b:-.24,v:-.2,a:-.24,te:-.12,ja:9}],
  [T.glisse,{hx:-14,hy:82,b:-.34,v:-.24,a:-.2,te:.24,ja:18}],[T.prise,{hx:-84,hy:232,b:-.16,v:-.12,a:-.1,te:.2,ja:16},'i'],[T.prise+.12,{hx:-104,hy:262,b:.06,v:.04,a:.06,te:-.1,ja:10},'o'],
  [T.oeil,{hx:-96,hy:250,b:-.04,v:-.04,a:-.06,te:.1,ja:6}],[T.lache-.14,{hx:-98,hy:248,b:-.02,v:-.04,a:-.06,te:.04,ja:4}],[T.lache,{hx:-98,hy:251,b:-.02,v:-.03,a:-.04,te:.12,ja:2}],[T.fond,{hx:-112,hy:640,b:.08,v:.06,a:.08,te:.3},'i'],
  /* pieds et genoux */
  [0,{F:[-56,-35.5,0],P:[66,-25,0],kf:[0,0,0],kn:[92,-33,0]}],[T.coup+.04,{F:[-56,-35.5,0]}],[T.fini,{F:[-34,-35.5,0]},'o'],[.94,{P:[66,-25,0]}],[T.pas-.08,{P:[96,-50,-.35]}],[T.pas+.06,{P:[120,-25,0]},'i'],
  [1.52,{P:[120,-25,0]}],[T.genou,{P:[134,-44,-1.02],kn:[92,-33,1]},'i'],[2.6,{P:[134,-44,-1.02],kn:[92,-33,1]}],[2.78,{P:[126,-34,-.4],kn:[88,-60,.3]}],[2.88,{P:[120,-25,0],kn:[88,-80,0]}],
  [2.96,{F:[-34,-35.5,0]}],[3.06,{F:[-52,-62,-.25]}],[T.frappe-.03,{F:[-70,-35.5,0]},'i'],[T.cede-.04,{F:[-70,-35.5,0]}],[T.glisse,{F:[-52,46,.5]},'i'],[T.prise,{F:[-120,190,.3]}],[T.prise+.2,{F:[-150,206,.2]}],[T.oeil,{F:[-128,214,.2]}],[T.fond,{F:[-140,590,-.2]},'i'],
  [T.frappe,{P:[120,-25,0],kn:[52,-33,0]}],[T.cede+.02,{P:[116,-30,-.2],kn:[52,-33,.1]}],[T.glisse,{P:[92,-44,-1.02],kn:[44,-30,1]},'i'],[T.glisse+.1,{P:[60,-30,-1.2],kn:[14,-14,1]}],[T.prise,{P:[-10,170,-.5],kn:[-30,90,0]},'i'],[T.prise+.2,{P:[-30,210,-.3]}],[T.oeil,{P:[-10,216,-.3]}],[T.fond,{P:[-20,590,-.6]},'i'],
  /* main lointaine : la chaîne, le poing au sol, le manche, le bord du pont */
  [0,{H:[-138,-118],hg:1,ho:.4,hs:-1}],[.5,{H:[-66,-268]}],[T.coup-.02,{H:[-120,-272]}],[T.coup+.12,{H:[-178,-206],hg:.2,ho:.9},'o'],[1.12,{H:[-160,-196],hg:0,ho:1}],[T.fini,{H:[-150,-216],ho:1}],[1.6,{H:[-120,-110],ho:.6}],[T.genou+.02,{H:[-92,-32],hg:.7,ho:.3},'i'],[T.genou+.14,{H:[-88,-25],hg:1},'o'],
  [T.prend,{H:[-88,-25],hg:1}],[2.74,{H:[-86,-100],hg:.4,ho:.6}],[T.cede,{hg:1,ho:.2}],[T.cede+.08,{hg:0,ho:1,H:[-128,-110]}],[T.glisse,{H:[-198,-130],ho:1}],[T.prise-.05,{H:[-226,-10],ho:.9},'i'],[T.prise,{ho:.35,hg:.25}],
  [T.lache-.1,{H:[-226,-9],ho:.45,hg:.1}],[T.lache+.04,{H:[-224,-16],ho:1,hg:0},'o'],[0,{hak:0}],[T.prise-.12,{hak:0}],[T.prise,{hak:1}],[T.lache-.02,{hak:1}],[T.lache+.16,{hak:0}],[T.lache+.16,{H:[-222,-2]}],[T.fond,{H:[-196,300]},'i'],
  /* main proche */
  [0,{N:[112,-104],ng:0,no:.4,ns:-1}],[.5,{N:[132,-122],no:.6}],[T.coup-.02,{N:[122,-112]}],[T.coup+.12,{N:[90,-190],no:1},'o'],[1.12,{N:[184,-196],no:1}],[T.fini,{N:[196,-190],no:1}],[1.6,{N:[170,-104],no:.5}],[T.genou+.04,{N:[132,-84],no:.3}],[T.genou+.16,{N:[122,-66]},'o'],[2.06,{N:[122,-68],no:.3}],
  [2.3,{N:[176,-150],no:.7}],[T.prend-.06,{N:[146,-256],no:1,ng:0}],[T.prend,{N:[140,-262],ng:1,no:.2}],[2.7,{N:[152,-296]}],[T.arme,{N:[92,-322]}],[3.03,{N:[94,-324]}],[T.frappe,{N:[28,-150]},'i'],[T.cede,{N:[26,-146]}],[T.glisse,{N:[40,-118]}],[T.prise,{N:[24,70]},'i'],[T.prise+.16,{N:[34,96]},'o'],[T.oeil,{N:[22,92]}],[T.lache,{N:[22,92]}],[T.fond,{N:[30,420]},'i'],
  /* la masse : angle, prise (distance de la main proche à la tête) */
  [T.prend,{ma:-62*Math.PI/180-.1,mg:50}],[2.7,{ma:-1.35,mg:96}],[T.arme,{ma:.12,mg:140}],[3.04,{ma:.16,mg:144}],[T.frappe,{ma:-3.83,mg:190},'i'],[T.cede,{ma:-3.83,mg:190}],[T.glisse,{ma:-3.95,mg:180}],[T.prise,{ma:-4.5,mg:150}],[T.fond,{ma:-4.8,mg:150}],
  [T.arme-.14,{deux:0}],[3.04,{deux:1}],[T.cede,{deux:1}],[T.cede+.1,{deux:0}],
  /* la boule : au poing, elle part avec le coup, puis pend à la hanche */
  [0,{bo:1,bt:[-112,-20],bs:30}],[.3,{bt:[-104,-62],bs:20}],[.52,{bt:[4,-330],bs:-10}],[T.coup,{bt:[-120,-376],bs:-20}],[T.coup+.18,{bt:[-206,-336],bs:0}],[T.coup+.2,{bo:1}],[1.24,{bt:[-190,-90],bs:20,bo:.75},'i'],[1.42,{bt:[-120,-30],bo:.2}],[1.56,{bt:[-60,-24],bo:0}],[0,{bas:-20}],[T.cede,{bas:-20}],[T.prise,{bas:420}],[T.fond,{bas:900}],
  /* épaulières, queue, ailes */
  [0,{pl:0,pr:0}],[.5,{pl:.3}],[T.coup+.1,{pl:.3,pr:.2},'o'],[T.fini,{pl:.22,pr:-.24}],[T.genou+.13,{pl:-.12,pr:.12},'o'],[T.regard,{pl:0,pr:0}],[T.prend,{pr:-.3}],[T.arme,{pl:.44,pr:-.4}],[T.frappe,{pl:.06,pr:.1},'i'],[T.glisse,{pl:.24,pr:0}],[T.prise+.1,{pl:.52,pr:-.06},'o'],[T.lache,{pl:.4,pr:0}],[T.fond,{pl:.6,pr:-.5}],
  [0,{q:[150,-56,104,18,196,-26]}],[.5,{q:[150,-60,110,14,214,-60]}],[T.coup+.16,{q:[160,-110,220,-120,250,-200]},'o'],[T.fini,{q:[180,-70,200,0,280,-60]}],[T.genou+.12,{q:[172,-44,190,12,282,-14]}],[T.prend,{q:[172,-46,182,14,276,-20]}],[T.arme,{q:[176,-70,196,10,290,-90]}],[T.frappe+.1,{q:[170,-130,230,-140,282,-226]},'o'],[T.glisse,{q:[140,-110,216,-90,270,-170]}],[T.prise+.06,{q:[30,60,120,-60,130,-190]}],[T.oeil,{q:[20,190,70,230,130,120]}],[T.lache,{q:[20,190,64,232,124,130]}],[T.fond,{q:[0,500,60,420,80,280]},'i'],
  [0,{wL:.14,wR:.14,pL:0,pR:0}],[.5,{wL:-.12,wR:-.12}],[T.coup+.16,{wL:-.5,wR:-.46},'o'],[1.2,{wL:.3,wR:.3}],[T.fini,{wL:.1,wR:.1}],[T.genou+.16,{wL:.36,wR:.5,pL:.34,pR:.3},'o'],[T.regard,{wL:.34,wR:.42,pL:.3,pR:.3}],[T.arme,{wL:-.42,wR:-.36,pL:0,pR:0}],[T.frappe+.06,{wL:-.12,wR:.2},'o'],[T.cede,{wL:-.16,wR:.1}],[T.glisse,{wL:-.5,wR:-.5}],[T.prise,{wL:-.75,wR:-.8,pL:.1,pR:.1}],[T.prise+.24,{wL:.02,wR:-.1,pL:.2,pR:.2}],[T.oeil,{wL:-.12,wR:-.2,pL:.22,pR:.22}],[T.lache,{wL:-.1,wR:-.2}],[T.lache+.24,{wL:-.95,wR:-.95,pL:.3,pR:.3}],[T.fond,{wL:-1.25,wR:-1.25,pL:.42,pR:.42}],
  /* feu : il baisse avec lui, revient dans ses yeux, brûle quand il frappe */
  [0,{feu:1,foy:.8,ca:0,ra:0,rl:0,yeux:.15,clos:0,sou:1}],[T.coup,{feu:1.05,foy:.9,ca:.1,yeux:.3}],[T.coup+.12,{feu:.6,foy:1,ca:.9,ra:.2,yeux:.7},'o'],[T.fini,{feu:.7,foy:1,ca:1,ra:.3,yeux:.6}],[T.genou+.14,{feu:.4,foy:.6,ca:.6,ra:.1,yeux:.05,clos:.5}],[2.06,{feu:.4,foy:.6,clos:.8,yeux:0}],[T.regard,{yeux:.9,clos:0,feu:.7,foy:.9}],[T.arme,{feu:1.35,foy:1,ca:.9,ra:.6,yeux:1}],[T.frappe,{feu:1.2,ca:1,ra:.8}],[T.prise,{feu:.9,ca:.7,ra:.3}],[T.oeil,{feu:1,yeux:1}],[T.lache,{feu:.9,yeux:.9}],[T.fond,{feu:1.2,ca:.6}]]);
 const CAM=piste([[0,{z:1,x:480,y:270}],[.6,{z:1.03,x:500,y:262}],[T.coup+.1,{z:1.1,x:560,y:262}],[T.fini,{z:1.1,x:566,y:262}],[T.regard,{z:1.2,x:590,y:290}],[2.7,{z:1.1,x:560,y:262}],[T.arme,{z:1.03,x:520,y:264}],[T.frappe,{z:1.05,x:520,y:270}],[T.prise,{z:1.14,x:500,y:300}],[T.oeil,{z:1.34,x:452,y:338}],[T.lache,{z:1.38,x:450,y:345}],[T.saut,{z:1.14,x:470,y:300}],[T.fin,{z:1.1,x:480,y:300}]]);
 const SEC=[[T.coup,16,.4],[T.pas+.06,6,.2],[T.genou,11,.3],[T.frappe,24,.5],[T.cede,9,.5],[T.glisse,8,.25],[T.prise,10,.3]];
 function pose(t){const p=CORPS(t);p.t=t;p.ha=-Math.PI+.1;p.brise=0;p.bl=G.bl;p.sol=20;p.nDev=t>T.prend&&t<T.prise;if(t<T.prend)p.dosM=1;else{const n=p.N,a=p.ma;p.ham={x:n[0]+cos(a)*p.mg,y:n[1]+sin(a)*p.mg,a};p.hamDer=t<2.86;if(p.deux>0){const h=[n[0]+cos(a)*(p.mg-128),n[1]+sin(a)*(p.mg-128)];p.H=mix(p.H,h,ez(p.deux));if(p.deux>.6)p.hg=1}}return p}
 
 /* ---- le Veilleur : il tire, s'abrite du choc, s'avance vers la main qui tient, puis saute après lui ---- */
 const GEST=piste([[0,{hx:28,hy:-94,sa:-1.5,ro:0,le:0,gl:.6,ca:.2,cu:0,ve:1}],[.3,{hx:22,hy:-104,sa:-1.75,le:-.05,gl:1}],[T.tir-.05,{hx:20,hy:-106,sa:-1.8,le:-.07}],[T.tir+.08,{hx:42,hy:-96,sa:-.5,le:.1,ca:.9,ve:2.4},'i'],[T.fini,{hx:40,hy:-94,sa:-.52,le:.06,ca:1,ve:2.6}],[1.7,{hx:30,hy:-92,sa:-1.3,le:.02,ca:.4,ve:1.2}],[T.arme,{hx:28,hy:-94,sa:-1.5,le:0,ca:.2,ve:1}],[T.frappe-.04,{hx:26,hy:-90,sa:-1.55,le:-.04}],
  [T.frappe+.14,{hx:24,hy:-80,sa:-1.7,le:.17,ca:1.3,ve:4},'o'],[T.glisse,{hx:26,hy:-86,sa:-1.55,le:.08,ca:.8,ve:2}],[T.prise+.1,{hx:28,hy:-94,sa:-1.5,le:0,ca:.3,ve:1.2}],[T.oeil+.14,{hx:36,hy:-100,sa:-1.0,le:.06}],[T.lache,{hx:36,hy:-100,sa:-1.0,le:.06,ca:.3}],[T.lache+.12,{hx:26,hy:-88,sa:-1.7,le:.14,ca:.8}],[T.saut-.05,{hx:26,hy:-78,sa:-1.8,le:.2,cu:0}],[T.saut+.14,{hx:26,hy:-112,sa:-1.6,le:.04,ro:.06,cu:.3}],[T.saut+.4,{hx:24,hy:-108,sa:-1.7,ro:.16,cu:.9,ve:2}],[T.fin,{hx:24,hy:-108,sa:-1.7,ro:.2,cu:1,ve:2}]]);
 const V1=312,V2=404;
 function place(t){if(t<T.frappe+.06)return[PX,D,1];const r=-14*ez((t-T.frappe-.06)/.24);if(t<T.oeil-.3)return[PX+r,D,1];if(t<T.oeil+.2)return[lerp(PX-14,V1,cl((t-T.oeil+.3)/.5)),D,2];if(t<T.court+.12)return[V1,D,1];if(t<T.saut)return[lerp(V1,V2,Math.pow(cl((t-T.court-.12)/(T.saut-T.court-.12)),1.4)),D,3];const u=t-T.saut;return[V2+u*220,D-330*u+640*u*u,0]}
 function heros(c,t){const [x,y,m]=place(t),g=GEST(t),N=LB.watcherTour(1);if(m){c.fillStyle='rgba(6,3,14,.42)';c.beginPath();c.ellipse(x,D+2,32,5,0,0,TAU);c.fill()}
  const o={sy:1,rot:g.ro,glow:g.gl,id:42,lit:true,breath:m===1,hand:[g.hx,g.hy],sa:g.sa,L:76,anim:{lean:g.le,cape:g.ca,capeUp:g.cu,vent:g.ve}};const r=LB.drawWatcherTour(c,x,y,1,N,m>1?'walk':'idle',t,m===2?{glow:1,lit:1,id:42}:o);return[r.lx,r.ly]}
 /* ce qui le cache : le tablier. Il n'est visible sous les dalles que dans l'ouverture */
 function ouverture(c,q){const k=ez(q/.22),P=new Path2D();P.rect(-140,-200,1240,D+212);if(k>0){const y0=6,L=(A,s)=>{const R=A.filter(p=>p[1]>y0).map(p=>[HOLE_X+BREACH.ptG(p,s)*k,D+p[1]]);return[[R[0][0],D+y0-3],...R]},a=L(BREACH.BD,1),b=L(BREACH.BG,-1);[...a,...b.reverse()].forEach((p,i)=>i?P.lineTo(p[0],p[1]):P.moveTo(p[0],p[1]));P.closePath()}c.clip(P)}
 let LAN=null;
 function scene(c,t){const p=pose(t),q=t-T.frappe;c.save();cadre(c,t,CAM,SEC);
  c.drawImage(pFar(),0,0,W,H);BRD.sky(reduce?0:G.time);BRD.mist(reduce?0:(G.time*.012)%1);drawEmbers(0,70,1);c.drawImage(pBridge(),0,0,W,H);BRD.lum(reduce?0:G.time,c,0,feuSol(),lanSol(),G.pl.x);BRD.front(reduce?0:G.time);
  if(q>=0)BREACH.draw(q);
  /* ombres : sous les pieds et sous le tronc tant qu'il est sur les dalles */
  if(t<T.glisse){const k=1-ez((t-T.cede)/.2),o=COLOSSE.os(p),A=Wd(o.coeur),e=(x,rx,a)=>{c.fillStyle='rgba(8,4,22,'+a*k+')';c.beginPath();c.ellipse(x,D+3,rx,Math.max(4,rx*.1),0,0,TAU);c.fill()};e(X0+p.hx*S,142,.26);e(A[0],86,.2+.3*cl(1-(D-A[1])/300));[p.F,p.P].forEach(f=>{const w=Wd(f);e(w[0]-8,52,.5*cl(1-(-f[1]-35)/60))});const h=Wd(p.H);if(-p.H[1]<90)e(h[0],30,.5*(1+p.H[1]/90));if(p.bo<.5||p.bt[1]>-40){const b=Wd(p.bo>.5?p.bt:[p.hx-70,0]);e(b[0],24,.45)}}
  c.save();ouverture(c,q);p.dos=ailes(CORPS,t,{x:34,y:-238,k:.67});
  c.translate(X0,D);c.scale(S,S);const g=COLOSSE.vif(c,p);c.restore();
  const co=Wd(g.coeur),A=(x,y)=>Wd(g.A(x,y));
  BLES.chute(c,G,{pt:g.A,hpt:g.T,fa:{W:g.loin},na:{W:g.proche}},Wd,S,D+20*S,false);
  /* chaleur de la Fonderie : elle le prend par-dessous dès que le trou s'ouvre */
  if(q>.1){const k=ez((q-.1)/.4);colGlow(c,HOLE_X,540,215,'255,140,60',.42*k)}
  LAN=heros(c,t);
  /* 1. le rayon */
  if(t<T.tir+.06)charge(c,LAN,ez(t/.5),t);
  if(t>T.tir&&t<T.fini+.16){const a=1-Math.pow(1-cl((t-T.tir)/(T.coup-T.tir)),1.6),f=cl((t-T.tir)/.06)*(1-ez((t-T.fini+.04)/.18)),P=A(-14,-146);rayon(c,LAN,P,a,f,20+3*sin(t*50),t);X.foyer(c,LAN[0],LAN[1],9*f+3,t*3,['#ffb84a','#ffe58a','#fffbea']);if(t>T.coup)gicle(c,P,f,t,86)}
  {const u=t-T.coup;if(u>=0&&u<1){FXN.eclats(c,co[0],co[1],u,30,['#ffe58a','#6a3a50','#ff9a35','#2c1534'],400,41,D+4);}}
  if(t>T.coup+.05&&t<T.fini)rouleau(c,D,Wd(p.F)[0]+30,(t-T.coup)%.3+.05,.35,12+Math.floor((t-T.coup)/.3),1,.4);
  heurt(c,D,X0+112*S,t-T.pas-.06,.7,31);
  fumee(c,co[0]-6,co[1]-20,t-T.fini,5,210);fumee(c,co[0]+20,co[1]-50,t-T.fini-.3,4,211);
  /* 2. le genou, le poing */
  heurt(c,D,X0+92*S,t-T.genou,1.15,95);heurt(c,D,X0-90*S,t-T.genou-.06,.7,96);
  /* 3. la masse frappe : la pierre saute, le tablier s'ouvre */
  heurt(c,D,HOLE_X,q,1.3,120);if(q>0&&q<.8){FXN.eclats(c,HOLE_X,D-4,q,26,['#ffc15a','#ff7a2b','#8a6074','#5a3950'],430,83,D+300);jaillit(c,[HOLE_X-30,D],-.5,q,96,16,60,t,D+300);jaillit(c,[HOLE_X+50,D],.55,q-.04,80,14,70,t,D+300)}
  /* 4. il glisse, la main accroche : la rive s'effrite sous les doigts */
  heurt(c,D,X0+30*S,t-T.glisse,.8,130,1);{const h=Wd([-232,-4]);heurt(c,D,h[0]-30,t-T.prise+.05,.35,140,-1);for(let i=0;i<7;i++){const q0=k3rnd(300+i),t0=T.prise+i*.13+q0()*.1,u=t-t0;if(u<0||u>.9)continue;c.save();c.globalAlpha=1;BREACH.morceau(h[0]+6+q0()*22,D+4+q0()*10+u*30+620*u*u,7+q0()*9,u*(q0()*8-4),i%6);c.restore()}
   /* 5. il ouvre les doigts */
   rouleau(c,D,h[0]-20,t-T.lache,.3,150,-1)}
  {const u=(t-T.fond+.1)/.9;if(u>0&&u<1){colGlow(c,HOLE_X,560,330,'255,150,60',.6*sin(Math.PI*Math.pow(u,.6)));const r=k3rnd(9);for(let i=0;i<18;i++){const v=u*1.3-r()*.35,x=HOLE_X+(r()-.5)*190,w=r();if(v<=0||v>=1)continue;FXN.lambeau(c,x+sin(v*6+i)*8,556-v*(120+260*w),5*(1-v)+1,(20+26*w)*(1-v),sin(i)*5,t*9+i)}}}
  drawEmbers(0,18,.9);c.restore();c.drawImage(pVig(),0,0,W,H);noir(c,ez((t-T.noir[0])/(T.noir[1]-T.noir[0])))}
 return{render(c,t){c.setTransform(dpr,0,0,dpr,0,0);if(t>=T.noir[1]){noir(c,1);return}
  G.pl.x=place(t)[0];c.save();scene(c,t);c.restore()}}})();
LB.film.dessins.p1out=PONT.render;
