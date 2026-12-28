/* ---------- Facile : deux coups au plus par sort (Kevin, 28 décembre 2026) ----------
   Un sort perd un coup sans être redessiné. Soit sa liste de coups raccourcit (NU_, N2, EC : le dessin la lit à chaque image), soit on saute un morceau [a, a+d) de son temps :
   le jeu avance d'autant, et le dessin reçoit l'instant de la planche. regle7 remplace l'appel à regle : elle défait, applique la difficulté, puis raccourcit. */
const F7=(()=>{
  const DESSIN=['um','cam','px','vent','susp','reste','marque','dos','dev'];
  const faits=new Map();   /* kit -> de quoi le remettre en l'état */
  function poser(o,k,v,D){const avait=Object.prototype.hasOwnProperty.call(o,k),x=o[k];D.push(()=>{if(avait)o[k]=x;else delete o[k]});o[k]=v}
  /* le temps du jeu : ce qui tombe dans le morceau disparaît, la suite avance */
  function couper(s,a,d,D,sauf=[]){const dans=t=>t>=a&&t<a+d,va=t=>t>=a+d?t-d:t,un=t=>!dans(t)&&!sauf.some(x=>Math.abs(x-t)<.01);
    for(const k of ['clesH','sec','bruits','arret'])if(s[k])poser(s,k,s[k].filter(q=>un(q[0])).map(q=>[va(q[0]),...q.slice(1)]),D);
    for(const k of ['av','ar'])if(s[k])poser(s,k,s[k].filter(q=>un(q[0])).map(q=>[va(q[0]),va(q[0])+q[1]-q[0],...q.slice(2)]),D);
    const C=s.coups,G=s.gestes;
    poser(s,'coups',P=>C.call(s,P).filter(q=>!dans(q.t)).map(q=>({...q,t:va(q.t)})),D);
    poser(s,'gestes',n=>G.call(s,n).filter(q=>!dans(q.t)).map(q=>({...q,t:va(q.t),...(q.de==null?{}:{de:va(q.de)}),...(q.coups?{coups:q.coups.map(va)}:{})})),D);
    poser(s,'dur',va(s.dur),D)}
  /* le dessin : il reçoit l'instant de la planche, et les repères du combat glissent d'autant */
  function recaler(s,a,d,D){const vers=u=>u<a?u:u+d,avec=(f,u,X,args)=>{if(!X)return f(...args);const {t0,uM,uB}=X;if(u>=a&&t0!=null)X.t0=t0-d;if(uM!=null)X.uM=vers(uM);if(uB!=null)X.uB=vers(uB);try{return f(...args)}finally{X.t0=t0;X.uM=uM;X.uB=uB}};
    for(const k of DESSIN){const f=s[k];if(!f)continue;
      poser(s,k,k==='marque'||k==='dos'||k==='dev'?(c,u,X)=>avec(f.bind(s),u,X,[c,vers(u),X]):k==='reste'?(c,u)=>f.call(s,c,vers(u)):(u,x)=>f.call(s,vers(u),x),D)}
    if(s.rate){const R=s.rate,f=R.dev;poser(s,'rate',{...R,tot:R.tot>=a?R.tot-d:R.tot,...(f?{dev:(c,g,X)=>avec(f.bind(R),0,X,[c,g,X])}:{})},D)}}
  /* la liste de coups d'un sort, changée sur place */
  const liste=(L,v,D)=>{const x=L.slice();D.push(()=>L.splice(0,L.length,...x));L.splice(0,L.length,...v)};
  const sansSon=(s,t,D)=>{const R=s.contre;if(R&&R.bruits)poser(R,'bruits',R.bruits.filter(q=>Math.abs(q[0]-t)>.01),D)};

  const SORTS7={
    /* le Premier, deuxième phase : un seul éclat (le second coup et sa pose sortent) */
    P(C,D){const s=C.SORTS.eclats,EC=C.EC,h=EC.T[1],a=h-.5,b=h+.13,hors=t=>t<a||t>b;sansSon(s,EC.h[1],D);
      poser(s,'clesH',s.clesH.filter(q=>hors(q[0])),D);poser(s,'av',s.av.filter(q=>hors(q[0])),D);poser(s,'sec',s.sec.filter(q=>Math.abs(q[0]-(h-EC.vol))>.01),D);liste(EC.T,[EC.T[0]],D)},
    U(C,D){const S=C.SORTS,N=C.NU_;
      /* la nuée : une volée au lieu de trois */
      {const s=S.nueeS,[h0,h1]=N.h,d=2*(h1-h0),a=h0+.3,hors=t=>t<a||t>=a+d,va=t=>t>=a+d?t-d:t;
        /* ses coups, ses gestes, ses fils et sa main lisent NU_ ; seuls les temps posés d'avance sont à refaire */
        for(const k of ['clesH','sec','bruits'])poser(s,k,s[k].filter(q=>hors(q[0])&&!(k==='bruits'&&Math.abs(q[0]-(h1-.7))<.01)).map(q=>[va(q[0]),...q.slice(1)]),D);
        liste(N.h,[h0],D);poser(N,'tire',N.tire-d,D);poser(N,'saut',N.saut-d,D);poser(s,'dur',N.saut,D)}
      /* le Veilleur pendu : un seul coup de hallebarde */
      {const s=S.pendusU,a=1.5,d=.64;couper(s,a,d,D);recaler(s,a,d,D);poser(s,'coupe',d,D)}},
    D(C,D){const S=C.SORTS,N=C.N2;
      /* la nuée : deux câbles */
      {const s=S.nuee2,d=N.h[1]-N.h[0],um=s.um,sons=[N.h[2]-.7];couper(s,2.32,d,D,sons);liste(N.h,N.h.slice(0,2),D);poser(s,'um',u=>um(u<1.37?u:u+d),D)}
      /* la plume : un seul trait */
      {const s=S.plumeN,a=2.56,d=.8;couper(s,a,d,D);recaler(s,a,d,D)}},
  };
  const nom=C=>C===C7P?'P':C===C7U?'U':C===C7D?'D':null;
  function regle7(C,n){const D0=faits.get(C);if(D0){for(let i=D0.length-1;i>=0;i--)D0[i]();faits.delete(C)}C.regle(n);
    const k=nom(C);if(n===0&&k){const D=[];SORTS7[k](C,D);faits.set(C,D)}}
  return{regle7}})();
const regle7=F7.regle7;
