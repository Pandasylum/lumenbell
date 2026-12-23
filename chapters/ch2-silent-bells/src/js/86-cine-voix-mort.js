/* ---------- la défaite de la Voix Creuse (planche docs/planches/c2-mort-voix.html, décision docs/decisions/2026-12-23-voix-animations.md) ----------
   D'abord le coup final (PRE secondes, instants négatifs) : elle se dresse pour chanter encore, le Veilleur lui envoie la lumière de sa lanterne en plein miroir ;
   la lumière y réveille celle qu'elle était, et c'est pour cela qu'elle pleure. Ensuite le Veilleur ne frappe plus. Elle pleure, regarde l'eau où passe celle qu'elle était,
   tend la main vers lui ; le miroir éclate sans violence, la lanterne de Veilleuse tombe, la robe vide s'affaisse et l'eau la reprend.
   Le corps est celui du combat (VO, 25-voix-corps.js) ; les instants sont dans VZ, les sons dans CSFX (87). */
const MV=(()=>{
const TAU=Math.PI*2,cl=v=>v<0?0:v>1?1:v,ez=v=>{v=cl(v);return v*v*(3-2*v)},lp=(a,b,k)=>a+(b-a)*k,sg=(t,a,d)=>cl((t-a)/d),hz=VO.H;
const VZ={coup:[0,.55],mains:[1.0,.75],sanglots:[1.95,2.6,3.2],larmes:[1.7,6.3],ouvre:[3.75,.6],penche:[4.15,.8],reflet:[4.45,.6,6.95,.5],miroirs:[4.3,.17],
  tend:[5.35,.95],fac:[[3.5,8],[4.2,4],[4.75,0],[5.5,7]],eclat:6.7,lanterne:6.85,chute:.72,vide:[7.0,1.35],coule:[8.55,1.5],trappe:9.1,noir:[10.0,.6],fin:10.6};
const PRE=2.1,KO=.45,/* la pose du coup final fond dans celle de la scène */CF={charge:[-1.85,.7],tir:-1.12,vol:.16,plein:[-.9,.72],fin:-.02};   // coup final, avant l'instant 0
/* suite de clés [t, valeur], pentes continues et sans dépassement */
const piste=K=>{const n=K.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((K[i+1][1]-K[i][1])/(K[i+1][0]-K[i][0]));for(let i=0;i<n;i++)m.push(i===0||i===n-1?0:d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]));
  return t=>{if(t<=K[0][0])return K[0][1];if(t>=K[n-1][0])return K[n-1][1];let i=0;while(t>K[i+1][0])i++;const h=K[i+1][0]-K[i][0],u=(t-K[i][0])/h,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*K[i][1]+(u3-2*u2+u)*h*m[i]+(3*u2-2*u3)*K[i+1][1]+(u3-u2)*h*m[i+1]}};
/* sanglot : une inspiration qui remonte les épaules, puis la chute du souffle, qui tremble */
const sob=t=>{let h=0,b=0;for(const z of VZ.sanglots){const u=t-z;if(u>-.22&&u<.5){h+=u<0?ez((u+.22)/.22):Math.exp(-u*7)*Math.cos(u*13);b+=u>0?Math.exp(-u*6)*Math.sin(u*52):0}}return[h,b]};
const K={bg:piste([[0,0],[.12,.75],[.4,.55],[1,-.15],[1.9,-.1],[7,-.35],[8.2,-.7]]),bd:piste([[0,0],[.12,-.85],[.45,-.6],[1,.1],[1.9,.1],[4.6,.05],[6.2,.12],[8,.1]]),
  serre:piste([[0,0],[.1,1.4],[.6,.5],[1.2,-.2],[1.9,.35],[3.7,.3],[4.4,.1],[5.4,-.3],[6.3,.95],[6.75,1.3],[7.6,-.5]]),
  tete:piste([[0,0],[.12,.34],[.45,.2],[1.1,-.12],[1.9,-.30],[3.6,-.34],[4.6,-.42],[5.2,-.40],[5.9,-.12],[6.6,-.10],[6.78,.22],[7.3,-.2],[8,-.35]]),
  buste:piste([[0,0],[.12,.15],[.5,.10],[1.1,-.03],[1.9,-.09],[3.6,-.12],[4.8,-.25],[5.3,-.24],[6.1,-.15],[6.65,-.16],[6.8,-.04],[7.4,-.08],[8.2,-.03]]),
  x:piste([[0,0],[.14,26],[.6,20],[1.5,6],[4.8,-14],[6.2,-24],[7,-16],[8,-14]]),y:piste([[0,0],[.14,-9],[.7,4],[1.8,12],[3.6,15],[4.9,20],[6.2,14],[7,16],[7.8,16]]),
  vent:piste([[0,.2],[.1,1.5],[.7,.7],[1.6,.15],[4,.1],[6.6,.12],[6.75,.8],[7.6,.35],[8.4,0]])};
