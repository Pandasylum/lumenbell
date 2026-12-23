const {ez,cl,lp,T,TAU,lueur,rn}=K6,GY=452,E=CO.E,VX=240;
const mixte=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(lp(parseInt(a.substr(i,2),16),parseInt(b.substr(i,2),16),k)).toString(16).padStart(2,'0')).join('');
const veil=(c,x,t,k)=>{c.fillStyle='rgba(3,2,8,.45)';c.beginPath();c.ellipse(x,GY+1,42,5,0,0,7);c.fill();LB.drawWatcher(c,x,GY,'idle',t,{id:'p',lanternCol:mixte('#ffe066','#ffffff',k==null?1:k)})};
const bosse=(t,a,b,c,d)=>ez(cl((t-a)/(b-a)))*(1-ez(cl((t-c)/(d-c))));
/* repères de temps : une seule table, lue par l'image et par la barre */
const R_T=[
 {lab:'La dernière chaîne',d:24,ev:[[.5,'La chaîne tire'],[2.4,'Elle cède'],[3,'Il s’arrache au puits'],[4.7,'Le noir recouvre tout'],[7.4,'L’œil s’ouvre'],[11,'Les mains se referment'],[13.2,'Tous les yeux']]},
 {lab:'Face à l’œil',d:18,ev:[[0,'Il regarde'],[3.6,'La pupille grandit'],[7,'Il serre la salle'],[12,'Il ferme l’œil : le noir']]},
 {lab:'Les cloches répondent',d:14,ev:[[2,'Premier coup'],[2.95,'Deuxième'],[3.9,'Troisième'],[4.85,'Quatrième'],[8.6,'Il rouvre l’œil']]}];
function etat(i,t){const T0=t%R_T[i].d,o={i,t,c:T0,ou:1,dil:0,ser:0,fer:1,rec:0,son:0,yx:1,gx:-20+6*Math.sin(t*.5),gy:20+5*Math.sin(t*.37),blanc:0,sh:0};
 if(i===0){o.ou=ez(cl((T0-7.4)/2.6));o.ou=o.ou*(1-.12*Math.sin(Math.PI*cl((T0-9.6)/1)));o.fer=cl((T0-10)/2.1);o.yx=cl((T0-13.2)/2.4);o.dil=bosse(T0,13.4,14.6,17,19);o.gx=lp(0,o.gx,ez(cl((T0-10)/1.5)));o.gy=lp(0,o.gy,ez(cl((T0-10)/1.5)));o.ser=bosse(T0,11.8,12.2,12.6,14)+.5*bosse(T0,17,18,20,21.5);const u=T0-12;o.sh=(u>0?10*Math.exp(-u*2.6):0)+(T0>7.4&&T0<10?1.8*Math.sin(Math.PI*(T0-7.4)/2.6):0)}
 if(i===1){o.dil=bosse(T0,3.6,4.8,6,7.4);o.ser=bosse(T0,7,7.7,9.8,11);o.ou=1-bosse(T0,12,13,14.2,15.6)-.08*Math.sin(t*.8)**2;o.yx=1-.9*bosse(T0,12.3,13,14.6,16);o.sh=2.6*o.ser}
 if(i===2){o.son=ez(cl((T0-2)/.4))*(1-ez(cl((T0-7.6)/1.8)));o.ou=1-.78*o.son+.04*o.son*Math.sin(t*23);o.rec=o.son*(.86+.14*Math.sin(t*2));o.yx=1;o.blanc=o.son;o.gx*=1-o.son;for(let k=0;k<4;k++){const u=T0-2-k*.95;if(u>0)o.sh+=7*Math.exp(-u*5)}}
 return o}
