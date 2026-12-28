/* ---------- Le Hub après la fin du Chapitre VII (planche validée docs/planches/hub-apres-fin/, décision docs/decisions/2026-12-28-hub-apres-la-fin.md) ----------
   Chaque fin vue débloque son hub ; le dernier vu s'affiche, un réglage permet d'en changer dès que deux fins ont été vues (SETTINGS_T, 10-hub.js). N'existe que si la tour VII est là.
   Clés écrites par le Chapitre VII (53-final.js) : lb-ch7-fins (liste des fins vues), lb-ch7-hub (celle que montre le hub ; le réglage l'écrit aussi), lb-ch7-fin (la dernière choisie : anciennes sauvegardes).
   FIN7 : l'état. FINS(K) : le dessin, appelé par HB (09-hub-scene.js), qui lui prête sa mer de nuages et ses tours.
   partager : un sentier taillé dans chaque rocher, des habitants qui montent avec leur lanterne, le fanal du I plus fort, quatre veilleurs sous la grande cloche.
   briser : la grande cloche fendue, tout est éteint, l'ombre voile le ciel, ses perles la traversent, la lanterne du Veilleur est blanche.
   porter : seules les tours gardées brillent, une lumière blanche bat sous la grande cloche. */
const FIN7={noms:['partager','briser','porter'],v:'',
  vues(){let L=[];try{L=JSON.parse(LB.store.get('lb-ch7-fins','[]'))}catch(e){}if(!Array.isArray(L))L=[];L.push(LB.store.get('lb-ch7-fin',''));return this.noms.filter(n=>L.includes(n))},
  /* la fin que montre le hub : '' tant qu'aucune n'est vue */
  choix(){const V=this.vues(),h=LB.store.get('lb-ch7-hub','');return V.includes(h)?h:V.includes(LB.store.get('lb-ch7-fin',''))?LB.store.get('lb-ch7-fin',''):V[0]||''},
  /* relue à chaque changement d'état des tours (apply, 10-hub.js) */
  lit(){this.v=TOURS>6&&endSeen(7)&&shown[7]&&shown[7]!=='closed'?this.choix():'';if(this.v)RV.scelle=LB.choixVharos()!=='sacrifier'},
  prend(n){if(!this.vues().includes(n))return;LB.store.set('lb-ch7-hub',n);this.lit()},
  get nuit(){return this.v==='briser'||this.v==='porter'}};