const A0={bg:piste([[-2.1,0],[-1.45,1.05],[-1.1,1.1],[-.85,.85],[-.08,1.0],[.16,0]]),bd:piste([[-2.1,0],[-1.45,-2.1],[-1.1,-2.25],[-.85,-1.9],[-.08,-2.1],[.3,0]]),serre:piste([[-2.1,0],[-1.45,-.8],[-1.12,-.9],[-.9,1.3],[-.05,1.4],[.15,0]]),
  tete:piste([[-2.1,0],[-1.45,-.16],[-1.1,-.2],[-.9,.18],[-.05,.10],[.12,0]]),buste:piste([[-2.1,0],[-1.45,-.07],[-1.1,-.11],[-.88,.10],[-.05,.05],[.14,0]]),x:piste([[-2.1,0],[-1.45,-8],[-1.1,-16],[-.88,12],[-.05,9],[.14,0]]),y:piste([[-2.1,0],[-1.45,-12],[-1.1,-12],[-.88,-7],[-.05,-13],[.16,0]]),vent:piste([[-2.1,0],[-1.4,.7],[-.9,1.5],[-.05,1.1],[.3,0]])};
/* main près de la figure / main tendue : cible du poignet dans le repère du corps, force, angle de la main */
const SOL=189;
function pose(t){const[h,b]=sob(t),m=ez(sg(t,...VZ.mains))*(1-ez(sg(t,...VZ.ouvre))),q=ez(sg(t,...VZ.tend)),e=sg(t,...VZ.vide),ef=e*e*(1.7-.7*e),r=ez(sg(t,3.78,.72))*(1-q),P={mains:false,choc:t<0?.55*ez(sg(t,CF.plein[0],.8)):.9*Math.exp(-t*5)};
  for(const k in K)P[k]=K[k](t);
  /* le coup final : bras levés pour la plainte, puis figée par la lumière, tout le corps tendu et tremblant */
  if(t<.4){for(const k in A0)P[k]+=A0[k](t);const g=ez(sg(t,CF.tir+CF.vol,.2))*(t<0?1:0);P.x+=g*Math.sin(t*61)*1.1;P.tete+=g*Math.sin(t*47)*.012;P.or=ez(sg(t,...CF.plein))*(t<0?1:Math.exp(-t*7))}
  P.y+=-7*h+b*.6;P.buste+=.05*h;P.tete+=.07*h+b*.012;P.chant=.75*Math.max(0,h)+.5*ez(sg(t,6.0,.3))*(1-ez(sg(t,6.6,.3)));P.eff=ef;P.lasse=t-1.1;
  const tr=b*1.6;
  /* 0 = bras proche, 1 = bras du fond : [x, y, force, angle] */
  P.cib=[[lp(lp(-21+tr,-58,r),-132,q),lp(lp(-73,-8,r),-66+3*Math.sin(t*9)*q,q),Math.max(m,r*.9,q)*(1-ez(sg(t,7.35,.5))),lp(lp(-1.42,-3.78,r),-3.20,q)],[lp(19-tr,42,r),lp(-69,-6,r),Math.max(m,r*.9*(1-q)),lp(-1.80,.9,r)]];
  /* la robe tombe : les mains se couchent au bord de l'étoffe, doigts dans l'eau */
  if(ef>0){const g=ez((ef-.15)/.7),A=P.cib[0],B=P.cib[1];P.cib=[[lp(-132,-104,g),lp(-66,178,g),1,lp(-3.2,-3.83,g)],[lp(B[0],78,g),lp(B[1],180,g),Math.max(B[2],g),lp(B[3],.75,g)]];P.serre=lp(P.serre,-.6,g)}
  for(const Z of P.cib)Z[4]=Z[2];
  P.devant=m>.12;
  P.ferme=(1+.3*(P.or||0))*(1-.72*ez(sg(t,1.4,.4))*(1-ez(sg(t,3.8,.35))));   /* paupière baissée tant qu'elle pleure */
  P.voir=[lp(0,-3,r)*1+lp(0,-6,q),lp(0,9,r)-2*q];
  const vif=[];for(let i=0;i<9;i++)if(!VZ.fac.some(f=>f[1]===i&&t>=f[0]))vif.push(i);P.fac=vif;return P}
