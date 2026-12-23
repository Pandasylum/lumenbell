/* Les mains des portraits. Méthode du Colosse (C1) : la main d'abord, puis l'avant-bras qui passe sa dernière lame sur le poignet ; doigts en trois phalanges ; un pouce à sa place.
   Chaque main tient vraiment quelque chose : l'origine (0,0) est au centre de ce qu'elle serre. s 1 : le bras vient de la droite ; -1 : de la gauche. W : poignet, dans le repère de la main. */
const MN=(()=>{const {T,piece,seg,ligne,TAU}=K6,W={cote:[17,-4],hampe:[19,8],ecrit:[17,-3]};
/* doigt : suite de jointures, de la base vers le bout ; w : demi-largeur */
const doigt=(c,L,w,m,v)=>{for(let i=L.length-2;i>=0;i--){const a=L[i],b=L[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);seg(c,a[0],a[1],Math.atan2(b[1]-a[1],b[0]-a[0]),l,w*(1-i*.08),w*(.9-i*.08),m,v-.02*i)}};
const ongle=(c,x,y,a,m,v)=>{c.save();c.translate(x,y);c.rotate(a);c.fillStyle=T(m,Math.min(1,v+.3),.85);c.beginPath();c.ellipse(0,0,2,1.35,0,0,TAU);c.fill();c.restore()};
const tendons=(c,L,m,v)=>{for(const q of L)ligne(c,q,T(m,v-.26,.5),.9)};
const dans=(c,x,y,a,k,s,f)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(k*s,k);f();c.restore()};
const poignet=(n,x,y,a,k,s)=>{const [X,Y]=W[n],x1=X*k*s,y1=Y*k,C=Math.cos(a),S=Math.sin(a);return[x+x1*C-y1*S,y+x1*S+y1*C]};
/* de profil, un anneau dans le creux des doigts : la lanterne pend dessous */
function cote(c,x,y,a,k,s,o){const m=o.m||'peau7',v=o.v||.62;dans(c,x,y,a,k,s,()=>{
  doigt(c,[[2,-7],[-6.500,-1.500],[-4,7.500],[3.500,8.500]],3,m,v-.2);doigt(c,[[0,-8.500],[-9,-2.500],[-6.500,6.500],[1,7.500]],3.200,m,v-.1);
  piece(c,'M20 -10.500Q8 -15 -2 -13Q-7 -11 -5 -5.500Q0 0 7 1.500Q13 3.500 20 3Q23.500 -4 20 -10.500Z',v,{r:m,w:2,n:5,t:.3,e:1});tendons(c,[[[14,-8.500],[4,-10.500],[-1,-10]],[[14,-5],[6,-6.500],[1,-6.500]]],m,v);
  doigt(c,[[-2,-9.500],[-11.500,-4],[-9.500,5],[-2,6.500]],3.500,m,v+.02);c.fillStyle=T(m,v+.28,.75);c.beginPath();c.ellipse(-3,-11,2.600,1.600,-.3,0,TAU);c.fill();
  doigt(c,[[11,-1.500],[3,4],[-6,3.500]],3.300,m,v+.05);ongle(c,-6.500,2.600,0,m,v)})}
/* autour d'une hampe verticale : dos de la main côté bras, quatre doigts passent devant. hw : demi-épaisseur de la hampe */
function hampe(c,x,y,a,k,s,o){const m=o.m||'peau7',v=o.v||.62,hw=o.hw||4;dans(c,x,y,a,k,s,()=>{
  doigt(c,[[13,-6],[6.500,-13],[-.500,-17.500]],3.100,m,v-.04);ongle(c,-1,-18,-.6,m,v);
  c.fillStyle='rgba(8,8,20,.35)';c.fillRect(-hw,-11,hw*2,21);
  piece(c,'M21 1Q15 -10 8 -12.500Q3 -12 4 -4Q2.500 6 4.500 12.500Q9 15 14 15Q19 15.500 22 14Z',v-.02,{r:m,w:2,n:5,t:.3,e:1});tendons(c,[[[18,5],[13,-3],[9,-7]],[[18,8],[13,2],[9,-1]],[[18,11],[13,8],[9,5]]],m,v);
  const Y=[-8.800,-3,2.800,8.200];for(let i=3;i>=0;i--){const y=Y[i],w=[3.200,3.300,3.200,2.700][i],q=v+.04-.045*i;c.fillStyle=T(m,.08);c.beginPath();c.ellipse(-hw-2.500,y+.5,2.600,w*.95,0,0,TAU);c.fill();doigt(c,[[8.500,y+.4],[1,y-.9],[-hw-1.800,y]],w,m,q);c.fillStyle=T(m,q+.26,.8);c.beginPath();c.ellipse(8.600,y-.8,2.200,1.500,0,0,TAU);c.fill()}})}
/* la plume entre pouce et index ; la pince est en (-15,6) ; plume() la dessine entre les doigts */
function ecrit(c,x,y,a,k,s,o,plume){const m=o.m||'peau7',v=o.v||.62;dans(c,x,y,a,k,s,()=>{c.translate(15,-6);
  doigt(c,[[2,-1],[-6,5],[-3,11],[4,11.500]],2.800,m,v-.2);doigt(c,[[0,-3],[-8.500,3.500],[-6,10],[1,11]],3,m,v-.1);doigt(c,[[7,1.500],[-3,6],[-13,7.500]],3.100,m,v-.02);
  if(plume)plume();
  piece(c,'M20 -9Q8 -13.500 -1 -11Q-6 -8 -3 -3Q2 2 9 4Q15 5 20 4Q23.500 -3 20 -9Z',v,{r:m,w:2,n:5,t:.3,e:1});tendons(c,[[[14,-7],[5,-8.500],[0,-7.500]],[[14,-3.500],[7,-4],[2,-3.500]]],m,v);
  doigt(c,[[-1.500,-8],[-11,-3.500],[-15.500,5]],3.300,m,v+.04);c.fillStyle=T(m,v+.28,.75);c.beginPath();c.ellipse(-2.500,-9.500,2.500,1.500,-.3,0,TAU);c.fill();ongle(c,-15,3.200,1.900,m,v)})}
/* quatre bouts de doigts qui remontent sur un bord, la main est dessous */
function dessous(c,x,y,a,k,s,o){const m=o.m||'peau7',v=o.v||.62;dans(c,x,y,a,k,s,()=>{for(let i=3;i>=0;i--){const X=(i-1.500)*6.600,h=[6,8.400,8,6][i];doigt(c,[[X-.5,6],[X,-1],[X+.6,-h]],[2.700,3.100,3.100,2.900][i],m,v+.03-.04*i);ongle(c,X+.6,-h-.4,-1.500,m,v)}})}
return{cote,hampe,ecrit,dessous,poignet,doigt,W}})();
