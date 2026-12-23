/* ================= blessures de l'Ancien, v2 =================
   Intouchables : la cloche de tête, les trois cloches du corps, les deux cloches d'épaule et les barreaux (ils bâtissent la tour).
   Ce qui casse : les bras et les jambes. La tôle manque par un bord, on voit les pistons ; à la fin il s'appuie sur son harpon. */
const AB=(()=>{const lp=(a,b,k)=>a+(b-a)*k,H=(i,k)=>{const x=sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const n=()=>window.__AV?BLC.niv():0,u=()=>{const b=S.ble||[],k=b[1]!=null?1:0,t=b[k];return !window.__AV||t==null||S.mode==='ko'||S.cine?-1:gt-t};
const dech=(P,g,am,pas)=>{const R=[P[0]];for(let i=1;i<P.length;i++){const A=P[i-1],B=P[i],l=hyp(B[0]-A[0],B[1]-A[1])||1,m=max(1,Math.round(l/pas));for(let j=1;j<=m;j++){const v=j/m,k=j<m?(H(i*7+j,g)-.5)*am:0;R.push([lp(A[0],B[0],v)-(B[1]-A[1])/l*k,lp(A[1],B[1],v)+(B[0]-A[0])/l*k])}}return R};
const traj=(c,L)=>{c.beginPath();L.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]))},pol=(c,L,col)=>{traj(c,L);c.closePath();c.fillStyle=col;c.fill()};
/* mord(c, bord arraché, points de fermeture au dehors, dessous, tons) : enlève la tôle, peint ce qu'elle cachait, puis l'épaisseur retournée du métal */
function mord(c,B,F,dessous,T){c.save();c.globalCompositeOperation='destination-out';pol(c,[...B,...F],'#000');c.restore();
  c.save();c.globalCompositeOperation='destination-over';dessous(c);c.restore();
  c.save();c.globalCompositeOperation='source-atop';c.lineJoin='round';c.save();c.translate(1.6,3);traj(c,B);c.strokeStyle='rgba(8,3,12,.55)';c.lineWidth=9;c.stroke();c.restore();c.restore();
  c.lineJoin='round';traj(c,B);c.strokeStyle=ENCRE;c.lineWidth=5;c.stroke();c.strokeStyle=T[2];c.lineWidth=3.6;c.stroke();c.save();c.translate(-.7,-.8);c.strokeStyle=T[5];c.lineWidth=1.3;c.stroke();c.restore();
  /* languettes de tôle rabattues vers l'extérieur */
  for(let i=3;i<B.length-2;i+=5){const a=B[i-1],b=B[i+1],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],G=F[F.length>>1],d=hyp(G[0]-m[0],G[1]-m[1])||1,l=6+6*H(i,3),p=[m[0]+(G[0]-m[0])/d*l,m[1]+(G[1]-m[1])/d*l];pol(c,[[a[0]-1,a[1]],p,[b[0]+1,b[1]]],T[1]);pol(c,[[a[0]-1,a[1]],p,m],T[4])}}