const vign=(c,a)=>{const g=c.createRadialGradient(480,270,300,480,270,760);g.addColorStop(0,'rgba(5,4,12,0)');g.addColorStop(1,`rgba(5,4,12,${a})`);c.fillStyle=g;c.fillRect(-170,0,1300,540)};
/* la lanterne : le seul blanc qui ne vient pas de lui */
function lampe(c,k,t){const p=1+.05*Math.sin(t*2.4);LB.da.glow(c,VX+56,304,(170+90*k)*p,'255,255,255',.42+.3*k);c.save();c.translate(VX+30,457);c.scale(1,.13);const R=210+190*k,g=c.createRadialGradient(0,0,10,0,0,R);g.addColorStop(0,`rgba(255,255,255,${.5+.25*k})`);g.addColorStop(.5,`rgba(240,242,255,${.22+.12*k})`);g.addColorStop(1,'rgba(240,242,255,0)');c.fillStyle=g;c.fillRect(-R,-R,2*R,2*R);c.restore()}
/* ---------- la forme finale ---------- */
function finale(c,s){const {t}=s,lum=Math.max(.16+.84*Math.min(1,s.ou*1.15),.95*s.son),tilt=.006*Math.sin(t*.6)+.014*s.ser*Math.sin(t*2.3);
 const COUPS=[2,2.95,3.9,4.85],rep=x=>{let r=0;if(s.i===2)COUPS.forEach((q,k)=>{const d=s.c-q-.5-Math.abs(x-424)/900;if(d>0&&d<1.7)r=Math.max(r,Math.pow(1-d/1.7,1.3))});return r},/* élan : la cloche se balance avant le premier coup */el=s.i===2?(s.c<2?ez(cl((s.c-.7)/1.3)):s.son>.99||s.c<4?1:s.son):0,ph=Math.cos((s.c-2)*Math.PI/.95),ba=el*ph*.16+.012*Math.sin(t*.7)+.02*s.ser*Math.sin(t*9);
 CO.ciel(c,t,{rep},.3*(1-s.son*.5));CO.crane(c,t);CO.yeux(c,t,s.yx,s.son);CO.oeil(c,t,s);if(s.ou>.05)lueur(c,E[0]+s.gx,E[1]+s.gy,330,.2*s.ou,'206,204,255');
 CO.mer(c,t,.25+.6*lum);CO.nappe(c,t,404,.12*lum,.34);CO.rocs(c,t,s,0);CO.barbe(c,t,s);CO.main(c,s,1,t);CO.main(c,s,-1,t);CO.nappe(c,t+40,430,.13*lum,.22);
 c.save();c.translate(480,470);c.rotate(tilt);c.translate(-480,-470+3*Math.sin(t*1.05));CO.ruine(c);CO.salle(c);
 /* reflet de l'oeil sur les dalles */c.save();c.translate(E[0]-40,448);c.scale(1,.12);{const g=c.createRadialGradient(0,0,10,0,0,330);g.addColorStop(0,`rgba(214,210,255,${.34*s.ou})`);g.addColorStop(1,'rgba(214,210,255,0)');c.fillStyle=g;c.fillRect(-330,-330,660,660)}c.restore();
 /* le battant touche la lèvre à chaque coup, du côté où la cloche penche */S7.cloch(c,t,{ba,bt:-el*ph-(1-el)*ba*7});if(s.son>0)lueur(c,424,262,170,.6*s.son,'255,250,240');
 c.restore();CO.pouce(c,s,1,t);CO.pouce(c,s,-1,t);CO.rocs(c,t,s,1);
 /* sans son oeil, tout s'éteint d'un seul tenant ; seul l'intérieur de la fente garde sa lumière */if(lum<1){c.save();const z=new Path2D();z.rect(-400,-400,1900,1300);z.addPath(CO.ou1(Math.max(.001,s.ou),0));c.clip(z,'evenodd');c.fillStyle=`rgba(3,2,8,${1-lum})`;c.fillRect(-300,-300,1600,1100);c.restore()}
 /* le blanc des cloches prend le ciel */if(s.son>0){const g=c.createRadialGradient(424,240,30,424,240,620);g.addColorStop(0,`rgba(255,252,244,${.4*s.son})`);g.addColorStop(.5,`rgba(226,232,255,${.16*s.son})`);g.addColorStop(1,'rgba(226,232,255,0)');c.fillStyle=g;c.fillRect(-170,-140,1300,680)}
 c.save();c.translate(480,470);c.rotate(tilt);c.translate(-480,-470+3*Math.sin(t*1.05));lampe(c,s.blanc,t);veil(c,VX,t);c.restore();if(s.i===2)LI.onde(c,s.c);
 /* souffle des mains qui se posent */if(s.i===0){const u=(s.c-12)/1.8;if(u>0&&u<1)for(const x0 of [-60,1010])for(let k=0;k<9;k++){const x=x0+(k-4)*(20+50*ez(u)),y=470-26*u-16*Math.sin(k*1.9)**2,R=(26+66*u)*(1+.3*Math.sin(k*2.7)),a=.4*(1-u)*cl(u*9),g=c.createRadialGradient(x,y,1,x,y,R);g.addColorStop(0,`rgba(206,210,226,${a})`);g.addColorStop(1,'rgba(206,210,226,0)');c.fillStyle=g;c.fillRect(x-R,y-R,2*R,2*R)}}
 if(s.son>0){c.fillStyle=`rgba(255,255,255,${.09*s.son*(.6+.4*Math.sin(t*7))})`;c.fillRect(-170,-140,1300,680)}}
