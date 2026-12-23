/* ---------- l'entrée des Frères : e, en secondes depuis le début ----------
   Ils parlent deux par deux. La lumière du Veilleur touche leur glace : le premier se tait, tourne la tête, puis le corps ; la nouvelle passe de l'un à l'autre.
   Il lève sa lanterne, les autres répondent. Il vient tendre la main vers la flamme ; le Veilleur retient la sienne ; la main retombe, les lanternes se rallument, froides. */
const ENT1=(()=>{const pis=L=>t=>{if(t<=L[0][0])return L[0][1];const n=L.length;if(t>=L[n-1][0])return L[n-1][1];let i=1;while(L[i][0]<t)i++;const a=L[i-1],b=L[i],m=b[2];let u=(t-a[0])/(b[0]-a[0]);u=m==='a'?u*u:m==='d'?1-(1-u)*(1-u):m==='l'?u:u*u*(3-2*u);return a[1]+(b[1]-a[1])*u};
const S1=(t,a,d)=>Math.max(0,Math.min(1,(t-a)/d)),e3=v=>v*v*(3-2*v),am=(t,t0,A,w,k)=>t<t0?0:A*Math.sin((t-t0)*w)*Math.exp(-(t-t0)*k),bo=(t,a,d)=>Math.sin(Math.PI*S1(t,a,d));
const T1={tour:[3.2,3.75,4.25,4.7,5.15],leve:7.3,casse:10.5,pas:[[10.5,10.86,-40],[10.86,11.26,-44],[11.24,11.62,-62],[14.75,15.17,-16],[15.2,15.62,-32],[15.64,16.06,10],[16.08,16.48,-8]],reprise:16.55,main:[11.75,12.5],retient:13.1,tombe:[13.55,13.95],froid:14.5,titre:15.4,fin:18.4};
const Z=pis([[0,2.12],[3.1,2.0],[3.9,1.94],[5.6,1.28],[7.3,1.24],[8.4,1],[9.9,1.02],[11.6,1.72],[12.6,1.95],[14.0,1.9],[14.45,1.9],[15.1,1]]),FX=pis([[0,502],[3.1,486],[3.9,470],[5.6,392],[7.3,392],[8.4,480],[9.9,474],[11.6,352],[14.4,346],[15.1,480]]),FY=pis([[0,292],[3.9,290],[5.6,300],[8.4,270],[9.9,270],[11.6,300],[12.6,296],[14.4,296],[15.1,270]]);
/* le premier : mains */
const N={x:pis([[0,-26],[.35,-44,'d'],[.6,-36],[.85,-46,'d'],[1.15,-38],[1.6,-26],[3.2,-24],[3.4,-32,'d'],[4.4,-22],[7.0,-22],[7.3,-18],[7.72,-48,'d'],[7.95,-44],[9.4,-44],[10,-22],[11.6,-22],[11.9,-28],[12.5,-70],[13.45,-70],[13.62,-60],[13.95,-30,'a'],[14.1,-34],[14.5,-30],[14.85,-44,'d'],[16.2,-42],[17.2,-22]]),
 y:pis([[0,-64],[.35,-94,'d'],[.6,-78],[.85,-98,'d'],[1.15,-80],[1.6,-64],[3.2,-62],[3.4,-72,'d'],[4.4,-61],[7.0,-62],[7.3,-52],[7.72,-126,'d'],[7.95,-117],[9.4,-116],[10,-60],[11.6,-60],[11.9,-66],[12.5,-104],[13.45,-103],[13.62,-94],[13.95,-52,'a'],[14.1,-57],[14.5,-56],[14.85,-92,'d'],[16.2,-88],[17.2,-62]])};
const F={x:pis([[7.0,-13],[7.3,-11],[7.72,-40,'d'],[9.4,-37],[10,-13],[14.5,-13],[14.85,-36,'d'],[16.2,-34],[17.2,-13]]),y:pis([[7.0,-64],[7.3,-54],[7.72,-130,'d'],[7.95,-121],[9.4,-120],[10,-62],[14.5,-62],[14.85,-96,'d'],[16.2,-92],[17.2,-64]])};
/* la marche : il tire, la glace tient ; il tire encore, elle casse et reste au sol. Un pied est toujours posé, le corps passe par-dessus, la robe suit les pieds */
const DX=pis([[10.02,0],[10.24,-8,'d'],[10.38,-4],[10.5,-9,'a'],[11.5,-51,'l'],[11.7,-54,'d'],[14.62,-54],[14.8,-51,'a'],[16.3,-3,'l'],[16.52,0,'d']]);
const PIED=[-8,10],pied=(t,n)=>{let x=PIED[n],h=0;for(let k=0;k<T1.pas.length;k++){if((k<3?k%2:(k+1)%2===0?0:1)!==n)continue;const [a,b,z]=T1.pas[k];if(t>=b)x=z;else if(t>a){const u=(t-a)/(b-a);h=Math.sin(Math.PI*u)*11;x=x+(z-x)*e3(u)}}return[x,h]};
/* part de glace restée au sol : elle casse d'un coup, puis regagne la robe quand il ne bouge plus */
const libre=(t,i)=>{const d=T1.tour[i],a=i%2?0:(t>d+.44?1:0)*(1-e3(S1(t,d+1.55,.9)));return i?a:Math.max(a,(t>T1.casse?1:0)*(1-e3(S1(t,T1.reprise,1.1))))};
const PEN=pis([[0,.06],[.35,.13,'d'],[.6,.07],[.85,.14,'d'],[1.4,.03],[3.2,.02],[3.36,-.05,'d'],[4.2,0],[7,0],[7.3,-.07],[7.75,.06,'d'],[8.1,.02],[9.4,.02],[9.95,-.02],[10.24,-.13,'d'],[10.38,-.05],[10.5,-.15,'a'],[10.8,-.07],[11.7,-.05],[12.5,-.17],[13.45,-.17],[13.95,-.07],[14.3,-.1],[14.8,-.02],[16.5,0]]);
const NOD=pis([[0,.02],[.35,.08,'d'],[.6,0],[.85,.08,'d'],[1.6,-.02],[3.2,.05],[3.34,-.07,'d'],[3.7,-.03],[5,0],[7.3,-.12],[7.8,.09,'d'],[9.4,.05],[10.1,-.03],[11.9,-.05],[12.6,.04],[13.4,.05],[13.95,-.2],[14.45,-.2],[14.75,.02,'d'],[16.5,0]]);
/* le demi-tour : la tête d'abord, le corps en deux appuis, l'ourlet gelé se décolle à chaque fois */
const YT=(t,d)=>1-e3(S1(t,d+.15,.8)),YC=(t,d)=>1-.46*e3(S1(t,d+.42,.4))-.54*e3(S1(t,d+.95,.45));
const lu=(t,i)=>Math.max(e3(S1(t,T1.leve+.35+(i?.28+i*.17:0),.3))*(1-(i?1:.72)*e3(S1(t,9.5+i*.1,.6))),0);
const froid=(t,i)=>e3(S1(t,T1.froid+i*.13,.14))*(1-e3(S1(t,16.5,.9)));
/* la neige d'une épaule ou d'un capuchon : des paquets qui glissent et tombent, sans éclat */
const paquets=(c,x,y,d,w,g,sol)=>{if(d<0||d>1.1)return;const q=K4.rn(g);for(let i=0;i<9;i++){const x0=(q()-.5)*w,v=(q()-.5)*46,t=d-q()*.22,r=1.6+q()*3.4;if(t<0)continue;const Y=y-10*t+330*t*t+q()*10;if(Y>y+(sol||170))continue;c.fillStyle=i%3?'rgba(246,252,250,.95)':'rgba(176,212,228,.95)';c.beginPath();c.ellipse(x+x0+v*t,Y,r*1.2,r,x0,0,TAU);c.fill()}};
const E1={on:false,paquets,T1,
 cam(c,e,T){const z=LB.motion.reduced()?1:Z(e),k=(e>14.5&&e<14.85?3*(1-(e-14.5)/.35):0)*Math.sin(T*70),w=480/z,h=270/z;c.translate(480+k,270);c.scale(z,z);c.translate(-Math.max(w,Math.min(960-w,FX(e)+1.5*Math.sin(e*.9))),-Math.max(h,Math.min(540-h,FY(e))))},
 warm(i,x,lan,e,w){const k=Math.pow(Math.max(0,1-Math.abs(x-lan)/360),1.25)*.8*(e<1?0:1);return Math.max(w,k,i===0?.9*e3(S1(e,12,.5))*(1-e3(S1(e,13.3,.5))):0)},
 frere(b,i,t,o){const pair=i%2===0,d=T1.tour[i],dit=(i%2===0?bo(t,-.2,1.9):bo(t,1.5,1.7))*(t<d?1:0),ph=t*7.4+i*1.7;o.genou=.001;o.bob=0;o.w=Math.max(lu(t,i),froid(t,i));o.talk=dit*Math.max(0,Math.sin(ph*.5));o.dx=0;
  const pas=pair?bo(t,d+.42,.4)+bo(t,d+.95,.45):0;
  if(pair){o.yaw=YC(t,d);o.tete=-(Math.PI*2-2.04)*(YT(t,d)-o.yaw)}else{o.yaw=0;o.tete=.32*(1-e3(S1(t,d+.05,.4)))}b.yaw=o.yaw;
  o.marche=.5*pas;o.bob=2.6*pas;o.libre=libre(t,i);o.glace=0;
  if(!i){const n=pied(t,0),f=pied(t,1),va=n[1]+f[1],D=DX(t);o.dx=D;o.glace=-D;o.marche+=.06*va;o.bob+=.32*va-2.2*(t>10.5&&t<16.5&&(t<11.62||t>14.75)?1:0)*(1-Math.min(1,va/5));
   if(t>T1.casse&&t<T1.reprise+1.1)o.pieds=[[n[0]-D,n[1]],[f[0]-D,f[1]]];if(t<T1.casse&&t>10)o.pieds=[[-8-D,0],[10-D,0]];
   o.pen=PEN(t)*(o.yaw>.5?1:t<3.2?1:1)+am(t,13.95,-.03,13,5);o.nod=NOD(t);
   const tr=t>12.3&&t<13.5?1.2*Math.sin(t*21):0;o.chaud=.95*e3(S1(t,12.35,.6))*(1-e3(S1(t,13.35,.4)));
   return{hn:[N.x(t),N.y(t)+tr],hf:[F.x(t),F.y(t)],palm:t<1.6&&t>.2?'up':t>11.9&&t<13.5?'up':t>13.62&&t<14.6?'down':'hold'}}
  /* les autres : l'un répond, chacun regarde à son heure, chacun lève à sa façon */
  const g=bo(t,1.55,.7)+.8*bo(t,2.3,.7),q=i===1?g:i>1?.7*Math.max(0,Math.sin(t*2.6+i*1.9))*(t<d?1:0)*(1-S1(t,d-.3,.3)):0,L=T1.leve+.28+i*.17,up=e3(S1(t,L,.42))*(1-e3(S1(t,9.45+i*.1,.6))),av=bo(t,L-.22,.44),fr=froid(t,i),k=[0,.78,1,.7,.9][i],sg=o.yaw>.5?1:-1;
  o.nod=sg*.06*q*Math.sin(ph)+(t>d&&t<d+.7?-.07*bo(t,d,.7)*sg:0)+.06*up-.1*av-.09*fr;o.pen=sg*.07*q-.06*av+.04*up-.07*fr+(pair?0:-.05*bo(t,d,.9));o.pen-=.05*fr;
  let pz={hn:[-22-20*q,-62-26*q-5*Math.sin(ph)*q],hf:[-13,-64],palm:q>.3?'up':'hold'};pz=mixPose(pz,i%2?{hn:[-24,-60],hf:[-44,-112],palm:'hold'}:{hn:[-48,-112],hf:[-40,-114],palm:'hold'},up*k+.02*Math.sin(t*2.4+i)*up);return mixPose(pz,POSE.lift,.8*fr)},
 gestes(e,h,T){const D=4.9;h.x=e<D?lerp(-P1D.E-60,VX,e/D):VX;h.k=1;h.pose=e<D?'walk':'idle';
  const salue=e3(S1(e,8.35,.5))*(1-e3(S1(e,9.8,.5)));if(e>8.35&&e<10.3){h.pose='raise';h.k=salue}
  /* il retient sa lanterne contre lui */
  const r=e3(S1(e,T1.retient,.3))*(1-e3(S1(e,14.9,.6))),mx=(a,b)=>a+(b-a)*r;if(e>=T1.retient&&e<15.5)h.o={hand:[mx(40,33),mx(-64,-72)],staff:[[mx(37,33),0],[mx(43,31),mx(-140,-164)]],glow:.4,lit:1,dx:-6*r,anim:{lampe:am(e,T1.retient+.2,.2,7,2.4)}}},
 effets(c,e,T,ST,out,L0){T1.tour.forEach((d,i)=>{const s=ST[i];if(!s||i%2)return;for(const [t,n] of [[d+.5,14],[d+1.02,18]]){G4.bris(c,s.x+(n>14?-8:10),s.y,e-t,n,95,700+i*7+n,.55);G4.poudre(c,s.x,s.y+2,e-t,34,14,740+i+n,.9)}paquets(c,s.x,s.y-158*s.k,e-d-.12,34,760+i)});
  [1,3].forEach(i=>{const s=ST[i];if(s)paquets(c,s.x-4,s.y-160*s.k,e-T1.tour[i]-.08,30,770+i)});
  const s=ST[0];if(!s)return;/* la glace casse : éclats autour de l'ourlet, puis de la poudre à chaque pied posé */
  G4.bris(c,s.x-14,s.y,e-10.26,7,60,780,.4);for(const [q,g,z] of [[-32,7,.6],[2,8,.75],[34,7,.6]])G4.bris(c,s.x+q,s.y-3,e-T1.casse,g,95,781+q,z);G4.poudre(c,s.x,s.y+2,e-T1.casse,52,20,783,1);
  T1.pas.forEach((p,k)=>{paquets(c,s.x+p[2]*s.k+12,s.y-10,e-p[1]+.04,20,784+k,16)});
  /* lanternes qui s'allument : un anneau de givre, l'une après l'autre */
  ST.forEach((q,i)=>{const l=out[i]&&out[i].lant;if(!l)return;for(const t of [T1.leve+.4+(i?.28+i*.17:0),T1.froid+i*.13]){const d=e-t;if(d<0||d>.6)continue;c.strokeStyle='rgba(206,244,250,'+.7*(1-d/.6)*(1-d/.6)+')';c.lineWidth=3*(1-d/.6)+.5;c.beginPath();c.arc(l[0],l[1],8+46*(1-Math.pow(1-d/.6,2)),0,TAU);c.stroke();if(t>14)G4.bris(c,l[0],l[1],d,12,110,800+i,.6)}});
  /* la glace de la main fond à la chaleur : gouttes dorées */
  const m=out[0]&&out[0].hand;if(m)for(let j=0;j<7;j++){const d=e-12.55-j*.13;if(d<0||d>.75)continue;const p=Math.min(1,d/.2),y=m[1]+6+(d>.2?450*(d-.2)*(d-.2):0),x=m[0]+[2,-5,7,-2,5,0,-6][j];if(y>s.y+3)continue;const r=1.9*p;c.fillStyle=j%2?'#ffdca6':'#e6f8f4';c.beginPath();c.moveTo(x,y-r*2.4);c.quadraticCurveTo(x+r*1.3,y,x,y+r);c.quadraticCurveTo(x-r*1.3,y,x,y-r*2.4);c.fill()}
  const mo=out[0]&&out[0].mouth;if(mo){const q=(e-13.5)/1.2;if(q>0&&q<1)G4.buee(c,mo,q*1.1,1)}}};
return E1})();