const tuyau=(c,d,col,w)=>{tr(c,d,ENCRE,w+2);tr(c,d,col,w);c.save();c.translate(-w*.2,-w*.2);tr(c,d,'rgba(255,222,188,.45)',w*.28);c.restore()};
/* lueur volée au fond d'une plaie, bleue comme son cœur */
const fond=(c,x,y,r,a)=>{const g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,`rgba(150,240,255,${a})`);g.addColorStop(.5,`rgba(40,190,222,${a*.45})`);g.addColorStop(1,'rgba(20,120,160,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
/* peint à part puis passe derrière ce qui est déjà là */
const sous=(c,B,fn)=>{const m=c.getTransform(),k=hyp(m.a,m.b),e=D.mk(Math.ceil(B[2]*k),Math.ceil(B[3]*k)),x=e.getContext('2d');x.setTransform(k,0,0,k,-B[0]*k,-B[1]*k);x.lineCap=x.lineJoin='round';fn(x);c.save();c.globalCompositeOperation='destination-over';c.drawImage(e,B[0],B[1],e.width/k,e.height/k);c.restore();e.width=e.height=0};
Object.assign(PIECES,{
  /* haut du bras proche : la manche est ouverte du coude à l'épaule */
  hautB:[[-50,-40,100,130],(c,L)=>{manche(c,L,BR,62,1);const B=dech([[-30,12],[-17,4],[-8,14],[1,2],[10,16],[13,34],[8,52]],5,6,6);
    mord(c,B,[[8,74],[-40,74],[-40,12]],c=>{c.globalCompositeOperation='source-over';},BR);
    const g=c.globalCompositeOperation;c.globalCompositeOperation='destination-over';fond(c,-6,30,30,.5);c.globalCompositeOperation=g;c.save();traj(c,[...B,[8,74],[-40,74],[-40,12]]);c.closePath();c.clip();piston(c,-10,2,58,14,L);tuyau(c,'M-22 6C-34 22 -10 34 -22 58','#3a6f78',3.4);c.restore()}],
  /* avant-bras lointain dénudé */
  basLB:[[-60,-40,120,170],(c,L)=>{c.scale(.78,.78);ganteletB(c,L,BL)}],
  /* tibia proche : la cloche de la jambe a perdu son devant */
  tibiaNB:[[-60,-100,120,120],(c,L)=>{cloche(c,BN);const B=dech([[-46,-30],[-28,-38],[-20,-56],[-6,-48],[4,-58],[15,-44],[13,-28],[24,-18],[20,2]],8,7,6);
    c.save();c.globalCompositeOperation='destination-out';pol(c,[...B,[14,20],[-60,20],[-60,-30]],'#000');c.restore();
    c.save();c.globalCompositeOperation='source-atop';c.lineJoin='round';traj(c,B);for(const[col,w]of[[ENCRE,11],[BR[2],8],[BR[4],4.4],[BR[5],1.8]]){c.strokeStyle=col;c.lineWidth=w;c.stroke()}c.restore();
    /* dedans : la paroi du fond, les deux vérins, un tuyau crevé ; peints à l'endroit, puis glissés dessous */
    sous(c,[-60,-100,120,120],c=>{pol(c,[[-17,-66],[17,-66],[25,-30],[32,-6],[18,0],[-14,1],[-29,-5],[-24,-30]],'#0c0610');fond(c,-6,-30,40,.7);piston(c,-9,-62,-2,13,L);piston(c,8,-62,-2,13,L);tuyau(c,'M-20 -52C-32 -36 -12 -26 -25 -6','#3a6f78',3.6)});
    c.save();c.translate(0,-70);disque(c,17,BR,L);tr(c,'M-15 -6L-5 -2L-1 5L8 7L15 12',ENCRE,3);tr(c,'M-15 -7L-5 -3L-1 4L8 6L15 11',BR[5],1);c.restore()}],
  /* genou et cuisse du premier coup : la plaque pend */
  cuisseNB:[[-40,-20,80,100],(c,L)=>{piston(c,-8,-4,56,14,L);piston(c,9,-4,56,14,L);vol(c,'M-24 -8Q0 -16 24 -8L22 10L14 6L9 17L2 9L-4 20L-11 11L-21 16Z',BR,L,{ct:3.2});tr(c,'M22 10L14 6L9 17L2 9L-4 20L-11 11L-21 16',BR[5],1.2)}],
  /* ce qui part */
  eT1:[[-40,-34,80,68],(c,L)=>{vol(c,'M-28 -14Q-2 -26 27 -17L29 -3L22 1L25 9L15 8L9 16L-1 11L-8 18L-15 12L-25 13L-23 4Z',BR,L,{m:38,ct:3.2});joint(c,'M-26 -5Q0 -15 28 -8');for(const x of[-17,0,17])rivet(c,x,-13-3*(1-abs(x)/17),2.4,BR);coulure(c,-5,3,13,3,VG[2],.6)}],
  eT2:[[-40,-34,80,68],(c,L)=>{vol(c,'M-13 -24Q8 -22 17 -10Q22 4 17 19L10 14L6 21L0 10L-6 13L-7 3L-14 0L-9 -9Z',BR,L,{m:30,ct:3});rivet(c,2,-14,2.2,BR);rivet(c,12,-2,2.2,BR)}],
  eT3:[[-40,-34,80,68],(c,L)=>{vol(c,'M-18 -10Q0 -20 19 -12L20 0L12 2L9 11L1 5L-6 12L-10 4L-19 5Z',BL,L,{m:26,ct:3});rivet(c,-8,-9,2,BL);rivet(c,9,-10,2,BL)}],
  eGl:[[-40,-40,80,80],(c,L)=>{const p=new Path2D(GEAR);p.arc(0,0,9,0,TAU);c.save();c.translate(1.6,2.4);c.fillStyle=ENCRE;c.fill(p,'evenodd');c.restore();c.fillStyle=lg(c,-22,-22,22,22,[[0,FE[4]],[.45,FE[3]],[1,FE[1]]]);c.fill(p,'evenodd');tr(c,GEAR,FE[5],1.1);c.strokeStyle=FE[1];c.lineWidth=2;c.beginPath();c.arc(0,0,17,0,TAU);c.stroke();for(let i=0;i<5;i++){const a=i/5*TAU;rivet(c,cos(a)*13,sin(a)*13,1.7,FE)}}],
  /* ressort : fil enroulé */
  eRe:[[-14,-34,28,68],c=>{let d='M0 -30';for(let i=0;i<9;i++)d+=`Q${i%2?-14:14} ${-26+i*6} 0 ${-24+i*6}`;tuyau(c,d,FE[3],2.6)}]});
/* ---- posture ---- */
const PO=[{sp:0,ps:0,t:0,l:0,r:0,bb:0,hx:0},{sp:.06,ps:.14,t:-.17,l:-.08,r:.24,bb:9,hx:6},{sp:-.12,ps:-.16,t:-.27,l:.14,r:.3,bb:19,hx:-13}];
let R={};
function pre(st){const N=n();R={};if(!N)return;const w=u(),k=w<0||w>3?0:sin(min(1,w/.09)*PI/2)*Math.exp(-max(0,w-.14)*2.5),e=w<0?1:sm((w-.45)/1),tr_=w<0?0:Math.exp(-w*4)*sin(w*46),A=PO[N-1],B=PO[N],g=S.threats.length||S.cine?.45:1,q=z=>lp(A[z],B[z],e)*g;
  R={k,sp:q('sp')+.15*k+.012*tr_,ps:q('ps')-.22*k,tete:q('t')+.42*k+.05*tr_,eL:q('l')-.4*k,eN:q('r')+.5*k,batt:.9*tr_,hx:q('hx')+20*k,main:[q('hx')*1.4+30*k,q('bb')*.9-46*k]};st.bb+=q('bb')+11*k;if(k>.02)st.meca=false;st.coeur=max(st.coeur||0,k)}
const cp=()=>n()&&R.sp!=null?R:null,hx=()=>R.hx||0,main=i=>R.main?R.main[i]:0;
const cle=k=>{const N=n();if(!N)return k;if(k==='hautN')return'hautB';if(k==='cuisseN')return'cuisseNB';if(N>1){if(k==='basL')return'basLB';if(k==='tibiaN')return'tibiaNB'}return k};
/* la bandoulière a cédé : deux bouts qui pendent et se balancent */
function chaines(c,s,q){const w=u(),f=w>=0&&w<2?Math.exp(-w*2)*sin(w*17)*.9:0,p=q.pend*1.2+f;for(const[x,y,m,a]of[[80+s,-262,9,.1],[-84+s*.6,-168,6,-.12]]){let X=x,Y=y;const P=[[X,Y]];for(let i=1;i<=m;i++){const v=PI/2+a-p*(.5+i*.12)-q.sp;X+=cos(v)*11.5;Y+=sin(v)*11.5;P.push([X,Y])}chaine(c,v=>{const j=min(m-1,Math.floor(v*m)),k=v*m-j;return[lp(P[j][0],P[j+1][0],k),lp(P[j][1],P[j+1][1],k)]},m,1.12)}}
/* le mécanisme sort de la plaie du torse : une roue pend au bout de son ressort */
function tripes(c,q){if(n()<2)return;const w=u(),f=w>=0&&w<2.5?Math.exp(-w*1.8)*sin(w*13):0,a=q.pend*1.6+f*.8,l=1+.25*f;c.save();c.translate(22,46);c.rotate(a);c.scale(1,l);c.translate(0,24);put(c,'eRe');c.restore();c.save();c.translate(22-sin(a)*52*l,46+cos(a)*52*l+14);c.rotate(a+q.roue*.5);c.scale(.72,.72);put(c,'eGl');c.restore()}
/* eau de mer qui s'échappe des tuyaux crevés : filets qui battent avec son cœur, gouttes */
function eau(c,q){const N=n();if(!N||!q.av)return;const L=[[q.av[0]-6,q.av[1]-34,-1]];if(N>1)L.push([PIED[1][0]-34,-34,-1],[q.hF?q.hF[0]+6:-150,q.hF?q.hF[1]-52:-150,1]);const A=c.globalAlpha;
  for(const[x,y,s]of L){const b=.55+.45*max(0,sin(T_*3.1+x));for(let j=0;j<2;j++){c.strokeStyle=j?'rgba(214,252,246,.85)':'rgba(70,170,176,.7)';c.lineWidth=(j?1.1:3)*b+.4;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+s*16*b,y+2,x+s*(22+6*b),y+26+10*b);c.stroke()}
    c.fillStyle='#bdf4ea';for(let i=0;i<6;i++){const v=(T_*1.3+i/6)%1,X=x+s*(20+18*v+((i*7)%5)*2),Y=y+20+v*v*(-y);c.globalAlpha=A*(1-v)*.9;c.beginPath();c.ellipse(X,Y,1.5,2+v*4,0,0,TAU);c.fill()}c.globalAlpha=A}}