/* du combat à la scène : chaque valeur glisse, et les poignets avec leur force */
const fond=(a,b,k)=>{const o=Object.assign({},b);for(const n of['bg','bd','serre','tete','buste','vent','choc','x','y'])o[n]=lp(a[n]||0,b[n]||0,k);
  o.cib=b.cib.map((q,i)=>{const p=(a.cib||[])[i]||[0,0,0,0,0],u=p[2]*(1-k),v=q[2]*k,n=u+v;return n>0?[(p[0]*u+q[0]*v)/n,(p[1]*u+q[1]*v)/n,n,(p[3]*u+q[3]*v)/n,p[4]*(1-k)+q[4]*k]:[0,0,0,0,0]});return o};
/* ---- prises dans le corps ---- */
let cadre=null;
function glace(c,im,P,FO,FA){/* ce qui reste du verre : le cadre et les facettes encore tenues ; derrière, la lueur de la lanterne */
  if(!cadre){cadre=new Path2D();cadre.rect(-40,-46,80,92);cadre.addPath(FO)}
  c.save();c.clip(FO);c.fillStyle='#04060d';c.fillRect(-36,-42,72,84);VO.gl(c,-2,8,40,'70,214,196',.85);VO.gl(c,-2,8,17,'206,255,244',.8);c.restore();
  c.save();c.clip(cadre,'evenodd');c.drawImage(im,-36,-42,72,84);c.restore();
  const V=P._v&&P._v.n===P.fac.length?P._v.p:(()=>{const p=new Path2D();for(const i of P.fac)p.addPath(FA[i]);P._v={n:P.fac.length,p};return p})();
  c.save();c.clip(FO);c.clip(V);c.drawImage(im,-36,-42,72,84);c.restore();
  c.save();c.clip(FO);c.lineWidth=1.2;c.strokeStyle='rgba(226,240,255,.75)';for(const i of P.fac)c.stroke(FA[i]);
  /* la lumière du Veilleur remplit le miroir, une facette après l'autre, depuis le côté où elle entre */
  if(P.or>.01){[2,1,3,0,5,4,8,6,7].forEach((i,j)=>{const a=cl(P.or*2.2-j*.13);if(a>0&&P.fac.includes(i)){c.fillStyle=`rgba(255,${206+6*(j%4)},${132+16*(j%3)},${.72*a})`;c.fill(FA[i])}});c.lineWidth=1.6;c.strokeStyle=`rgba(255,250,226,${P.or})`;for(const i of P.fac)c.stroke(FA[i])}
  c.restore();return V}
/* ---- où est le visage ---- */
const vpos=()=>({x:VPOS[0].x,y:VPOS[0].y});
function face(t){const P=pose(t),A=VOICE_ART.s,vp=vpos(),a=P.buste,y0=-92,x0=-3,ca=Math.cos(P.tete),sa=Math.sin(P.tete),hx=x0*ca-(y0+52)*sa,hy=-52+x0*sa+(y0+52)*ca,X=hx*Math.cos(a)-(hy-40)*Math.sin(a),Y=40+hx*Math.sin(a)+(hy-40)*Math.cos(a);return{x:vp.x+P.x+X*A,y:vp.y+P.y-6+Y*A,r:P.buste+P.tete}}
/* ---- ride et goutte dans l'eau ---- */
function ride(x,u,r,a,y=GY+5){if(u<=0||u>=1)return;const e=1-(1-u)**2;ctx.save();for(let i=0;i<2;i++){const R=r*(e-i*.28);if(R<2)continue;ctx.globalAlpha=a*(1-u)*(i?.55:1);ctx.strokeStyle=i?'#8fd8d0':'#dffcf4';ctx.lineWidth=1.8*(1-u*.6);ctx.beginPath();ctx.ellipse(x,y,R,R*.15,0,0,TAU);ctx.stroke()}ctx.restore()}
/* gerbe d'eau : une lèvre ronde et basse qui s'ouvre, des doigts d'eau arrondis de hauteurs inégales, des gouttes en cloche */
function gerbe(x,y,u,w,h,sd,petit){if(u<=0||u>=1)return;const m=Math.sin(Math.PI*Math.pow(u,.62)),o=w*(.4+.75*u);ctx.save();ctx.lineCap='round';
  if(!petit){for(let j=0;j<2;j++){ctx.globalAlpha=(1-u)*(j?.95:.8);ctx.strokeStyle=j?'#dcfdf4':'#58bdb2';
      for(let i=0;i<8;i++){const v=(i+.5)/4-1+.12*(hz(i,sd+9)-.5),hh=h*m*(.35+.75*hz(i,sd))*(1-.3*v*v),bx=x+v*o*.86;ctx.lineWidth=(j?1.5:4.6)*(1-.55*u);ctx.beginPath();ctx.moveTo(bx,y);ctx.quadraticCurveTo(bx+v*w*.10,y-hh*.7,bx+v*w*(.22+.5*u),y-hh);ctx.stroke()}}
    ctx.globalAlpha=.7*(1-u);ctx.strokeStyle='#bdf3e8';ctx.lineWidth=3*(1-u)+.5;ctx.beginPath();ctx.ellipse(x,y,o,o*.15,0,0,TAU);ctx.stroke()}
  ctx.fillStyle='#dffcf4';const N=petit?4:9;for(let i=0;i<N;i++){const v=(i+.5)/N*2-1+.3*(hz(i,sd+3)-.5),q=u*(1.05+.3*hz(i,sd+6));if(q>=1)continue;const py=y-h*(.8+1.1*hz(i,sd+5))*3.4*q*(1-q);ctx.globalAlpha=.85*(1-u*.5);ctx.beginPath();ctx.ellipse(x+v*w*(.3+1.2*q),py,.7+.9*hz(i,sd),1+1.1*hz(i,sd),0,0,TAU);ctx.fill()}ctx.restore()}
