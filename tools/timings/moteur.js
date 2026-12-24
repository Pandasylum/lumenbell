/* Moteur du tableau des temps, dans la page de chaque chapitre, après son adaptateur (window.__A). Il rejoue un sort pas à pas, le mesure, et trouve seul les temps qui le règlent.
   Mesures (s) : annonce = premier signe → premier coup ; attaque = premier → dernier coup, tenirs compris ; récup = dernier coup → premier signe du sort suivant (réussi, raté). */
window.__M=(()=>{
  LB.lecon.faite=()=>true;LB.consigne.neuf=()=>false;for(const k of ['unlock','gesture','phase','hit'])if(LB.feats[k])LB.feats[k]=()=>{};
  const A=window.__A,N=1/60,FIN=26,vrai=Math.random;let grain=1,nt=0;
  /* tirages au milieu : les pauses tirées au sort valent leur moyenne ; un tirage qui se répète sans fin en un seul pas (« pas deux fois le même ») finit par varier */
  const al=()=>++nt<400?.5:lcg();
  const lcg=()=>(grain=grain*16807%2147483647)/2147483647,dep=s=>A.sorts.find(x=>x[0]===s),ar=x=>Math.round(x*1000)/1000;
  /* le joueur parfait : ses appuis, comme tests/tenirs.js */
  let tenu=false,vus,sig,t0,tour;
  const GESTE={tap:[.1,h=>h.s-.02],tenir:[.3,h=>h.e+.04],lacher:[.3,h=>h.e-.12],bond:[.45,h=>h.s-.13]};
  function joue(C,t){let v=false;for(const h of C){const g=GESTE[h.g];if(!g||h.fini)continue;if(t>=h.s-g[0]&&t<g[1](h)){v=true;break}}
    if(v&&!tenu){A.bas();tenu=true}else if(!v&&tenu){A.haut();tenu=false}}
  function note(C){if(A.tour()!==tour)return;for(const h of C){if(h.hors)continue;const o=vus.get(h.q);if(o&&o.fini)continue;vus.set(h.q,{s:h.s,e:h.e,g:h.g,k:h.k,fini:h.fini})}const z=A.signe();if(z!=null)sig=sig==null?z:Math.min(sig,z)}
  function part(id,ph,dk){if(tenu){A.haut();tenu=false}A.neuf(ph,dk);A.vie();t0=A.t();A.lance(dep(id));tour=A.tour();vus=new Map();sig=null;note(A.coups())}
  function un(mode){nt=0;A.vie();const C=A.coups();note(C);if(mode!=='rate')joue(C,A.t());window.__tic();A.pas();note(A.coups())}
  const releve=()=>[...vus.values()].sort((a,b)=>a.s-b.s||a.e-b.e);
  /* un sort, du premier signe au premier signe du suivant ; null si rien ne suit (dernier assaut) */
  function mesure(id,dk,mode,seed){const s=dep(id);nt=0;grain=seed||77;Math.random=seed?lcg:al;let suiv=null,avant;try{part(id,s[1],dk);avant=A.touches();const lim=t0+FIN;let fin=null;
      while(A.t()<lim){un(mode);if(A.tour()!==tour){const z=A.signe();suiv=z==null?A.t():z;break}
        if(s[6]){const L=releve();if(L.length&&L.every(h=>h.e<A.t()-1)){fin=fin||A.t();if(A.t()-fin>1.5)break}}}
    }finally{Math.random=vrai;if(tenu){A.haut();tenu=false}}
    let L=releve();if(mode==='rate'&&suiv!=null&&L.some(h=>h.e<suiv-.05))L=L.filter(h=>h.e<suiv-.05);   /* raté : un coup annulé par la reprise ne compte pas */
    if(!L.length)return{vide:1};const a=sig,coups=L.map(h=>[ar(h.s-a),ar(h.e-a),h.g]),d=Math.max(...L.map(h=>h.e));
    return{coups,annonce:ar(L[0].s-a),attaque:ar(d-L[0].s),recup:suiv==null?null:ar(suiv-d),suiv:suiv==null?null:ar(suiv-a),dec:ar(a-t0),touche:A.touches()-avant}}
  /* ---------- les temps du jeu ---------- */
  const TB=A.tables,lit=p=>{const k=p.split('/');let o=TB[k[0]][0];for(let i=1;i<k.length;i++)o=o[k[i]];return o};
  const ecrit=(p,v)=>{const k=p.split('/');let o=TB[k[0]][0];for(let i=1;i<k.length-1;i++)o=o[k[i]];o[k[k.length-1]]=v;if(A.apres)A.apres(p,v)};
  /* les nombres lus pendant f : chaque nombre des tables devient un guetteur le temps de la mesure */
  function lus(f){const R=new Set(),D=[],vu=new Set(),va=(o,p)=>{if(!o||typeof o!=='object'||vu.has(o)||p.split('/').length>8)return;vu.add(o);
      for(const k of Object.keys(o)){const d=Object.getOwnPropertyDescriptor(o,k);if(!d||!('value'in d))continue;const v=d.value,q=p+'/'+k;
        if(typeof v==='number'){if(!d.configurable||!d.writable)continue;let x=v;D.push([o,k,d,()=>x]);Object.defineProperty(o,k,{enumerable:d.enumerable,configurable:true,get(){R.add(q);return x},set(n){x=n}})}else va(v,q)}};
    for(const n of Object.keys(TB))va(TB[n][0],n);try{f()}finally{for(const [o,k,d,g] of D)Object.defineProperty(o,k,Object.assign({},d,{value:g()}))}return[...R]}
  const EPS=.021;
  /* ce que bouge un temps : écart de chaque instant du sort (coup par coup, puis le sort suivant), pour +0,1 s */
  function effet(p,id,dk,mode,B,pas){const v=lit(p),q=pas||.1;ecrit(p,v+q);let m;try{m=mesure(id,dk,mode)}catch(e){m={vide:1}}finally{ecrit(p,v)}
    if(m.vide||m.coups.length!==B.coups.length||(m.suiv==null)!==(B.suiv==null))return null;
    const d=[];m.coups.forEach((c,i)=>{if(c[2]!==B.coups[i][2])d.push(NaN);d.push((c[0]-B.coups[i][0])/q,(c[1]-B.coups[i][1])/q)});d.push(B.suiv==null?0:(m.suiv-B.suiv)/q);
    if(d.some(x=>!isFinite(x)||Math.abs(x)>12))return null;const r=d.map(x=>Math.abs(x)<=EPS/q?0:ar(x));return r.some(x=>x)?r:null}
  /* même sort, même temps, même déroulé dans une autre difficulté : l'effet est déjà connu */
  const connu=new Map();
  function regle(id,dk){const B=mesure(id,dk,'ok');if(B.vide)return{B,P:[]};const C=mesure(id,dk,'rate'),a=new Set(lus(()=>mesure(id,dk,'ok'))),b=new Set(lus(()=>mesure(id,dk,'rate'))),P=[],J=[],cle=id+JSON.stringify([B.coups,B.suiv,C.coups,C.suiv]);
    for(const p of new Set([...a,...b])){const v=lit(p);if(!(v>0&&v<=30))continue;J.push(p);const q=cle+p;let E=connu.get(q);
      if(!E){const o=a.has(p)?effet(p,id,dk,'ok',B):null;E=[o,!C.vide&&b.has(p)&&(!o||!o.slice(0,-1).some(x=>x))?effet(p,id,dk,'rate',C):null];connu.set(q,E)}
      if(A.grille&&!E[0]&&!E[1]){const g=(m,X)=>{const e=effet(p,id,dk,m,X,A.grille);return e&&!e.slice(0,-1).some(x=>x)?e:null};E=[a.has(p)?g('ok',B):null,!C.vide&&b.has(p)?g('rate',C):null];connu.set(q,E)}   /* série suivante posée sur la musique : un petit pas ne se voit pas */
      if(E[0]||E[1])P.push({p,v,o:E[0],r:E[1]})}
    return{B,C,P,lus:J.length}}
  return{A,mesure,regle,lit,ecrit,part,un,releve,sig:()=>sig,t0:()=>t0,t:()=>A.t(),lcg,graine:g=>{grain=g},vrai,al,sorts:A.sorts.map(s=>({id:s[0],ph:s[1],g:s[2],nom:s[3],dks:s[4],fin:!!s[6]}))}})();
