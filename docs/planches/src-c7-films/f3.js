/* ---------- Partager, plan 3 : au-dessus des nuages, trois tours répondent l'une après l'autre, trois restent noires ; puis le Phare Noyé, sa cloche fêlée dans les rochers ---------- */
const F3={d:9,r:{1:1.1,3:2.9,6:4.7}},S3F=[[1,-118,250,1.35],[2,-330,470,1.7],[3,62,430,1.6],[5,-60,760,2],[6,268,330,1.45],[4,430,680,2]];
function fin3(c,t){const e=so(w(t,-1.5,F3.d+1)),jo=.35+.5*es(t,1,8);cam({x:lp(-120,96,e),z:lp(-330,-190,e),h:lp(120,138,e),vx:480,vy:lp(270,258,e)});ciel(c,{lx:600,z:1.16});
 {const y=CA.vy;c.save();c.globalCompositeOperation='screen';c.fillStyle=lg(c,0,y-260,0,y+60,[[0,'rgba(255,160,110,0)'],[.8,`rgba(255,176,120,${.62*jo})`],[1,'rgba(255,170,130,0)']]);c.fillRect(X0,y-260,LA,320);c.restore()}
 const L=[];for(const [n,x,z,k] of S3F){const r=F3.r[n];L.push([z,()=>beffroi(c,n,x,122-104*k,z,t,k,r?t-r:-1)])}oiseaux(c,t,-118,112,250,46,9,L);oiseaux(c,t+3,268,116,330,40,6,L);
 scene(c,t,L,{h:-14,lx:600,Zm:-60,ref:{x:0,z:-260}});c.save();c.globalCompositeOperation='soft-light';c.fillStyle=lg(c,0,CA.vy-60,0,540,[[0,'rgba(255,200,150,0)'],[.16,`rgba(255,200,150,${.6*jo})`],[1,`rgba(255,180,140,${.2*jo})`]]);c.fillRect(X0,CA.vy-60,LA,700);c.restore();vign(c,.42)}
/* le large : des rangs de houle ; la lune y laisse son chemin */
let T3=0;const mer3=(X,Z)=>7*Math.sin(X*.011+Z*.02+T3*.9)+5*Math.sin(X*.023-Z*.013-T3*1.3)+3*Math.sin(X*.05+Z*.05+T3*2);
const M3=terreF({Z0:-330,Z1:7000,pas:34,r:1.07,g:mer3,o:u=>hexm('#06202e','#2f7a80',u),m:u=>hexm('#0d3a48','#5db0a6',u),c:u=>hexm('#2f8486','#a6e4cf',u),tache:(X,Z)=>{const a=(X-520-Z*.0)/(120+Z*.12);return .34*Math.exp(-a*a)*(.55+.45*Math.sin(X*.07+Z*.09+T3*2.2))},arete:'rgba(190,244,224,.16)',un:1});
const F3B={d:9};
function fin3b(c,t){T3=t;const e=so(w(t,-1,F3B.d+1));cam({x:lp(-150,40,e),z:lp(-640,-560,e),h:lp(150,84,e),vx:480,vy:lp(330,350,e)});
 const e_=IMF.f2ci,z=1.42;if(e_){const x=lp(28,-34,e)*.4;c.fillStyle='#0a2036';c.fillRect(X0,0,LA,540);c.drawImage(e_,480-480*z+x-60,CA.vy-(404+20)*z+18,960*z,440*z);luneP(c,480-480*z+x-60,CA.vy-(404+20)*z+18,z)}c.fillStyle='#8fd6c4';c.fillRect(X0,CA.vy-1,LA,60);
 const L=[];for(const q of M3)L.push([q[0],()=>q[1](c)]);
 const ro=(n,X,Z,k,g,h=-14)=>L.push([Z,()=>{const p=pieceF(c,n,X,h,Z,k,{g});if(p){const [x,y,s]=p;for(let i=0;i<3;i++){const u=(t*.22+i/3+X*.01)%1;c.fillStyle=`rgba(214,250,236,${.3*(1-u)*Math.min(1,u*5)})`;c.beginPath();c.ellipse(x+(i-1)*34*s,y-(8-6*u)*s,(38+26*u)*s,(2.6+2*u)*s,0,0,TAU);c.fill()}}}]);
 ro('f2rb',-1500,2600,6,0);ro('f2ra',1900,2300,5,1);ro('f2rb',760,900,3,1);ro('f2rc',-560,620,2.6,0);
 L.push([1250,()=>pieceF(c,'f2ph',-300,-26,1250,1.95)]);
 /* l'épave, que la houle remue */L.push([520,()=>{const [x,y]=CA.p(330,-10,520);c.save();c.translate(x,y);c.rotate(.035*Math.sin(t*.8));c.translate(-x,-y);pieceF(c,'f2ep',330,-10+5*Math.sin(t*.9),520,1.25);c.restore()}]);
 /* devant : la cloche fêlée, prise dans les rochers ; elle ne sonne plus, son battant seul tremble */
 ro('f2ra',330,40,1.3,0,-10);ro('f2rb',96,30,.8,1,-10);L.push([-60,()=>{const [x,y,z]=CA.p(150,-6,-60);c.fillStyle='rgba(2,14,22,.5)';c.beginPath();c.ellipse(x-20*z,y+2*z,112*z,13*z,0,0,TAU);c.fill();pieceF(c,'f2cl',150,-14,-60,1.2)}]);ro('f2rc',40,-96,.5,1,-14);ro('f2rb',262,-104,.55,0,-14);ro('f2ra',-430,-200,1.1,1,-22);
 L.sort((a,b)=>b[0]-a[0]);for(const q of L)q[1]();
 {/* embruns et brume */const r=rn(31);for(let i=0;i<9;i++){const x=((r()*1500+t*(8+16*r()))%1500)-270,y=CA.vy+r()*70-20;LB.da.glow(c,x,y,120+90*r(),'170,230,214',.1)}}
 vign(c,.55)}