const LARM=[];{let t=VZ.larmes[0],i=0;while(t<VZ.larmes[1]){LARM.push([t,i]);t+=.17+.2*hz(i,31);i++}}
/* larmes : la lumière de la lanterne qui passe par les fêlures ; elles perlent, s'étirent, tombent, et l'eau les compte */
function larmes(t){for(const[t0,i]of LARM){const u=t-t0;if(u<0||u>2)continue;const f=face(t0+.18),s=i%2?1:-1,x=f.x+s*(5+7*hz(i,2)),y0=f.y+20+8*hz(i,5),g=760,yf=GY+4+10*hz(i,7),T=.18+Math.sqrt(2*(yf-y0)/g);
    if(u<T){const v=Math.max(0,u-.18),y=y0+.5*g*v*v,l=5+Math.min(20,v*46),k=Math.min(1,u/.18);ctx.save();ctx.globalAlpha=k;VO.gl(ctx,x,y,13,'120,240,226',.55);ctx.fillStyle='#9ff3e6';ctx.beginPath();ctx.moveTo(x,y-l);ctx.quadraticCurveTo(x+2.7*k,y-1,x,y+2.6*k);ctx.quadraticCurveTo(x-2.7*k,y-1,x,y-l);ctx.fill();ctx.fillStyle='#f4fffc';ctx.beginPath();ctx.ellipse(x-.4,y,.9*k,1.6*k,0,0,TAU);ctx.fill();ctx.restore()}
    else{ride(x,(u-T)/.95,34,.75,yf);const w=(u-T)/.22;if(w<1){ctx.save();ctx.fillStyle='#cffaf0';for(const d of[-1,1]){ctx.globalAlpha=1-w;ctx.beginPath();ctx.ellipse(x+d*9*w,yf-10*w*(1-w)*4*.6,1.2,1.8,0,0,TAU);ctx.fill()}ctx.restore()}}}}
/* ---- éclats : facettes tombées une à une, puis le miroir entier ---- */
const COL=['#6c62a0','#8b84b8','#4f4583','#372c63','#5a4e8d','#21173f','#3b2f68','#4d4380','#8f8abf'],CEN=[[-15,-22],[-19,-8],[-18,7],[-14,22],[2,22],[20,20],[22,-3],[20,-24],[5,-26]];
const ECL=[];for(const[t0,i]of VZ.fac)ECL.push({t:t0,c:CEN[i],col:COL[i],s:9,vx:-6+12*hz(i,3),vy:0,w:1.6*(hz(i,4)-.5)*3,k:i,g:640});
{const reste=[1,2,3,5,6,0,4,8,7];for(let j=0;j<34;j++){const i=reste[j%9],a=hz(j,11)*TAU,v=50+150*hz(j,12);ECL.push({t:VZ.eclat+.012*hz(j,13),c:[CEN[i][0]+6*Math.cos(a),CEN[i][1]+6*Math.sin(a)],col:j%4?COL[i]:'#cfe9ee',s:3+8*hz(j,14)*hz(j,15)+1.5,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.8-46,w:(hz(j,16)-.5)*9,k:j,g:430})}
 for(let j=0;j<5;j++)ECL.push({t:VZ.eclat+.02,cad:j,c:[27*Math.cos(j*1.257),33*Math.sin(j*1.257)],col:'#b9b3d2',s:14,vx:62*Math.cos(j*1.257),vy:58*Math.sin(j*1.257)-50,w:(hz(j,26)-.5)*6,k:j+50,g:500})}
