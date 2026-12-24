/* ================= Contres de rage et d'ultime du C5 ================= (Kevin, 24 déc. 2026 : plus la même grande foudre partout, « des trucs absolute cinéma », avec « la sensation de dégât adéquate »)
   Un contre par rage et par ultime, tous différents : la lumière du Veilleur entre dans ce que le boss a mis en jeu, et c'est cela qui cède sur lui. Aucun ne lui renvoie son propre sort.
   Instants du jeu inchangés : u secondes depuis l'appui, le coup tombe à o.hit. Temps : FT. Un contre = { fond, habit, devant } dans C5F, choisi par o.fin ; les cinématiques gardent les leurs (CHOCS.on = 0). */
const FT={bras:{monte:[.06,.4],lache:.7},chaine:{sol:[.05,.24],monte:[.2,.56]},cendre:{plonge:[.04,.3],court:[.26,.86],tient:.55,meurt:[.55,1.7]}};
const AMB5=['#6a2f14','#c0661f','#f3a945','#ffe8b0'],C5F={};
const KC5=(()=>{const fx=LB.fx,S=(v,a,b)=>cl((v-a)/(b-a)),so=k=>1-Math.pow(1-cl(k),3);
/* la pièce s'éteint, derrière les corps seulement */
const voile=(c,k,col)=>{if(k<=.005)return;c.fillStyle='rgba('+(col||'6,7,14')+','+k+')';c.fillRect(-190,-60,1340,680)};
/* grande lueur mate posée sur le décor */
const clarte=(c,x,y,r,k,rgb,e)=>{if(k<=.01||r<2)return;c.save();c.globalCompositeOperation='screen';c.translate(x,y);c.scale(1,e||1);const g=c.createRadialGradient(0,0,r*.04,0,0,r);rgb=rgb||'244,160,72';g.addColorStop(0,'rgba('+rgb+','+k+')');g.addColorStop(.4,'rgba('+rgb+','+k*.42+')');g.addColorStop(1,'rgba('+rgb+',0)');c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()};
/* rais : L = [angle, demi-largeur, force], r longueur */
const rais=(c,x,y,L,k,r,rgb)=>{if(k<=.01)return;c.save();c.globalCompositeOperation='screen';rgb=rgb||'255,206,130';for(const [a,w,f] of L){const l=r*(.7+.3*f),g=c.createRadialGradient(x,y,2,x,y,l);g.addColorStop(0,'rgba('+rgb+','+k*f+')');g.addColorStop(.45,'rgba('+rgb+','+k*f*.4+')');g.addColorStop(1,'rgba('+rgb+',0)');c.fillStyle=g;c.beginPath();c.moveTo(x+Math.sin(a)*3,y-Math.cos(a)*3);c.lineTo(x+Math.cos(a-w)*l,y+Math.sin(a-w)*l);c.lineTo(x+Math.cos(a+w)*l,y+Math.sin(a+w)*l);c.lineTo(x-Math.sin(a)*3,y+Math.cos(a)*3);c.fill()}c.restore()};
/* la lanterne se charge : des grains de lumière y rentrent, une étoile y bat */
const charge=(c,L,u,H)=>{if(u<=0||u>=H+.3)return;const k=ez(S(u,0,.22))*(1-S(u,H-.1,H+.3));HALO(c,L[0],L[1],70*k,.5*k);c.fillStyle='#ffd58a';for(let i=0;i<16;i++){const v=(u*2.4+H2(i,3))%1,a=i*2.399+u*2,r=(1-v)*(34+30*H2(i,4)),z=(1+2.2*H2(i,5))*k*Math.sin(PI*v);if(z<.2)continue;const x=L[0]+Math.cos(a)*r,y=L[1]+Math.sin(a)*r*.8;c.beginPath();c.moveTo(x-Math.cos(a)*z*3,y-Math.sin(a)*z*3);c.lineTo(x-Math.sin(a)*z,y+Math.cos(a)*z);c.lineTo(x+Math.cos(a)*z,y+Math.sin(a)*z);c.lineTo(x+Math.sin(a)*z,y-Math.cos(a)*z);c.fill()}fx.etoile(c,L[0],L[1],(15+5*Math.sin(u*30))*k,6,u*3,'#fffaf0',.34)};
/* trait de lumière qui court le long d'une fonction q(v) */
const trait=(c,q,a,b,t,z)=>{if(b-a<.02)return;fx.ruban(c,v=>q(v)[0],v=>q(v)[1],a,b,z||1.2,t,RUBO);if(b<1){const p=q(b);fx.etoile(c,p[0],p[1],15*(z||1.2),6,t*8,'#fffaf0',.34)}};
const courbe=P=>v=>{const n=P.length-1,m=cl(v)*n,i=Math.min(n-1,m|0),f=m-i,a=P[Math.max(0,i-1)],b=P[i],d=P[i+1],e=P[Math.min(n,i+2)],g=j=>.5*(2*b[j]+(d[j]-a[j])*f+(2*a[j]-5*b[j]+4*d[j]-e[j])*f*f+(3*b[j]-a[j]-3*d[j]+e[j])*f*f*f);return[g(0),g(1)]};
/* braises mates : losanges qui partent, montent et s'éteignent */
const braises=(c,x,y,d,n,v,seed,dir,ouv,vie,col,g)=>{if(d<0||d>vie*1.25)return;for(let j=0;j<2;j++){c.fillStyle=j?'#ffe8b0':col||'#f0a040';c.beginPath();for(let i=j;i<n;i+=2){const D=vie*(.55+.7*H2(i,seed+4)),k=d/D;if(k>=1)continue;const a=dir+(H2(i,seed)-.5)*ouv,s=v*(.25+.95*H2(i,seed+1)),f=(1-Math.exp(-2.8*d))/2.8,X=x+Math.cos(a)*s*f+Math.sin(d*6+i)*5*k,Y=y+Math.sin(a)*s*f+(g==null?120:g)*d*d*.5,z=(1.5+3.6*H2(i,seed+2))*(1-k*k),q=i+d*5,C=Math.cos(q)*z,Z=Math.sin(q)*z;c.moveTo(X-C*1.8,Y-Z*1.8);c.lineTo(X+Z,Y-C);c.lineTo(X+C*1.8,Y+Z*1.8);c.lineTo(X-Z,Y+C)}c.fill()}};
/* nappe de flammes : F = [x, pied, demi-largeur, hauteur, phase] ; une seule masse par ton */
const feu=(c,F,t,a,tons)=>{c.save();c.globalAlpha*=a==null?1:a;(tons||AMB5).forEach((col,j)=>{const s=[1,.74,.49,.25][j],hs=[1,.79,.56,.32][j];c.fillStyle=col;c.beginPath();for(const [x,y,w,h,p] of F){if(h<3)continue;const W=w*s,Q=h*hs*(1+.1*Math.sin(t*12+p*3)),k=Math.min(1.7,h/w*.22),sw=(Math.sin(t*6.5+p*2.1)*.8+Math.sin(t*15+p)*.25)*w*k,m=(Math.sin(t*8+p*1.3)*.5)*w*k,b=.5+.16*Math.sin(t*10+p*5),yy=y+j*1.5;
  c.moveTo(x-W*.8,yy);c.bezierCurveTo(x-W*1.5,yy-Q*.26,x-W*.75+m,yy-Q*.44,x-W*.3+m,yy-Q*.62);c.bezierCurveTo(x-W*.1+m,yy-Q*.76,x-W*.1+sw*.6,yy-Q*.86,x+sw,yy-Q);c.bezierCurveTo(x+W*.42+sw*.9,yy-Q*.8,x+W*.5+m,yy-Q*.66,x+W*.34+m*.6,yy-Q*.5);c.bezierCurveTo(x+W*.5+m*.4,yy-Q*(b+.02),x+W*.8+sw*.3,yy-Q*(b+.08),x+W*.95+sw*.45,yy-Q*(b+.2));c.bezierCurveTo(x+W*1.25+sw*.2,yy-Q*b,x+W*1.45,yy-Q*.24,x+W*.8,yy);c.quadraticCurveTo(x,yy+W*.3,x-W*.8,yy)}
  /* langues détachées qui montent et se défont */if(j<3)for(const [x,y,w,h,p] of F){if(h<60)continue;const u=(t*1.5+p*.37)%1,z=w*.42*s*Math.sin(PI*Math.min(1,u*1.25)),X=x+Math.sin(p*5+u*4)*w*.8,Y=y-h*(.7+.55*u);if(z<1.5)continue;c.moveTo(X,Y+z);c.quadraticCurveTo(X-z*1.1,Y-z*.4,X+z*.5*Math.sin(p),Y-z*2.6);c.quadraticCurveTo(X+z*1.2,Y-z*.4,X,Y+z)}c.fill()});c.restore()};
/* bloc de pierre taillée, trois tons, comme les pavés de la phase I */
const FORM=[[[-22,-12],[12,-15],[22,-4],[18,13],[-16,15],[-24,3]],[[-26,-9],[20,-13],[25,6],[-4,14],[-25,9]],[[-15,-15],[13,-13],[17,8],[2,16],[-17,8]]];
const pierre=(c,x,y,s,q,i,cl_)=>{const F=FORM[i%3];c.save();c.translate(x,y);c.rotate(q);c.scale(s,s);poly(c,F,T('pierre',.24));poly(c,[F[0],F[1],[F[1][0]*.75,-3],[F[0][0]*.45,0]],T('pierre',cl_||.7));poly(c,[F[0],[F[0][0]*.45,0],[-12,F[F.length-2][1]*.9],F[F.length-1]],T('pierre',.46));brise(c,[F[0],F[1],F[2]],T('pierre',.92),1.2/Math.max(.4,s));c.restore()};
/* le corps, redessiné à contre-jour : assombri, réchauffé autour du point touché, liseré du côté de la lumière. o = {k ombre, P, r, ch chaleur, b [dx, dy, force]} */
const TA=[];const toile=(i,c)=>{const e=TA[i]||(TA[i]=document.createElement('canvas'));e.width=c.canvas.width;e.height=c.canvas.height;return e.getContext('2d')};
const habille=(c,corps,o)=>{if(!o||!corps||(o.k||0)<=.01&&(o.ch||0)<=.01&&!(o.b&&o.b[2]>.01))return;const m=c.getTransform(),y=toile(0,c);y.setTransform(m);corps(y);
  if(o.b&&o.b[2]>.01){const z=toile(1,c),e=y.canvas;z.drawImage(e,0,0);z.globalCompositeOperation='destination-out';z.drawImage(e,o.b[0]*m.a,o.b[1]*m.a);z.globalCompositeOperation='source-in';z.fillStyle=o.b[3]||'#ffd48a';z.fillRect(0,0,e.width,e.height)}
  y.globalCompositeOperation='source-atop';if(o.k>.01){y.fillStyle='rgba('+(o.n||'13,9,12')+','+o.k+')';y.fillRect(-400,-300,1800,1200)}
  if(o.ch>.01&&o.P){const r=o.r||170,g=y.createRadialGradient(o.P[0],o.P[1],0,o.P[0],o.P[1],r);g.addColorStop(0,'rgba(255,222,150,'+.9*o.ch+')');g.addColorStop(.3,'rgba(240,160,70,'+.62*o.ch+')');g.addColorStop(.7,'rgba(170,84,34,'+.22*o.ch+')');g.addColorStop(1,'rgba(120,50,20,0)');y.fillStyle=g;y.fillRect(-400,-300,1800,1200)}
  c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha*=o.a==null?1:o.a;c.drawImage(y.canvas,0,0);if(o.b&&o.b[2]>.01){c.globalAlpha*=o.b[2];c.drawImage(TA[1],0,0)}c.restore()};
/* la caméra se serre pendant la charge et prend le coup */
const cadre=(c,u,d,P,k)=>{const z=u<=0?0:d<0?.045*k*ez(S(u,0,.95)):.045*k*(1-ez(S(d,.5,1.7)))+.075*k*(d<.05?d/.05:Math.exp(-(d-.05)*5));if(z<.0005)return;c.translate(P[0],P[1]);c.scale(1+z,1+z);c.translate(-P[0],-P[1])};
return{S,so,voile,clarte,rais,charge,trait,courbe,braises,feu,pierre,habille,cadre,toile}})();
/* appelé par les trois rendus. ou : 'cadre' avant tout, 'fond' derrière le corps, 'habit' juste après lui, 'devant' avec la lumière du coup */
const contre5=(c,t,o,X,P,ou)=>{const f=o&&o.gros&&!o.manque&&CHOCS.on&&C5F[o.fin];if(!f)return 0;const u=t-o.ts,d=t-o.hit;if(u<=0||d>=(f.dur||2.6))return 1;
  if(ou==='cadre')KC5.cadre(c,u,d,P,o.ult?1.5:1);else if(ou==='habit'){const h=f.habit&&f.habit(u,d,P,t,X);if(h)KC5.habille(c,X.corps,h)}else if(f[ou])f[ou](c,u,d,t,o,X,P);return 1};

