/* ---------- LB.marteler : le geste du Veilleur qui martèle, un seul pour tout le jeu (Kevin, 24 déc. 2026 : « ses jambes restent fixes ») ----------
   Né dans la cour du Hub, repris tel quel au Chapitre VI. Bottes plantées au sol, qui traînent quand le souffle repousse son corps ; à chaque appui, l'une après l'autre,
   elles regagnent du terrain. Bassin bas, dos droit dans l'effort, talon arrière qui décolle.
   L : instants des appuis (s) ; u : le temps ; f : poussée du souffle, 0 à 1 ; B : l'état des bottes (LB.marteler.pieds(), à garder d'un appel à l'autre).
   LB.marteler.bat(L,u)            : battement de l'appui en cours, 0 à 1
   LB.marteler.recul(L,u,f,a,fin)  : de combien son corps est repoussé (px) ; a : 0 à 1 l'effort, fin : vrai quand le souffle est vaincu (plus de tremblement)
   LB.marteler.bottes(B,u,X,L)     : fait avancer les bottes ; X le recul. Rend B.
   LB.marteler.corps(B,u,k,L,f,X)  : A=>... à donner à LB.drawWatcher (opt.apres) ; k le poids de la pose.
   ---- le bras de fer ---- (Kevin, 26 déc. 2026 : « le sort est repoussé d'un coup, puis on va le voir revenir d'un cran, donc on va comprendre qu'il faut marteler »)
   Une seule lecture pour tous les sorts à marteler (Doyen, Mille Voix, Umbryn, cour d'entraînement). Le sort bute devant le bouclier, jamais dessus ni derrière (ça, c'est tenir) ; un appui le repousse d'un coup,
   il revient cran par cran, puis cogne contre le bouclier, qui se fend et se brise. L'image seulement : appuis, temps et PV restent au sort.
   LB.marteler.arme(V)             : remet V à zéro. V.k : où bute le sort (0 le bouclier, 1 la source) ; V.sp : où en est l'onde qui court dans le sort (0 la source, 1 le choc, null aucune) ; V.fr : temps depuis le dernier choc ; V.rep : depuis le dernier appui
   LB.marteler.bras(V,n,but,rep)   : fait avancer V ; n : appuis donnés, but : le terrain du joueur (0 à 1), rep : s depuis le dernier appui. Rend vrai au moment où le sort regagne un cran
   LB.marteler.force(V)            : la poussée du sort sur le corps, pour recul, corps et pose
   LB.marteler.bouclier(c,x,y,t,o) : le bouclier de profil, pieds du Veilleur en x, y ; o.u : depuis qu'il s'ouvre, o.rep : il se fend avec le temps sans appui (rien : il reste entier), o.casse : depuis qu'il s'est brisé */