/* ---------- avant : la dernière chaîne ---------- */
function avant(c,t,T0){const ten=cl((T0-.5)/1.7),g=T0-2.4,mont=ez(cl((T0-3)/1.7)),s={...UM.etat(8,'seul'),t,cy:8,roi:1,fil:0,gen:1,vol:0,faim:Math.max(.2,cl(g*2)),prise:1,cri:cl(g*2)*(1-.4*mont)+.12*ten,ch:g>0?g:0,mont},L=UM.LIB(s);
 CO.ciel(c,t,{},0);LI.nuit(c,t,s,[UM.LIB({...s,mont:0,cri:0}).T[0],UM.LIB({...s,mont:0,cri:0}).T[1]]);CO.mer(c,t,.35);CO.solA(c);CO.ruine(c);{const ba=.012*Math.sin(t*.7)+(g>0?.11*Math.exp(-g*.7)*Math.sin(g*6):.012*ten*Math.sin(t*19));S7.cloch(c,t,{ba,bt:Math.max(-1,Math.min(1,-ba*7))})};LI.souffle(c,t,s);LI.pierres(c,t,s,0);LI.grains(c,t,s);UM.draw(c,s);UM.agrippe(c,s);UM.tetes(c,s);LI.pierres(c,t,s,1);
 /* la chaîne blanchit, puis l'éclair de la rupture */if(ten>0&&g<=0){lueur(c,1000,90,40+80*ten,.75*ten,'255,255,255');for(let i=0;i<7;i++){const u=(T0*1.7+i*.37)%1,r=rn(i+3);c.fillStyle=`rgba(255,255,255,${(1-u)*ten})`;c.fillRect(1000+(r()-.5)*90*u,90+(r()-.3)*90*u,2.2,2.2)}}
 if(g>0&&g<.7){const u=g/.7;lueur(c,1040,60,120+320*u,(1-u),'255,255,255');for(let i=0;i<14;i++){const a=i*TAU/14+.2,r0=20+190*u,l=(40+60*((i*5)%3)/2)*(1-u);c.strokeStyle=`rgba(255,255,255,${1-u})`;c.lineWidth=3*(1-u)+.6;c.beginPath();c.moveTo(1040+Math.cos(a)*r0,60+Math.sin(a)*r0);c.lineTo(1040+Math.cos(a)*(r0+l),60+Math.sin(a)*(r0+l));c.stroke()}}
 /* la salle s'ouvre : dalles qui sautent */if(mont>0){const r=rn(23);for(let i=0;i<34;i++){const u=cl((T0-3-r()*.9)/1.5);if(u<=0||u>=1){r();r();r();continue}const x=560+r()*470+(r()-.5)*260*u,y=470-(180+r()*330)*u+470*u*u;c.save();c.translate(x,y);c.rotate(u*8*(i%2?1:-1));K6.eclat(c,[[-9,-6],[6,-9],[11,3],[0,9],[-10,5]].map(p=>[p[0]*(.6+(i%4)*.35),p[1]*(.6+(i%4)*.35)]),[1,-1],.4,{r:'marbre',ref:0});c.restore()}}
 return s}
