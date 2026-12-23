/* Les mains des portraits. Même construction que celles de L'Argenté (C5) et du Veilleur : un poing compact, quatre doigts courts serrés les uns contre les autres, un pouce, et le poignet dans l'axe de l'avant-bras.
   L'origine (0,0) est au centre de ce que la main serre. W : poignet, dans le repère de la main. */
const MN=(()=>{const {T,piece,ligne,lp,TAU}=K6,W={hampe:[20,0],leve:[0,20],ecrit:[25,-1],repos:[0,0],sous:[0,14]};
/* doigt : une ou deux phalanges rondes, cernées, éclairées par le haut */
const doigt=(c,L,w,m,v)=>{c.lineCap='round';c.lineJoin='round';const tr=(d,k,q)=>{c.strokeStyle=T(m,q);c.lineWidth=w*2*k;c.beginPath();L.forEach((p,i)=>i?c.lineTo(p[0]+d,p[1]+d):c.moveTo(p[0]+d,p[1]+d));c.stroke()};tr(0,1.16,v-.42);tr(0,.92,v-.06);tr(-w*.24,.42,v+.16)};
const joint=(c,x,y,m,v)=>{c.fillStyle=T(m,Math.min(1,v+.26),.8);c.beginPath();c.ellipse(x,y,1.9,1.5,0,0,TAU);c.fill()};
const ongle=(c,x,y,a,m,v)=>{c.save();c.translate(x,y);c.rotate(a);c.fillStyle=T(m,Math.min(1,v+.32),.8);c.beginPath();c.ellipse(0,0,1.8,1.3,0,0,TAU);c.fill();c.restore()};
const dans=(c,x,y,a,k,s,f)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(k,k*s);f();c.restore()};
const poignet=(n,x,y,a,k,s)=>{const [X,Y]=W[n],x1=X*k,y1=Y*k*s,C=Math.cos(a),S=Math.sin(a);return[x+x1*C-y1*S,y+x1*S+y1*C]};
const YD=[-7.8,-2.5,2.8,7.7],LD=[1,1.12,1.06,.9];
/* le poing vu de dos, sur une hampe verticale ; l'avant-bras arrive par la droite. ou : ouverture de la main, 0 à 1, ou une valeur par doigt [pouce, index, majeur, annulaire, auriculaire] */
function hampe(c,x,y,a,k,s,o){const m=o.m||'peau7',v=o.v||.62,hw=o.hw||4,U=Array.isArray(o.ou)?o.ou:[0,0,0,0,0].fill(o.ou||0),u=U[0];dans(c,x,y,a,k,s,()=>{
  doigt(c,[[11,-7],[4+2*u,-12.6-2*u],[-hw*.2-1.500*u,-14.6-4*u]],2.9,m,v-.02);ongle(c,-hw*.2-1.500*u,-15-4*u,-.4,m,v);
  piece(c,'M22 -6.4Q13 -10.8 5 -10.6Q2 0 5 10.6Q13 10.6 22 6.6Q24 0 22 -6.4Z',v,{r:m,w:2,n:4,t:.3,e:1});
  /* fermé : le doigt s'enroule, on voit deux phalanges ; ouvert : il s'allonge, à peine plié, et s'écarte un peu */
  for(let i=3;i>=0;i--){const y=YD[i],q=U[i+1],X=-hw-2.6-9*q*LD[i],e=(i-1.5)*q;doigt(c,[[6,y],[lp(X*.5+1.5,-4.500,q),y-.7-1.300*q+e*.5],[X,y+.4+.9*q+e*1.500]],2.75,m,v+.05-.04*i)}
  for(let i=0;i<4;i++)joint(c,6.6,YD[i]-.7,m,v)})}
/* le poing levé, vu côté paume : les doigts se referment sur l'anneau, le pouce les ferme. Deux temps : la paume, puis (après la lanterne) les doigts */
function leve(c,x,y,a,k,s,o){const m=o.m||'peau7',v=o.v||.62;dans(c,x,y,a,k,1,()=>{c.scale(-s,1);if(o.part!==2)piece(c,'M-7 22Q-11.500 10 -10.500 -6Q0 -10 10.500 -6Q11.500 10 7 22Q0 24 -7 22Z',v-.1,{r:m,w:2,n:4,t:.3,e:1});
  if(o.part!==1){for(let i=0;i<4;i++){const X=YD[i];doigt(c,[[X,-7-1.4*(LD[i]-1)*8],[X*.98,1.6+(LD[i]-1)*8]],2.75,m,v+.06-.035*i)}
    doigt(c,[[-8.6,11],[-4.6,8.4],[2.8,6.6]],2.9,m,v+.05);ongle(c,3.6,6.2,-.2,m,v)}})}
/* la main posée : origine au poignet, doigts vers x ; pl : pli des doigts */
function repos(c,x,y,a,k,s,o){const m=o.m||'peau7',v=o.v||.62,p=o.pl==null?.5:o.pl;dans(c,x,y,a,k,s,()=>{
  doigt(c,[[5,5.500],[11,11],[17,12.500]],2.8,m,v-.03);
  for(let i=0;i<4;i++){const Y=YD[i]*.96,l=9*LD[i],q=p*(.5+.12*i);const A=[17,Y],B=[17+l*Math.cos(q*.6),Y+l*Math.sin(q*.6)+(i-1.5)*.5],C=[B[0]+l*.85*Math.cos(q*1.7),B[1]+l*.85*Math.sin(q*1.7)];doigt(c,[A,B,C],2.7,m,v+.05-.03*i)}
  piece(c,'M-3 -6.4Q8 -10.600 17.500 -10.200Q20.500 0 17.500 10.200Q8 10.200 -3 6.600Q-5 0 -3 -6.400Z',v,{r:m,w:2,n:4,t:.3,e:1});for(let i=0;i<4;i++)joint(c,17,YD[i]*.96-.6,m,v)})}
/* la plume : pouce et index la pincent en (0,0), les trois autres doigts sont repliés dessous */
function ecrit(c,x,y,a,k,s,o,plume){const m=o.m||'peau7',v=o.v||.62;dans(c,x,y,a,k,s,()=>{
  for(const [i,q] of [[2,[[17,8],[10,10.500],[7,8]]],[1,[[16,6],[7,8.500],[4.500,5.500]]]])doigt(c,q,2.7,m,v-.1-.05*i);
  doigt(c,[[15,4],[7,3.600],[1.200,1.800]],2.7,m,v-.02);if(plume)plume();
  piece(c,'M27 -7Q18 -11.500 10.500 -8.500Q7.500 -2 11 6Q18 11 27 6.500Q29 0 27 -7Z',v,{r:m,w:2,n:4,t:.3,e:1});
  doigt(c,[[12,-5.500],[4.500,-6],[-.600,-.600]],2.8,m,v+.06);joint(c,12,-6.4,m,v);ongle(c,-.8,-1.2,1,m,v)})}
/* le livre tenu d'une main : la paume est dessous, le pouce repasse sur la page */
function sous(c,x,y,a,k,s,o){const m=o.m||'peau7',v=o.v||.62;dans(c,x,y,a,k,1,()=>{c.scale(s,1);if(o.part!==2)piece(c,'M-7 16Q-13 6 -12 -6L12 -6Q13 6 7 16Q0 18 -7 16Z',v-.08,{r:m,w:2,n:4,t:.3,e:1});if(o.part!==1){doigt(c,[[6,3],[4,-6],[1,-13]],3,m,v+.05);ongle(c,.8,-13.800,-1.4,m,v)}})}
return{hampe,leve,repos,ecrit,sous,poignet,doigt,W}})();
