/* ================= Outro, plan 3 : la fissure part de la Flèche qui se brise et court jusqu'à nous =================
   Planche docs/planches/c2-spectacle.html (point 5), décision docs/decisions/2026-12-25-c2-reveils-films.md. Durée, texte et sons du plan inchangés.
   Q.faille(c, t, pres) est dessinée par le plan (83-cine-outro-gestes.js) : dans la plaine (pres 0), puis sur le sol proche (pres 1). Temps en secondes depuis le début du plan. */
(()=>{const {lp,poly,puff}=DK,{H,vif}=CK,Q=CDA,{seg,ez,alea}=Q,O=Q.PLANS.outro;
  const [T1,T2]=Q.SECOUSSES,ARR=3.15;/* elle est à nos pieds */
  O[2].cam=t=>{const v=t-ARR,k=ez(seg(t,T2,1.2)),h=v>0?Math.exp(-v*2.2):0;return[480+(v>0?9*h*Math.sin(v*41):0),270+50*k+(v>0?12*h*Math.cos(v*37):0),1.06+.08*k+.03*ez(seg(t,ARR,2.6))]};for(const k in O[2].L)O[2].L[k].z=1.2;   /* la vue se serre : calques plus fins */
  Object.assign(LB.matiere.R,{c2terre:['#1a1026','#3a2844','#6a485a','#a06e78','#e8b090']});
  const PAL=['#0c0716','#59405a','#d79a86'],TF=['#0a0513','#4a3148','rgba(246,190,150,.62)'],{fente,casse}=LB.fx;
  /* le tracé, de la ligne d'horizon au bord de l'image : la terre se déchire, chaque bord a ses propres morsures ; le pas et la largeur grandissent en venant vers nous. k : profondeur, 0 à l'horizon */
  const R=(()=>{const P=[[524,406,0],[533,413,.03],[520,420,.06],[527,429,.10],[508,439,.16],[517,451,.23],[492,464,.32],[500,479,.42],[474,495,.54],[487,514,.68],[455,537,.84],[472,563,1],[436,602,1.2]],L=[];
    P.forEach(([x,y,k],i)=>{if(i){const q=P[i-1],n=2+Math.round(3*k);for(let j=1;j<=n;j++){const u=j/n,K=lp(q[2],k,u),z=j<n?1:.35,s=i*17+j;L.push({x:lp(q[0],x,u)+(H(s,4)-.5)*22*K*z,y:lp(q[1],y,u)+(j<n?(H(s,5)-.5)*(y-q[1])/n*.5:0),k:K,w:1.4+58*Math.pow(K,1.1),a:H(s,7),b:H(s,8),s})}}else L.push({x,y,k,w:1.4,a:.5,b:.5,s:0})});return L})(),M=R.length;
  const iDe=k=>{let i=0;while(i<M-1&&R[i].k<k)i++;return i};
  Q.faille=(c,t,pres)=>{if(!pres){/* dans la plaine, elle quitte le pied de la tour brisée */
      const k=ez(seg(t,T1,T2-T1));if(k<=0)return;const L=casse([[562,372],[555,379],[559,385],[545,391],[547,397],[530,404],[528,410]],4,2.4,31),n=Math.max(2,Math.ceil(L.length*k));fente(c,L.slice(0,n),(i,u)=>(1+2*i/L.length)*(1-.7*u*(k<1)),TF,5,.5);
      const h=L[Math.min(L.length,n)-1];if(k<1)LB.matiere.nuage(c,'c2terre',[[h[0]-4,h[1]-4,7],[h[0]+5,h[1]-6,9],[h[0]+1,h[1]-11,7]],.86,.5);return}
    const p=seg(t,T2-.05,ARR-T2);if(p<=0)return;const tete=Math.pow(p,1.1)*(M-1),ouv=(.55+.45*ez(seg(t,ARR-.25,.7)))*(1+.10*seg(t,ARR,3)),n=Math.min(M-1,Math.floor(tete)+1);
    /* fentes de côté : elles partent des bords et s'affinent */
    for(const[k,s,l,d]of[[.2,-1,105,.05],[.4,1,150,.10],[.62,-1,190,.07],[.95,1,230,.16]]){const j=iDe(k),v=ez((tete-j)/6);if(v<=0)continue;const r=R[j],x0=r.x+s*r.w*ouv*.6,P=[];for(let i=0;i<=6;i++){const u=i/6*v;P.push([x0+s*l*u,r.y-l*d*u+(H(i,j)-.5)*l*.09*(i?1:0)])}const L=casse(P,8+8*k,4+7*k,j);fente(c,L,(i,u)=>(1.2+7*k)*Math.pow(1-u,.8)+.4,TF,j,.45)}
    const G_=[],D_=[],pr=[];for(let i=0;i<=n;i++){const r=R[i],e=Math.max(0,Math.min(1,(tete-i+1.4)/6)),w=r.w*ouv*e;G_.push([r.x-w*(.72+.5*r.a),r.y+(r.b-.5)*r.w*.12]);D_.push([r.x+w*(.72+.5*r.b),r.y+(r.a-.5)*r.w*.12]);pr.push(w)}
    if(G_.length<3)return;const F=[...G_,...D_.slice().reverse()];
    /* l'herbe s'affaisse vers le vide : le sol fonce avant le bord, sans trait */
    for(const[z,a]of[[.55,.16],[.26,.24]])poly(c,[...G_.map((q,i)=>[q[0]-pr[i]*z,q[1]-pr[i]*.05]),...D_.map((q,i)=>[q[0]+pr[i]*z,q[1]+pr[i]*.08]).reverse()],'rgba(16,8,28,'+a+')');
    /* le trou, puis ses parois : de la terre et des pierres en couches, à pans cassés ; celle de droite regarde le couchant */
    poly(c,F,'#07040d');c.save();const K=new Path2D();F.forEach((q,i)=>i?K.lineTo(q[0],q[1]):K.moveTo(q[0],q[1]));c.clip(K);
    const C=[0,.16,.34,.56,.86];for(const[E,s,l0]of[[G_,1,.46],[D_,-1,.30]])for(let i=1;i<=n;i++){const w0=pr[i-1],w1=pr[i];if(w1<1.5)continue;const S0=R[i-1].s,S1=R[i].s,pt=(q,w,d,z)=>[q[0]+s*w*d*(.62+.5*H(z,40+d*9)),q[1]+w*d*(.62+.34*H(z,41+d*9))];
      for(let d=3;d>=0;d--){const a=pt(E[i-1],w0,C[d],S0),b=pt(E[i],w1,C[d],S1),g=pt(E[i],w1,C[d+1],S1),h=pt(E[i-1],w0,C[d+1],S0),v=l0*(1-d*.27)*(d%2?.8:1),j=(H(S1,50+d)-.5)*.16;poly(c,[a,b,g],DK.ton(PAL,Math.max(0,v+j)));poly(c,[a,g,h],DK.ton(PAL,Math.max(0,v-j*.8-.03)))}}
    /* le fond se perd dans le noir */{const y0=R[iDe(.3)].y,g=c.createLinearGradient(0,y0,0,600);g.addColorStop(0,'rgba(7,4,13,0)');g.addColorStop(1,'rgba(7,4,13,.35)');c.fillStyle=g;c.fillRect(300,y0,360,240)}
    /* mottes et pierres qui tombent dedans */for(let i=0;i<30;i++){const v=(t-T2-.25-2.6*alea(i,51))/.9;if(v<=0||v>=1)continue;const j=8+Math.floor((n-8)*alea(i,52));if(j>n||j<8)continue;const E=i%2?G_[j]:D_[j];LB.matiere.eclat(c,'c2terre',i%4,E[0]+(i%2?1:-1)*pr[j]*.55*v,E[1]+pr[j]*1.3*v*v,v*6+i,(.05+pr[j]*.007)*(.6+.8*alea(i,53))*(1-v*.5))}c.restore();
    /* le jour accroche la lèvre par endroits : de petites lames d'herbe et de terre, jamais un liseré */
    for(const[E,s]of[[G_,-1],[D_,1]])for(let i=1;i<=n;i++){const r=R[i],q=H(r.s,s>0?61:62);if(q<.42||pr[i]<1.2)continue;const a=E[i-1],b=E[i],e=(.35+pr[i]*.034)*(.5+q),u0=.1*q,u1=.55+.45*q,m=[lp(a[0],b[0],.5),lp(a[1],b[1],.5)-e];poly(c,[[lp(a[0],b[0],u0),lp(a[1],b[1],u0)],m,[lp(a[0],b[0],u1),lp(a[1],b[1],u1)],[m[0]+e*.3,m[1]+e*1.25]],'rgba(240,178,142,'+(s>0?.62:.44)+')')}
    /* des mottes arrachées restent au bord */for(let i=0;i<26;i++){const j=6+Math.floor((M-7)*alea(i,71));if(j>n||pr[j]<3)continue;const s=i%2?-1:1,E=s<0?G_[j]:D_[j],z=(.05+pr[j]*.0052)*(.5+.9*alea(i,72));c.save();c.translate(E[0]+s*pr[j]*(.12+.5*alea(i,73)),E[1]+pr[j]*.06*alea(i,74));c.fillStyle='rgba(12,6,20,.5)';c.beginPath();c.ellipse(z*3,z*7,z*17,z*4,0,0,7);c.fill();c.restore();LB.matiere.eclat(c,'c2terre',i%4,E[0]+s*pr[j]*(.12+.5*alea(i,73)),E[1]+pr[j]*.06*alea(i,74),.3*(alea(i,75)-.5),z)}
    /* la terre jaillit à la tête de la fissure, puis à nos pieds */
    const jet=(x,y,v,s,sd,m)=>{if(v<=0||v>=1.2)return;for(let i=0;i<m;i++){const L=.6+.6*alea(i,sd),q=v/L;if(q>=1)continue;const a=(alea(i,sd+1)-.5)*1.9,V=s*(.5+.8*alea(i,sd+2));LB.matiere.eclat(c,'c2terre',i%3?i%4:4+i%4,x+Math.sin(a)*V*q*1.1,y-V*1.3*4*q*(1-q)*.55,q*9+i,(.07+s*.0026*alea(i,sd+3))*(1-.4*q)*Math.min(1,(1-q)*4))}};
    if(p<1){const r=R[n],s=30+r.w*1.1,B=[];for(let i=0;i<7;i++)B.push([r.x+(i-3)*s*.32,r.y-s*(.18+.2*H(i,n%5)),s*(.26+.16*H(i,81))]);LB.matiere.nuage(c,'c2terre',B,.86,.42)}
    for(let i=6;i<M;i+=4){const ti=T2-.05+(ARR-T2)*Math.pow(i/(M-1),.9);jet(R[i].x,R[i].y,(t-ti)/.75,26+R[i].w*1.5,60+i,8)}
    {const v=t-ARR+.05;if(v>0&&v<1.5)LB.matiere.bouffee(c,'c2terre',462,556,v,250,96,91,{dur:1.5,v:.8,a:.6,g:26})}}})();