/* un contre peut dessiner le corps à sa façon : vrai s'il l'a fait */
const corps5=(c,t,o,X,P)=>{const f=o&&o.gros&&!o.manque&&CHOCS.on&&C5F[o.fin],d=t-(o?o.hit:0);return!!(f&&f.remplace&&t>o.ts&&d<f.dur&&f.remplace(c,t-o.ts,d,t,o,X,P))};

/* ---- phase I, rage 1 : le bras qu'il a réveillé lui retombe dessus ----
   La lumière monte dans la main du géant endormi ; elle s'ouvre, sa force s'éteint, et tout le poids de l'acier s'abat sur le vieil homme. La pose du bras est dans le plan (pRage1). */
C5F.bras={dur:2.2,
  fond(c,u,d,t,o,X,P){KC5.voile(c,.34*ez(KC5.S(u,0,.4))*(1-ez(KC5.S(d,.5,1.4))))},
  habit:(u,d,P)=>({k:.42*ez(KC5.S(u,.3,.9))*(1-ez(KC5.S(d,.35,1))),b:[-2,3,.8*Math.exp(-Math.max(0,d)*3)*KC5.S(d,-.02,.02)]}),
  devant(c,u,d,t,o,X,P){const q=FT.bras,a=KC5.S(u,...q.monte),M=X.main;KC5.charge(c,X.L,u,.5);
    if(M&&a>0&&u<.62){const f=arc(X.L,M,60);KC5.trait(c,f,ez(KC5.S(u,.26,.6)),so5(a),t,1.35)}
    if(M){const e=KC5.S(u,.36,.44)*(1-KC5.S(u,.72,.95));if(e>0){KC5.clarte(c,M[0],M[1],120*e,.6*e);LB.fx.etoile(c,M[0],M[1],24*e*(1+.2*Math.sin(u*50)),6,u*4,'#fff3d2',.34);KC5.braises(c,M[0],M[1],u-.38,34,230,5,PI/2,4,.8)}}
    if(d>=0){/* la dalle prend le poids : la cendre part en deux nappes, les pavés sautent */for(const s of [-1,1]){CD.bouffee(c,P[0]+s*46,HY+8,d-.01,150,92,31+s,{vx:s*170,dur:1.35,n:26});CD.bouffee(c,P[0]+s*110,HY+10,d-.09,110,56,35+s,{vx:s*150,dur:1.2,n:18})}
      if(d<1.5)for(let i=0;i<12;i++){const s=i%2?1:-1,z=H2(i,12),vx=s*(90+260*H2(i,13)),vy=-(210+240*z),y=HY+2+vy*d+900*d*d/2,sol=HY+6+18*H2(i,14);KC5.pierre(c,P[0]+s*22+vx*Math.min(d,1.1),Math.min(y,sol),(.22+.4*z)*(1-KC5.S(d,1,1.5)),i+(y<sol?d*7*s:s),i)}
      KC5.braises(c,P[0],P[1]-10,d,44,430,8,-PI/2,3.6,1.1)}}};