const FINS=K=>{const {TAU,cl,lp,rn,css,ramp,poly,lg,mk}=LB.vol,{twr}=K,O=(c,y,r,g,al)=>glow(c,0,y,r,g,al),lerp2=(a,b,u)=>[lp(a[0],b[0],u),lp(a[1],b[1],u)];
/* temps du dessin : arrêté en mouvement réduit */
const t_=()=>rm()?0:T;
/* planche des habitants (site/src/img/habitants.webp, tirée des films des fins, docs/planches/src-c7-films/gens.js) : 8 colonnes (qui), 8 rangs (le pas) ; chargée quand elle sert */
let gens=null;const HAB={w:80,h:115};
const charge=()=>{if(!gens){gens=new Image();gens.src='img/habitants.webp'}return gens.complete&&gens.naturalWidth>0};
/* l'ombre et ses perles, dans leur repère de film (960 x 540) : copiées de docs/planches/src-c7-films/f8.js, fin Briser */
const OMB=(()=>{const X0=-200,X1=1160,K4={lisse:(c,P)=>LB.vol.trace.lisse(c,P,1)};
const NAP=[[.72,'#2a1c50','#4b3486',0],[.86,'#1a1138','#35245f',2.1],[1,'#110a28','#2a1c4c',4.2]];
function ombreC(c,t,sx,sy,v,o={}){if(v<=0)return;const R=1380,bd=(a,q,ph)=>{const u=Math.sin(a*5+ph+t*.25)*.5+Math.sin(a*11-ph*2-t*.35)*.28+Math.sin(a*19+ph*3+t*.5)*.07;return Math.max(0,R*q*(1+.24*u*(1-.35*q))*(.78+.22*Math.abs(Math.sin(a))+.2*Math.abs(Math.cos(a))))},A0=-Math.PI-.62,A1=.62,N=110;
 for(const [i,[r_,fo,cl_,ph]] of NAP.entries()){const q=Math.pow(cl((v*1.22-i*.1)),1.25);if(q<=.004)continue;const P=[];for(let j=0;j<=N;j++){const a=lp(A0,A1,j/N),d=bd(a,q,ph);P.push([sx+Math.cos(a)*d,sy+Math.sin(a)*d*.86])}const g=c.createRadialGradient(sx,sy,10,sx,sy,Math.max(20,R*q));g.addColorStop(0,'#07040f');g.addColorStop(.55,fo);g.addColorStop(.93,cl_);g.addColorStop(1,i?cl_:'#6a4fb0');c.save();c.globalAlpha=[.8,.86,.92][i];const p=new Path2D();p.moveTo(sx,sy+30);P.forEach((z,j)=>{if(!j){p.lineTo(...z);return}const b=P[j-1];p.quadraticCurveTo(b[0],b[1],(b[0]+z[0])/2,(b[1]+z[1])/2)});p.lineTo(sx,sy+30);c.fillStyle=g;c.fill(p);
  /* des plis d'encre à l'intérieur, qui coulent vers le bord */c.clip(p);const r=rn(41+i);for(let j=0;j<11;j++){const a=lp(A0+.1,A1-.1,(j+.5*r())/11),L=[],l=R*q*(.6+.4*r());for(let m=0;m<=9;m++){const u=m/9,b=a+.34*Math.sin(u*3.4+ph+j)+.05*Math.sin(t*.4+j);L.push([sx+Math.cos(b)*l*u,sy+Math.sin(b)*l*u*.86])}const w_=(34+90*r())*(.3+q);const e1=[],e2=[];L.forEach((z,m)=>{const u=m/9,k=w_*Math.sin(Math.PI*Math.pow(u,.8));e1.push([z[0]-k*.5,z[1]-k*.4]);e2.push([z[0]+k*.5,z[1]+k*.4])});K4.lisse(c,[...e1,...e2.reverse()],1);c.fillStyle=j%2?['rgba(128,98,206,.2)','rgba(84,72,176,.2)'][(j>>1)&1]:'rgba(4,2,12,.34)';c.fill()}c.restore();
  /* les volutes du front : des langues d'encre qui s'enroulent, un liseré pâle du côté de la nuit claire */if(q<.98)for(let j=0;j<8;j++){const sg=j%2?1:-1,a=lp(A0+.2,A1-.2,(j+.5)/8)+.09*Math.sin(j*5+i*2),d=bd(a,q,ph),l=(60+330*q)*(.7+.3*Math.sin(j*3+i)),A=[],B_=[];for(let m=0;m<=14;m++){const u=m/14,th=a+sg*(.5+2.7*u*u+.16*Math.sin(t*.9+j)),x0=sx+Math.cos(a)*d*.9,y0=sy+Math.sin(a)*d*.9*.86,R_=l*u*(1-.42*u),x=x0+Math.cos(th)*R_,y=y0+Math.sin(th)*R_*.9,k=(16+58*q)*Math.pow(1-u,.8);A.push([x+Math.cos(th+1.57)*k*.5,y+Math.sin(th+1.57)*k*.5]);B_.push([x-Math.cos(th+1.57)*k*.5,y-Math.sin(th+1.57)*k*.5])}c.save();c.globalAlpha=[.8,.86,.92][i];K4.lisse(c,[...A,...B_.slice().reverse()],1);c.fillStyle=['#35245f','#1f1440','#130b2a'][i];c.fill();c.restore()}}
 if(o.perles!==0)perlC(c,t,sx,sy,v,o.perles||1)}
const PER=(()=>{const r=rn(808),L=[];for(let i=0;i<92;i++)L.push([r(),.035+.035*r(),r(),r(),r()]);return L})();
const perlC=(c,t,sx,sy,v,al)=>{const P=(p,u)=>{const a=lp(-Math.PI-.02,.02,p[0])+.3*Math.sin(u*4+p[3]*TAU),d=1300*Math.pow(u,1.35);return[sx+Math.cos(a)*d,sy-12+Math.sin(a)*d*.8]};c.save();for(const p of PER){const u=(p[2]+t*p[1])%1;if(u>v*1.02||u<.03)continue;const [x,y]=P(p,u),z=(.8+4.4*u)*(.45+1.1*p[4]*p[4]),A=al*Math.min(1,(u-.03)*9)*(.72+.28*Math.sin(t*2.4+p[3]*9));if(x<X0-20||x>X1+20||y<-20)continue;const q=P(p,Math.max(0,u-.016)),g=lg(c,q[0],q[1],x,y,[[0,'rgba(255,236,196,0)'],[1,`rgba(255,236,196,${.3*A})`]]);c.strokeStyle=g;c.lineCap='round';c.lineWidth=z*.9;c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(x,y);c.stroke();LB.da.glow(c,x,y,z*6,'255,228,176',.5*A);c.fillStyle=`rgba(255,250,232,${A})`;c.beginPath();c.arc(x,y,z,0,TAU);c.fill()}c.restore()};
return{ombreC,perlC}})();
/* un habitant des fins (gens.js), pieds en x, y ; h sa taille ; sa petite lanterne éclaire autour d'elle */
function habitant(c,q,x,y,h,sens,ph){if(!charge())return;const k=h/175,j=((ph%1+1)%1*8)|0;c.save();c.translate(x,y);c.scale(sens<0?k:-k,k);c.drawImage(gens,q*HAB.w,j*HAB.h,HAB.w,HAB.h,-85,-218,160,230);c.restore()}
/* ---- Partager : un sentier taillé dans le rocher. Il entaille la roche (paroi d'ombre au fond, marches, bord épais), casse à chaque facette, monte vers la droite et passe derrière.
   PASSE : [y du bord à gauche, au milieu (l'œil est au-dessus : le devant descend), à droite] ; VX : arêtes du rocher, de -1 (gauche) à 1 (droite). taille() est peinte dans le calque de la tour, avec le rocher. ---- */
const PASSE=[[62,60,45],[37.5,36,22]],VX=[-1,-.72,-.3,.14,.56,.84,1],GEO={};
const hauteur=(P,X)=>{const [a,m,b]=P,f=x=>{const u=(x+1)/2;return lp(a,b,u)+(m-(a+b)/2)*(1-x*x)};for(let i=0;i<VX.length-1;i++)if(X<=VX[i+1]||i===VX.length-2){const u=(X-VX[i])/(VX[i+1]-VX[i]);return lp(f(VX[i]),f(VX[i+1]),u)}};
const PROF=6.4,VUE=.5,NM=17;
function taille(c,n,o){const {side,R,fond:ru}=o,cv=c.canvas,m=c.getTransform(),K2=2,z=mk(200*K2,60*K2),zc=z.getContext('2d',{willReadFrequently:true});zc.setTransform(K2,0,0,K2,100*K2,-10*K2);LB.vol.rocher(zc,o);   /* sa silhouette, lue sur un petit calque : 2 points par unité, de y = 10 à 70 */
  const im=zc.getImageData(0,0,z.width,z.height).data,bords=y=>{let a=1e9,b=-1e9;const r=Math.round((y-10)*K2);for(let x=0;x<z.width;x++)if(im[(r*z.width+x)*4+3]>200){if(x<a)a=x;if(x>b)b=x}return[a/K2-100,(b+1)/K2-100]};
  /* bord du rocher : une droite de chaque côté, au plus près de sa silhouette */
  const A=[14,24,34,44,54,64].map(y=>[y,...bords(y)]),dr=k=>{let sx=0,sy=0,sz=0,sq=0;A.forEach(q=>{sx+=q[0];sy+=q[k];sz+=q[0]*q[k];sq+=q[0]*q[0]});const N=A.length,b=(N*sz-sx*sy)/(N*sq-sx*sx);return y=>(sy-b*sx)/N+b*y},xl0=dr(1),xr0=dr(2),xl=y=>xl0(y)-1,xr=y=>xr0(y)+1.2,
    pt=(P,X,d,h)=>{const y=hauteur(P,X),a=xl(y),b=xr(y),co=Math.sqrt(Math.max(0,1-X*X));return[lp(a,b,(X+1)/2)-X*d,y-co*d*VUE-(h||0)]};
  GEO[n]={pt};
  /* les entailles des bords : le rocher rentre d'une marche, on voit la mer derrière */
  c.save();c.globalCompositeOperation='destination-out';c.fillStyle='#000';for(const P of PASSE)for(const z of[-1,1]){const y=hauteur(P,z),x=(z<0?xl:xr)(y),H_=Math.min(14.5,y-9.5);poly(c,[[x+z*9,y-.2],[x-z*PROF*.8,y-.2],[x-z*(PROF*.8+.6),y-H_*.55],[x-z*PROF*.45,y-H_+1.6],[x+z*9,y-H_-.6]],'#000')}c.restore();
  /* le reste dans un calque, pris par la même brume que le rocher */
  const e=mk(cv.width,cv.height),q=e.getContext('2d'),r=rn(n*31+5);q.setTransform(m);const lum=X=>.5+.5*X*side;
  for(const P of PASSE){const haut=X=>{const y=hauteur(P,X);return Math.max(8.5,Math.min(14.8,y-Math.sqrt(1-X*X)*PROF*VUE-9.6))};
    for(let f=0;f<VX.length-1;f++){const a=VX[f],b=VX[f+1],M=(a+b)/2,A0=pt(P,a,PROF),B0=pt(P,b,PROF),ha=haut(a),hb=haut(b),A1=[A0[0],A0[1]-ha],B1=[B0[0],B0[1]-hb],v=.07+.13*lum(M);
      /* la paroi, au fond de l'entaille : dans l'ombre, un pan par facette, deux ou trois cassures */
      const j=1.1*(r()-.5),mid=[lp(A1[0],B1[0],.4+.2*r()),lp(A1[1],B1[1],.5)+(f===0||f===VX.length-2?0:.5+1.1*r())];poly(q,[A0,B0,B1,mid,A1],css(ramp(R,v+(f%2?.05:0))));
      poly(q,[lerp2(A0,B0,.12),lerp2(A0,B0,.12+.3*r()+.12),lerp2(A1,B1,.42+j*.1),lerp2(A1,B1,.2)],css(ramp(R,v+.07)));poly(q,[lerp2(A0,B0,.62),lerp2(A0,B0,.9),lerp2(A1,B1,.8),lerp2(A1,B1,.7)],css(ramp(R,v+.045)));
      /* ombre du surplomb sous l'arête du haut */const S_=.36;poly(q,[A1,mid,B1,lerp2(B1,B0,S_),lerp2(mid,lerp2(A0,B0,.5),S_*.8),lerp2(A1,A0,S_)],'rgba(4,6,18,.5)');
      if(f){q.strokeStyle='rgba(3,5,16,.7)';q.lineWidth=.7;q.beginPath();q.moveTo(...A0);q.lineTo(...A1);q.stroke();q.strokeStyle=css(ramp(R,.42+.2*lum(M)),.5);q.lineWidth=.45;q.beginPath();q.moveTo(A0[0]+.5,A0[1]);q.lineTo(A1[0]+.5,A1[1]+3);q.stroke()}
      /* l'arête du haut, cassée : la roche du dessus prend la lune */q.lineJoin='round';q.strokeStyle=css(ramp(R,.62+.33*lum(M)),.95);q.lineWidth=.8;q.beginPath();q.moveTo(...A1);q.lineTo(...mid);q.lineTo(...B1);q.stroke()}
    /* les marches, du bas vers le haut : contremarche, dessus, tranche */
    for(let i=0;i<NM;i++){const X0=i/NM*2-1,X1=(i+1)/NM*2-1,M=(X0+X1)/2,y=hauteur(P,M),o0=pt(P,X0,0),o1=pt(P,X1,0),i0=pt(P,X0,PROF),i1=pt(P,X1,PROF),dy=y-(o0[1]+o1[1])/2,yo=(o0[1]+o1[1])/2,yi=(i0[1]+i1[1])/2,l=lum(M),u=.03*(r()-.5);
      const D=[[o0[0],yo],[o1[0],yo],[i1[0],yi],[i0[0],yi]];poly(q,D,css(ramp(R,.5+.2*l+u*4)));{const g=(a,b,k)=>lerp2(lerp2(a,b,k),lerp2(D[3],D[2],k),.5),w=.2+.5*r();poly(q,[lerp2(D[0],D[1],w),D[1],D[2],g(D[0],D[1],w+.12)],css(ramp(R,.56+.24*l+u*2)));q.fillStyle='rgba(6,9,24,.2)';q.beginPath();q.ellipse(lp(D[0][0],D[1][0],.5),lp(yo,yi,.45),Math.abs(o1[0]-o0[0])*.3,.5,0,0,TAU);q.fill()}
      if(i<NM-1){const M2=M+2/NM,n0=(pt(P,X1,0)[1]+pt(P,X1+2/NM,0)[1])/2,n1=(pt(P,X1,PROF)[1]+pt(P,X1+2/NM,PROF)[1])/2,up=yo-n0;if(up>.05)poly(q,[[o1[0],yo],[i1[0],yi],[i1[0],n1],[o1[0],n0]],css(ramp(R,.24+.14*(1-l))));else poly(q,[[o1[0]-.25,yo],[o1[0]+.1,yo],[i1[0]+.1,yi],[i1[0]-.25,yi]],'rgba(6,9,22,.55)')}
      /* tranche : la pierre du bord, irrégulière, puis son ombre sur la roche */const t0=2.6+1.1*r(),t1=2.6+1.1*r();poly(q,[[o0[0],yo+t0-.4],[o1[0],yo+t1-.4],[o1[0],yo+5.4],[o0[0],yo+5.4]],'rgba(5,8,22,.3)');poly(q,[[o0[0],yo],[o1[0],yo],[o1[0],yo+t1],[o0[0],yo+t0]],css(ramp(R,.2+.26*l+u)));
      q.strokeStyle=css(ramp(R,.97),.55+.35*l);q.lineWidth=.55;q.lineCap='butt';q.beginPath();q.moveTo(o0[0],yo+.1);q.lineTo(o1[0],yo+.1);q.stroke()}}
  q.globalCompositeOperation='source-atop';q.fillStyle=lg(q,0,4+88*.3,0,92,[[0,css(ru,0)],[1,css(ru,.96)]]);q.fillRect(-90,4,180,110);
  c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(e,0,0);c.restore();e.width=0}
/* ceux qui montent : pieds au milieu de la marche. La lueur éclaire la paroi et les marches autour d'eux */
const QUI=[0,2,3,1,4,7,5,6,1,0,3,7,2,4,6];
function sentier(c,x,y,s,n){const G=GEO[n];if(!G)return;c.save();c.translate(x,y);c.scale(s,s);const L=[];
  PASSE.forEach((P,k)=>{for(let i=0;i<4;i++){const X=((i*.5+.12*Math.sin(i*5+n+k)+t_()*.055+n*.17+k*.21)%2+2)%2-1;L.push([P,X,k*4+i])}});
  for(const [P,X,i] of L){const f=cl((.97-Math.abs(X))*14);if(f<=0)continue;const u=(X+1)/2*NM,m_=Math.floor(u),st=(m_+.5+cl((u-m_-.72)/.28))/NM*2-1,a=G.pt(P,X,PROF*.42),b=G.pt(P,st,PROF*.42),h=12.4;c.globalAlpha=f;
    c.save();c.globalCompositeOperation='screen';c.translate(a[0]+3,b[1]-5);O(c,0,15,'255,176,84',.5*f);c.translate(0,5);c.scale(1,.32);O(c,0,17,'255,196,110',.6*f);c.restore();
    habitant(c,QUI[(i+n*3)%15],a[0],b[1]+.2,h,1,X/.15+i*.37);c.save();c.translate(a[0]+3.1,b[1]-5.2);O(c,0,4.6,'255,232,170',.8*f);c.restore()}
  c.globalAlpha=1;c.restore()}
/* Partager : ils veillent sous la grande cloche, derrière la balustrade */
function veilleurs(c){[[-20,3,1],[-10.5,1,1],[11,6,-1],[21,0,-1]].forEach(([x,q,d],i)=>{c.save();c.translate(x+d*2.6,-268);O(c,0,13,'255,196,104',.55);c.restore();habitant(c,q,x,-259,20,d,i*.25);c.save();c.translate(x+d*4.8,-269);O(c,0,5,'255,234,176',.9);c.restore()})}
/* Partager : le fanal de la montagne, plus fort. La lumière sort de la baie et prend ce qu'elle touche */
function fanal(c,x,y,s){const v=1+.05*Math.sin(t_()*2.3)+.03*Math.sin(t_()*5.1);c.save();c.translate(x,y);c.scale(s,s);c.save();c.globalCompositeOperation='screen';c.translate(0,-107);O(c,0,175*v,'255,150,70',.55);O(c,0,80*v,'255,180,96',.6);O(c,0,26,'255,232,180',.45);c.restore();
  c.save();c.globalCompositeOperation='screen';c.translate(0,62);c.scale(1,.3);O(c,0,120*v,'255,150,80',.5);c.restore();c.restore()}
/* Briser : la grande cloche fendue. Un vrai morceau manque au bord, la fente monte dans l'or, on voit l'intérieur noir */
const CASSE=[[1.2,27],[2.6,23],[1,19.6],[3.4,15.6],[1.8,11.8],[3.4,8.4],[2.6,4.6],[4.6,8.6],[3.6,11.8],[5.6,15.2],[4.4,19],[7.4,21.4],[8.2,27]];
let clo=null;const fendue=(c,CL7,OR)=>{const k=12;if(!clo){clo=mk(34*k,36*k);const q=clo.getContext('2d');q.scale(k,k);q.translate(17,5);
    q.fillStyle=css('#2a2530');q.fill(CL7);q.save();q.clip(CL7);
    for(const [x,w,f,a] of[[-14,6,OR[0],.9],[-8.5,4.5,OR[1],.75],[-4.5,3,OR[0],.6],[1.5,5,OR[1],.6],[7,2,'#8c86a4',.7]]){q.fillStyle=css(f,a);q.fillRect(x,-4,w,32)}
    q.fillStyle='rgba(198,176,132,.5)';q.fillRect(-14,22.4,28,2.4);q.fillStyle='rgba(12,9,22,.5)';q.fillRect(-14,15.8,28,.8);q.fillStyle='rgba(198,176,132,.42)';q.fillRect(-14,16.6,28,.8);q.fillStyle='rgba(10,8,24,.38)';q.fillRect(-14,-4,28,9);q.restore();
    /* le bord droit, pris par la nuit */q.strokeStyle='rgba(196,206,246,.8)';q.lineWidth=.55;q.stroke(new Path2D('M1.6 1.5Q7 2.6 8 11Q8.8 20 12.4 24.8'));
    q.globalCompositeOperation='destination-out';const p=new Path2D();CASSE.forEach((z,i)=>i?p.lineTo(...z):p.moveTo(...z));p.closePath();q.fill(p);
    q.globalCompositeOperation='destination-over';q.save();q.fillStyle='#06040d';q.fill(p);q.restore();q.globalCompositeOperation='source-over';
    /* épaisseur du bronze, du côté gauche de la cassure ; éclats le long de la fente */for(let i=0;i<6;i++){const a=CASSE[i],b=CASSE[i+1];poly(q,[a,b,[b[0]+.9,b[1]+.2],[a[0]+1.1,a[1]]],i%2?'#b08a54':'#7c5d3a')}
    for(let i=7;i<12;i++){const a=CASSE[i],b=CASSE[i+1];q.strokeStyle='rgba(244,220,164,.9)';q.lineWidth=.4;q.beginPath();q.moveTo(...a);q.lineTo(...b);q.stroke()}
    q.strokeStyle='#0a0713';q.lineWidth=.5;q.lineJoin='miter';q.beginPath();q.moveTo(2.6,4.8);q.lineTo(1.4,3);q.lineTo(2,1);q.moveTo(1.8,11.8);q.lineTo(-1.6,9.8);q.lineTo(-3,6.6);q.moveTo(5.6,15.2);q.lineTo(7.4,13.6);q.stroke();q.globalCompositeOperation='destination-out';q.fillRect(-17,25.1,34,8);
      const g=mk(clo.width,clo.height),y=g.getContext('2d');y.filter='brightness(1.9)';y.drawImage(clo,0,0);clo=g}
  c.drawImage(clo,-17,-5,34,36)};
/* Briser : l'ombre voile le ciel, ses perles de lumière la traversent ; elle sort de la septième tour */
let omC=null,omS=null;function ombre(c){const t=geo.towers[6],k=Math.max(W/960,geo.hz/250),h=geo.hz+H*.16+40;if(omS!==geo){omS=geo;const q0=mk(W+80,h),q=q0.getContext('2d');q.translate(40+t.x,40+geo.hz*1.06);q.scale(k,k);q.translate(-430,-480);OMB.ombreC(q,30,430,480,1,{perles:0});omC=mk(q0.width,q0.height);const z=omC.getContext('2d');z.filter='brightness(2.3) saturate(1.1)';z.drawImage(q0,0,0);q0.width=0}
  c.drawImage(omC,-40,-40,W+80,h);
  /* elle se perd dans la brume de l'horizon */c.fillStyle=lg(c,0,geo.hz*.78,0,geo.hz+H*.08,[[0,'rgba(30,26,66,0)'],[1,'rgba(52,50,104,.9)']]);c.fillRect(-40,geo.hz*.78,W+80,geo.hz*.22+H*.16)}
/* les perles : après la nuit, elles éclairent d'elles-mêmes ; aucune devant une tour. Un calque, repeint une fois par image (une image se peint en plusieurs zones) */
let pe=null,peT=-1;function perles(c,par){const t=geo.towers[6],k=Math.max(W/960,geo.hz/250),h=geo.hz*1.02,w=Math.ceil(W*D),e=Math.ceil(h*D);if(!pe)pe=mk(1,1);
  if(peT!==T||pe.width!==w||pe.height!==e){peT=T;pe.width=w;pe.height=e;const q=pe.getContext('2d');q.scale(D,D);q.save();q.translate(t.x,geo.hz*1.06);q.scale(k,k);q.translate(-430,-480);OMB.perlC(q,t_()+30,430,480,1,1);OMB.perlC(q,t_()+47,430,480,1,.7);q.restore();
    q.globalCompositeOperation='destination-out';geo.towers.forEach((o,i)=>{const g=twr(i);for(const l of[g.e,g.av])if(l)q.drawImage(l,o.x+par(o)+g.ox,o.y+g.oy,g.w,g.h)})}
  c.drawImage(pe,0,0,W,h)}
/* Briser : la lumière de la lanterne sur la pierre, blanche */
const lanB=new WeakMap(),lanterne=l=>{let e=lanB.get(l);if(!e){e=mk(l.width,l.height);const q=e.getContext('2d');q.filter='grayscale(1) brightness(1.5)';q.drawImage(l,0,0);q.filter='none';q.globalCompositeOperation='source-atop';q.fillStyle='rgba(176,200,255,.35)';q.fillRect(0,0,l.width,l.height);lanB.set(l,e)}return e};
function blanche(c,x,y,S){c.save();c.globalCompositeOperation='screen';glow(c,x,y,230*S,'150,176,255',.3);glow(c,x,y,110*S,'206,222,255',.6);c.restore();glow(c,x,y,46*S,'226,236,255',.7);glow(c,x,y,17*S,'255,255,255',.95)}
/* Porter : sa lanterne blanche, montée là-haut et pendue à la clé de l'arche, devant la cloche ; c'est elle, la lumière de la tour, et elle bat (Kevin, 28 déc. 2026). lampe : l'objet, derrière la balustrade ; coeur : ce qu'elle éclaire */
const FER=LB.chaine.de('#3a4058','#cdd6f2'),LP={y:-272,k:.46,cle:-302},bat=()=>.5+.5*Math.sin(t_()*TAU/HUB_T.beat*.5);
function lampe(c){const a=rm()?0:.035*Math.sin(t_()*.8),L=LP.y-LP.cle,p=bat();c.save();c.translate(0,LP.cle);c.rotate(a);O(c,L,30,'236,242,255',.75);FER.fil(c,[[0,0],[0,L-32*LP.k]],1.15,.5);c.translate(0,L);c.scale(LP.k,LP.k);LB.drawLantern(c,0,0,.25+.3*p,'#f4f8ff',0,1);c.restore()}
function coeur(c){const p=bat();O(c,LP.y,44+12*p,'214,226,255',.3+.2*p);O(c,LP.y+1,8+3*p,'250,252,255',.55+.3*p)}
/* Porter : il n'est plus là. Son bâton reste, appuyé contre un merlon, sans sa lanterne.
   A : {pied, mur (pied du mur sous l'appui), appui (arête du merlon), k} à l'écran */
let ba=null;function baton(c,A){const {pied:p,mur:m,appui:a,k}=A,L=Math.hypot(a[0]-p[0],a[1]-p[1]),u=[(a[0]-p[0])/L,(a[1]-p[1])/L],q=[p[0]+u[0]*140*k,p[1]+u[1]*140*k];
  /* ombre : large et douce au pied, serrée là où le bois touche la pierre */
  c.save();c.lineCap='butt';c.lineJoin='round';for(const [w,o,e] of[[1,1,.2],[.62,.8,.24],[.3,.55,.3]]){const d=9*k*o,z=7*k*w;poly(c,[[p[0]-d*.35-z*.4,p[1]],[p[0]-d*.35+z*.4,p[1]],[m[0]-d+z,m[1]],[a[0]+1.6*k,a[1]+1],[a[0]-2.6*k,a[1]+1],[m[0]-d-z,m[1]]],`rgba(4,6,18,${e})`)}
  c.fillStyle='rgba(4,6,18,.5)';for(const [x,y] of[[9,2.6],[5.5,1.6]]){c.beginPath();c.ellipse(p[0]-1.5*k,p[1]+.4*k,x*k,y*k,0,0,TAU);c.fill()}c.restore();
  /* il n'a plus que la lumière de la lune : peint une fois, puis assombri */
  const w=100*k,h=200*k,n=Math.ceil(w*D),v=Math.ceil(h*D);if(!ba)ba=mk(1,1);if(ba.width!==n||ba.height!==v){ba.width=n;ba.height=v;const b=ba.getContext('2d');b.scale(D*k,D*k);b.translate(30,190);LB.watcherBaton(b,[0,0],[(q[0]-p[0])/k,(q[1]-p[1])/k],t_(),{lamp:false});
    b.setTransform(1,0,0,1,0,0);b.globalCompositeOperation='source-atop';b.fillStyle='rgba(18,24,58,.36)';b.fillRect(0,0,n,v);b.globalCompositeOperation='source-over'}
  c.drawImage(ba,p[0]-30*k,p[1]-190*k,w,h);
  /* la pierre mord un peu le fût, à l'arête */c.strokeStyle='rgba(4,6,18,.55)';c.lineWidth=1.1*k;c.beginPath();c.moveTo(a[0]-3.4*k,a[1]+.8*k);c.lineTo(a[0]+3.2*k,a[1]+.8*k);c.stroke()}
/* rend ses calques quand le hub montre autre chose */
function libere(){for(const e of[omC,pe,ba])if(e)e.width=0;omC=omS=pe=ba=null;peT=-1}
return{taille,perles,sentier,veilleurs,fanal,fendue,ombre,lanterne,blanche,baton,lampe,coeur,libere}};