LB.marteler=(()=>{const cl=v=>Math.max(0,Math.min(1,v)),ez=u=>{u=cl(u);return u*u*(3-2*u)},lp=(a,b,k)=>a+(b-a)*k,
  BOT={n:-12,f:9,pas:.17,jeu:[-4,8],leve:8,perd:13},
  /* p0 : où le sort bute à l'arrivée ; elan : ce que l'appui arrache en plus, d'un coup ; haut : jamais plus loin ; monte : temps du coup ; cran : quand il revient (s après l'appui) et de combien ; pas : durée d'un cran ;
     bat : cadence du sort, de sa charge au dernier choc ; vague : l'onde court ce temps avant chaque choc ; tot : un appui donné si peu avant le contact compte comme le premier ; ouvre, fend : le bouclier s'ouvre, se fend */
  BRAS={p0:.2,elan:.3,haut:.94,monte:.085,cran:[[.34,.44],[.65,.32],[.96,.24]],pas:.1,bat:.31,vague:.27,tot:.25,ouvre:.12,fend:[.5,1.2],brise:1.25};
  const bat=(L,u)=>{let q=0;for(const b of L)if(u>=b)q=Math.max(q,ez((u-b)/.035)*(1-ez((u-b-.05)/.14)));return q};
  const recul=(L,u,f,a,fin)=>a*(-36*Math.max(0,f-.2)+8*bat(L,u)+(fin?0:.8*Math.sin(u*43)));
  const pieds=()=>({n:0,f:0,st:null,k:0,tr:0,po:[],c:0,init:0,u:-1e9});
  const bottes=(B,u,X,L)=>{if(!B.init||u<B.u-.5){Object.assign(B,pieds(),{init:1,n:X+BOT.n,f:X+BOT.f})}B.u=u;
    const part=(w,av)=>{B.st={w,t0:u,de:B[w],av};B.c++};
    if(L.length<B.k)B.k=L.length;if(L.length>B.k){B.k=L.length;part(B.k%2?'n':'f',6)}
    for(const w of['n','f']){const but=X+BOT[w];if(B.st&&B.st.w===w){const v=(u-B.st.t0)/BOT.pas;B[w]=lp(B.st.de,but+B.st.av,ez(v));if(v>=1){B.po.push([u,w==='n'?-20:14,B[w],.42]);B.st=null}}
      else{const d=B[w]-but,q=Math.max(BOT.jeu[0],Math.min(BOT.jeu[1],d));if(q<d){B.tr+=d-q;if(B.tr%4<d-q)B.po.push([u,w==='n'?-20:14,B[w],.24])}B[w]=but+q}}
    /* trop repoussé : un pas de rattrapage en arrière */
    if(!B.st&&B.tr>BOT.perd){B.tr=0;part(B.c%2?'n':'f',-3)}return B};
  const corps=(B,u,k,L,f,X)=>A=>{const q=bat(L,u),P=cl((f-.25)/.65),t=Math.sin(u*41)*P,Lv=w=>B&&B.st&&B.st.w===w?BOT.leve*Math.sin(Math.PI*cl((u-B.st.t0)/BOT.pas)):0,m=(n,v)=>{A[n]=lp(A[n]||0,v,k)};
    m('iy',.885-.035*P+.05*q+.006*t);m('ix',1.02);m('q',.075+.05*P+.1*q+.006*Math.sin(u*37)*P);m('tete',.06+.07*P-.1*q+.012*t);m('deux',1);
    if(B&&B.init){m('pr',(B.n-X)/.9);m('pv',(B.f-X)/.9);m('lr',Lv('n'));m('lv',Lv('f'));m('an',Lv('n')>.5?.3:.16+.3*q);m('av',Lv('f')>.5?-.3:-.1*P*(1-q))}
    m('cape',.38+.18*P);m('capeUp',.04);m('vent',1.15)};
  const BRAS_CLES=['k','sp','fr','rep','dx','nb','de','pic'];   /* ce que V porte, à relayer quand un plan est joué sur une autre horloge */
  const arme=V=>Object.assign(V,{k:BRAS.p0,sp:null,fr:9,rep:0,dx:0,nb:0,de:BRAS.p0,pic:BRAS.p0});
  const bras=(V,n,but,rep)=>{const T=BRAS,f0=V.fr;if(n!==V.nb){V.nb=n;V.de=n?V.k:T.p0;V.pic=n?Math.min(T.haut,Math.max(V.k+.08,T.p0+(1-T.p0)*but+T.elan*(1-but))):T.p0}
    const p=lp(V.de,V.pic,1-Math.pow(1-cl(rep/T.monte),3));let st=0,sp=null,fr=9;
    for(const [a,q] of T.cran){st+=q*ez((rep-a+T.pas/2)/T.pas);if(rep>a-T.vague&&rep<a+.02)sp=(rep-a+T.vague)/T.vague;if(rep>=a)fr=rep-a}
    /* contre le bouclier, il cogne encore, au même battement */const z=T.cran[T.cran.length-1][0];if(rep>z){const u=(rep-z)%T.bat;sp=(u-T.bat+T.vague)/T.vague;if(sp<0)sp=null;fr=u;st=1-.13*Math.sin(Math.PI*cl(u/T.bat))*Math.min(1,.3/V.pic)}
    V.sp=sp;V.fr=fr;V.rep=rep;V.k=Math.max(0,p*(1-st));return fr<f0&&fr<.1};
  const force=V=>1.5-1.6*V.k+.14*Math.max(0,1-V.fr/.16);
  /* le bouclier : la matière du dôme (LB.domeNu), vue de profil et bombée vers le sort. Il se défait en plaques, celles qui voleront ensuite : à partir du point d'appui, chacune se décale et prend le jour autrement, sans aucun trait */
  const h2=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)},TAU=Math.PI*2,poly=(c,P,col)=>{c.fillStyle=col;c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()};
  const EG=[82,-76,34,92],PLQ=[0,.42,.74,1],NP=11,plaque=(j,i)=>{const q=j*NP+i,a0=i/NP*TAU+.1*(h2(q,103)-.5),a1=(i+1)/NP*TAU+.1*(h2(q,104)-.5);return[[PLQ[j],a0],[PLQ[j+1],a0],[PLQ[j+1],a1],[PLQ[j],a1]].map(([m,a])=>[Math.cos(a)*m*EG[2],Math.sin(a)*m*EG[3]])},centre=V=>[0,1].map(z=>V.reduce((s,v)=>s+v[z],0)/4);
  const garde=(c,t,u)=>{const o=1-Math.pow(1-cl(u/BRAS.ouvre),3),A=c.globalAlpha;c.save();c.translate(68,-78);c.rotate(Math.PI/2);for(const [e,a] of [[-.13,.55],[.5,1]]){c.save();c.globalAlpha=A*a;c.scale(1,e);LB.domeNu(c,0,0,{r:90,a:o,t,ch:-1});c.restore()}c.restore()};
  const fentes=(c,k)=>{if(k<=0)return;for(let j=0;j<3;j++)for(let i=0;i<NP;i++){const q=j*NP+i,m=ez((k*1.7-j*.38-.45*h2(q,102))/.35);if(m<=0)continue;const V=plaque(j,i).map(v=>[v[0]+EG[0],v[1]+EG[1]]),C=centre(V),a=(h2(q,115)-.5)*.16*m,s=1-.09*m,dx=(h2(q,113)-.35)*5*m+(C[0]-EG[0])*.05*m,dy=(h2(q,114)-.5)*5*m,Q=V.map(v=>{const X=(v[0]-C[0])*s,Y=(v[1]-C[1])*s;return[C[0]+X-Y*a+dx,C[1]+Y+X*a+dy]}),h=h2(q,116);
    poly(c,V,`rgba(22,60,96,${.36*m})`);const g=c.createLinearGradient(...Q[0],...Q[2]);g.addColorStop(0,`rgba(${h>.6?'236,250,255':'150,214,246'},${(.26+.55*h)*m})`);g.addColorStop(1,`rgba(70,140,196,${(.19+.32*h)*m})`);poly(c,Q,g)}};
  const brisee=(c,d)=>{if(d<0||d>1.5)return;if(d<.2){const f=1-d/.2;LB.fx.lames(c,EG[0],EG[1],20,60+120*ez(d/.1),15,.3,11*f,['#3f8fc4','#bfeaff','#ffffff']);c.save();c.globalAlpha*=f*.8;c.fillStyle='#e9f8ff';c.beginPath();c.ellipse(EG[0],EG[1],EG[2]*(1+d*3),EG[3]*(1+d*1.4),0,0,TAU);c.fill();c.restore()}
    for(let j=0;j<3;j++)for(let i=0;i<NP;i++){const q=j*NP+i,V=plaque(j,i),g=centre(V),vx=-150-330*h2(q,105)+g[0]*3,vy=-150*h2(q,106)-70+g[1]*2.2,sol=2+20*h2(q,108),x=EG[0]+g[0]+vx*d*(1-.3*d),y0=EG[1]+g[1]+vy*d+620*d*d,po=y0>=sol,al=1-ez((d-1-.3*h2(q,109))/.2);if(al<=0)continue;const an=po?.2*(q%5-2):d*(7+8*h2(q,110))*(q%2?1:-1),pl=po?.28:.35+.65*Math.abs(Math.cos(d*(9+5*h2(q,111)))),z=1.12+.5*h2(q,112);
      c.save();c.globalAlpha*=al;c.translate(x,Math.min(sol,y0));c.scale(1,pl);c.rotate(an);const Q=V.map(v=>[(v[0]-g[0])*z*1.5,(v[1]-g[1])*z*.8]);poly(c,Q,q%3?'rgba(120,205,245,.72)':'rgba(214,242,255,.9)');poly(c,[Q[0],Q[1],Q[2]],'rgba(236,250,255,.55)');c.strokeStyle='#ffffff';c.lineWidth=1.6;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(...Q[0]);c.lineTo(...Q[1]);c.lineTo(...Q[2]);c.stroke();c.restore()}};
  const bouclier=(c,x,y,t,o)=>{c.save();c.translate(x,y);if(o.casse!=null)brisee(c,o.casse);else{garde(c,t,o.u);if(o.rep!=null)fentes(c,cl((o.rep-BRAS.fend[0])/(BRAS.fend[1]-BRAS.fend[0])))}c.restore()};
  /* tout le geste sur une pose du Veilleur : v {pose,o,dx}, b : l'objet qui garde l'état des bottes (b.bot) et, sans V, les appuis (b.L), V : le bras de fer ({L les appuis, k, fr}) s'il y en a un, a : l'effort 0 à 1 */
  const pose=(v,t,b,V,a)=>{const L=V?V.L:b.L,f=V?force(V):.5,B=b.bot||(b.bot=pieds()),X=b.tire?-recul(L,t,0,a,false):recul(L,t,f,a,false);/* tire : on l'attire au lieu de le pousser, ses appuis le ramènent en arrière */bottes(B,t,X,L);v.dx=(v.dx||0)+X;v.o=v.o||{};v.o.apres=corps(B,t,Math.min(1,a*3),L,f,X);return v};
  return{BOT,BRAS,BRAS_CLES,bat,recul,pieds,bottes,corps,pose,arme,bras,force,bouclier}})();
