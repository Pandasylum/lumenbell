/* ---------- NS3 : phase III. L'encre sans contour blanc, et douze contres qui ont chacun leur matière et leur choc ---------- */
const NS3=(()=>{const N=FEU4,sin=Math.sin,cos=Math.cos,PI=Math.PI,ENC=['#0c2246','#07152e','#030a1a','#1d4470'],AIR=1e4,HZ=N.HZ;
const bez=(A,M,B)=>u=>{const v=1-u;return[v*v*A[0]+2*v*u*M[0]+u*u*B[0],v*v*A[1]+2*v*u*M[1]+u*u*B[1]]};
/* ---- l'encre : elle boit le sol par ses bords (deux auréoles qui bavent), le cœur est noir, un reflet mouillé court dedans, le givre n'en prend que des bouts */
function bande(c,L,w,a){if(L.length<2||a<=0)return;const n=L.length-1,g=c.globalAlpha,D3=L.map((p,i)=>{const q=L[Math.min(n,i+1)],o=L[Math.max(0,i-1)],dx=q[0]-o[0],dy=(q[1]-o[1])*2.4,l=Math.hypot(dx,dy)||1;return[-dy/l,dx/l*.42,w(i/n)]});c.save();
  for(const [k,b,al,col] of [[2.05,.6,.3,'#2b6f9f'],[1.45,.34,.72,'#0b2450'],[1.08,.16,1,'#030a1a']]){const A=[],B=[];for(let i=0;i<=n;i++){const d=D3[i],p=L[i],z=d[2]*(k+b*(HZ(i,k*9|0)-.35)),y=d[2]*(k+b*(HZ(i,3+k*9|0)-.35));A.push([p[0]+d[0]*z,p[1]+d[1]*z]);B.push([p[0]-d[0]*y,p[1]-d[1]*y])}c.globalAlpha=g*a*al;K4.lisse(c,A.concat(B.reverse()),1);c.fillStyle=col;c.fill()}
  c.globalAlpha=g*a;if(n>4)for(const [o,k0,k1,col] of [[-.42,.05,.5,'#6fb9d3'],[-.3,.56,.93,'#3f88b2'],[.3,.2,.75,'#122f5a']]){const f=j=>v=>{const x=v*n,i=Math.min(n-1,x|0),q=x-i;return lp(L[i][j]+D3[i][j]*D3[i][2]*o,L[i+1][j]+D3[i+1][j]*D3[i+1][2]*o,q)};FXC.ruban(c,f(0),f(1),k0,k1,w(.5)*.07,0,[[5,col,1]])}
  c.fillStyle='#8fcfe0';c.beginPath();for(let i=1;i<n;i++){if(HZ(i,4)<.52)continue;const p=L[i],d=D3[i],x=p[0]-d[0]*d[2],y=p[1]-Math.abs(d[1]*d[2]),h=4+7*HZ(i,8);c.moveTo(x-2.6,y+1);c.lineTo(x+3*(HZ(i,2)-.5),y-h);c.lineTo(x+2.6,y+1)}c.fill();c.restore()}
function nappe(c,p,a,big){if(p<=0||a<=0)return;const e=ez(p),k=big?1.22:1,rx=(20+134*e)*k,ry=(5+25*e)*k,x=VX+4,y=HY+6,g=c.globalAlpha,t=TTG;c.save();
  for(const [z,d,s,al,col] of [[1.15,.17,0,.3,'#2b6f9f'],[1.05,.13,1,.55,'#081a3a'],[.97,.08,2,1,'#030a1a']]){const P=[];for(let i=0;i<30;i++){const an=i/30*TAU,q=z+d*(HZ(i,s)-.4)+.02*sin(t*2.6+i*1.7);P.push([x+cos(an)*rx*q,y+sin(an)*ry*q])}c.globalAlpha=g*a*al*(s>1?.9:1);K4.lisse(c,P,1);/* le sol la boit : pleine au cœur, elle se perd vers le bord */c.save();c.clip();c.translate(x,y);c.scale(1,ry/rx);const R=rx*(z+d*.6),G=c.createRadialGradient(0,0,R*.1,0,0,R),K=col.match(/\w\w/g).map(v=>parseInt(v,16)).join();for(const [u,v] of [[0,1],[.55,.94],[.78,.6],[.92,.2],[1,0]])G.addColorStop(u,'rgba('+K+','+v+')');c.fillStyle=G;c.fillRect(-R,-R,2*R,2*R);c.restore()}
  c.globalAlpha=g*a;for(const [r0,a0,z,col] of [[.84,.3,7,'#17406e'],[.62,2.2,6,'#2b6f9f'],[.4,4.2,5,'#17406e'],[.72,4.6,3,'#0f2c56']])FXC.virgule(c,x,y,rx*r0,ry*r0,a0+t*.7,a0+t*.7+2.3,z*e,col);
  for(let i=0;i<20;i++){const an=i*2.4+t*.3,q=Math.sqrt((i+.5)/20)*.84,h=.5+.5*sin(t*2.2+i*1.9);glyph(c,x+cos(an)*rx*q,y+sin(an)*ry*q-3*h,4.6,0,h>.5?'#cfeef0':'#79b6cf',i,.45)}
  /* des plumes d'encre se dressent sur le bord */
  for(let i=0;i<11;i++){const an=i/11*TAU+.2,q=(t*.8+i*.37)%1,h=(8+14*HZ(i,5))*sin(PI*q)*e,X=x+cos(an)*rx*.8,Y=y+sin(an)*ry*.8;if(h<2)continue;c.fillStyle='#050f26';c.beginPath();c.moveTo(X-6,Y+1);c.quadraticCurveTo(X-3,Y-h*.4,X+5*cos(an+t),Y-h);c.quadraticCurveTo(X+3,Y-h*.35,X+6,Y+1);c.fill()}
  c.fillStyle='#8fcfe0';c.beginPath();for(let i=0;i<30;i++){const an=i/30*TAU;if(sin(an)>.1||HZ(i,6)<.55)continue;const X=x+cos(an)*rx*1.0,Y=y+sin(an)*ry*1.0+1,h=4+8*HZ(i,9);c.moveTo(X-3,Y);c.lineTo(X+cos(an)*3,Y-h);c.lineTo(X+3,Y)}c.fill();c.restore()}
/* la plume : un filet de lumière froide sur un seul bord, comme le reste du décor */
function plume(c,x,y,a,al,o){const K=BOSS_T.quill,k=c.globalAlpha,V=VANE.map(([u,v])=>[u*K.vane[1],v*K.vane[2]]);quill(c,x,y,a,al,o);c.save();c.translate(x,y);c.rotate(a);c.globalAlpha=k*al*.75;const s=cos(a)>=0?-1:1,H=V.filter(p=>p[1]*s>0).sort((p,q)=>p[0]-q[0]);c.translate(K.vane[0],0);if(H.length>1)rim(c,H.slice(0,Math.ceil(H.length*.7)),'#6fb4cf',1.7);c.restore()}
/* l'encre qui éclate : une masse noire qui s'ouvre et retombe en gouttes */
function eclabousse(c,x,y,d,n,v,seed){if(d<0||d>.9)return;const M=LB.matiere;/* en l'air, rien ne la porte : elle crève de tous côtés */if(y<HY-30){M.creve(c,'encre',x,y,d,v*.27,seed%80,.8);return}M.jaillit(c,'encre',x,y,d,v*.34,v*.32,seed%80,.9);M.jaillit(c,'encre',x,y,d,v*.16,v*.5,seed%80+7,.75)}
/* ---- ce que le choc arrache : feuillets qui brûlent, lettres d'or, givre */
function feuillets(c,p,e,n,v,s,dir,ouv){if(e<=0||e>1.15)return;for(let i=0;i<n;i++){const h=HZ(i,s),h2=HZ(i,s+3),a=dir+(h-.5)*ouv,V=v*(.35+.8*h2),x=p[0]+cos(a)*V*e*(1.25-.35*e),y=p[1]+sin(a)*V*e*(1.25-.35*e)+190*e*e*(.6+h),k=(1-cl((e-.55-.3*h)/.35));if(k<=.03)continue;const b=e*1.5>h*.8;leaf(c,x,y,a+e*7*(h2-.3)+i,(1+.7*h2)*k,b?(i%3?AMB.b:AMB.d):PAPER[i%4],!b);if(b&&i%2)flame(c,x,y+3,26*k,7,TTG,i,1)}}
function lettres(c,p,e,n,v,s){if(e<=0||e>1)return;for(let i=0;i<n;i++){const h=HZ(i,s),a=i*2.4+h,V=v*(.35+.8*HZ(i,s+3)),q=1-Math.pow(1-e,2),x=p[0]+cos(a)*V*q,y=p[1]+sin(a)*V*q*.8-34*e*e,k=1-e;glyph(c,x,y,10.5*(.5+.5*k)*(.7+.6*h),a+e*3,e<.35?'#fffbea':e<.65?AMB.l:AMB.b,i);}}
/* ---- le choc de chaque contre */
const CH={1:{R:92,dir:-1.2,ouv:2.6,g:0,f:10},2:{R:96,dir:.1,ouv:2.6,g:6,f:16},4:{R:118,dir:-PI/2,ouv:2.5,g:18,l:8},5:{R:96,g:10,t:'OR'},6:{R:124,dir:.9,ouv:4.2,g:20},7:{R:116,dir:.15,ouv:2.7,g:12,f:14},8:{R:122,g:14,f:8,t:'OR'},9:{R:88,dir:PI,ouv:2.6,g:22},10:{R:140,g:12,f:30},11:{R:126,g:18,t:'OR'},12:{R:112,dir:-PI/2,ouv:3,g:20}};
function choc(c,d,p,k,seed){if(d<0||d>1.25)return;let o=CH[seed];if(seed===3)o=k>1.12?{R:104,l:26,t:'OR'}:{R:0};const x=p[0],y=p[1],ouv=o.ouv||TAU,dir=o.dir||0;
  if(seed===3&&k<=1.12){N.deflag(c,x,y,d,{R:117,dir:.62,ouv:.95,seed:4,vie:.5});N.braises(c,x,y,d,{n:30,R:180,seed:33,vie:1});feuillets(c,p,d,14,260,13,0,TAU);N.bouffee(c,x,y,d-.36,{n:8,d:60,r:16,monte:70,vie:.85,seed:3,tons:N.FUM,al:.7});return}
  if(o.g)N.debris(c,x,y,d,{r0:26,n:o.g,v:400,s:.52,dir:ouv<5?dir:null,ouv:ouv<5?ouv+.5:TAU,vie:1.05,seed:100+seed,sol:AIR});
  N.deflag(c,x,y,d,{R:o.R,dir,ouv,n:ouv<5?10:13,seed:seed+20,vie:.62,monte:70,tons:o.t?N.OR:N.FEU});
  if(o.f)feuillets(c,p,d,o.f,300,seed,dir,ouv+.6);if(o.l)lettres(c,p,d,o.l,230,seed);
  N.braises(c,x,y,d,{n:28,R:o.R*1.6,dir,ouv,seed:60+seed,vie:1});N.bouffee(c,x,y,d-.36,{n:8,d:o.R*.6,r:16,monte:80,vie:.9,seed,tons:o.g>8?N.VAP:N.FUM,al:.65})}
/* 1 · la mèche : l'encre s'enflamme, un front de feu remonte le trait, puis sa manche */
const front=(c,F,k0,k1,w,T,al)=>{N.flux(c,v=>along(F,v).p,v=>w*(.35+.65*cl((v-k0)/Math.max(.01,k1-k0))),k0,k1,T,{v:4,n:14,dents:1.1,vol:8,monte:26,al})};
function meche(c,u,e,T){if(e<0){const h=ez(u);bande(c,FUSE,()=>4,.9*(1-u*.3));const F=[];for(let i=1;i<9;i++){const v=h-i*.075;if(v<0)break;const q=along(FUSE,v).p;F.push([q[0],q[1]+4,(50-i*4)*(.7+.5*HZ(i,2))])}N.accroche(c,F,T,1,1);front(c,FUSE,Math.max(0,h-.34),h,15,T,1);
    const p=along(FUSE,h).p,q=along(FUSE,Math.max(0,h-.03)).p,l=Math.hypot(p[0]-q[0],p[1]-q[1])||1;N.masse(c,p[0],p[1]-6,17*S01(u,0,.12),T*2,{fx:-(p[0]-q[0])/l*.8,fy:-.9});return}
  const k=S01(e,0,.32),f=1-S01(e,.42,.45);if(f>0){const F=[];for(let i=0;i<8;i++){const q=along(FUSE2,(i+.3)/8*k).p;F.push([q[0],q[1]+5,24+22*HZ(i,4)])}front(c,FUSE2,Math.max(0,S01(e,.12,.5)),k,10,T,f);N.accroche(c,F,T,f,2)}choc(c,e,[598,322],1,1)}
/* 2 · l'oiseau : il traîne un sillage de feu ; au choc ses ailes s'ouvrent en deux nappes de flammes */
function oiseau(c,u,e,T){const A=[VX+70,HY-150],B=[672,268],at=q=>[lp(A[0],B[0],q*q*.6+q*.4),lp(A[1],B[1],q)-sin(PI*q)*62];if(e<0){const f=ez(S01(u,.12,.38)),k=ez(S01(u,.45,.55)),p=at(k),y=p[1]-10*S01(u,0,.4),s=.5+.6*ez(S01(u,0,.3))+.5*k;
    if(k>.02){for(const o of [-1,1])N.flux(c,v=>{const q=at(v);return[q[0]-20,q[1]+o*24*s*(1-(k-v))+8*sin(v*20-T*9+o)]},v=>9*s*cl((v-k+.4)/.4)+1,Math.max(0,k-.4),k,T+o,{v:4,n:11,dents:.3,vol:5});for(let i=1;i<9;i++){const q=at(Math.max(0,k-i*.05));glyph(c,q[0]+sin(i*3)*26,q[1]+cos(i*5)*24+i*2,6,i,i%2?AMB.l:AMB.b,i)}}
    bird(c,p[0],y,s,f,T,(1-f)*u*2+(k>0?lp(-.5,.55,k):0),1);if(f>.6)N.accroche(c,[[p[0]-26*s,y+8,26],[p[0]-6*s,y-6,22]],T,f,3);return}
  if(e<.52){const k1=ez(e/.17),L=[];for(const o of [-1,1])for(let i=0;i<4;i++){const a=.28+.34*i,l=[196,176,140,98][i];L.push([v=>[B[0]+o*l*sin(a+.5*v)*v,B[1]+14-l*cos(a+.75*v)*v*1.05-26*e*v],v=>(17-2*i)*Math.pow(sin(PI*Math.min(1,.16+.84*v)),.8)*(1-e*.9),S01(e,.12,.38),k1,i*.21+o])}N.fondu(c,L,T,{v:3.2,n:9,dents:1.1,roule:.24})}
  choc(c,e,B,1,2)}
/* 3 · la rature : deux coups de pinceau de feu biffent le Scribe, le second croise le premier */
const PIN=[[[556,160],[740,190],[872,404]],[[866,150],[700,240],[570,396]]].map(a=>bez(...a));
function coup(c,X,k,e,T,s){if(k<=0)return;const f=S01(e,.12,.42),w=v=>25*Math.pow(sin(PI*(.07+.86*v)),.55)*(1+.16*sin(v*17+s))*(1-.6*f);if(f<1){/* le trait de feu éclaire la glace dessous */for(const v of [.22,.52,.82])if(v<k&&v>f*.9){const p=X(v);LB.matiere.eclaire(c,p[0],p[1],105,.42*(1-f)*Math.min(1,(k-v)*6))}N.flux(c,X,w,f*.9,k,T+s,{v:3.2,n:17,dents:1.1,vol:9,monte:26,roule:.24});for(let i=0;i<3;i++){const o=(i-1)*13;N.flux(c,v=>{const p=X(v);return[p[0]+o,p[1]-o*.8+3*sin(v*14+i)]},v=>2.2+1.4*sin(v*8+i),Math.max(f,k*.3*i*.4),k*(1-.05*i),T+i,{v:3,n:8,vol:0,dents:.6,couches:3})}}
  if(k<1){const p=X(k),q=X(Math.max(0,k-.04)),l=Math.hypot(p[0]-q[0],p[1]-q[1])||1;N.masse(c,p[0],p[1],25,T*2.6,{fx:-(p[0]-q[0])/l,fy:-(p[1]-q[1])/l,n:15})}}
function rature(c,u,e,T,wo){if(e<0&&u<.3){const k=ez(u/.3),X=v=>[lp(wo.lx,556,v),lp(wo.ly,160,v)-46*sin(PI*v)];N.flux(c,X,v=>1.5+8*v,Math.max(0,k-.5),k,T,{v:4,n:9,vol:4})}
  coup(c,PIN[0],ez(S01(u,.26,.34)),e,T,0);coup(c,PIN[1],ez(S01(u,.64,.36)),e,T,3);choc(c,e,[716,276],1.1,3)}
/* rage du Scribe · les copies s'allument l'une après l'autre ; leurs lettres d'or repartent en un seul courant dans la plume */
function delie(c,u,e,T,wo,P,t){const al=1-S01(e,.1,.3);if(al>0){const Q=[];for(let j=0;j<9;j++)Q.push(copieP(j,t));
    if(e<0){const k=S01(u,.02,.4),arc=[[wo.lx,wo.ly]].concat(Q);if(k<1)N.flux(c,v=>along(arc,v).p,v=>5+3*sin(v*20),Math.max(0,k-.3),k,T,{tons:N.OR,v:4,n:13,vol:6});
      Q.forEach((q,j)=>{const a=S01(u,.05+j*.04,.08)*(1-S01(u,.62,.25));N.accroche(c,[[q[0]-9,q[1]+16,24],[q[0]+9,q[1]+18,30]],T,a,j)})}
    /* trois courants, fondus près de la plume */
    const L=[];[1,4,7].forEach((j,i)=>{const A=Q[j],X=bez(A,[lp(A[0],P[0],.5)+30,Math.min(A[1],P[1])-60+i*34],P),k1=S01(u,.28+i*.05,.45),k0=e<0?S01(u,.62,.55):S01(e,-.2,.45);if(k1>.02)L.push([v=>{const p=X(v);return[p[0]+7*(1-v)*sin(v*12-T*9+i),p[1]+7*(1-v)*cos(v*10-T*8+i)]},v=>4+10*v,Math.min(k0,.92),k1,i*.4])});
    c.save();c.globalAlpha*=al;N.fondu(c,L,T,{tons:N.OR,n:11,v:4,dents:.6});
    for(let j=0;j<9;j++)for(let i=0;i<4;i++){const q=S01(u,.2+j*.045+i*.03,.36);if(q<=0||q>=1||e>=0)continue;const v=q*q*(1.5-.5*q),A=[Q[j][0]-14+(i%2)*28,Q[j][1]-18+((i/2)|0)*28],p=bez(A,[lp(A[0],P[0],.5)+30,Math.min(A[1],P[1])-50+j*8],P)(v);glyph(c,p[0],p[1],11*(1-.35*v),i+q*5,i%3?AMB.l:'#fffbea',i+j)}
    c.restore();if(e<0&&u>.55)N.masse(c,P[0],P[1],26*S01(u,.55,.45),T*2,{tons:N.OR,n:15})}choc(c,e,P,1.15,3)}
/* 4 · la colonne : un puits de feu jaillit de la brèche, monte en tournant et lui passe au travers */
function colonne(c,u,e,T,bx,by,P){const k=e<0?ez(S01(u,.15,.85)):1,k0=S01(e,.08,.4)*.96,g=S01(u,0,.3);if(k0<.95){N.fonte(c,bx,by+2,(u<1?u:1)*.9,120,6);const L=[];for(const [o,r,w] of [[0,0,27],[2.1,26,17],[4.2,26,17],[3.1,44,10]])L.push([v=>[lp(bx,P[0],v)+cos(v*8-T*9+o)*r*(1-.45*v)+7*sin(v*6-T*7),lp(by,P[1],v)],v=>w*(1.25-.5*v)*(1+.12*sin(v*13-T*15+o)),k0,k,o*.13]);
      N.fondu(c,L,T,{v:4.2,n:13,dents:1.3});for(let i=0;i<14;i++){const q=(i/14+T*1.5)%1;if(q>k||q<k0)continue;glyph(c,lp(bx,P[0],q)+cos(q*14+i*2.4-T*3)*(66-16*q),lp(by,P[1],q),8.5,sin(i+T*3)*.5,i%2?'#fffbea':AMB.l,i)}
      const F=[];for(let i=0;i<9;i++)F.push([bx-66+i*16.5,by+5+((i*5)%3)*3,(30+((i*7)%4)*13)*(1-k0)]);N.accroche(c,F,T,g,4);N.braises(c,bx,by-20,(T*1.4)%.7,{n:12,R:150,dir:-PI/2,ouv:1.4,seed:5+((T*1.4/.7)|0)%9,vie:.7})}
  choc(c,e,P,1,4)}
/* 5 · la couture : un fil de métal fondu recoud le flanc ouvert. Le flanc se referme derrière l'aiguille (serre), les points sont pris dans la peau (points, dessinés avec le corps, 44-p3-boss.js) : le fil entre par un trou, passe sur la fente, ressort de l'autre côté ;
   entre deux points il court sous la peau. La fente refermée est celle de tout le jeu (LB.fx.fente). q : {k part cousue, e depuis le choc, al} */
const COU={n:9,sous:.38,ov:7};   /* points ; part de chaque point passée sous la peau ; du bord de la fente au trou */
const cousu=(u,e)=>u<=.22||e>1.05?null:{k:e<0?S01(u,.22,.72):1,e,al:1-S01(e,.55,.5)};
const serre=(q,v)=>1-.94*S01(q.k*1.12-v,0,.14);
const pique=i=>(i+.7)/(COU.n+.6);
function points(c,up,dn,q){const m=up.length-1,at=(L,v)=>{const x=cl(v)*m,i=Math.min(m-1,x|0);return[lp(L[i][0],L[i+1][0],x-i),lp(L[i][1],L[i+1][1],x-i)]},K=K4.T,g0=c.globalAlpha,fr=q.e<0?0:S01(q.e,.15,.75),bout=(i,h)=>{const v=pique(i),p=at(h?up:dn,v+(h?.016:-.016)),o=COU.ov+3*HZ(i,h?5:6);return[p[0],p[1]+(h?-o:o)]};c.save();c.globalAlpha=g0*q.al;
  /* la fente refermée, encore chaude au fond */
  {const P=[],N_=36;for(let j=1;j<N_;j++){const v=j/N_;if(v>q.k*1.12-.1)break;const a=at(up,v),b=at(dn,v);P.push([a[0]+3*(HZ(j,62)-.5),(a[1]+b[1])/2+5.5*(HZ(j,61)-.5),j])}if(P.length>1)LB.fx.fente(c,P,(i,w)=>1.9*Math.min(1,w*7+.15,(1-w)*6+.12),[K('encre',.02),mixC('#b5441a','#2a1a24',fr),mixC('#ffb45a','#8fb4c4',fr)],7,1)}
  const x=q.k*COU.n,h0=c.globalAlpha;
  for(let i=0;i<COU.n;i++){const f=cl((x-i)/(1-COU.sous));if(f<=0)break;const B=bout(i,0),A=bout(i,1),M=[(A[0]+B[0])/2+4+3*HZ(i,8),(A[1]+B[1])/2],X=v=>{const w=1-v;return[w*w*B[0]+2*w*v*M[0]+v*v*A[0],w*w*B[1]+2*w*v*M[1]+v*v*A[1]]},L=[];for(let j=0;j<=8;j++)L.push(X(f*j/8));
    /* blanc près de l'aiguille, puis orange sombre ; froid, il ne reste que du fer */
    const a=q.e<0?cl(1-(x-i-1)/3.2):0,C=(h,t,r)=>fr>0?mixC(t,r,fr):mixC(t,h,a);
    const tr=(col,l,dx,dy)=>{c.strokeStyle=col;c.lineWidth=l;c.lineCap='butt';c.lineJoin='round';c.beginPath();L.forEach((p,j)=>j?c.lineTo(p[0]+dx,p[1]+dy):c.moveTo(p[0]+dx,p[1]+dy));c.stroke()};
    /* la peau se creuse autour des trous */for(const p of f>=1?[B,A]:[B]){c.fillStyle=K('encre',.02);c.beginPath();c.ellipse(p[0],p[1],3.2,2.5,0,0,TAU);c.fill()}
    c.globalAlpha=h0*.5;tr(K('encre',.02),4.4,1.8,1.4);c.globalAlpha=h0;tr(C('#d4581c','#8f2f14','#1a2a44'),4.8,0,0);tr(C('#ffc25a','#e8752a','#5c748a'),3.3,-.3,0);tr(C('#fff8dc','#ffc27a','#b9d0d8'),1.3,-.9,0);
    /* le fil est tors */for(let j=1;j<8*f;j+=1.6){const p=X(j/8);c.strokeStyle=C('#e07a24','#9c3a16','#24364e');c.lineWidth=.9;c.beginPath();c.moveTo(p[0]-1.8,p[1]+1.2);c.lineTo(p[0]+1.8,p[1]-1.2);c.stroke()}
    /* le bord du trou repasse sur le fil : il entre dessous */for(const [p,s] of f>=1?[[B,1],[A,-1]]:[[B,1]]){c.fillStyle=K('encre',.02);c.beginPath();c.ellipse(p[0],p[1]+s*1.3,2.8,1.4,0,0,TAU);c.fill();c.strokeStyle=K('os',.86,.9);c.lineWidth=1;c.beginPath();c.ellipse(p[0],p[1]+s*.8,3.8,2.7,0,s>0?.35:PI+.35,s>0?PI-.35:TAU-.35);c.stroke()}}
  /* où en est l'aiguille, pour la main qui tire le fil */
  if(q.k<1){const i=Math.min(COU.n-1,x|0),f=(x-i)/(1-COU.sous),B=bout(i,0),A=bout(i,1);if(f<1)q.tip=[lp(B[0],A[0],f),lp(B[1],A[1],f),Math.atan2(A[1]-B[1],A[0]-B[0]),1];else{const N1=i<COU.n-1?bout(i+1,0):A,z=(f-1)*(1-COU.sous)/COU.sous;q.tip=[lp(A[0],N1[0],z),lp(A[1],N1[1],z),0,0,A]}}
  c.restore()}
function couture(c,u,e,T,S,wo){const q=S.cou,W=(x,y)=>sPt(S,T,x/SL,(y-spine(x/SL,T))/hw(x/SL));
  if(e<0&&u<.24){const p0=sPt(S,T,.4,.42),z=ez(u/.22),X=v=>[lp(wo.lx,p0[0],v),lp(wo.ly,p0[1],v)-sin(v*PI)*50];N.flux(c,X,v=>1.2+4*v,Math.max(0,z-.45),z,T,{v:4,n:9,vol:5})}
  if(q&&q.tip&&e<0){const [x,y,a,vu,sort]=q.tip,h=W(x,y),b=vu?h:W(sort[0],sort[1]);gold(c,[[wo.lx,wo.ly],[lp(wo.lx,b[0],.5),lp(wo.ly,b[1],.5)+26],b],1.5,.7);
    if(vu){const an=a+S.a;c.save();c.translate(h[0],h[1]);c.rotate(an);quad(c,[[-14,-2.6],[17,0],[-14,2.6]],AMB.b);quad(c,[[-14,-.6],[17,0],[-14,2]],'#fffbea');c.restore();N.masse(c,h[0]-cos(an)*9,h[1]-sin(an)*9,5,T*3,{fx:-cos(an),fy:-sin(an)});N.braises(c,h[0],h[1],(T*3)%.35,{n:7,R:50,seed:2+((T*3/.35)|0)%7,vie:.35,g:200})}
    else/* sous la peau, on ne voit que sa lueur qui avance */LUX.lueur(c,h[0],h[1],20,.6,'255,168,82')}
  choc(c,e,sPt(S,T,.55,0),1,5)}
/* 6 · la comète : la larme rendue, une boule de feu qui tombe sur son œil avec toute sa traîne */
function comete(c,u,e,T,wo,P){if(e<0){const A=[wo.lx,wo.ly-24],g=S01(u,0,.3),k=ez(S01(u,.32,.68)),X=bez(A,[(A[0]+P[0])/2-60,Math.min(A[1],P[1])-120],P);
    if(k<=0){for(let i=0;i<6;i++){const q=(g*1.3+i/6)%1,a=i*1.05+g*6,r=58*(1-q);N.meche(c,A[0]+cos(a)*r,A[1]+sin(a)*r,7*(1-q*.4)*g,a+2.1,i%2?'#ff9a35':'#ffe08a')}N.masse(c,A[0],A[1],6+13*g,T*2,{fy:-.8});return}
    const p=X(k),q=X(Math.max(0,k-.03)),l=Math.hypot(p[0]-q[0],p[1]-q[1])||1,fx=(p[0]-q[0])/l,fy=(p[1]-q[1])/l,b=Math.max(0,k-.62);for(let i=1;i<9;i++){const v=k-i*.075;if(v<0)break;const z=X(v);N.volute(c,z[0]+8*sin(i*3),z[1]-3*i,8+2.4*i,i*2,.55*(1-i/9),N.FUM)}
    const L=[];for(const [o,w,r] of [[0,25,0],[1,12,17],[2,12,-17]])L.push([v=>{const z=X(v),d=(k-v)/.62;return[z[0]+(-fy)*r*(.4+1.5*d)+5*sin(v*22-T*12+o),z[1]+fx*r*(.4+1.5*d)]},v=>w*Math.pow(cl((v-b)/Math.max(.01,k-b)),1.1)+1,b,k,o*.3]);N.fondu(c,L,T,{v:4.4,n:12,dents:.2});
    N.masse(c,p[0],p[1],22+10*k,T*2.6,{fx:-fx,fy:-fy,n:17,rot:T*5});for(let i=0;i<12;i++){const v=k-.05-i*.05;if(v<0)break;const z=X(v),s=1-i/12;N.meche(c,z[0]+sin(i*7)*(22+i*2),z[1]+cos(i*4)*20+i*2.4,6*s,Math.atan2(fy,fx),i%3?'#ff9a35':'#fff3cf')}return}
  choc(c,e,P,1.05,6)}
/* 7 · le livre animé : la lanterne de papier crache un jet de feu dans son faisceau */
function jet(c,A,P,u,e,T){const k=e<0?ez(S01(u,.66,.34)):1,a=e<0?1:1-S01(e,.1,.3),k0=S01(e,.04,.34)*.95,dx=P[0]-A[0],dy=P[1]-A[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;N.faisceau(c,A,P,5,40,k,a*.8,T);if(k<=.03||k0>.9)return;const L=[];for(const [o,r,w] of [[0,0,21],[2.2,12,11],[4.4,-12,11]])L.push([v=>{const s=r*v+9*v*sin(v*11-T*13+o);return[A[0]+dx*v+nx*s,A[1]+dy*v+ny*s]},v=>w*(.25+.85*v),k0,k,o*.2]);N.fondu(c,L,T,{v:5,n:13,dents:1.2})}
/* 8 · de page en page : la lame de lumière ricoche, chaque page touchée prend feu, puis toutes tirent ensemble */
function pages(c,u,e,T,P,wo){const al=1-S01(e,.3,.45),pop=S01(u,0,.3);if(al>0){const n=RIC.length,k=e<0?S01(u,.25,.5):1,seq=[[wo.lx,wo.ly]].concat(RIC);c.save();c.globalAlpha*=al;
    for(let i=0;i<n;i++){const q=cl(k*n-i);if(q>0)N.faisceau(c,seq[i],seq[i+1],3,9,q,e<0?1-.55*S01(k*n-i,1.4,2.5):.4*(1-S01(e,0,.15)),T+i)}
    if(u>.76||e>=0)RIC.forEach((q,i)=>N.faisceau(c,q,P,6,21,e<0?ez(S01(u,.78,.22)):1,1-S01(e,.02,.22),T+i));
    RIC.forEach((q,i)=>{const s=ez(S01(pop,i*.1,.5)),d=k*n-i-1,lit=d>-.1,h=lit?Math.exp(-Math.max(0,d)*3)*(1-S01(u,.72,.1)):0,an=Math.atan2(P[1]-q[1],P[0]-q[0])*.3+sin(T+i)*.08+.3*h*(i%2?1:-1),br=e>0?S01(e,.02,.3):0;if(s<=0)return;c.save();c.translate(q[0]+9*h*(i%2?1:-1),q[1]-6*h);c.rotate(an);c.scale(s*(1+.12*h),s*(1-br));quad(c,[[-30,-42],[30,-38],[33,42],[-28,38]],lit?AMB.b:'#8cb7ca');quad(c,[[-30,-42],[-8,-40],[-5,40],[-28,38]],lit?AMB.l:'#b6d6e1');for(let j=0;j<7;j++){c.fillStyle=lit?'rgba(150,80,20,.5)':'rgba(19,39,67,.5)';c.fillRect(-18,-31+j*9.6,38-((j*5)%3)*7,2.1)}c.restore();
      if(lit){const f=Math.min(1,(d+.1)*2.4)*(1-br);N.accroche(c,[[q[0]-20,q[1]-30,28],[q[0]+4,q[1]-34,40],[q[0]+22,q[1]-28,26],[q[0]+30,q[1]+34,22]],T,f,i);if(h>.05)N.masse(c,q[0],q[1],25*h,T*3,{tons:N.OR})}});c.restore()}
  choc(c,e,P,1.1,8)}
/* 9 · l'hameçon : une corde de feu tressée, un croc de métal rouge ; il ferre, la corde claque et tire vers le Veilleur */
function hamecon(c,u,e,T,P,wo){const al=1-S01(e,.6,.35);if(al>0){const k=e<0?ez(S01(u,.12,.4)):1,A=[wo.lx,wo.ly],q=[lp(A[0],P[0],k),lp(A[1],P[1],k)-sin(PI*k)*110],ti=e<0?S01(u,.62,.3):1,vib=ti*(e<0?1:Math.exp(-e*5)),R=lp(-2.4,.35,k),s=.95+.5*k,E=[q[0]+34*s*sin(R),q[1]-34*s*cos(R)],X=v=>[lp(A[0],E[0],v),lp(A[1],E[1],v)+sin(v*PI)*70*(1-ti)*k+sin(v*26+T*44)*3.4*vib*sin(PI*v)];
    c.save();c.globalAlpha*=al;const L=[];for(const o of [0,PI])L.push([v=>{const p=X(v);return[p[0]+2*cos(v*34-T*10+o),p[1]+4.6*sin(v*34-T*10+o)]},v=>3.6+.9*sin(v*34-T*10+o),0,1,o*.2]);N.fondu(c,L,T,{v:3,n:26,dents:0,plein:1,roule:.12});
    if(ti>.1&&e<.3)for(let i=0;i<8;i++){const v=(i/8+T*2.4)%1,p=X(v);N.meche(c,p[0],p[1]-6*sin(i),5.5*ti,PI+.1*sin(i),i%2?'#ffe08a':'#ff9a35')}
    hook(c,q[0],q[1],s,R,1);N.accroche(c,[[q[0]-10*s,q[1]+4,26],[q[0]+4,q[1]-14*s,22]],T,S01(u,.3,.2),5);if(k<1&&k>0)N.masse(c,E[0],E[1],11,T*3,{fx:-.9,fy:-.3});c.restore()}
  choc(c,e,P,1.05,9)}
/* 11 · la constellation : les étoiles tracent une lanterne autour de lui ; ses vitres s'allument, elle se referme */
function constell(c,u,e,T,P,wo){const al=1-S01(e,.16,.2),A=[wo.lx,wo.ly-20];if(al>0){const f=ez(S01(u,.05,.4)),ln=S01(u,.42,.3),v=S01(u,.6,.2),sh=e<0?1-.2*ez(S01(u,.8,.2)):Math.max(.1,.8-e*4),q=i=>[P[0]+CST[i][0]*2.1*sh,P[1]+14+CST[i][1]*1.32*sh];c.save();c.globalAlpha*=al;
    if(v>0){const g=c.globalAlpha;for(const [a,z] of [[.34,1],[.3,.72],[.34,.42]]){c.globalAlpha=g*a*v*(.85+.15*sin(T*17+z*4))*(u>.8?1.4:1);const m=q(12),t=i=>{const p=q(i);return[lp(P[0],p[0],z),lp(P[1]+14,p[1],z)]};quad(c,[t(6),t(7),t(9),t(8)],z>.8?'#d9702c':z>.5?'#ffb14e':'#ffe9ae')}c.globalAlpha=g}
    if(ln>0)CSL.forEach(([a,b],i)=>{if(i>=13)return;const k=S01(ln,i*.042,.3);if(k>0){const s=q(a),t=q(b),X=w=>[lp(s[0],t[0],w),lp(s[1],t[1],w)];gold(c,[s,[X(k*.33)[0]+2*sin(T*9+i),X(k*.33)[1]+2*cos(T*8+i)],[X(k*.66)[0]-2*sin(T*7+i),X(k*.66)[1]+2*sin(T*9+i)],X(k)],2.6+1.8*v,1);if(k<1){const h=X(k);N.masse(c,h[0],h[1],8,T*3,{tons:N.OR,n:9})}else if(v>.3&&i%3===0)N.accroche(c,[[lp(s[0],t[0],.4),lp(s[1],t[1],.4)+2,20]],T,v,i)}});
    if(v>0)N.masse(c,P[0],P[1]+14,62*v*sh,T*1.6,{fy:-1.3,al:.9});
    CST.forEach((_,i)=>{if(i>=12)return;const s=q(i),k=ez(S01(f,i*.03,.7)),x=lp(A[0],s[0],k),y=lp(A[1],s[1],k)-sin(k*PI)*60;if(k>.02&&k<1)N.flux(c,w=>[lp(A[0],s[0],w),lp(A[1],s[1],w)-sin(w*PI)*60],w=>5*cl((w-k+.25)/.25)+.5,Math.max(0,k-.25),k,T+i,{tons:N.OR,n:6,vol:0,dents:0,couches:3});star8g(c,x,y,13+3*sin(T*5+i),i+T,k>0?1:0)});c.restore()}
  choc(c,e,P,1.1,11)}
return{bande,nappe,plume,eclabousse,choc,meche,oiseau,rature,delie,colonne,couture,cousu,serre,points,comete,jet,pages,hamecon,constell}})();
