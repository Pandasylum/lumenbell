/* ---------- l'entrée du Scribe ----------
   Gros plan : il dort debout sur sa page, la plume écrit pour lui. La lanterne approche ; la plume s'arrête, son œil s'ouvre, elle se tourne. C'est elle qui tire la main, le bras, puis le corps ; elle fend l'air, l'encre gèle devant le Veilleur, et tout se remet à écrire. */
const ENT3=(()=>{const pis=L=>t=>{if(t<=L[0][0])return L[0][1];const n=L.length;if(t>=L[n-1][0])return L[n-1][1];let i=1;while(L[i][0]<t)i++;const a=L[i-1],b=L[i],m=b[2];let u=(t-a[0])/(b[0]-a[0]);u=m==='a'?u*u:m==='d'?1-(1-u)*(1-u):m==='l'?u:u*u*(3-2*u);return a[1]+(b[1]-a[1])*u};
const S1=(t,a,d)=>cl((t-a)/d),bo=(t,a,d)=>Math.sin(Math.PI*S1(t,a,d)),am=(t,t0,A,w,k)=>t<t0?0:A*Math.sin((t-t0)*w)*Math.exp(-(t-t0)*k);
const E3T={arret:2.9,oeil:3.35,tourne:4.05,tire:[4.6,5.3],fend:6.12,titre:6.9,fin:10.2};
const Zc=pis([[0,2.6],[1.7,2.45],[2.9,2.5],[3.5,2.75],[4.45,2.7],[5.35,1.34],[6.0,1.28],[6.14,1.34,'a'],[7.0,1]]),X_=pis([[0,628],[1.7,618],[2.9,610],[4.45,606],[5.35,500],[6,480],[7,480]]),Y_=pis([[0,300],[1.7,312],[2.9,312],[3.5,304],[4.45,300],[5.35,252],[6,262],[7,270]]);
/* la main : deux lignes par petits mots, l'arrêt, puis tirée */
const ecrit=t=>{const L=[[0,582],[.28,593],[.36,595],[.7,606],[.78,608],[1.2,620],[1.45,582],[1.55,582],[1.9,593],[1.98,595],[2.35,605],[2.42,607],[2.9,613]];return pis(L.map(q=>[q[0],q[1],'l']))(t)};
const HX=pis([[2.9,613],[4.0,613],[4.15,616],[4.35,611],[4.6,614],[4.85,618,'d'],[5.3,598],[5.95,602],[6.12,558,'a'],[6.3,563],[6.55,562],[7.5,600]]),HY_=pis([[2.9,319.5],[4.6,319.5],[4.75,316],[5.3,222],[5.95,214],[6.12,324,'a'],[6.24,331,'d'],[6.55,328],[7.0,316],[7.5,319.5]]);
const QA=pis([[2.9,-1.9],[4.05,-1.9],[4.2,-1.62,'d'],[4.45,-1.74],[4.7,-1.5],[5.3,-1.2],[5.95,-.95],[6.12,.45,'a'],[6.5,.3],[7.5,-1.9]]);
const SL=pis([[0,.72],[4.7,.72],[5.05,.8],[5.32,-.25,'d'],[5.7,.12],[6.0,-.1],[6.14,.75,'a'],[6.5,.5],[7.8,.15],[8.8,0]]),TE=pis([[4.8,0],[5.32,.1,'d'],[6.0,.12],[6.14,-.06,'a'],[7.2,0]]),PCH=pis([[4.7,0],[5.1,-.012],[5.4,.035,'d'],[5.98,.045],[6.14,-.05,'a'],[6.6,-.03],[7.8,0]]);
/* la page penche de .37 : la main et l'encre suivent la même pente */
const PENTE=.37,trait=q=>Math.sin(q*61)*(.75+.35*Math.sin(q*17)),rang=t=>t<1.2?0:t<1.5?(t-1.2)/.3:1;
const main=t=>{if(t>=2.9)return[HX(t)+(t>4.05&&t<4.6?.8*Math.sin(t*46):0),HY_(t)];const x=ecrit(t),r=rang(t);return[x,326+5*r-PENTE*(x-582)+(r>0&&r<1?-9*Math.sin(r*Math.PI):trait(t))]};
/* feuillets : levés du tas quand la plume monte, chassés quand elle fend l'air */
const PG=(()=>{const r=rn(4401),L=[];for(let i=0;i<64;i++)L.push({x:470+r()*330,y:420+r()*16,h:70+r()*230,ph:r()*7,w:(r()-.5)*9,s:.8+r()*.8,d:r()*.7,v:.6+r()*.9,c:(r()*4)|0,av:r()<.45});return L})();
function pages(c,t,av){for(const p of PG){if(p.av!==av)continue;const t0=4.85+p.d,d=t-t0;if(d<0)continue;const m=Math.min(t,E3T.fend)-t0,k=ez(cl(m/1.1)),sw=Math.sin(m*1.8+p.ph);let x=p.x+46*sw*k,y=p.y-p.h*k,ro=p.ph+p.w*m*.6;const g=t-E3T.fend-.02-p.d*.12;if(g>0){x-=430*p.v*(1-Math.exp(-g*1.5))+20*Math.sin(g*3+p.ph);y+=-46*(1-Math.exp(-g*5))+52*g*g*p.v+14*Math.sin(g*4+p.ph);ro+=g*p.w}if(y>444+p.ph*3||x<-90)continue;leaf(c,x,y,ro,p.s*cl(d*5),PAPER[p.c],p.c>1)}}
const O={on:false,E3T,
 cam(c,t){const z=LB.motion.reduced()?1:Zc(t);let s=0;if(LB.access.get('shake')&&t>E3T.fend&&t<E3T.fend+.4)s=6*(1-(t-E3T.fend)/.4);const w=480/z,h=270/z;c.translate(480+Math.sin(t*71)*s,270+Math.cos(t*63)*s*.6);c.scale(z,z);c.translate(-Math.max(w,Math.min(960-w,X_(t))),-Math.max(h,Math.min(540-h,Y_(t))))},
 heros(t,v){v.opt={};if(t<4.5){v.pose='walk';v.opt.dx=lp(-330,0,t/4.5)}else if(t>6.05&&t<7.0){v.pose='block';v.k=1;v.opt.dx=-am(t,6.14,12,7,3.4);v.blockT=t-6.05;v.blockA=1-S1(t,6.7,.3)}else if(t>7.7&&t<9.6){v.pose='raise';v.k=ez(S1(t,7.7,.4))*(1-ez(S1(t,9.1,.45)))}return v},
 scribe(c,t,T){const H=main(t),w=.15+.85*ez(S1(t,1.4,3));pages(c,t,false);pupitre(c,w);
  /* l'encre de la nuit : les deux lignes, puis la tache là où la plume s'est arrêtée */
  c.lineCap=c.lineJoin='round';c.strokeStyle='rgba(8,16,40,.9)';c.lineWidth=.85;for(const [a,b,y] of [[0,1.2,331],[1.55,2.9,336]]){let on=false;c.beginPath();for(let q=a;q<=Math.min(b,t);q+=.012){const x=ecrit(q)-6,yy=y-PENTE*(x-576)+trait(q);(q>.28&&q<.36||q>.7&&q<.78||q>1.9&&q<1.98||q>2.35&&q<2.42)?(on=false):on?c.lineTo(x,yy):(c.moveTo(x,yy),on=true)}c.stroke()}
  if(t>2.95){const r=9*ez(S1(t,2.95,1.3));c.fillStyle='rgba(8,16,40,.92)';c.beginPath();c.ellipse(603,327,r*1.4,r*.65,-.35,0,TAU);c.fill()}
  c.save();c.translate(0,440);c.transform(1,0,-PCH(t),1,0,0);c.translate(0,-440);const Hs=[H[0]+PCH(t)*(H[1]-440),H[1]];
  scribe(c,T,{hand:Hs,qa:QA(t),slump:SL(t),tete:TE(t),warm:w,vein:1,eye:oeil(t-E3T.oeil),quill:true});c.restore();if(t>5.4)breath(c,T,true);
  /* la neige du capuchon tombe quand le corps suit */
  ENT1.paquets(c,690,168,t-5.16,70,840);ENT1.paquets(c,752,160,t-5.24,60,841);ENT1.paquets(c,765,238,t-5.3,50,845);G4.bris(c,640,300,t-5.0,12,80,842,.5);
  /* gouttes d'encre de la plume levée */
  for(let j=0;j<5;j++){const t0=5.05+j*.17,d=t-t0;if(d<0||d>.6)continue;const p=main(t0),y=p[1]+8+520*d*d;if(y>438)continue;c.fillStyle='#071126';c.beginPath();c.ellipse(p[0]-10,y,1.8,3.4,0,0,TAU);c.fill()}},
 /* la plume fend l'air : un trait d'encre file, gèle devant le Veilleur et tombe en éclats */
 devant(c,t,T){pages(c,t,true);const d=t-6.03;if(d>0&&d<.62){const s=S1(d,0,.17),q=S1(d,0,.3);const A=[600,250],M=[470,238],Z=[344,392],P=[];for(let i=0;i<=30;i++){const u=lp(Math.max(0,q-.62),s,i/30),v=1-u;P.push([v*v*A[0]+2*v*u*M[0]+u*u*Z[0],v*v*A[1]+2*v*u*M[1]+u*u*Z[1]])}const g=S1(d,.18,.16),a=1-S1(d,.4,.2);c.save();c.globalAlpha*=a;ruban(c,P,u=>1+11*Math.pow(Math.sin(Math.PI*Math.min(1,.08+u*.95)),1.3),RUB.encre);if(g>0){c.globalAlpha*=g;rim(c,P,'rgba(214,242,250,.95)',2.4)}c.restore()}
  splash(c,344,404,t-6.2,30,330,843);const e=t-6.2;if(e>0&&e<1.3)chips(c,350,398,e,{n:18,v:290,s:12,seed:844,a0:-2.9,da:2.6,life:1.2,g:700})}};
return O})();