const so5=v=>1-Math.pow(1-cl(v),2);

/* ---- phase I, rage 2 (Difficile) : la chaîne rougit et le fer le fauche ----
   La lumière court au sol jusqu'au fer, monte maillon après maillon jusqu'au mur ; la chaîne se tend, se cabre, et le collier de fer balance de tout son poids dans sa poitrine. Le mouvement est dans le plan (pRage2, KY). */
C5F.chaine={dur:2.6,
  fond(c,u,d){KC5.voile(c,.4*ez(KC5.S(u,0,.4))*(1-ez(KC5.S(d,.6,1.6))))},
  habit:(u,d,P)=>({k:.3*ez(KC5.S(u,.3,.9))*(1-ez(KC5.S(d,.4,1))),P:[P[0]-26,P[1]],r:120,ch:.7*KC5.S(d,0,.03)*(1-ez(KC5.S(d,.06,.5))),b:[3,2,.8*KC5.S(d,-.25,0)*Math.exp(-Math.max(0,d)*3)]}),
  devant(c,u,d,t,o,X,P){const q=FT.chaine;KC5.charge(c,X.L,u,.42);const M=X.maille;if(!M)return;const n=M.length-1,E=M[n],a=KC5.S(u,...q.sol);
    if(u<.42){const D=X.bas||E,f=KC5.courbe([[X.L[0],X.L[1]],[X.L[0]+34,HY-24],[X.L[0]+80,HY+3],[(X.L[0]+D[0])/2+30,HY+5],D]);KC5.trait(c,f,ez(KC5.S(u,.16,.42)),so5(a),t,1.3)}
    /* les maillons s'allument du fer vers le mur, puis refroidissent par le même chemin */const m=KC5.S(u,...q.monte),r=KC5.S(d,.25,1.5);if(m>0&&r<1){c.save();c.lineCap='round';const i0=Math.round(n*(1-m)),i1=Math.round(n*(1-r));for(const [col,w,al] of [['#8a3d16',13,.55],['#e08a30',8.5,.85],['#ffdc94',4.6,.95]]){c.strokeStyle=col;c.globalAlpha=al;c.lineWidth=w;c.setLineDash([11,12.5]);c.beginPath();for(let i=n;i>=i0;i--){if(i>i1)continue;i===Math.min(n,i1)?c.moveTo(M[i][0],M[i][1]):c.lineTo(M[i][0],M[i][1])}c.stroke()}c.restore();
      if(m<1){const p=M[i0];LB.fx.etoile(c,p[0],p[1],20,6,u*9,'#fffaf0',.34);KC5.braises(c,p[0],p[1],(u*3)%.4,10,90,3,PI/2,5,.4)}
      KC5.clarte(c,E[0],E[1]+20,110,.5*m*(1-r));for(let i=0;i<8;i++){const p=M[Math.round(n*(i+.5)/8)];if(n*(i+.5)/8>=i0)KC5.braises(c,p[0],p[1],(t*1.3+i*.21)%.8,5,50,i*3,PI/2,3,.8)}}
    if(d>=0){KC5.braises(c,P[0]-20,P[1],d,60,560,14,-.25,2.2,1.1);for(let i=0;i<9;i++){const z=H2(i,22),x=P[0]+(120+260*z)*Math.min(d,1),y=P[1]+10-(120+90*H2(i,23))*d+520*d*d;if(y<HY+8&&d<1.2)CD.flocon(c,x,y,i+d*8,.8+.7*z)}CD.bouffee(c,P[0]+70,HY+6,d-.12,170,64,24,{vx:190,dur:1.3,n:24})}}};