function camera(i,s){const c=s.c;let q=[480,262,1];if(i===0){if(c<4.7){const a=ez(cl((c-.3)/1.6))*(1-ez(cl((c-2.45)/.7))),m=ez(cl((c-3)/1.7));q=[lp(480,760,a),lp(248,190,a)-34*m,lp(.94,1.42,a)]}else{const a=ez(cl((c-4.7)/1.4)),b=ez(cl((c-6.8)/4.4));q=[480,lp(lp(214,300,a),214,b),lp(lp(.94,1.2,a),.925,b)]}}
 else if(i===1)q=[480+10*Math.sin(s.t*.2),lp(226,196,s.dil),lp(.95,1.1,s.dil)];else q=[480,226,.945];
 let sh=s.sh;if(i===0){const g=c-2.4;if(g>0&&c<4.7)sh+=12*Math.exp(-g*3)+3.5*cl((c-3)*2)}q[0]+=Math.sin(s.t*47)*sh;q[1]+=Math.cos(s.t*39)*sh*.7;const hw=600/q[2],hh=270/q[2];q[0]=hw>=650?480:Math.max(-170+hw,Math.min(1130-hw,q[0]));q[1]=Math.max(-140+hh,Math.min(540-hh,q[1]));return q}
function draw(c,i,t){const s=etat(i,t),q=camera(i,s),T0=s.c;c.save();c.translate(480,270);c.scale(q[2],q[2]);c.translate(-q[0],-q[1]);
 if(i===0&&T0<6.6){avant(c,t,T0);/* le disque noir de l'éclipse grandit jusqu'à tout couvrir ; il ne reste que la lanterne */const k=ez(cl((T0-4.1)/1.7)),X=705,Y=110;if(k>0){const R=lp(172,1300,k*k);c.strokeStyle=`rgba(255,255,255,${1-k*.4})`;c.lineWidth=9;c.beginPath();c.arc(X,Y,R+4,0,TAU);c.stroke();c.fillStyle='#030208';c.globalAlpha=cl(k*7);c.beginPath();c.arc(X,Y,R,0,TAU);c.fill();c.globalAlpha=1}
  lampe(c,0,t);veil(c,VX,t)}
 else{finale(c,s);if(i===0){const n=1-ez(cl((T0-7.2)/2.2));if(n>0){c.save();const z=new Path2D();z.rect(-400,-400,1900,1300);z.addPath(CO.ou1(Math.max(.001,s.ou),0));c.clip(z,'evenodd');c.fillStyle=`rgba(3,2,8,${n})`;c.fillRect(-300,-300,1600,1100);c.restore();lampe(c,0,t);veil(c,VX,t);
   /* d'abord un trait de lumière */const l=cl((T0-6.9)/.5)*(1-cl((T0-7.7)/.35));if(l>0){const h=262*ez(cl((T0-6.9)/.7));lueur(c,E[0],E[1],120,.5*l,'220,214,255');c.fillStyle=`rgba(255,255,255,${l})`;c.beginPath();c.moveTo(E[0]-6,E[1]-h);c.quadraticCurveTo(E[0]-14-3,E[1],E[0]+6,E[1]+h);c.quadraticCurveTo(E[0]+3-8,E[1],E[0]-6,E[1]-h);c.fill()}}}}
 if(i===0){const f=ez(cl((T0-22.8)/1))+(1-ez(cl(T0/.6)));if(f>0){c.fillStyle=`rgba(3,2,8,${Math.min(1,f)})`;c.fillRect(-300,-300,1700,1100)}}
 c.restore();vign(c,.55)}
return{plans:R_T,init(){LB.dpr=Math.max(2,LB.dpr||1);LI.BC[0]=424;LI.BC[1]=250;S7.init();UM.init();CO.init()},draw};