for(let j=0;j<9;j++){const a=-2.6+3.4*hz(j,61);ECL.push({t:CF.fin+.02,c:[24*hz(j,62)-6,30*hz(j,63)-20],col:j%3?COL[j]:'#ffe2a6',s:3+4*hz(j,64),vx:Math.cos(a)*150+30,vy:Math.sin(a)*130-30,w:(hz(j,65)-.5)*9,k:j+80,g:520})}
function eclats(t){for(const q of ECL){const u=Math.max(0,t-q.t);if(t<(q.t<VZ.eclat?q.t:VZ.eclat)||u>3)continue;const f=q.f||(q.f=face(q.t)),A=VOICE_ART.s,co=Math.cos(f.r),si=Math.sin(f.r),x0=f.x+(q.c[0]*co-q.c[1]*si)*A,y0=f.y+(q.c[0]*si+q.c[1]*co)*A,fr=1.5,X=v=>x0+q.vx*(1-Math.exp(-v*fr))/fr,Y=v=>y0+q.vy*(1-Math.exp(-v*fr))/fr+.5*q.g*v*v,yf=GY+3+16*hz(q.k,40);
    let T=q.T;if(!T){T=0;while(Y(T)<yf&&T<3)T+=.01;q.T=T}
    if(u<T){const x=X(u),y=Y(u),r=f.r+q.w*u*(1+u),fl=Math.cos(q.w*u*1.7+q.k);ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.scale(Math.abs(fl)*.75+.25,1);
      if(q.cad!=null){ctx.lineCap='round';ctx.strokeStyle='#0b0716';ctx.lineWidth=5.6;ctx.beginPath();ctx.arc(0,24,26,-1.95,-1.2);ctx.stroke();ctx.strokeStyle='#8e88ac';ctx.lineWidth=4.6;ctx.stroke();ctx.strokeStyle='#f2eefc';ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(0,24,27.2,-1.9,-1.25);ctx.stroke()}
      else{const s=q.s;ctx.beginPath();const e=q.e||(q.e=[-.5-.3*hz(q.k,51),-.25+.5*hz(q.k,52),.1+.5*hz(q.k,53),-1.25-.55*hz(q.k,54),.45+.35*hz(q.k,55),.1+.4*hz(q.k,56),-.15+.3*hz(q.k,57),.8+.6*hz(q.k,58)]);ctx.moveTo(e[0]*s,e[1]*s);ctx.lineTo(e[2]*s,e[3]*s);ctx.lineTo(e[4]*s,e[5]*s);ctx.lineTo(e[6]*s,e[7]*s);ctx.closePath();ctx.lineJoin='round';ctx.strokeStyle='rgba(20,12,40,.8)';ctx.lineWidth=.9;ctx.stroke();ctx.fillStyle=q.col;ctx.fill();ctx.fillStyle=fl>0?'rgba(190,240,236,.75)':'rgba(214,204,246,.55)';ctx.beginPath();ctx.moveTo(e[0]*s,e[1]*s);ctx.lineTo(e[2]*s,e[3]*s);ctx.lineTo(e[6]*s*.3,e[5]*s);ctx.closePath();ctx.fill()}
      ctx.restore()}
    else if(q.s>4||q.cad!=null){const x=X(T),w=(u-T);ride(x,w/1.1,20+q.s*3,.6,yf);if(w<.3)gerbe(x,yf,w/.3,10+q.s,8+q.s,q.k,true)}}}
/* souffle clair au moment où le miroir cède : une onde basse et pâle, jamais un éclair */
function souffle(t){const u=(t-VZ.eclat)/1.2;if(u<=0||u>=1)return;const f=face(VZ.eclat),e=1-(1-u)**3;VO.gl(ctx,f.x,f.y,150*(.5+.5*e),'150,240,228',.6*(1-u)**2);
  ctx.save();for(let i=0;i<3;i++){const r=(34+170*e)*(1-i*.24);ctx.globalAlpha=.5*(1-u)**1.5*(1-i*.25);ctx.strokeStyle=i%2?'#a79be0':'#bdf5ea';ctx.lineWidth=2.4*(1-u)+.4;ctx.beginPath();ctx.ellipse(f.x,f.y,r,r,0,-2.7+i*.5,.3+i*.6);ctx.stroke();ctx.beginPath();ctx.ellipse(f.x,f.y,r*1.04,r*1.04,0,.9+i*.4,2.6+i*.3);ctx.stroke()}ctx.restore()}