/* ---- phase I, ultime : la cendre se rallume ----
   Il a posé sa lanterne sur la cendre. Trop pleine, elle verse : la lumière s'enfonce, court sous la salle et dans la dune, et toute la cendre morte redevient braise. Le feu se lève derrière lui et l'emporte. Puis il retombe, et la dune reste tiède : le géant va s'éveiller. */
{const R=[[[640,470],[600,474],[552,470],[506,477],[452,472]],[[640,470],[612,482],[570,488],[530,494]],[[640,470],[676,476],[726,472],[778,480],[838,474],[905,480]],[[640,470],[690,458],[734,436],[782,414],[838,398],[900,392]],[[640,470],[668,452],[690,428],[716,404],[742,388]],[[640,470],[700,488],[770,492],[850,490],[930,496]],[[726,472],[772,452],[830,436],[890,428],[960,430]],[[782,414],[820,420],[872,412],[934,404]]];/* sur les dalles, les veines suivent les joints, là où la salle restera fendue */if(typeof S1!=='undefined'){const v=S1.veines();[[0,0],[1,1],[2,2],[5,3]].forEach(([a,b])=>{if(v[b].length>2)R[a]=v[b]})}
/* le feu : sur la salle et sur la dune, x, pied, demi-largeur, hauteur */
const N=23,FEUX=[];for(let i=0;i<N;i++){const a=(i+.5)/N,x=lp(520,1040,a)+(H2(i,7)-.5)*20,dune=x>600?Math.min(1,(x-600)/190):0,y=lp(472,404,ez(dune))+22*H2(i,8);FEUX.push([x,y,34+24*H2(i,9),(150+190*H2(i,10))*(.55+.6*Math.sin(PI*(.12+.76*a))),i*1.7])}
C5F.cendre={dur:3.2,
  fond(c,u,d,t,o,X,P){const q=FT.cendre,co=KC5.S(u,...q.court),me=1-ez(KC5.S(d,...q.meurt)),L=o.cible;KC5.voile(c,.62*ez(KC5.S(u,0,.45))*(1-ez(KC5.S(d,.9,2.4))));
    if(co>0){/* les veines de braise */const al=d<0?1:1-ez(KC5.S(d,1.1,3));KC5.clarte(c,L[0]+60,HY+6,lp(60,420,co),.5*co*al,'222,112,40',.32);c.save();c.globalAlpha*=al;for(const [w,col] of [[9,'#7a2f10'],[5,'#e07f28'],[2,'#ffe2a0']])R.forEach((r,i)=>{const k=cl(co*1.35-(i>5?.45:.05*i));if(k>0)LB.fx.brisure(c,r,k,w*(1+.18*Math.sin(t*9+i)),col,.3)});c.restore();
      for(let i=0;i<26;i++){const k=(i%8),r=R[k],v=H2(i,31),m=KC5.courbe(r)(v);if(cl(co*1.35-(k>5?.45:.05*k))<v)continue;const w=(t*1.6+H2(i,32))%1;c.fillStyle=i%3?'#f0a040':'#ffe2a0';c.globalAlpha=al*(1-w);c.fillRect(m[0]+Math.sin(t*4+i)*5,m[1]-60*w*(1+v),2.4,3.6);c.globalAlpha=1}}
    /* le mur de feu, derrière lui */const e=d<0?.1*ez(KC5.S(u,.6,.95)):lp(.1,1,so5(d/.13))*me;if(e>.02){KC5.clarte(c,780,380,620,.62*e,'232,128,48',.7);KC5.feu(c,FEUX.map(f=>[f[0],f[1],f[2]*(.5+.5*Math.sqrt(e)),f[3]*e*1.12,f[4]]),t,1,['#5a2612','#a34f1a','#d98530','#f7c069']);KC5.feu(c,FEUX.filter((f,i)=>i%2).map(f=>[f[0]+12,f[1]+8,f[2]*.8*(.5+.5*Math.sqrt(e)),f[3]*e*.62,f[4]+9]),t*1.15)}},
  habit:(u,d,P)=>{const e=KC5.S(d,0,.06)*(1-ez(KC5.S(d,.7,1.6)));return{k:.2*KC5.S(u,.3,.9)*(d<0?1:0)+.68*e,b:[-3,3,cl(1.1*e+.6*KC5.S(u,.5,.9)*(d<0?1:0)),'#ffc869']}},
  devant(c,u,d,t,o,X,P){const q=FT.cendre,L=o.cible,a=KC5.S(u,...q.plonge),me=1-ez(KC5.S(d,...q.meurt));KC5.charge(c,X.L,u,.4);if(u<.46)KC5.trait(c,arc(X.L,L,86),ez(KC5.S(u,.18,.44)),so5(a),t,1.5);
    const g=KC5.S(u,.26,.34)*(1-KC5.S(d,.1,.6));if(g>0){KC5.clarte(c,L[0],L[1],150*g*(1+.08*Math.sin(u*44)),.75*g);LB.fx.etoile(c,L[0],L[1],30*g*(1+.16*Math.sin(u*40)),8,u*2,'#fff6da',.34)}
    if(d>=0){/* devant lui, des langues basses et la cendre soufflée */const e=so5(d/.1)*me;KC5.feu(c,[0,1,2,3,4,5,6,7].map(i=>[600+i*46+18*H2(i,41),HY+22+10*H2(i,42),20+9*H2(i,43),(34+58*H2(i,44))*e,i*2.3]),t*1.1);
      KC5.braises(c,L[0],HY,d,90,640,51,-PI/2,2.9,1.7,'#f0a040',-90);KC5.braises(c,820,400,d-.05,70,520,57,-PI/2,2.6,2,'#e8882e',-120);
      CD.bouffee(c,520,HY+8,d-.02,150,60,58,{vx:-210,dur:1.3,n:22});
      /* la cendre retombe, éteinte */if(d>.7)for(let i=0;i<46;i++){const s=d-.7-.9*H2(i,61);if(s<0)continue;const y=40+260*H2(i,62)+(70+60*H2(i,63))*s,x=440+600*H2(i,64)+Math.sin(s*2.4+i)*16-20*s,z=1-KC5.S(d,2.4,3.2);if(y<HY+10)CD.flocon(c,x,y,s*2+i,(.22+.3*H2(i,65))*z)}}}}}
