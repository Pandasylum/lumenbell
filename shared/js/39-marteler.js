/* ---------- LB.marteler : le geste du Veilleur qui martèle, un seul pour tout le jeu (Kevin, 24 déc. 2026 : « ses jambes restent fixes ») ----------
   Né dans la cour du Hub, repris tel quel au Chapitre VI. Bottes plantées au sol, qui traînent quand le souffle repousse son corps ; à chaque appui, l'une après l'autre,
   elles regagnent du terrain. Bassin bas, dos droit dans l'effort, talon arrière qui décolle.
   L : instants des appuis (s) ; u : le temps ; f : poussée du souffle, 0 à 1 ; B : l'état des bottes (LB.marteler.pieds(), à garder d'un appel à l'autre).
   LB.marteler.bat(L,u)            : battement de l'appui en cours, 0 à 1
   LB.marteler.recul(L,u,f,a,fin)  : de combien son corps est repoussé (px) ; a : 0 à 1 l'effort, fin : vrai quand le souffle est vaincu (plus de tremblement)
   LB.marteler.bottes(B,u,X,L)     : fait avancer les bottes ; X le recul. Rend B.
   LB.marteler.corps(B,u,k,L,f,X)  : A=>... à donner à LB.drawWatcher (opt.apres) ; k le poids de la pose. */
LB.marteler=(()=>{const cl=v=>Math.max(0,Math.min(1,v)),ez=u=>{u=cl(u);return u*u*(3-2*u)},lp=(a,b,k)=>a+(b-a)*k,
  BOT={n:-12,f:9,pas:.17,jeu:[-4,8],leve:8,perd:13};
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
  /* tout le geste sur une pose du Veilleur : v {pose,o,dx}, b : l'objet qui garde l'état des bottes (b.bot) et, sans V, les appuis (b.L), V : {L les appuis, k le terrain gagné par le joueur, 0 à 1} s'il y en a un (la poussée du souffle est son contraire : plus il gagne, moins le corps recule), a : l'effort 0 à 1 */
  const pose=(v,t,b,V,a)=>{const L=V?V.L:b.L,f=V?.8*(1-V.k):.5,B=b.bot||(b.bot=pieds()),X=recul(L,t,f,a,false);bottes(B,t,X,L);v.dx=(v.dx||0)+X;v.o=v.o||{};v.o.apres=corps(B,t,Math.min(1,a*3),L,f,X);return v};
  return{BOT,bat,recul,pieds,bottes,corps,pose}})();
