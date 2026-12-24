/* Le tableau parle à la page du chapitre : il lui donne les valeurs changées, elle rejoue le sort en boucle et renvoie ses mesures. */
(()=>{const M=window.__M,A=M.A,BASE={},P=parent,dit=o=>P.postMessage(Object.assign({lb:1},o),'*'),SEED=77;
  const st=document.createElement('style');st.textContent='#__ecran{position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483647;background:#07060c;object-fit:contain}';document.head.appendChild(st);
  const E=document.createElement('canvas');E.id='__ecran';document.body.appendChild(E);const ex=E.getContext('2d');
  let J=null,pause=false,vit=1,av=0,reste=0,fin=0,attente=0;
  function valeurs(V){for(const p in BASE)M.ecrit(p,BASE[p]);for(const p in V){if(!(p in BASE))BASE[p]=M.lit(p);M.ecrit(p,V[p])}}
  function debut(){Math.random=M.al;M.graine(SEED);const v=Math.random;Math.random=M.lcg;try{M.part(J.id,J.ph,J.dk)}finally{Math.random=v}reste=0;attente=0}
  function lance(o){valeurs(o.V);J={id:o.id,dk:o.dk,mode:o.mode,ph:A.sorts.find(s=>s[0]===o.id)[1]};const m=M.mesure(J.id,J.dk,J.mode,SEED);J.sig=m.dec||0;fin=m.vide?4:(m.suiv!=null?m.suiv+.35:m.coups[m.coups.length-1][1]+2.6);
    dit({op:'mesure',id:J.id,dk:J.dk,mode:J.mode,cle:o.cle,m,ok:M.mesure(J.id,J.dk,'ok'),rate:M.mesure(J.id,J.dk,'rate')});debut()}
  function image(h){window.__raf(image);const dt=Math.min(.05,(h-av)/1000);av=h;if(!J||pause)return;
    if(attente>0){attente-=dt;if(attente<=0)debut();return}
    reste+=dt*vit;const r=Math.random;Math.random=M.lcg;try{while(reste>=1/60){reste-=1/60;M.un(J.mode)}A.dessine()}finally{Math.random=r}
    const c=A.cv();if(E.width!==c.width||E.height!==c.height){E.width=c.width;E.height=c.height}ex.drawImage(c,0,0);
    const t=A.t()-M.t0()-J.sig;dit({op:'t',t});if(t>fin)attente=.6}
  window.addEventListener('message',e=>{const o=e.data;if(!o||!o.lbt)return;try{if(o.op==='joue')lance(o);if(o.op==='pause')pause=o.v;if(o.op==='vitesse')vit=o.v}catch(x){dit({op:'erreur',x:String(x&&x.message||x)})}});
  window.__raf(image);dit({op:'pret'})})();