/* ---- la lanterne de Veilleuse : elle glisse du capuchon, tombe droit, coule en pulsant ---- */
let LX=null;
function lant(t){if(LX==null)LX=face(VZ.lanterne);const u=t-VZ.lanterne,C=VZ.chute,x0=LX.x,y0=LX.y+6;if(u<C){const k=Math.max(0,u/C);return{x:x0-6*k,y:lp(y0,GY+4,k*k),a:.35*Math.sin(k*5)*(1-k*.3),e:false}}
  const v=u-C,s=1-Math.exp(-v*.62);return{x:x0-6+Math.sin(v*1.25)*5,y:GY+6+82*s,a:.3*Math.sin(v*1.1)+.35*s,e:true,s}}
function lanterne(t){const u=t-VZ.lanterne;if(t<VZ.eclat)return;const q=u<0?{x:LX?LX.x:face(t).x,y:face(t).y+6,a:0}:lant(t),p=.5+.5*Math.sin(t*3.4);
  ctx.save();if(q.e){VO.gl(ctx,q.x,q.y,120+26*p,'60,214,196',.42+.22*p);ctx.globalAlpha=1-.25*q.s}else VO.gl(ctx,q.x,q.y,70,'90,232,212',.75);keeperLantern(q.x,q.y,q.a,t);ctx.restore();
  if(q.e){const v=u-VZ.chute;if(v<.55)gerbe(q.x,GY+4,v/.55,46,46,7);for(let i=0;i<4;i++)ride(LX.x-6,(v-i*.55)/1.9,150,.7,GY+6);
    /* bulles de lumière */for(let i=0;i<9;i++){const b=(v*.55+i*.23)%1.4;if(v<i*.15||b>1)continue;const y=q.y-8-b*Math.min(60,q.y-GY-4);ctx.save();ctx.globalAlpha=.7*(1-b);ctx.fillStyle='#c9fff2';ctx.beginPath();ctx.arc(q.x+Math.sin(i*4+t*2)*9,y,1.1+1.1*hz(i,9),0,TAU);ctx.fill();ctx.restore()}}}
/* ---- robe ---- */
function robe(t){const[c0,cd]=VZ.coule,s=ez(sg(t,c0,cd));if(s>=1)return;const KF=S.koFrom,k=KF?ez((t+PRE)/KO):1,vp=vpos();S.noFace=t>=VZ.eclat;S.vPose=k<1?fond(KF.P,pose(t),k):pose(t);
  ctx.save();if(t>VZ.vide[0]){ctx.beginPath();ctx.rect(-300,-300,W+600,GY+306);ctx.clip()}
  ctx.translate(0,s*62);drawVoice(0,1,0,KF?KF.ko*(1-k):0);ctx.restore();S.vPose=null;BLC.voix()}
function eau(t){const[v0,vd]=VZ.vide,[c0,cd]=VZ.coule,x=vpos().x-12,P=pose(t);
  /* ombre et rides là où le tissu touche, puis disparaît */
  const o=(.25+.4*P.eff)*(1-ez(sg(t,c0+.4,cd)));if(o>0){ctx.save();ctx.globalAlpha=o;ctx.fillStyle='#04121c';ctx.beginPath();ctx.ellipse(x,GY+4,66+52*P.eff,6+3*P.eff,0,0,TAU);ctx.fill();ctx.restore()}
  for(const[z,r]of[[v0+vd*.62,150],[v0+vd*.86,190],[c0+.25,130],[c0+.8,110],[c0+1.3,80]])ride(x,(t-z)/1.6,r,.65,GY+5)}