/* ---- le choc ---- [pièce, d'où, vitesse, tour, échelle] : repère du corps, le sol à 0 */
const JET=[null,q=>[['eT1',[q.av[0]-8,q.av[1]-30],[150,-420],5],['eT2',[q.av[0]-14,q.av[1]-60],[-90,-500],-7],['cPla',[q.av[0],q.av[1]],[230,-250],6],['eT2',[44,-92],[-190,-260],8,.8],['eT3',[q.av[0],q.av[1]-40],[60,-330],-9,.7],['eRe',[q.av[0]-6,q.av[1]-20],[-150,-380],10,.8]],
  q=>[['cTol',[-16,-226],[-240,-330],-6,1.1],['eT1',[10,-160],[-150,-440],7],['eGl',[-4,-196],[-60,-520],9],['eGl',[14,-180],[170,-430],-8,.62],['eT1',[40,-52],[-210,-230],-7,.9],['eT2',[56,-40],[190,-300],8],['eT3',[q.hF?q.hF[0]+14:-150,q.hF?q.hF[1]-60:-170],[-160,-340],-6,1.1],['eRe',[0,-176],[90,-560],11]]];
let D0=null;
function choc(c,q){const w=u(),N=n();if(w<0||w>4||!N||!q.av)return;if(!D0||D0.t!==S.ble[N-1])D0={t:S.ble[N-1],L:JET[N](q)};const G=1050,A=c.globalAlpha;
  /* rivets et gouttes de lueur */
  if(w<1.1){const o=N>1?[-10,-190]:D0.L[2][1];for(let i=0;i<30;i++){const a=H(i,3)*TAU,v=160+340*H(i,5),x=o[0]+cos(a)*v*w,y=o[1]+(sin(a)*v-140)*w+.5*G*w*w;if(y>4)continue;const z=(2+2.6*H(i,7))*(1-w/1.3);c.globalAlpha=A*(1-cl((w-.7)/.4));c.fillStyle=['#d6fcff','#cf835a','#f8cda2','#35c3e2','#675e76'][i%5];c.beginPath();c.ellipse(x,y,z*1.5,z*.7,a+w*8,0,TAU);c.fill()}c.globalAlpha=A}
  D0.L.forEach((m,i)=>{const[k,p,v,tr2,s]=[m[0],m[1],m[2],m[3],m[4]||1],sol=8+(i*7)%16,h=sol-10*s-p[1],t1=(-v[1]+Math.sqrt(v[1]*v[1]+2*G*max(1,h)))/G,vb=(v[1]+G*t1)*.3,t2=2*vb/G,al=1-cl((w-3)/.9);if(al<=0)return;let x,y,a;
    if(w<t1){x=p[0]+v[0]*w;y=p[1]+v[1]*w+.5*G*w*w;a=tr2*w}else{const z=min(w-t1,t2),r=tr2*t1,f=Math.round((r+tr2*.4*t2)/PI)*PI+(i%2?.13:-.1);x=p[0]+v[0]*t1+v[0]*.4*z;y=sol-10*s-(vb*z-.5*G*z*z);a=lp(r,f,z/t2)}
    c.save();c.globalAlpha=A*al;if(w>=t1){c.fillStyle='rgba(1,4,9,.5)';c.beginPath();c.ellipse(x,sol,24*s,4,0,0,TAU);c.fill()}c.translate(x,y);if(w>=t1+t2)c.scale(1,.62);c.rotate(a);c.scale(s,s);put(c,k);c.restore()})}
return{n,u,pre,cp,hx,main,cle,chaines,tripes,eau,choc}})();
