/* les deux autres idées, dessinées en noir plein */
const ID=(()=>{K6.R.noir=Array(7).fill('#07060c');const {T,TAU,cl,lp,poly,tic,cligne}=K6,{tent,corne,cont,tr,ferme}=UM;const plein=(c,L)=>poly(c,L,'#07060c');
/* 1 · l'éclipse : un soleil noir ouvert comme un œil, sept bras en couronne. centre (0,-250) */
function eclipse(c,t){const b=Math.sin(t*1.05);c.save();c.translate(0,-262+b*5);const R=104+2*b;
  for(let i=0;i<7;i++){const a=-1.571+(i-3)*.86+.05*Math.sin(t*.5+i),l=[196,170,150,128,150,170,196][i];tent(c,Math.cos(a)*R*.86,Math.sin(a)*R*.86,a,l,25,{t,n:26,amp:.55,vit:.9,ph:i*.9,k:3,curl:(i<3?-1:1)*(1.7+.35*Math.sin(t*.6+i)),pw:2,mou:0,r:'noir',v:.2,eff:.85})}
  for(let i=0;i<16;i++){const a=i*TAU/16+.1+t*.05;c.save();c.rotate(a);plein(c,[[R*.94,-9],[R+20+8*(i%2),2],[R*.94,9]]);c.restore()}
  c.fillStyle='#07060c';c.beginPath();c.arc(0,0,R,0,TAU);c.fill();
  /* paupières et anneau */const ou=.8*cligne(t,6,2)+.2*tic(t,9,4,2);c.save();c.beginPath();c.moveTo(-84,0);c.quadraticCurveTo(0,-104*ou,84,0);c.quadraticCurveTo(0,104*ou,-84,0);c.clip();c.fillStyle='#e9eaf0';c.fillRect(-100,-100,200,200);c.fillStyle='#07060c';const rx=-14+8*Math.sin(t*.5);c.beginPath();c.arc(rx,6,39,0,TAU);c.fill();c.strokeStyle='#e9eaf0';c.lineWidth=3;c.beginPath();c.arc(rx,6,24,0,TAU);c.stroke();c.restore();
  for(let i=0;i<9;i++){const u=(i+.5)/9,x=lp(-78,78,u),y=-52*ou*Math.sin(Math.PI*u);plein(c,[[x-6,y-3],[x+6,y-3],[x+1,y+15*Math.sin(Math.PI*u)]]);plein(c,[[x-6,-y+3],[x+6,-y+3],[x+1,-y-13*Math.sin(Math.PI*u)]])}c.restore()}
/* 3 · le serpent sans fin, enroulé autour de la grande cloche pour l'empêcher de sonner */
function serpent(c,t){const b=Math.sin(t*1.05),g=.45+.2*b+.35*tic(t,9,3.4,3);const pas=(u)=>1.6*Math.sin(t*1.1-u*5);
  /* la cloche qu'il étouffe */plein(c,[[-13,-560],[13,-560],[18,-424],[-18,-424]]);plein(c,[[-270,-474],[250,-474],[250,-452],[-270,-452]]);const cloche=ferme([[-20,-430],[-62,-400],[-70,-320],[-78,-250],[-122,-166],[0,-152],[122,-166],[78,-250],[70,-320],[62,-400],[20,-430]]);plein(c,cloche);plein(c,ferme([[-15,-150],[0,-162],[15,-150],[13,-124],[0,-118],[-13,-124]]));
  /* anneaux : chacun passe devant, un filet clair les sépare */const an=[[-388,70,30],[-330,86,33],[-266,98,36]];
  an.forEach(([y,w,e],i)=>{const o=pas(i*.4)*2,L=cont([[-w+o,y+13],[-w*.5,y+3],[0,y+e*.35],[w*.5,y-2],[w+o,y-17]],[e*.92,e,e,e,e*.92]);c.lineJoin='round';c.strokeStyle='#d5d7de';c.lineWidth=5;c.beginPath();L.forEach((p,k)=>k?c.lineTo(...p):c.moveTo(...p));c.closePath();c.stroke();plein(c,L);for(let k=0;k<6;k++){const x=lp(-w*.8,w*.8,k/5);plein(c,[[x-7,y-e*.8],[x+11,y-e*1.3+pas(k)],[x+9,y-e*.7]])}});
  /* queue dans le vide */tent(c,96,-262,.5,260,33,{t,n:26,amp:.4,vit:.8,k:3,curl:-1.6,pw:1.6,mou:0,r:'noir',v:.2,eff:.7});
  /* cou qui descend, tête : une fleur de mâchoires */const H=[-196+Math.sin(t*.55)*6,-176+b*5],N=[[-50,-392],[-136,-416],[-212,-366],[-222,-276],[H[0]+4,H[1]+4]];plein(c,cont(N,[30,33,35,33,30]));for(let k=0;k<6;k++){const u=k/6,x=lp(-120,-256,Math.min(1,u*1.7)),y=lp(-448,-250,u*u);corne(c,x+18*(1-u),y+16,-2+(-1.1*u),42-3*k,7,.2,.1,1)}
  c.save();c.translate(H[0],H[1]);c.rotate(1.75);c.scale(1.35,1.35);for(const [a,l,w] of [[-1,92,18],[-.36,112,20],[.34,112,20],[1,92,18]]){const A=a*(.5+g),k=Math.sign(a);c.save();c.rotate(A);plein(c,cont([[-6,0],[l*.42,k*10],[l*.78,k*5],[l,-k*8]],[w*.9,w*1.05,w*.62,.5]));for(let i=0;i<5;i++){const x=l*(.28+i*.13);plein(c,[[x,k*2],[x+9,k*2],[x+3,-k*(24-i*2)]])}c.restore()}tent(c,16,0,.1*Math.sin(t),96,7,{t,amp:.7,vit:2.4,mou:0,r:'noir',v:.1});c.restore()}
return{eclipse,serpent}})();