/* ---- la salle, la caméra, le Veilleur ---- */
const CAM={z:piste([[-2.1,1],[-.2,1.10],[.9,1.12],[2.0,1.62],[3.6,1.68],[4.7,1.4],[5.3,1.38],[6.3,1.16],[7.2,1.14],[8.4,1.12],[9.7,1]]),x:piste([[-2.1,480],[-.2,520],[.9,548],[2,712],[3.6,706],[4.7,690],[5.3,640],[6.3,505],[7.2,510],[8.4,500],[9.7,480]]),y:piste([[-2.1,270],[-.2,254],[.9,252],[2,226],[3.5,232],[4.7,362],[5.25,362],[6.3,286],[7.2,290],[9.7,270]])};
const cam=t=>{const z=CAM.z(t),hw=W/2/z,hh=H/2/z;return{z,x:Math.max(hw,Math.min(W-hw,CAM.x(t))),y:Math.max(hh,Math.min(H-hh,CAM.y(t)))}};
const reflet=t=>{const[a,b,c,d]=VZ.reflet;return ez(sg(t,a,b))*(1-ez(sg(t,c,d)))};
/* la lumière de la lanterne : or du Lumen, un faisceau plein qui ondule, sans éclair ni étoile */
const ORB=()=>({x:(S.orbX||HX+40)+(S.heroDX||0),y:(S.orbY||GY-170)+(S.heroDY||0)});
function coup(t){if(t>.7)return;const o=ORB(),f=face(Math.min(t,-.001)),c=ctx,ch=ez(sg(t,...CF.charge))*(1-ez(sg(t,CF.tir+.1,.25)));
  if(ch>0){VO.gl(c,o.x,o.y,30+52*ch,'255,206,120',.75*ch);c.save();for(let i=0;i<16;i++){const u=((t+9)*1.25+i/16)%1,R=(1-u)*(64+30*hz(i,71))+5,a=i*2.4+u*2.6;c.globalAlpha=ch*Math.sin(Math.PI*u);c.fillStyle=i%3?'#ffd58a':'#fff6dc';c.beginPath();c.ellipse(o.x+Math.cos(a)*R,o.y+Math.sin(a)*R*.85,1+1.5*u,1+1.5*u,0,0,TAU);c.fill()}c.restore()}
  const a=sg(t,CF.tir,CF.vol),z=1-ez(sg(t,-.12,.16));if(a>0&&z>0){const e=a*a,dx=f.x-9-o.x,dy=f.y+1-o.y,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,N=30,pl=.9+.1*Math.sin(t*23);
    c.save();c.lineJoin='round';for(const[w,col,al]of[[15,'255,176,84',.30],[8.5,'255,214,138',.75],[3.8,'255,250,232',1]]){const A=[],B=[];for(let i=0;i<=N;i++){const u=i/N*e,s=Math.sin(Math.PI*Math.min(1,u*1.0))*7*Math.sin(u*7-t*13)-Math.sin(Math.PI*u)*16,ep=w*z*pl*(.42+.58*Math.min(1,u*5))*(1+.16*Math.sin(u*19-t*31))*(a<1?1-.75*(i/N)**3:1),x=o.x+dx*u+0,y=o.y+dy*u+s;A.push([x+nx*ep,y+ny*ep]);B.push([x-nx*ep,y-ny*ep])}
      c.fillStyle=`rgba(${col},${al*Math.min(1,z*1.5)})`;c.beginPath();A.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));B.reverse().forEach(p=>c.lineTo(p[0],p[1]));c.closePath();c.fill()}
    for(let i=0;i<14;i++){const u=((t+9)*1.7+hz(i,72))%1*e,q=hz(i,73)-.5;c.globalAlpha=.9*z*Math.sin(Math.PI*u);c.fillStyle='#fff2cc';c.beginPath();c.arc(o.x+dx*u,o.y+dy*u-Math.sin(Math.PI*u)*16+q*44,1+1.2*hz(i,74),0,TAU);c.fill()}
    c.restore();VO.gl(c,o.x,o.y,46,'255,214,140',.8*z)}
  const k=ez(sg(t,CF.tir+CF.vol,.3))*(t<0?1:Math.exp(-t*6));if(k>.01){const g=ez(sg(t,...CF.plein));VO.gl(c,f.x,f.y,46+70*g,'255,204,122',(.5+.35*g)*k);
    /* la lumière sort par les fêlures : filets effilés, qui grandissent sans se croiser */
    c.save();c.globalCompositeOperation='screen';for(let i=0;i<5;i++){const an=[-2.35,-1.1,-.35,.55,1.75][i]+.05*Math.sin(t*3+i*2),l=(14+[34,58,26,46,30][i]*g)*(t<0?1:1+t*2),r0=27,w=[2.2,3.4,1.8,3,2][i]*g+.4,X=Math.cos(an),Y=Math.sin(an);c.globalAlpha=.5*g*k;c.fillStyle=i%2?'#ffd790':'#fff1c8';c.beginPath();c.moveTo(f.x+X*r0-Y*w,f.y+Y*r0+X*w);c.lineTo(f.x+X*(r0+l),f.y+Y*(r0+l));c.lineTo(f.x+X*r0+Y*w,f.y+Y*r0-X*w);c.closePath();c.fill()}c.restore()}
  /* rupture : une seule onde pâle, courte */
  const u=(t+.02)/.6;if(u>0&&u<1){const e=1-(1-u)**3;c.save();c.globalAlpha=.6*(1-u)**1.4;c.strokeStyle='#ffe6b0';c.lineWidth=5*(1-u)+.5;c.beginPath();c.ellipse(f.x,f.y,30+120*e,34+122*e,0,0,TAU);c.stroke();c.restore()}}
