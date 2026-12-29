/* ---------- le Grand Blanc, vivant (dans P3) ----------
   Mêmes dessins, mêmes coups, mêmes instants. Ce qui change : sa taille, la lumière, le corps au repos, ce que chaque coup et chaque contre font au lieu. */
const NV=(()=>{const {pis,S01:S1,H:h2,eclaire,nuit,lueur,rayons,flash,secoue}=LUX,PI=Math.PI,bosse=(t,a,b,d)=>ez(S1(t,a,b))*(1-ez(S1(t,a+b,d)));
const O={mot:false,pont:0,pe:99,taille:1.3,tailleL:1.26,amp:1};
const MIRX=[430,45];
const MORD=/^(croc|surgit|mirF|mirB|mach|queue)$/;
O.sc=()=>W_.adv>0?O.tailleL:O.taille;
O.spine=(u,t)=>Math.sin(TAU*(u*.8-t*.34))*u*u*30*O.amp+Math.sin(TAU*(u*1.7-t*.61)+1)*u*u*u*9+Math.sin(t*.8)*2;
/* point du corps, écart en pixels du dessin (pas en part de hauteur) */
const ept=(S,T,u,dy)=>{const s=S.sc||SC(),x=(u-.45)*SL*s,y=(spine(u,T)+dy)*s,ca=Math.cos(S.a),sa=Math.sin(S.a);return[S.X+(x*ca-y*sa)*S.fl,S.Y+x*sa+y*ca]};
/* ---- au repos : il nage en huit, s'éloigne et revient ; il claque des dents, se secoue, cligne ---- */
const CYC=8.4;
function vie(S,sg,t,T){if(!S)return S;let b=0;for(const q of sg.beats||[])b=Math.max(b,bosse(t,q.t-LEADV(q)-.25,.3+LEADV(q),.7));if(sg.contre&&sg.th)b=Math.max(b,bosse(t,sg.contre.t-.2,.4+sg.th-sg.contre.t,1.9));const r=(S.clipY!=null||S.clipL!=null||S.clipR!=null||S.beh||S.tour)?0:1-b,p=T*.62,u=T%CYC;S.repos=r;
  S.X+=r*46*Math.sin(p);S.Y+=r*(17*Math.sin(p*2)+4*Math.sin(T*2.1));S.a+=r*(.075*Math.cos(p*2)-.02);S.sc=(S.sc||SC())*(1+r*.085*Math.sin(p+1.1));
  /* deux claquements de dents */const cl2=x=>x<0?0:x<.42?1.25*ez(x/.42):x<.5?1.25*(1-(x-.42)/.08):0;S.jaw=S.jaw+r*(cl2(u-1.6)+.55*cl2(u-2.2)+.09*Math.sin(T*1.7));
  /* il se secoue */const e=u-5.1;if(e>0&&e<1.3)S.a+=r*.05*Math.sin(e*23)*Math.sin(PI*e/1.3);
  /* le museau ne touche le Veilleur que pour mordre */let m=0;for(const q of sg.beats||[])if(MORD.test(q.k)||q.k==='fauche')m=Math.max(m,bosse(t,q.t-.42,.42,.75));if(S.clipY==null&&S.clipL==null&&S.clipR==null&&S.fl>0)S.X+=(1-m)*Math.max(0,392-(S.X-.45*SL*S.sc));return S}
const LEADV=b=>{const l=LEAD[b.k];return Math.min(1.7,(l&&l[S.dk])||+l||1)};
/* ---- le contre lui fait mal : jeté en arrière, il se tord, retombe sur la mer de feuillets, s'arrache et revient ---- */
const CX=pis([[0,0],[.05,14,'l'],[.5,128,'d'],[1.02,150],[1.45,74],[2.02,0]]),CY=pis([[0,0],[.32,-26,'d'],[.62,4],[1.02,168,'a'],[1.16,186,'d'],[1.5,70],[2.02,0]]),CA=pis([[0,0],[.26,.46,'d'],[.66,.3],[1.02,-.2,'a'],[1.4,.26],[2.02,0]]),CJ=pis([[0,0],[.08,.9,'d'],[.8,.75],[1.02,-.2],[1.5,.5],[2,0]]),CHUTE=1.02;
function encaisse(S,sg,t){if(!S||sg.th==null||sg.contre.k==='rate')return;const e=t-sg.th;if(e<0||e>2.3)return;const s=S.fl<0?-1:1;S.X+=CX(e)*s;S.Y+=CY(e);{const m=150-40*bosse(e,.1,.2,.5);if(e<1&&S.Y<m)S.Y=lp(S.Y,m,S1(e,.02,.12))}if(e>.74&&e<1.75&&S.clipY==null)S.clipY=434;S.a+=CA(e)*s;if(e<1.02)S.a=Math.max(-.4,Math.min(.4,S.a));S.jaw=Math.max(.04,S.jaw+CJ(e));
  const A=Math.exp(-e*1.5)*S1(e,.02,.12)*(1-ez(S1(e,1.7,.5)));W_.td={e,A:A*1.35,C:1.5*Math.sin(PI*S1(e,0,.5))};W_.fouet=(W_.fouet||0)+.7*A*Math.sin(e*12);S.eyesK=Math.min(S.eyesK==null?1:S.eyesK,e<1.1?.12+.2*Math.abs(Math.sin(e*19)):1)}
/* regard : la grappe cligne en vague, l'orbite jamais */
const clin=T=>i=>{const u=(T+i*.045)%CYC,d=u-7.3;return i===2?1:d>0&&d<.24?Math.abs(d-.12)/.12:1};
/* ouïes qui s'ouvrent : fentes pleines d'étoiles, au rythme du souffle */
function ouies(c,T){const o=.5+.5*Math.sin(T*1.7),K=K4.T;for(let i=0;i<5;i++){const u=.262+i*.026,x=u*SL,y=spine(u,T),h=hw(u),w=2.2+6.4*o*(1-.1*i);c.fillStyle='#020819';c.beginPath();c.moveTo(x+2,y-h*.46);c.quadraticCurveTo(x-w-2,y-h*.02,x+2,y+h*.44);c.quadraticCurveTo(x+w*.5,y,x+2,y-h*.46);c.fill();if(o>.25){c.fillStyle='rgba(150,214,236,'+(.75*(o-.25)).toFixed(3)+')';c.beginPath();c.ellipse(x-w*.28,y,w*.22,h*.24*o,0,0,TAU);c.fill()}c.strokeStyle=K('os',.86,.9);c.lineWidth=1.5;c.beginPath();c.moveTo(x+3,y-h*.46);c.quadraticCurveTo(x+w*.6+2,y,x+3,y+h*.44);c.stroke()}}
/* ses yeux restent allumés dans l'ombre */
function yeux(c,S,T,k){if(k<=.01||S.hide)return;
  /* en demi-tour, ils se rallument là où la tête vient de les peindre (W_.yT, TR.draw) */if(S.tour){const g=c.globalAlpha;for(const [M,f,r] of W_.yT||[]){c.save();{const m=W_.yB.multiply(M);c.transform(m.a,m.b,m.c,m.d,m.e,m.f)}c.globalAlpha=g*cl(k);if(r)lueur(c,0,0,r*4.6,.3*k,'176,226,240');f(c);c.restore()}return}
  const s=S.sc||SC(),L=W_.adv>0?BOSS_T.shark.eyes.concat(EYES3):BOSS_T.shark.eyes,cg=clin(T),bl=W_.bl||{},rg=regardB(T);L.forEach(([u,dy,s0],i)=>{if(bl.mus&&BLW.creve(u*SL,dy))return;const p=ept(S,T,u,dy),o=cg(i)*(S.eyesK==null?1:S.eyesK)*k,r=s0*.8*s;if(o<.05)return;lueur(c,p[0],p[1],r*4.6,.3*o,'176,226,240');c.save();c.translate(p[0],p[1]);c.rotate(S.a);c.scale(s*S.fl,s);oeil4(c,0,0,s0*.86*(1+.3*W_.adv),(-.5+i*.23),(.8+.2*W_.adv)*o,Object.assign({nu:1},rg));c.restore()});
  /* le gros œil reste noir dans le contre-jour : la lumière du lieu ne le grise plus */{const q=ept(S,T,.1,-15),g=c.globalAlpha;c.save();c.globalAlpha=g*cl(k*2.4);c.translate(q[0],q[1]);c.rotate(S.a);c.scale(s*S.fl,s);orbiteN(c,0,0,1,cibleB(S,S.fl),W_.oeil?W_.oeil(11):1,1);c.restore()}
  const p=ept(S,T,.1,-20);lueur(c,p[0],p[1],34*s,.34*k,'176,226,240')}
/* lumière sur lui : la lune derrière, la lanterne devant ; plus il approche, plus la flamme le découvre */
function lumiere(S,T){if(W_.adv>=1&&W_.moon<.1){const s=S.sc||SC(),nez=S.X-.45*SL*s*S.fl,pr=cl(1-Math.abs(nez-330)/250);return{om:lp(.6,.18,ez(pr))*(S.om==null?1:S.om),re:.8,w:2.4,src:[S.X+20,620],au:[S.X,S.Y],col:'#030a24',rc:'#cfeaf2',ch:[318,262,260,pr],tr:[...ept(S,T,.5,8),150*FEU]}}const s=S.sc||SC(),nez=S.X-.45*SL*s*S.fl,pr=cl(1-Math.abs(nez-330)/250);return{om:lp(.5,.1,ez(pr))*(W_.adv>0?.8:1)*(S.om==null?1:S.om),re:.95,w:2.5,src:W_.moon>.4&&W_.adv<.5?[W_.mx,W_.my]:[700,-140],au:[S.X,S.Y],col:'#04102c',rc:'#eef8f0',ch:[318,262,250,.95*pr]}}
/* les cicatrices (Kevin, 24 déc.) : la lune avalée, il se rafistole ; des bandes arrachées aux feuillets, collées en travers des plaies et piquées d'encre. [x1,y1,x2,y2,largeur] le long du corps ; O.colle(i) : 0 absente, 1 collée */
const BANDES=[[200,-44,254,-10,12],[60,-22,92,8,9],[226,-32,240,38,12],[154,8,192,30,10],[238,-2,312,-24,12],[22,8,52,-5,8],[286,-22,274,28,9],[98,-38,116,-6,8]];
/* un ruban de papier jauni, un peu translucide, qui épouse la rondeur (bo) ; bouts déchirés, reflet de colle, croix d'encre */
function bande(c,A,B,w,k,i,T,vole){const d=Math.hypot(B[0]-A[0],B[1]-A[1])*k,K=K4.T;if(d<2)return;c.save();c.translate(A[0],A[1]);c.rotate(Math.atan2(B[1]-A[1],B[0]-A[0]));const h=w/2,N=10,bo=(vole?.05:.045)*d*(i%2?1:-1),Y=x=>4*bo*(x/d)*(1-x/d),lib=k>=1&&!vole&&i%3===0?Math.sin(T*6+i)*w*.3:0;
  const bord=(v0,v1)=>{c.beginPath();for(let j=0;j<=N;j++){const x=d*j/N,y=Y(x)+h*v0+(j===N?lib:0);j?c.lineTo(x+(j===N?w*.34*h2(i,9):0),y):c.moveTo(-w*.3*h2(i,8),y)}
      if(v0<-.9&&v1>.9)for(let j=1;j<5;j++)c.lineTo(d+w*(j%2?-.16:.3)*(.6+.6*h2(i,j)),lp(-h,h,j/5)+lib*(1-j/6));for(let j=N;j>=0;j--){const x=d*j/N;c.lineTo(x,Y(x)+h*v1+(j===N?lib*.3:0))}if(v0<-.9&&v1>.9)for(let j=4;j>0;j--)c.lineTo(w*(j%2?.18:-.28)*(.6+.6*h2(i,j+5)),lp(-h,h,j/5));c.closePath()},g0=c.globalAlpha;
  c.save();c.translate(1,w*.2);c.fillStyle='rgba(2,8,26,.45)';bord(-1,1);c.fill();c.restore();
  c.globalAlpha=g0*.9;c.fillStyle=K('papier',.74);bord(-1,1);c.fill();c.fillStyle=K('papier',.96);bord(-.86,-.1);c.fill();c.fillStyle=K('papier',.5);bord(.62,.96);c.fill();
  /* l'écriture, coupée par la déchirure */c.fillStyle=K('encre',.25,.42);for(let x=w*.5,q=0;x<d-w*.7;q++){const l=w*(.25+.5*h2(i,q+30));c.fillRect(x,Y(x)-h*.42,l,w*.07);c.fillRect(x+w*.2,Y(x)+h*.18,l*.8,w*.07);x+=l+w*.22}
  /* le brillant de la colle */{const r=d*(.3+.4*h2(i,40));c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.moveTo(r,Y(r)-h*.95);c.lineTo(r+w*.34,Y(r)-h*.95);c.lineTo(r+w*.02,Y(r)+h*.95);c.lineTo(r-w*.3,Y(r)+h*.95);c.fill()}
  c.globalAlpha=g0;if(k>=1&&!vole){c.strokeStyle=K('encre',.03);c.lineWidth=w*.13;c.lineCap='round';c.beginPath();for(const x of [w*.62,d-w*.75]){const y=Y(x),z=w*.3;c.moveTo(x-z,y-z);c.lineTo(x+z,y+z);c.moveTo(x+z,y-z*.9);c.lineTo(x-z*.9,y+z)}c.stroke()}
  c.restore()}
function bandes(c,S,T){const s=S.sc||SC();BANDES.forEach((b,i)=>{const k=O.colle?O.colle(i):W_.adv>0?1:0;if(k<=0)return;bande(c,ept(S,T,b[0]/SL,b[1]),ept(S,T,b[2]/SL,b[3]),b[4]*s,k,i,T)})}
const nu=(c,S,T,al)=>{const o0=W_.oeil;if(!W_.oeil)W_.oeil=clin(T);try{drawShark(c,S,T,al);if(O.colle||W_.adv>0&&(W_.bl||{}).dos){c.save();if(al!=null)c.globalAlpha*=al;clipS(c,S);bandes(c,S,T);c.restore()}}finally{W_.oeil=o0}};
function dessine(c,S,T,al){if(!S||S.hide)return;const L=Object.assign(lumiere(S,T),S.lum||{});const k=(S.sc||SC())/SC();L.al=al;L.z=[S.X-430*k,S.Y-440*k,S.X+430*k,S.Y+290*k];eclaire(c,z=>{W_.yB=z.getTransform().inverse();nu(z,S,T)},L);if(S.clipL==null&&S.clipR==null){c.save();if(al!=null)c.globalAlpha*=al;clipS(c,S);yeux(c,S,T,cl(L.om*1.7));c.restore()}
  if(S.repos>0)peau(c,S,T,S.repos)}
/* des feuillets se décollent de lui et restent dans son sillage */
function peau(c,S,T,a){const g=c.globalAlpha;for(let i=0;i<22;i++){const f=.3+.22*h2(i,3),n=T*f+h2(i,4),u=n%1,k=Math.floor(n),U=.3+.62*h2(i+k*7,5),p=sPt(S,T,U,-.7+1.4*h2(i,6)),x=p[0]+u*(60+90*h2(i,7)),y=p[1]+u*u*(90*h2(i,8)-10)+Math.sin(u*7+i)*7;c.globalAlpha=g*a*Math.sin(PI*Math.min(1,u*1.2+.04));leaf(c,x,y,i+u*5,.65+.5*h2(i,9),(i%3?PAPER:DPAPER)[i%4],i%2>0)}c.globalAlpha=g}
/* ---- la mer de feuillets ---- elle éclate : la masse de pages monte en dôme, s'ouvre, se défait et retombe en neige. k : force ; o.h hauteur ; o.d durée */
function gerbe(c,x,y,d,k,seed,o){o=o||{};const D=(o.d||1.5)*1.15;if(d<0||d>D)return;const h=(o.h||150)*k,n=Math.round((o.n||170)*Math.min(1.9,.5+k*.7)),g=c.globalAlpha,G=2.6*h*1.55;
  /* le pied : un bourrelet qui roule vers l'extérieur */
  {const u=d/D,w=60*k*(1+1.7*Math.sqrt(u)),m=26*k*Math.pow(1-u,1.3)*S1(d,0,.08);if(m>1)for(let i=0;i<46;i++){const a=h2(i,seed+31)*2-1,z=Math.sqrt(Math.max(0,1-a*a)),v=h2(i,seed+32);leaf(c,x+a*w*1.25,y+8-v*m*(.5+z)+3*Math.sin(d*13+i),a+d*3*a+i,(.9+.9*(1-v))*Math.min(1.5,.75+.3*k),v>.55?PAPER[(i%2)+1]:DPAPER[i%4],false)}}
  /* la gerbe : du fond vers l'avant, sombre au cœur, claire sur les bords et la crête */
  for(let i=0;i<n;i++){const f=i/n,an=(h2(i,seed+1)+h2(i,seed+9)+h2(i,seed+10)-1.5)/1.15,co=Math.max(.1,1-an*an*.9),v0=Math.sqrt(2*G*h*co*(.12+1.9*Math.pow(h2(i,seed+2),2.2))),t=d*1.08-.16*h2(i,seed+3);if(t<0)continue;const vx=an*210*Math.sqrt(k)*(.7+.6*h2(i,seed+4)),px=x+an*46*k+vx*t*(1-.16*t),py=y+4+10*f-v0*t+G*t*t,b=t*G/v0;if(py>y+14+16*f)continue;
    const cote=Math.abs(an)+.55*b,l=cote>.85?PAPER[2]:cote>.55?PAPER[i%2]:f<.45?DPAPER[2]:PAPER[3];c.globalAlpha=g*Math.min(1,(D-d)*3);leaf(c,px,py,h2(i,seed+5)*6+t*(h2(i,seed+6)-.5)*12,(.55+.95*h2(i,seed+7)*h2(i,seed+7)+.35*f)*Math.min(1.5,.7+.36*k),l,i%4===0)}c.globalAlpha=g}
/* l'onde qui s'éloigne sur la mer */
function onde(c,x,y,d,k){if(d<0||d>1.7)return;const u=d/1.7,R=60+720*k*(1-Math.pow(1-u,2));LB.fx.onde(c,x,y,R,R*.13,Math.max(.001,u),9,['#7fb4cb','#eaf6f2'])}
/* sa masse passe sous la mer : un dos de pages qui se soulève et avance */
function bosseMer(c,x,y,k,w,T){if(k<=.01)return;const K=K4.T,P=[];for(let i=0;i<=16;i++){const a=i/16*2-1;P.push([x+a*w,y-w*.3*k*Math.pow(Math.cos(a*PI/2),1.5)*(1+.05*Math.sin(T*9+i*2))])}c.fillStyle=K('papier',.34);c.beginPath();c.moveTo(x-w*1.2,y+7);P.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(x+w*1.2,y+7);c.fill();for(let i=0,n=Math.round(54*Math.max(1,w/60));i<n;i++){const a=(h2(i,61)*2-1)*.95,z=Math.cos(a*PI/2),v=h2(i,62);leaf(c,x+a*w,y-w*.3*k*Math.pow(z,1.5)*(1-v)*.98,a*.8+.2*Math.sin(T*5+i),.8+.7*v,PAPER[i%4],i%3===0)}K4.ligne(c,P,K('papier',1,.85),2)}
/* pages lancées vers l'objectif : grandes, sombres, floues de vitesse */
function vol(c,T,a,vx,vy,n,z0){if(a<=.01)return;const g=c.globalAlpha;for(let i=0;i<n;i++){const z=(z0||3)*(.7+1.3*h2(i,71)),k=.6+z*.16,x=((h2(i,72)*1500+vx*k*T)%1500+1500)%1500-270,y=((h2(i,73)*800+vy*k*T)%800+800)%800-130;c.globalAlpha=g*a*(.55+.4*h2(i,74));leaf(c,x,y,i+T*(1.4+2*h2(i,75)),z,i%3?DPAPER[i%4]:PAPER[i%4],false)}c.globalAlpha=g}
/* son ombre et ses yeux, sous les planches du ponton */
function dessous(c,x,k,T){if(k<=.01)return;c.save();c.clip(PONT.forme());c.beginPath();c.rect(-170,378,960,80);c.clip();const g=c.createRadialGradient(x,430,10,x,430,210);g.addColorStop(0,'rgba(1,5,18,'+.82*k+')');g.addColorStop(.6,'rgba(1,5,18,'+.5*k+')');g.addColorStop(1,'rgba(1,5,18,0)');c.save();c.translate(0,430);c.scale(1,.34);c.translate(0,-430);c.fillStyle=g;c.fillRect(x-220,210,440,440);c.restore();for(const [dx,dy,r] of [[-78,8,6],[-60,-2,8],[-44,9,5],[-66,16,4.4],[-34,0,4]]){lueur(c,x+dx,430+dy,r*5,.5*k,'170,226,242');c.fillStyle='rgba(234,250,246,'+k+')';c.beginPath();c.ellipse(x+dx,430+dy,r,r*.4,0,0,TAU);c.fill();c.fillStyle='#030817';c.fillRect(x+dx-1,430+dy-r*.36,2,r*.72)}c.restore()}
/* ---- la lune dans le ventre : dehors il fait nuit, c'est lui qui éclaire ---- */
let FEU=1;
/* sa force : elle bat comme un cœur ; elle s'emballe quand il frappe, s'étouffe quand le contre l'atteint, puis revient par à-coups */
function feu(sg,t,T){const p=T*1.15%1;let f=.82+.3*Math.exp(-p*7)+.16*Math.exp(-Math.pow((p-.24)*11,2));for(const b of sg.beats){const g=GEST[b.k];if(g==='rien'||g==='libre')continue;f+=.75*bosse(t,b.t-.5,.46,.5)}
  if(sg.th!=null&&sg.contre.k!=='rate'){const e=t-sg.th;if(e>0){f+=1.9*Math.exp(-e*7);const mort=S1(e,.25,.3)*(1-ez(S1(e,1.25,.8)));f=lp(f,.12+.3*(h2(Math.floor(e*17),7)>.55?1:0),mort)}}return Math.max(.06,f)}
const plein=()=>W_.adv>=1&&W_.moon<.1;
/* où elle est : dans son ventre, ou sous la mer quand il plonge */
function ventre(sg,t,T,S){if(S&&!S.hide&&!S.beh){const p=ept(S,T,.5,8);if((S.clipR!=null&&p[0]>S.clipR)||(S.clipL!=null&&p[0]<S.clipL))return null;if(S.clipY==null||p[1]<S.clipY-10)return{x:p[0],y:p[1],v:1,s:S.sc||SC()}}
  for(const b of sg.beats)if(b.k==='aileron'){const k=ez(S1(t,b.t-1.7,1.5));if(t>b.t-2.2&&t<b.t+1)return{x:lp(B1[0]+120,VX+150,k)+220*S1(t,b.t,.9),y:446,v:0,s:1}}return null}
function nuitL(c,sg,t,T,S,dev){FEU=feu(sg,t,T);const V=ventre(sg,t,T,S);if(!dev){nuit(c,.62,[[318,250,230,.55],...(V?[[V.x,V.y,430*Math.sqrt(FEU),.9]]:[])],'#020716');
    if(V&&V.v){rayons(c,V.x,V.y,[.35,.75,1.2,1.62,2.05,2.5,2.9,3.6,4.3,5.1,5.8],T*.8,620,.34*FEU,'196,230,242',.05);lueur(c,V.x,V.y,330,.5*FEU,'190,228,242');
      /* son reflet court sur la mer de feuillets */c.save();c.translate(V.x,404);c.scale(1,.2);lueur(c,0,0,330,.85*FEU,'214,240,246');c.restore()}return}
  nuit(c,.4,[[318,250,250,.95],...(V?[[V.x,V.y,(V.v?470:300)*Math.sqrt(FEU),.98]]:[])],'#020716');if(!V)return;
  if(V.v){/* la lune déborde entre ses côtes */lueur(c,V.x,V.y,120*V.s,.62*FEU,'226,246,250');const r=S1(FEU,1.15,.8);if(r>0)rayons(c,V.x,V.y,[.2,.9,1.5,2.1,2.8,3.5,4.2,5,5.7],T*1.4,420,.6*r,'226,246,250',.035)}
  else{/* il est dessous : la lueur glisse sous les pages et passe entre les planches */c.save();c.translate(V.x,V.y);c.scale(1,.3);lueur(c,0,0,250,1.05*FEU,'206,238,248');c.restore();c.save();c.clip(PONT.forme());for(let i=-4;i<5;i++){const X=Math.round(V.x/34)*34+i*34,a=(1-Math.abs(X-V.x)/170)*FEU;if(a>0){c.fillStyle='rgba(214,242,250,'+(.55*a).toFixed(3)+')';c.fillRect(X,396,2.2,60)}}c.restore()}}
/* miroirs : ses yeux s'allument dans le noir du cadre, la lune passe à travers, le verre éclate */
function miroirs(c,sg,t,T){for(const b of sg.beats)if(b.k==='mirF'||b.k==='mirB'){const x=b.k==='mirF'?MIRX[0]:MIRX[1],s=b.k==='mirF'?-1:1,e=t-b.t,k=ez(S1(t,b.t-.75,.45))*(1-S1(e,.15,.4));if(k>0){lueur(c,x,322,150,.75*k,'206,238,248');rayons(c,x,322,(s<0?[2.75,3.0,3.3]:[.4,.12,-.18]),T,430,.95*k,'214,242,250',.06)}
  if(e>0&&e<1.2){SO4.eclats(c,x,322,e,{n:34,v:520,s:12,seed:b.k==='mirF'?601:602,a0:s<0?2.2:-.95,da:1.9,sol:HY+6,vie:1.2});for(let i=0;i<3;i++)SO4.eclats(c,x,310,e,{n:3,v:700,s:28,seed:610+i,a0:s<0?2.2:-.95,da:1.9,vie:.8});lueur(c,x+s*40,322,260,.9*Math.exp(-e*6),'230,248,252')}}}
/* ---- accroches du combat ---- */
/* caméra : elle recule quand il s'élance, serre à l'impact, suit le corps jeté en arrière */
function cam(c,sg,t,T){if(LB.motion.reduced())return;let z=1,x=430,y=300,r=0;for(const b of sg.beats){const g=GEST[b.k];if(g==='rien'||g==='libre')continue;const e=t-b.t,i=e<0||!LB.access.get('shake')?0:Math.exp(-e*5.2)*S1(e,0,.04),p=e<0&&e>-.8?ez(S1(e,-.8,.55)):0;z+=(MORD.test(b.k)?.17:.09)*i+.035*p*(e<0?1:0);r+=.012*i*(b.k==='mirB'?-1:1)}
  if(sg.th!=null&&sg.contre.k!=='rate'){const e=t-sg.th;if(e>-.6&&e<2){const k=e<0?ez(S1(e,-.6,.6))*.3:e<.05?.3+.7*e/.05:Math.exp(-(e-.05)*2.1);z+=.2*k;x=lp(430,600,cl(k*1.2));y=lp(300,230,cl(k*1.2))}}
  const m=4e3;x=Math.max(480-480/z*1.0+0,x);c.translate(x,y);c.rotate(r);c.scale(z,z);c.translate(-x,-y)}
/* derrière l'île : l'onde, la bosse, la gerbe de sa chute */
function fond(c,sg,t,T,S){if(sg.w==='adv'&&plein())nuitL(c,sg,t,T,S,false);const e=sg.th!=null&&sg.contre.k!=='rate'?t-sg.th-CHUTE:-1;if(e>=0){onde(c,790,424,e,1)}for(const b of sg.beats)if(b.k==='aileron')onde(c,B1[0]+60,418,t-(b.t-1.12),.6)}
/* entre l'île et lui : la gerbe d'où il jaillit ne cache pas sa gueule */
function derriere(c,sg,t){for(const b of sg.beats)if(b.k==='surgit')gerbe(c,B2[0]+50,B2[1]+4,t-(b.t-.36),1.5,71)}
/* devant tout : gerbes, pages vers l'objectif, souffle */
function devant(c,sg,t,T,S){let v=.16;if(sg.w==='adv'&&plein()){nuitL(c,sg,t,T,S,true);miroirs(c,sg,t,T)}for(const b of sg.beats){const e=t-b.t;if(b.k==='aileron'){gerbe(c,B1[0],B1[1]+4,t-(b.t-1.2),1.15,61);gerbe(c,VX+110,HY+22,t-b.t+.06,.7,67,{h:110,d:.9});dessous(c,lp(B1[0],VX+190,ez(S1(t,b.t-1.05,.85))),bosse(t,b.t-1.1,.25,.9)*(1-S1(t,b.t-.2,.2)),T);v+=.5*bosse(t,b.t-1.2,.2,1)}
    if(b.k==='surgit'){dessous(c,B2[0]+30,bosse(t,b.t-.95,.5,.35),T);gerbe(c,B2[0]+26,B2[1]+12,t-(b.t-.34),.62,72,{n:90});v+=.7*bosse(t,b.t-.3,.25,1)}
    if(MORD.test(b.k)&&e>0&&e<.7)v+=.4*(1-e/.7);if(b.k==='tempete')v+=.5*bosse(t,b.from-.3,.5,.8)}
  if(sg.th!=null&&sg.contre.k!=='rate'){const e=t-sg.th;if(S&&e>0&&e<1.1){/* ce qu'il perd sous le choc */const p=sPt(S,T,.36,0);for(let i=0;i<40;i++){const a=TAU*h2(i,81),q=(120+300*h2(i,82))*e;leaf(c,p[0]+Math.cos(a)*q+60*e,p[1]+Math.sin(a)*q*.8+230*e*e,i+e*9*(h2(i,83)-.5)*2,.8+h2(i,84),PAPER[i%4],i%2>0)}}
    gerbe(c,806,462,e-CHUTE+.03,1.7,91,{h:150,d:1.1,n:170});v+=.75*bosse(e,CHUTE,.12,.9)}
  return v}
/* secousses de plus */
function sec(sg,t){let s=0;const q=(e,k,d)=>{if(e>0&&e<d)s=Math.max(s,k*Math.pow(1-e/d,1.6))};for(const b of sg.beats){if(MORD.test(b.k))q(t-b.t,9,.42);if(b.k==='surgit')q(t-b.t+.34,8,.4);if(b.k==='aileron')q(t-b.t+1.2,7,.4)}if(sg.th!=null&&sg.contre.k!=='rate')q(t-sg.th-CHUTE,13,.6);return s}
/* la vague du premier plan reste dans la nuit */
O.bas=(c,sg)=>{if(sg.w!=='adv'||!plein())return;const g=c.createLinearGradient(0,478,0,506);g.addColorStop(0,'rgba(2,7,26,0)');g.addColorStop(1,'rgba(2,7,26,.6)');c.fillStyle=g;c.fillRect(-200,478,1400,80)};
O.apres=(sg,b,t)=>{const q=sg.beats[sg.beats.indexOf(b)-1];return q&&MORD.test(q.k)&&q.t+.3>t?q.t+.3:t};
Object.assign(O,{bande,BANDES,derriere,vie,encaisse,dessine,ouies,cam,fond,devant,sec,vol,gerbe,onde,bosseMer,dessous,yeux,peau,ept,clin,nu,lumiere,bosse,CHUTE});return O})();
