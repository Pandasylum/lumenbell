/* ---- le torse : une seule cloche, assez haute pour porter toute la déchirure ; la tête est tenue par un cou de fer et assise dans un collier rivé au buste ---- */
const CHR=Object.assign({},CH,{y1:-134}),WAR=Object.assign({},WA,{y1:-119}),COEUR_V=.7,TORS=.62;   /* TORS : part de la rotation du buste que suivent ses détails, tous ensemble */
const etire=(d,k)=>d.replace(/(-?\d+) (-?\d+)/g,(m,x,y)=>x+' '+Math.round(y*k)),HR=etire(HOLE,.88),HR2=etire(HOLE2,.78);
const FERB=['#1c1016','#5a3026','#9a5a40','#e0a27c'];
/* la traverse rivée aux deux bords porte les axes des roues ; elle est coupée par la déchirure */
function TRAVERSE(c){c.save();c.translate(-2,2);c.rotate(at2(-26,24));const b=(y,h,col)=>{c.fillStyle=col;c.fillRect(-66,y,134,h)};b(-6.5,13,FERB[0]);b(-5,10,FERB[1]);b(-5,3,FERB[2]);c.fillStyle='rgba(130,240,255,.55)';c.fillRect(-52,3.6,104,1.4);c.restore()}
function PATTES(c,k){for(const[x,y,a]of[[-41,43*k,-.82],[42,-46*k,-.82]]){c.save();c.translate(x,y);c.rotate(a);c.scale(.86,.86);c.lineJoin='round';c.beginPath();c.moveTo(-13,-9);c.lineTo(10,-10);c.lineTo(14,-3);c.lineTo(13,8);c.lineTo(-11,9);c.lineTo(-15,1);c.closePath();c.fillStyle=FERB[1];c.strokeStyle=FERB[0];c.lineWidth=2.4;c.stroke();c.fill();c.fillStyle=FERB[2];c.beginPath();c.moveTo(-13,-9);c.lineTo(10,-10);c.lineTo(13,-4);c.lineTo(-14,-3);c.closePath();c.fill();rivet(c,-6,2.4,2.6);rivet(c,6,2.4,2.6);c.restore()}}
function MOYEU(c,k){c.save();c.scale(k,k);for(const[x,y,r,i]of[[0,0,8.5,0],[0,0,6.6,2],[.8,1,5,1]]){c.fillStyle=FERB[i];c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}c.fillStyle='#d6fcff';c.beginPath();c.arc(-1.2,-1.4,1.5,0,TAU);c.fill();c.restore()}
/* où est le cœur : un point de la surface du buste, qui tourne avec elle */
const COEUR=ps=>{const p=sur(CHR,-.12-ps*TORS,COEUR_V);return[p[0]-5*sin(ps),p[1]]};
function COEURB(c,q){const n=BLC.niv()>1,H=n?HR2:HR,k=n?.78:.88;pose(c,CHR,-.12-q.ps*TORS,COEUR_V,()=>{put(c,n?'trouBR':'trouR');c.save();c.clip(P(H));TRAVERSE(c);
    c.save();c.translate(-2,2);c.save();c.rotate(q.roue);put(c,'roue');c.restore();MOYEU(c,1);c.translate(24,-26*k);c.save();c.rotate(-q.roue*1.6);c.scale(.6,.6);put(c,'roue');c.restore();MOYEU(c,.7);c.restore();c.restore();
    PATTES(c,k);c.scale(1,k*.96);put(c,n?'barB':'barreaux')})}
PIECES.trouR=[[-70,-70,140,140],c=>trou(c,HR)];PIECES.trouBR=[[-70,-70,140,140],c=>trou(c,HR2)];
/* le cou : quatre anneaux de fer emboîtés, du haut du buste à la nuque de la cloche */
PIECES.anneauC=[[-34,-16,68,32],c=>{vol(c,'M-29 -7Q0 -13 29 -7L30 6Q0 13 -30 6Z',FE,LUM,{m:16,ct:3});joint(c,'M-28 0Q0 6 28 0',1.6);rivet(c,-18,1,1.8,FE);rivet(c,18,1,1.8,FE)}];
/* le collier : un anneau de bronze où la lèvre de la tête est assise, deux pattes rivées au buste */
PIECES.collier=[[-90,-30,180,80],c=>{for(const[x,y,r]of[[-30,22,.2],[50,18,-.4]]){c.save();c.translate(x,y);c.rotate(r);vol(c,'M-9 -8H9L11 22Q0 29 -11 22Z',FE,LUM,{ct:3});rivet(c,0,15,2.8,FE);c.restore()}
    const arc=(ry,dy,w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(0,5+dy,62,ry,0,.02,PI-.02);c.stroke()};c.lineCap='butt';arc(20,0,13,ENCRE);arc(20,0,11,BR[1]);arc(20,-.6,8,BR[2]);arc(20,-2.6,3,BR[3]);arc(20,3.6,1.3,`rgba(${CHAUD},.6)`);
    for(let i=0;i<7;i++){const a=.3+i*(PI-.6)/6;rivet(c,62*cos(a),5+20*sin(a),2.3)}}];
/* sous la tête, avant elle : le cou, l'ombre qu'elle pose sur le buste, le collier qui la suit à moitié (cardan) */
function COU(c,q,n,r,sp){const D=q.B([12-12*sin(q.ps),-272]),u=r-.3,N=[n[0]+14*cos(u)+40*sin(u),n[1]+14*sin(u)-40*cos(u)],a=at2(N[1]-D[1],N[0]-D[0])+PI/2;
  for(let i=0;i<5;i++){const w=i/4;c.save();c.translate(D[0]+(N[0]-D[0])*w,D[1]+(N[1]-D[1])*w);c.rotate(sp+ad(a,sp)*.6+(u-sp)*.3*w);c.scale(1.16-.3*w,.95);put(c,'anneauC');c.restore()}
  c.save();c.translate(n[0],n[1]);c.rotate(-.3+sp+(r-sp)*.88);tache(c,'omb',10,24,62,23,.85);put(c,'collier');c.restore()}
