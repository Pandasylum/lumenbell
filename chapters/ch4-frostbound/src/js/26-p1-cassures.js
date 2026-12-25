/* ---------- DF : ce que les trois déferlantes font à la terrasse (phase I, dernier assaut) ----------
   Le sol cède dans ses joints, en avant du front ; chaque cassure est fixe dans la dalle, elle ne glisse plus avec la glace. Des dalles se soulèvent, d'autres s'enfoncent ; tout reste. */
const DF=(()=>{const {HZ,lp}=LB.grands,TE=K4.T,PO=K4.poly,{RG,TL,PAL,HS,PX,LU,YA}=P1D,S=P1D.S,E=P1D.E,AV=175,off=i=>(i%2)*TL/2+i*13;
const TON=()=>['#040d22',TE('pierre',.2),'rgba(150,196,222,.62)'];
/* rangs de joints suivis par chaque vague : la deuxième, haute, ne prend que le fond */
const LIGNES=[[[3,11],[1,12]],[[1,21],[2,22]],[[4,31],[2,32]]];
/* un trajet : le long d'un lit de dalles, puis par un joint montant ; parfois une dalle casse en travers. (u, y), de droite à gauche */
function trajet(U0,U1,j,sd){let y=j,u=U0,n=0;const P=[[u,RG[y]]];while(u>U1&&n++<60){const h=HZ(n,sd),g=HZ(n,sd+50),haut=g<.5?y-1:y,/* la dalle au-dessus ou au-dessous du lit */ i=Math.max(0,Math.min(4,haut)),x=(Math.ceil((u-off(i))/TL)-1)*TL+off(i),z=i<y?y-1:y+1;
    if(h<.42&&z>=1&&z<=4&&x<u-6){P.push([x,RG[y]]);P.push([x+(HZ(n,sd+9)-.5)*3,RG[z]]);y=z;u=x}
    else if(h<.62&&z>=1&&z<=4){const v=u-TL*(.7+.5*HZ(n,sd+7));P.push([lp(u,v,.45),lp(RG[y],RG[z],.4)]);P.push([lp(u,v,.62),lp(RG[y],RG[z],.72)]);P.push([v,RG[z]]);y=z;u=v}
    else{u-=TL*(.6+.5*g);P.push([u,RG[y]])}}return P}
const quad=(k,i,cam)=>{const a=k*TL+off(i)-cam,b=a+TL,y0=RG[i]+.8,y1=RG[i+1]-.9;return[[PX(a,y0)+.8,y0],[PX(b,y0)-.8,y0],[PX(b,y1)-1,y1],[PX(a,y1)+1,y1]]};
/* le ton exact de la dalle du jeu (P1D.dalles), pour qu'elle reste la même pierre une fois déplacée ; d : un peu plus claire si elle se tourne vers la lune */
const ton=(k,i,q,lan,d)=>{const h=HS(k,i),ym=(RG[i]+RG[i+1])/2,xm=(q[0][0]+q[1][0]+q[2][0]+q[3][0])/4,m=1-Math.min(1,Math.abs(xm-LU[0]-(ym-YA)*.1)/(430+i*30)),z=Math.hypot((xm-lan)/190,(ym-412)/62),w=z<1?Math.round((1-z)*(1-z)*.75*7+1.6*(1-z)+h*.7):0,v=Math.round((.2+.52*m*m*(3-2*m)+.13*(h-.5)-.02*i+(d||0))*23);return PAL[Math.max(0,Math.min(7,w))*24+Math.max(0,Math.min(23,v))]};
/* une dalle déplacée : le trou, sa tranche, son dessus. a : 0 à 1 ; g : genre */
function dalle(c,k,i,cam,lan,a,g){const q=quad(k,i,cam);if(q[1][0]<-E-20||q[0][0]>960+E+20)return;const s=S((RG[i]+RG[i+1])/2),h=q[2][1]-q[0][1],j=k*7+i*31;PO(c,q,'#050f26');
  if(g===0){/* soulevée : le bord proche se dresse, on voit son épaisseur ; elle porte une ombre */const l=(5+6*HS(j,3))*s*a,r=(HS(j,5)-.5)*5*s*a,P=[[q[0][0]+1,q[0][1]+.5],[q[1][0]-1,q[1][1]+.5],[q[2][0]-1.5,q[2][1]-l-r],[q[3][0]+1.5,q[3][1]-l+r]],ep=4.2*s;
    c.fillStyle='rgba(4,12,34,.42)';c.beginPath();c.moveTo(q[3][0],q[3][1]);c.lineTo(q[2][0],q[2][1]);c.lineTo(q[2][0]-16*a*s,q[2][1]+7*a*s);c.lineTo(q[3][0]-16*a*s,q[3][1]+7*a*s);c.fill();
    PO(c,[P[1],[P[1][0],P[1][1]+ep*.6],[P[2][0],P[2][1]+ep],P[2]],TE('pierre',.62));PO(c,[P[3],P[2],[P[2][0],P[2][1]+ep],[P[3][0],P[3][1]+ep]],TE('pierre',.17));
    PO(c,P,ton(k,i,q,lan,.05));c.strokeStyle='rgba(200,228,238,.6)';c.lineWidth=1.1;c.beginPath();c.moveTo(P[3][0],P[3][1]);c.lineTo(P[2][0],P[2][1]);c.lineTo(P[1][0],P[1][1]);c.stroke()}
  else{/* enfoncée, cassée en deux : la tranche des voisines se voit au fond */const l=(4+4*HS(j,4))*s*a,z=.35+.3*HS(j,6),A=[lp(q[0][0],q[1][0],z),q[0][1]],B=[lp(q[3][0],q[2][0],z-.16),q[2][1]],M=[(A[0]+B[0])/2+6*s*a,(A[1]+B[1])/2+1];
    c.save();c.beginPath();q.forEach((p,n)=>n?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.clip();PO(c,[q[0],q[1],[q[1][0],q[1][1]+l+1],[q[0][0],q[0][1]+l+1]],TE('pierre',.26));
    PO(c,[[q[0][0],q[0][1]+l],[A[0]-1.5*a,A[1]+l*1.1],[M[0]-1.5*a,M[1]+l*.8],[B[0]-1.5*a,B[1]+l*.5],[q[3][0],q[3][1]+l*.5]],ton(k,i,q,lan,-.06));PO(c,[[A[0]+1.5*a,A[1]+l*.5],[q[1][0],q[1][1]+l*.4],[q[2][0],q[2][1]+l*1.2],[B[0]+1.5*a,B[1]+l*1.3],[M[0]+1.5*a,M[1]+l*.8]],ton(k,i,q,lan,-.12));
    c.strokeStyle='rgba(236,248,244,.6)';c.lineWidth=1;c.beginPath();c.moveTo(A[0]+1.5*a,A[1]+l*.5);c.lineTo(M[0]+1.5*a,M[1]+l*.8);c.lineTo(B[0]+1.5*a,B[1]+l*1.3);c.stroke();c.restore()}}
/* q : une vague ; elle s'inscrit dans F.casse, et n'en sort plus */
function note(F,q,T){const L=F.casse||(F.casse=[]);let z=L.find(x=>x.q===q);if(!z){const U0=q.b.u-50,U1=Uh(q.ch,VY)-AV-40;z={q,k:q.i,tl:q.th-P1T.ult.vol,U0,V:LIGNES[q.i].map(([j,s])=>LB.fx.casse(trajet(U0+30,U1-700,j,s),13,2.4,s))};L.push(z);if(L.length>6)L.shift()}}
/* seul : les cassures sans les dalles */
function sol(c,F,T,cam,lan,seul){if(!F.casse)return;const T3=TON();for(const z of F.casse){const Ui=Uh(z.q.ch,VY),v=(Ui-z.U0)/P1T.ult.vol,d=Math.max(0,T-z.tl);if(T<z.tl)continue;const Uf=z.U0+v*Math.min(d,P1T.ult.vol*1.12),bout=Uf-AV*Math.min(1,d/.3);
    /* les dalles touchées par ses trajets */
    const vu=new Set();for(const P of z.V)for(const p of P){if(p[0]<Uf+10)break;const i=RG.findIndex((r,n)=>p[1]>=r-.6&&(n===5||p[1]<RG[n+1]-.6));for(const m of [i-1,i]){if(m<0||m>4)continue;const k=Math.floor((p[0]-off(m))/TL),id=k*10+m;if(vu.has(id))continue;vu.add(id);if(seul)continue;const h=HS(k*3+z.k*17,m+40);if(h>.34||z.k===1&&RG[m+1]>VY)continue;const u=k*TL+off(m)+TL/2;dalle(c,k,m,cam,lan,es((u-Uf)/Math.abs(v)/.16),h<.19?0:1)}}
    z.V.forEach((P,n)=>{const L=[];for(const p of P){const x=PX(p[0]-cam,p[1]);if(p[0]<bout)break;if(x>-E-60&&x<1020+E)L.push([x,p[1],p[2],p[0]])}if(L.length>1)LB.fx.fente(c,L,i=>{const u=L[i][3],o=Math.min(1,(u-bout)/AV);return S(L[i][1])*(3.6-.8*n)*Math.pow(o,.8)*(u>Uf?.85:1)},T3,z.k*9+n,.5)});
    /* éclats de pierre au pied des cassures */
    for(const P of z.V)for(let i=6;i<P.length;i+=11){const p=P[i];if(p[0]<Uf)break;const x=PX(p[0]-cam,p[1]);if(x<-E-20||x>980+E)continue;const s=S(p[1]);FS4.gravat(c,x+10*(HZ(i,3)-.5),p[1]+(4+5*HZ(i,4))*s,(3+4*HZ(i,5))*s,(2.4+3*HZ(i,6))*s,i,i+z.k*40)}}}
/* la crevasse s'annonce : les dalles qui vont tomber blanchissent de givre et s'affaissent, leurs joints s'ouvrent. g : la brèche ; a : 0 à 1, son avance ; bord : ses deux lèvres, celles de la brèche à venir ; f_ : le givre et la lueur, qui montent jusqu'à l'ouverture */
function annonce(c,F,g,cam,a,lan,bord,T){const f_=es((T-(g.t-2.2))/.8),T3=['#1b6a9c','#86d8ee','rgba(236,250,250,.75)'],[G,D]=bord;c.save();c.beginPath();G.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));D.slice().reverse().forEach(p=>c.lineTo(p[0],p[1]));c.closePath();c.clip();
  for(let i=0;i<5;i++)for(let k=Math.floor((g.u-off(i))/TL)-1;k*TL+off(i)<g.u+g.w+20;k++){const q=quad(k,i,cam),h=HS(k*5+g.n,i+70),e=es((a-.35*h)/.65);if(q[1][0]<G[0][0]-60||q[0][0]>D[0][0]+60)continue;const s=S((RG[i]+RG[i+1])/2),l=(2+4*h)*s*e+.5*e*Math.sin(T*38+k*3+i),r=(h-.5)*5*s*e,w=2.3*s*e;
    PO(c,q,'#040d22');/* la lueur du givre, au fond des joints */{const g0=c.globalAlpha;c.globalAlpha=g0*e;PO(c,q,'#5cc3e6');PO(c,[q[0],q[1],[q[1][0],q[1][1]+l*.55],[q[0][0],q[0][1]+l*.55]],'#b5ecf6');c.globalAlpha=g0}const P=[[q[0][0]+w,q[0][1]+l-r],[q[1][0]-w,q[1][1]+l+r],[q[2][0]-w,q[2][1]+l*.4+r],[q[3][0]+w,q[3][1]+l*.4-r]];PO(c,P,ton(k,i,q,lan,0));
    /* le givre gagne depuis les joints : plus dense aux bords, la pierre reste au milieu */
    c.save();const g1=c.globalAlpha;c.globalAlpha=g1*(.3*e+.42*f_);PO(c,P,TE('neige',.86));c.globalAlpha=g1*(.55*e+.35*f_);const mx=(P[0][0]+P[2][0])/2,my=(P[0][1]+P[2][1])/2;for(let n=0;n<4;n++){const A=P[n],B=P[(n+1)%4],f=.34+.2*HS(k+n,i+90),z=.5+.3*(HS(k+n*3,i+95)-.5);PO(c,[A,B,[lp(B[0],mx,f),lp(B[1],my,f)],[lp(lp(A[0],B[0],z),mx,f*.45),lp(lp(A[1],B[1],z),my,f*.45)],[lp(A[0],mx,f),lp(A[1],my,f)]],TE('neige',.95))}c.restore()}
  /* les cassures des vagues courent toujours dans ces dalles */sol(c,F,T,cam,lan,1);c.restore();for(const L of bord){const P=LB.fx.casse(L,7,2.2,g.n+(L===D?5:0));LB.fx.fente(c,P,i=>S(P[i][1])*3.4*Math.pow(a,.8),T3,g.n,.8)}
  /* la neige des joints saute à chaque secousse */for(let i=0;i<16;i++){const h=HZ(i,g.n+3),z=HZ(i,g.n+7),D=(T*1.9+h)%1,y=RG[Math.floor(z*5)]+2,s=S(y),al=c.globalAlpha;c.globalAlpha=al*f_*(1-D);c.fillStyle='#f4fcfb';c.beginPath();c.ellipse(PX(g.u+g.w*(.06+.88*HZ(i,g.n+11))-cam,y)+(h-.5)*16*D,y-(34*D-22*D*D)*s,(1.6+1.8*z)*s,(1.3+1.4*z)*s,0,0,6.3);c.fill();c.globalAlpha=al}}
/* au moment où elle s'ouvre : des morceaux de dalle sautent, puis tombent dans le trou */
function saute(c,g,cam,d){if(d<0||d>.75)return;for(let i=0;i<14;i++){const h=HZ(i,g.n),z=HZ(i,g.n+9),y=lp(RG[0]+4,RG[5]-6,i/13),s=S(y),D=d-.12*z;if(D<0)continue;const x=PX(g.u+g.w*(.3+.4*h)-cam+(h-.5)*70*D,y),a=c.globalAlpha;c.globalAlpha=a*Math.min(1,(.75-d)/.2);FS4.gravat(c,x,y-(70+60*z)*s*D+330*s*D*D,(3+5*h)*s,(2.6+4*z)*s,i,i+g.n);c.globalAlpha=a}}
return{note,sol,annonce,saute}})();
