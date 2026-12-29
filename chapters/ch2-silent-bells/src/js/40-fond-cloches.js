/* ===== Gouffre : d'où viennent les cloches =====
   La première tombe des haubans, au bout de sa corde, que l'aspiration casse. La deuxième saute hors de l'eau et retombe sur les planches. La troisième, énorme, glisse du bord du quai, traînée vers la gueule.
   Mêmes places, mêmes départs, mêmes instants d'arrivée dans la gueule. t : temps de la scène ; a : instant du départ. */
{const TAU=Math.PI*2,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,lp=(a,b,k)=>a+(b-a)*k,sm=v=>{v=cl(v);return v*v*(3-2*v)};
const corde=(c,P,w)=>{const tr=(l,co)=>{c.strokeStyle=co;c.lineWidth=l;c.beginPath();c.moveTo(P[0][0],P[0][1]);c.quadraticCurveTo(P[1][0],P[1][1],P[2][0],P[2][1]);c.stroke()};c.lineCap='round';tr(4.4,'#07131b');tr(2.6,'#5d5340');c.save();c.setLineDash([3,4]);tr(1.1,'rgba(206,200,164,.75)');c.restore()};
const ombre=(c,x,y,l,a)=>{if(a<=0)return;c.fillStyle='rgba(2,9,15,'+a+')';c.beginPath();c.ellipse(x,y,l,l*.13,0,0,TAU);c.fill()};
RPR.cloche=(c,i,t,q,G,bronze)=>{let{x,y,sz,an,k,a,x0,y0}=q;const tir=sm((t-a+.45)/.45);
 if(i===0){const top=-130,An=9.6*sz,p=cl((t-.4)/.5),ch=p<1?p*p:1+.055*Math.exp(-(t-.9)*4)*Math.cos((t-.9)*17),bal=t>.9?.2*Math.exp(-(t-.9)*1.5)*Math.sin((t-.9)*5.2):0;
  if(k<=.012){const L=lp(20,y0-An-top,ch),th=bal-.2*tir,bx=x0-Math.sin(th)*L,by=top+Math.cos(th)*L;corde(c,[[x0,top],[(x0+bx)/2,(top+by)/2],[bx,by]]);bronze(c,bx-Math.sin(th)*An,by+Math.cos(th)*An,sz,th+an*.4,1);return}
  /* la corde a cassé : un bout remonte en fouettant, l'autre suit la cloche */
  const v=t-a,h=y0-An-top,Lr=h*(1-.35*sm(v/.5)),f=Math.sin(v*11)*Math.exp(-v*2.2);if(v<1.6){c.save();c.globalAlpha*=1-sm((v-1)/.6);corde(c,[[x0,top],[x0+f*70,top+Lr*.55],[x0-f*46+20*Math.exp(-v*3),top+Lr]]);c.restore()}
  const s=sm(k/.12),X=lp(x0+.2*(h+An),x,s),Y=y,R=an-.2*(1-s),rx=X+Math.sin(R)*An*(sz/q.tl),ry=Y-Math.cos(R)*An*(sz/q.tl),l=54*sz/q.tl;corde(c,[[rx,ry],[rx-l*.5,ry-l*.35+8*Math.sin(t*19)],[rx-l,ry+l*.1+10*Math.sin(t*19+1)]]);bronze(c,X,Y,sz,R,1);return}
 if(i===1){const bord=G-24,p=(t-.42)/.62,xe=x0-104,eau=()=>{if(RPR.gerbe&&t<2.4){c.save();c.beginPath();c.rect(xe-150,-60,300,bord+60);c.clip();RPR.remous(c,xe,bord-10,48,t-.36,1.2,5,.13);RPR.gerbe(c,xe,bord-8,50,32,t-.36,1.1,5);c.restore()}};if(!(p>=0&&p<.45))eau();
  if(p<0)return;if(p<1){const X=lp(xe,x0,p),Y=lp(bord+34,y0,p)-4*112*p*(1-p),R=-1.1*(1-p)*(1-p)+.2*Math.sin(p*9)*(1-p);c.save();if(p<.45){c.beginPath();c.rect(-200,-200,1500,bord-9+200);c.clip()}else ombre(c,X,G+1,lp(18,32,p),.42*sm((p-.45)/.5));bronze(c,X,Y,sz*lp(.7,1,p),R,1);c.restore();if(p<.45)eau();if(RPR.embruns)RPR.embruns(c,xe,bord,52,40,t-.36,1.1,5,16,j=>bord+5+20*RPR.H(j,8));return}
  const u=t-1.04;if(k<=0){c.save();c.beginPath();c.rect(x-90,-200,180,200+y+22.4*sz);c.clip()}const b=6*Math.exp(-u*7)*Math.abs(Math.sin(u*13)),r=.1*Math.exp(-u*5)*Math.sin(u*13);if(RPR.embruns)RPR.embruns(c,xe,bord,52,40,t-.36,1.1,5,16,j=>bord+5+20*RPR.H(j,8));ombre(c,x,G+1,33*(sz/q.tl),.42*(1-sm(k*5)));
  /* tirée : elle bascule sur son bord avant de décoller *//* posée, l'eau ne coule plus sous son bord */bronze(c,x,y-b,sz,an+r*(k>0?0:1),1,cl(k*8));if(k<=0)c.restore();return}
 {const p=cl((t-.45)/1.15),e=1-Math.pow(1-p,2.4),X=x+170*(1-e),r=.05*Math.sin(p*15)*(1-p)*(p>0?1:0)-.05*tir*(k>0?0:1);ombre(c,X,G+13,78*(sz/q.tl),.45*(1-sm(k*5)));c.save();if(k<=0){c.beginPath();c.rect(X-160,-200,320,200+y+22.4*sz);c.clip()}bronze(c,X,y,sz,an+r,1,cl(k*8));c.restore();
  /* les planches grincent : quelques éclats de bois et d'eau repoussés devant elle */if(p>0&&p<1&&RPR.embruns)for(const[j,d]of[[0,.5],[1,.75],[2,1]])RPR.embruns(c,x+170*Math.pow(1-(d-.45)/1.15,2.4)-60,G+12,16,18,t-d,.55,11+j,9,z=>G+10+12*RPR.H(z,j+3))}};
/* avalée : la gueule luit du dedans, sans disque ni anneau ; à la fermeture, elle recrache l'eau */
RPR.avale=(c,M,R,e,tl,lueur)=>{const k=1-e/.35;lueur(c,M[0],M[1]+R*.12,R*.62,'255,206,130',.55*k*k)};
RPR.clape=(c,M,G,v)=>{if(v<1.3)RPR.embruns(c,M[0],M[1]+34,90,64,v,1,41,34,i=>G+3+24*RPR.H(i,44))};
/* une seule gueule du claquement au crachat : celle de sa tête change de taille et d'ouverture, sans copie posée dessus. Mêmes instants que crache et gouffre (45-p3-form2-da.js) */
const L01=(t,a,d)=>{const v=Math.max(0,Math.min(1,(t-a)/d));return v*v*(3-2*v)},c1=v=>v<0?0:v>1?1:v;
RPR.crach=(c,NV,t,rt_)=>{RPR.nv=NV;RPR.rt=rt_};
RPR.bouche=(c,r,o,clos,lum,t,gueule)=>{let k=0,R=0,CR=null,j=0;for(const h of S.threats){
  if(h.k==='gulf'&&gt>=h.tb&&gt<h.tb+.4){const v=1-L01(5+gt-h.tb,4.94,.34);if(v>k){k=Math.min(1,v*1.4);R=(34+104*v)*1.45}}
  if(h.k==='spit'&&gt>=h.t0&&gt<h.ti+.7){const av=h.tl-h.t0,v=L01(gt,h.t0,av*.7)*(1-L01(gt,h.tl+.15,.2));if(v>=k){k=v;R=(30+(h.big?84:58))*1.45;const m=c1((gt-h.t0)/av);if(gt<h.tl)CR={k:m,sz:(h.big?5.2*.55:1.9*.9)};j=gt<h.tl?L01(m,.1,.8):0}}}
 if(k<=0||!RPR.m0)return false;const m=c.getTransform(),s=Math.hypot(m.a,m.b)/Math.hypot(RPR.m0.a,RPR.m0.b)||1,K=1+(Math.max(1,R/(r*s))-1)*k;
 /* la cloche attend au fond : elle grossit en remontant, l'ombre de la gorge la quitte */
 if(CR&&RPR.nv)RPR.dedans=(c,gy,rr)=>{const q=L01(CR.k,0,1),z=CR.sz*(.5+.5*q)/s,x=Math.sin(RPR.rt*40)*2*q;RPR.nv.bronze(c,x,gy+(16-12*q)/s,z,Math.sin(RPR.rt*8)*.2,1,q*1.4);c.fillStyle=`rgba(14,9,28,${.72*(1-q)})`;c.fillRect(-rr,gy-rr,rr*2,rr*2)};
 c.save();c.translate(0,-.34*r+.34*r*K);try{gueule(c,r*K,o+(Math.max(o,1)-o)*k,clos*(1-k),lum*(CR?1-k:1),t,j)}finally{RPR.dedans=null}c.restore();return true};
}