const PH={a:piste([[-2.1,-1.42],[-1.65,-1.74],[-1.24,-1.76],[-1.08,-.56],[-.05,-.60],[.25,-.66],[1.0,-1.42]]),l:piste([[-2.1,0],[-1.65,-.08],[-1.24,-.09],[-1.08,.13],[-.05,.11],[1.0,.02]])};
function heros(t){if(t<1){S.heroPose={staffA:PH.a(t),lean:PH.l(t)};return}/* il ne frappe plus : il baisse la garde, tend sa lanterne quand elle tend la main, puis incline la tête */
  const a=ez(sg(t,.7,.7)),b=ez(sg(t,5.5,.8))*(1-ez(sg(t,7.5,.9))),c=ez(sg(t,8.2,.9));S.heroPose={staffA:-1.42+.34*b+.05*c,lean:.02*a+.07*b+.06*c}}
function mort(t){const vp=vpos();S.calme=1-ez((t+PRE)/KO);if(S.trace)for(const i of[1,2])drawTrace(i);
  heros(t);S.lagRef=null;CV.lagSnap(t,vp);
  eau(t);robe(t);
  if(t>=VZ.eclat)lanterneAir(t);
  eclats(t);larmes(t);souffle(t);coup(t)}
const lanterneAir=t=>{if(t<VZ.lanterne+VZ.chute)lanterne(t)};
/* après l'eau : ce qui est sous la surface */
function veilleuse(t,k0){const L=S.lagRef;if(!L||!L.keep)return;const k=k0!=null?k0:reflet(t),h=L.h,n=104,HB=104,im=L.keep;ctx.save();
  VO.gl(ctx,L.x0+L.w/2+8,GY+HB*.45,120,'3,22,34',.85*k);
  for(let i=0;i<n;i++){const u=i/n,d=(.7+2.2*u)*Math.sin(t*1.9+i*.17)+(1-k)*8*Math.sin(i*.33+t*3);ctx.globalAlpha=k*(1-.15*u);ctx.drawImage(im,0,im.height*(1-(i+1)/n*(HB/.52)/h),im.width,im.height/n*(HB/.52)/h,L.x0+d,GY+u*HB,L.w,HB/n+.3)}
  ctx.globalAlpha=1;VO.gl(ctx,L.lx,GY+86,46,'90,232,212',.75*k);ctx.restore()}
function sous(t){veilleuse(t);if(t>=VZ.lanterne+VZ.chute)lanterne(t);const k=sg(t,VZ.lanterne+VZ.chute+.05,1.1);S.lampDim=k>0&&k<1?Math.sin(Math.PI*k)*(Math.sin(t*37)>-.3?1:.6):0;
  S.hatchPre=cl((t-(VZ.trappe-HATCH.pre))/HATCH.pre);if(S.hatchPre>0&&once('winch')){MUSIC.fx('chainSlip');MUSIC.fx('clank')}
  S.hatchK=ez(sg(t,VZ.trappe,.8));if(S.hatchK>0&&once('hatch')){MUSIC.fx('plant');S.shake=6}if(S.hatchK>0)glow(HATCH.x,GY-30,90,'rgba(79,224,204,.8)',.3*S.hatchK)}
/* au dehors, le temps commence au coup final */
const d=f=>t=>f(t-PRE);
/* lueur de la lanterne dans le miroir : elle monte pendant le coup final et ne s'éteint qu'avec lui */
const lueur=t=>t<VZ.eclat?ez((t+PRE)/PRE):0;
return{veilleuse,piste,ez,sg,gerbe,ride,PRE,VZ,glace,lant,cam:d(cam),reflet:d(reflet),mort:d(mort),sous:d(sous),lueur:d(lueur),noir:t=>sg(t-PRE,...VZ.noir)}})();
