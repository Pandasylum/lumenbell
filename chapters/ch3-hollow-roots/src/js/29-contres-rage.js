/* ---------- ce que les contres d'ultime laissent à la fin de phase, et la voûte des Égarés (planche docs/planches/contres-finaux.html, 24 déc. 2026, reprise par contres-finaux-suite.html, 25 déc. 2026) ----------
   Égarés, rage 1 : leur voûte brûle (29-contres-voute.js) et leur retombe dessus. Chef : la lune perce derrière lui, ses branches l'ouvrent une à une. Souche : le cerf naît dans la braise, elle fume. Cerf : le premier coup souffle la harde fantôme.
   Dessin seul : u = secondes depuis le départ du contre (temps : GC3_T, 06-tables.js). Outils communs : LB.grands. Appelé par 28, 29, 38 et 48. L'esprit et ses armes : 29-contres-finaux.js. ---------- */
const GC3=(()=>{
const {TAU,W,H,cl,sm,w,lp,HZ,FEU,VIF,sec,bouffee,brume,nuee,feu,tete:tete_,braises,bois,coup,corps,rais,nuit,charge}=LB.grands,FX=LB.fx,TC=GC3_T,A={};
/* la harde fantôme : le premier coup la souffle */
A.harde=(c,u,t,HA,ghost)=>{if(u<0)return;HA.concat(HA.map((g,i)=>({x1:g.x1-260-i*40,y:g.y+6,s:g.s*.85,ph:g.ph+.4}))).forEach((g,i)=>{const d=Math.max(0,u-TC.harde-(g.x1-451)/1500),a=.7*(1-sm(w(d,0,.3)));if(a>0)ghost(c,g.x1+520*d*d+160*d,g.y-30*d,g.s,t*1.9+g.ph,a)})};

/* ---------- la Souche : elle fume, le cerf naît dans la braise ---------- */
{const SX=700,SY=474,dbl=a=>1-(1-cl(a))*(1-cl(a)),nait=u=>sm(w(u,3.3,3.9))*(1-sm(w(u,5.2,6.6)));
 A.souche={
 derriere(c,u,t){if(u<2.2)return;nuit(c,dbl(.26*sm(w(u,2.2,2.8))*(1-sm(w(u,5.4,6.8)))));const n=nait(u);
   /* il naît dans la braise : la lumière qu'on a mise en elle sort par la déchirure, d'ambre, puis verte */if(n>0){const v=sm(w(u,4.1,5.4)),L={r:760,a:[]};for(let i=0;i<13;i++)L.a.push([-Math.PI*(.04+.92*i/12)+.04*Math.sin(t*.8+i),.04+.05*HZ(i,4),.6+.5*HZ(i,5)]);rais(c,SX,SY-170,L,dbl(.5*n*(1-v)),'255,184,92');rais(c,SX,SY-170,L,dbl(.2*n*v),'176,226,120');nuee(c,450,960,480,250,n*(1-.6*v),t,3,['#33221a','#7a4a26','#c98a44'],.8)}
   /* elle fume */const fu=sm(w(u,2,2.4))*(1-sm(w(u,4.6,5.6)));if(fu>0)brume(c,[440,-130,960,560],c=>{for(let i=0;i<22;i++){const q=(u*.32+HZ(i,1))%1,x=SX-150+300*HZ(i,2)+36*Math.sin(u*.9+i),y=SY-170*HZ(i,3)-260*q,R=(20+44*HZ(i,4))*(.4+q);c.globalAlpha=.42*fu*Math.sin(Math.PI*q);c.drawImage(bouffee(['#241d1a','#574a42','#a08f7c'],i%4),x-R,y-R,2*R,2*R)}c.globalAlpha=1})},
 devant(c,u){/* il casse le bois brûlé : les tisons sautent */[[3.62,-60,-150],[4.15,20,-190],[4.75,-90,-90],[5.35,60,-120]].forEach(([h,x,y],i)=>{braises(c,SX+x,SY+y,u-h,46,300,i*11+140,-Math.PI/2+(i%2?.5:-.5),2.8,1.4);bois(c,SX+x,SY+y,u-h,16,380,i*7+150,-Math.PI/2,2.8,510,['#0c0805','#2b160b','#6b2c0e','#ff9a3c'])})}}}

/* ---------- le Chef : la lune perce derrière lui ----------
   Sa ramure la cachait : ses branches cèdent sous le bras de l'esprit, le jour passe ; au coup elle éclate derrière lui, et l'éclaire jusqu'à sa chute. */
{const LUNE=['#20241f','#59604f','#a3a688','#dcd9b4','#f6f0d2','#fffdf0'],lueurs=(c,L,t,a,l)=>LB.matiere.gerbes(c,M[0],M[1],L,t,900,Math.min(1,a),LUNE,l);/* les rayons de la lune : la lumière commune, au ton de la lune */
 const T=TC.chef,M=[708,182,118],NOEUD=[[566,86],[866,96],[640,34],[796,40]];
 A.chef={
 lune(c,u,t){this.faite=true;/* une fois par image : sous le voile tant que la rage tient (rageUnder), puis ici */const h=T.coups[0],tard=u>3.6,n=T.casse.filter(x=>u>=x).length,k=u<h?.13*n:1,e=u<h?0:Math.exp(-(u-h)*1.6),f=u<h?1:1-.45*sm(w(u,2.2,3.2))+.4*sm(w(u,6.4,7.2))-.7*sm(w(u,8.2,10.6));if(k*f<=0)return;
   c.save();c.globalAlpha*=f*(u<h?k:.5+.5*e)*(1-sm(w(u,3,3.6)));c.fillStyle='#f3e8bd';c.beginPath();c.arc(M[0],M[1],M[2],0,TAU);c.fill();c.fillStyle='#fffbe6';c.beginPath();c.arc(M[0]-14,M[1]-16,M[2]*.78,0,TAU);c.fill();c.fillStyle='rgba(214,196,142,.6)';for(const [x,y,r]of [[34,-30,20],[-44,22,15],[20,44,24],[-20,-60,11],[66,22,13]]){c.beginPath();c.ellipse(M[0]+x,M[1]+y,r,r*.86,.3,0,TAU);c.fill()}c.restore();
   const L=[];if(u<h){for(let i=0;i<n;i++){const q=NOEUD[i],a=Math.atan2(q[1]-M[1],q[0]-M[0]);L.push(a,a+Math.PI*.94)}lueurs(c,L,t,n?.9:0,.07)}
   else{for(let i=0;i<15;i++)L.push(i*TAU/15+.12*HZ(i,8));c.save();if(tard){c.beginPath();c.rect(-300,-300,1600,1200);c.arc(M[0],M[1],M[2]-2,0,TAU,true);c.clip('evenodd')}lueurs(c,L,t,(.6+.6*e)*f,.09);c.restore()}},
 corps(fn,u,t){if(!this.faite&&u<11)this.lune(X,u,t);const h=T.coups[0],k=u<h?.06*T.casse.filter(x=>u>=x).length:.62*(1-.62*sm(w(u,2,3.1))+.5*sm(w(u,6.4,7.2))-.75*sm(w(u,8,9.6)));const c=X;if(k<=.02){fn();return}corps(c,g=>{X=g;try{fn()}finally{X=c}},{sombre:k,nuit:'6,9,16',bord:[0,4,'#f6ecc2',cl(k*1.9)],z:[360,-20,1130,540]})}}}

/* ---------- les Égarés : la voûte leur retombe dessus en feu ----------
   La ronce qu'ils ont tirée de la voûte sert de mèche : le feu y grimpe, court dans la voûte, et toute la forêt qu'ils ont refermée sur le Veilleur s'abat sur eux, tronc après tronc. */
{const T=TC.egares,CIB=[[498,318,.2,250,34],[738,344,-.28,230,30],[612,342,.34,190,24],[856,356,-.2,190,24],[932,350,.3,170,24]];
 const TW=CIB.map((q,i)=>{const L=q[3],P=[];for(let j=0;j<=10;j++){const v=j/10;P.push([(v-.5)*L,Math.sin(v*4+i*2)*L*.08])}return P});
 const tronc=(c,i,x,y,a,t,part,vif)=>{const q=CIB[i],P=TW[i];const C=Math.cos(a),S=Math.sin(a);const F=[];P.forEach((p,j)=>{if(part!=null&&(p[0]>0)!==!!part)return;F.push([x+p[0]*C-p[1]*S+(HZ(j,i+5)-.5)*16,y+p[0]*S+p[1]*C+q[4]*.3,q[4]*(.5+.5*HZ(j,i)),(24+92*HZ(j,i+2)*HZ(j,i+6)+10*Math.sin(t*15+j*2.3+i))*vif,j*1.7+i])});feu(c,F,t);c.save();c.translate(x,y);c.rotate(a);if(part!=null){c.beginPath();c.rect(part?0:-400,-300,400,600);c.clip()}ribbonR(c,P,q[4]*1.15,q[4]*.3,'#170d07','rgba(255,196,96,.9)',null,true,0);if(part!==1)CF3.bout(c,P,q[4],i);for(let k=0;k<4;k++){const a0=k*2+(HZ(k,i)>.5?1:0),R=P.slice(a0,a0+3).map((p,m)=>[p[0]+HZ(m,k)*8,p[1]+(HZ(k,i+3)-.5)*q[4]*.55]);if(R.length>2){ribbonR(c,R,q[4]*.24,1,'#b4431a',null,null,false,0);ribbonR(c,R,q[4]*.11,.6,'#ffc45e',null,null,false,0)}}c.restore();};
 A.egares={
 mur:u=>sm(w(u,T.mur[0],T.mur[1]))*(1-sm(w(u,T.mur[2],T.mur[3]))),
 derriere(c,u,t){const k=this.mur(u);nuit(c,.3*sm(w(u,.1,.5))*(1-sm(w(u,1.9,2.4))));if(k<=0)return;nuee(c,330,1040,430,330,k,t*1.6,5,['#4a1c0c','#94420f','#e08a2c'],.95);for(let j=0;j<2;j++){const F=[];for(let i=0;i<15;i++){const x=(j?420:390)+i*43+Math.sin(i*3+j)*16,h=((j?120:190)+(j?60:80)*HZ(i,2+j)+24*Math.sin(t*9+i*1.9))*k*Math.sin(Math.PI*(.16+.7*i/14));F.push([x,506+j*14,46+30*HZ(i,4+j),h*(.55+.8*HZ(i,j+8)),i*1.3+j])}feu(c,F,t*.7)}},
 corps(fn,u){const k=this.mur(u),c=X;if(k<=.02){fn();return}corps(c,g=>{X=g;try{fn()}finally{X=c}},{sombre:.5*k,nuit:'18,7,5',bord:[0,4,'#ffbe5a',.95*k],z:[330,40,1130,540]})},
 devant(c,u,t,L,meche){charge(c,L,u,.4);const e=w(u,T.meche[0],T.meche[1]);
   if(e>0&&u<1.3){const at=v=>meche(v),q=e*e*(1.6-.6*e),z=1-sm(w(u,1.05,1.3));FX.ruban(c,v=>at(v)[0],v=>at(v)[1],Math.max(0,q-.34),Math.min(.999,q),1.35*z,t,[[9,FEU[0],1],[6,FEU[1],.85],[2.6,VIF[2],.6]]);{const F=[];for(let i=0;i<26;i++){const v=i/25;if(v>q||v<.3)continue;const p=at(v);F.push([p[0],p[1]+5,(8+6*HZ(i,4))*z,(18+40*HZ(i,2)+8*Math.sin(t*17+i*2.1))*z,i])}feu(c,F,t)}if(e<1){const p=at(Math.min(.999,q));tete_(c,p[0],p[1],10);braises(c,p[0],p[1],(t*2.4)%.45,12,70,4,-1.6,5,.45)}}
   CF3.voute(c,u,t,{T,feu,braises});
   CIB.forEach((q,i)=>{const h=T.coups[i],tl=.4,v=(u-h+tl)/tl;if(v<=0)return;const [hx,hy,a]=q;if(v<1){const y=lp(-150,hy,v*v),aa=a+(1-v)*(i%2?.9:-.9);tronc(c,i,lp(hx-30+60*HZ(i,3),hx,v),y,aa,t,null,1+1.6*v)}
     else{const d=u-h;for(const s of [0,1]){const g=s?1:-1,x=hx+g*(110*d+20*d*d),y=hy-(120+40*HZ(i,7))*d+720*d*d;if(y<H+140)tronc(c,i,x,y,a+g*d*2.4,t,s,.6)}
       coup(c,[hx,hy+6],d,[1.5,1.2,1.1,1,1][i],-Math.PI/2+[.3,-.3,.2,-.2,-.3][i],i*1.3);bois(c,hx,hy,d,i?14:26,i?380:500,i*13+60,-Math.PI/2,3.6,530,['#0c0805','#2b160b','#6b2c0e','#ffb648']);braises(c,hx,hy,d,i?26:44,i?220:320,i*9+7,-Math.PI/2,4,1.5);
       /* le feu au sol, où il est tombé */const f=sm(w(d,.12,.3))*(1-sm(w(d,.8,1.35)));if(f>0){const F=[];for(let k=0;k<7;k++)F.push([hx+(k-3)*23+(HZ(k,i+4)-.5)*18,532,17+14*HZ(k,i),(18+84*HZ(k,i+2)*(1-Math.abs(k-3)*.22)+8*Math.sin(t*13+k*2))*f,k+i*2]);feu(c,F,t)}}})}}}
/* ---- raccord avec le jeu ---- */
/* Égarés, rage 1 : secondes depuis le départ du contre, -1 sinon */
A.u=t=>{const c=S.cfx;return S.ph===1&&S.mode==='play'&&c&&c.kind==='r1'&&t>=c.t0&&t-c.t0<=c.len?t-c.t0:-1};
/* secousse ajoutée à celle du jeu (S.shake) ; un resserrement sec de la vue à chaque coup : [grandissement, centre], ou null */
A.secousse=t=>{const u=A.u(t);return u<0?0:sec(u,TC.egares.coups,13)};
A.cadre=t=>{const u=A.u(t);if(u<0||!LB.access.get('shake'))return null;const z=1+TC.egares.coups.reduce((a,h,i)=>u<h?a:a+(i?.03:.075)*Math.min(1,(u-h)/.04)*Math.exp(-(u-h)*4),0);return z>1.0005?[z,480,Math.min(H-270/z,300)]:null};
/* bouffées cuites pendant la préparation de chaque phase */
A.cuire=ph=>LB.grands.cuire([[['#4a1c0c','#94420f','#e08a2c']],[],[['#33221a','#7a4a26','#c98a44'],['#241d1a','#574a42','#a08f7c']]][ph-1]);
return A})();
