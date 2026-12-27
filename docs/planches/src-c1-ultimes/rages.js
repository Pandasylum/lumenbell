/* ================= les rages fixes : la même suite à chaque fois, jouée par le jeu lui-même =================
   Rien n'est redessiné : sorts, gestes, écarts et contres sont ceux du chapitre ; seul le tirage est remplacé par une liste.
   SUI[k][difficulté] : Fonderie, chaque sort {k, n ses coups gardés, q coups de queue à la fin} ; Clocher, q0 (coup de queue d'ouverture), les sorts, q (coups de queue de fin). */
const SUI={
 r2:[{L:[{k:'claws',q:1}]},{L:[{k:'claws'},{k:'rocks',q:1}]},{cri:[1.1,1.8,2.5],L:[{k:'claws',q:1}]}],
 r2b:[null,null,{cri:[1.1,1.8,2.5],b:1,L:[{k:'rocks',q:2}]}],
 r3a:[{L:['sword2'],q:1},{L:['greatsword'],q:1},{L:['greatsword'],q:2}],
 r3ab:[null,null,{L:['avalanche'],q:1,b:1}],
 r3:[{L:['waves'],q:1},{L:['waves','claws'],q:1},{L:['waves','claws'],q:2}],
 r3b:[null,null,{L:['whip'],q:3,b:1,ult:'danse',n:4}]};
/* la Fonderie n'enchaîne aujourd'hui que son dernier assaut : la liste passe par les mêmes états (gap, atk) */
{const l0=qLaunch,e0=qAtkEnd,p0=qPick;qPick=()=>Q.sx&&Q.sx.length?Q.sx[0].k:p0();
 qLaunch=k=>{l0(k);const S=Q.sx;if(!S||!S.length)return;const o=S.shift(),a=Q.atk,h=a.hits.filter(h=>h.k!=='tail'&&h.k!=='fire').slice(0,o.n||9);let L=h[h.length-1].at;for(let i=0;i<(o.q||0);i++)h.push({k:'tail',at:L+=Q_T.tail,ok:null,done:false});a.hits=h;a.end=L+Q_T.fin;Q.chain=null};
 qAtkEnd=()=>{const S=Q.sx,a=Q.atk;if(S){S.miss=(S.miss||0)+a.miss;if(S.length){Q.atk=null;Q.chain=[S[0].k];Q.boss.s='gap';Q.boss.t=0;return}a.miss=S.miss;Q.sx=null}e0()}}
/* un joueur qui arrête sans parfait : ni éclats gardés ni arrêt sur image en plus, les temps de la barre sont ceux de l'image */LB.parfait.T.k=0;
const RAG={
 /* l'état du combat au moment de la rage */
 etat(k,n){const o=SUI[k]&&SUI[k][n]||{},b=o.b?1:0;if(k[1]==='2'){SP.p2();Q.bhp=DIFF.bd.rages[b];if(b){Q.rn=Q.rend=1;Q.enraged=true;Q.bl.b=0}}else{SP.p3();const v2=k!=='p3a'&&!/^r3a/.test(k);if(v2){R.healed=true;R.wdAt=-9;R.cycle=2;R.deg=1}R.bhp=k==='p3a'?1:DIFF.bd.rages3[b];if(k==='p3a'){R.u5=R.u55=true;R.rage=1}if(b){R.u5=true;R.rage=1;R.deg=v2?2:1}R.last='greatsword'}return b},
 auj(k,n){const b=this.etat(k,n);if(k[1]==='2'){Q.last='claws';qTurn()}else rNext()},
 neuf(k,n){const b=this.etat(k,n),o=SUI[k][n];if(k[1]==='2'){Q.sx=o.L.map(x=>({...x}));if(o.cri){Q.rn=b+1;if(b)Q.rage2=true;qRoar('RAGE',b+1);const a=Q.atk;a.hits=o.cri.map(t=>({k:'fall',at:t,ok:null,done:false}));a.end=o.cri[o.cri.length-1]+.5}else qRage(LB.BOSS_RULES.rageDur,'rand')}
  else{R.rage=o.q;rLaunch(o.L[0],{ult:o.ult||'rale',lv:b?55:5,n:o.n,chain:o.L.slice(1),fixed:true})}}};
/* joue la liste ; rate : le coup manqué (1 = le premier) ; I : relève les instants au lieu de dessiner */
RAG.joue=(id,v,init,geste,rate,I)=>{let nb=0,t=0,fin=0;const st=RAG.st;if(!I){if(st.id!==id||v<st.v-1e-6)Object.assign(st,{id,nb:0,vu:new Set});st.v=v}const vus=I?new Set:st.vu,O=I?{nb:0}:st;
 SP.rejoue(id,v,init,{g:7,pas:1/60,sansImage:!!I,garde:()=>{const S=R||Q,a=S.atk;S.php=4;const h=a&&a.hits.find(h=>!h.done);if(a)a.hits.forEach(q=>{if(q.done&&!vus.has(q)){vus.add(q);O.nb++;if(I&&!I.len)I.G.push([t-.12,t+.22,rate===O.nb?'Raté':geste,1,q.k])}});const note=k=>{O.nb++;if(I&&!I.len)I.G.push([t-.12,t+.22,rate===O.nb?'Raté':geste,1,k])};if(!(h&&rate===O.nb+1))SP.pare();if(R&&R.ch)VOL.pas(rate,O.nb,note);
  if(I&&!I.len){t+=1/60;if(fini(S)&&!I.scene)I.scene=t;if(I.stop&&!I.len&&I.stop(S,t,I))I.len=t}}});if(I&&!I.len)I.len=t;return I};
RAG.st={id:'',v:0,nb:0,vu:new Set};
const fini=S=>!!S.cn||S.mode!=='play'||S.boss.s==='cn';
/* ce que la page dit de chaque coup */
const DIT={clawA:'Ses griffes, d’un côté.',clawB:'Puis de l’autre.',wave:'Une onde de feu levée par ses ailes.',rock:'Il jette un débris.',fall:'Son cri fait tomber la voûte.',tail:'Le coup de queue, toujours à la fin.',blast:'Sa queue de feu.',gs:'Son marteau.',ice:'Grêle de braise.',claw:'Ses griffes.',whip:'Sa boule enchaînée.',ram:'Il charge.',stomp:'Il piétine.',geyser:'Le feu jaillit sous nous.',vol:'Il a disparu, sa silhouette passe devant la lune : il replie ses ailes et tombe sur nous.'};
RAG.fais=(k,g,neuf,stop,dif)=>{const mem={};ULT[k]={rage:1,dif,pret(){},
 part(n,r){const id=[n,r].join();if(mem[id])return mem[id];AUJ.diff();SP.oublie();const I={G:[],len:0,stop:(S,t)=>r?S.boss.s==='fail'||S.boss.s==='idle'&&I.G.length&&!S.atk&&!S.ch&&!I.scene:stop(S,I)};RAG.joue('i'+k+id,40,()=>neuf(n),g,r,I);SP.oublie();I.G.forEach((q,i)=>{q[4]=DIT[q[4]];if(k[0]==='r'&&i===I.G.length-1)q[4]=DIT.tail});I.g=I.G.slice();if(!r)I.G.push([I.scene+.02,I.len,'Contre déjà validé',0,'Le contre d’aujourd’hui, inchangé.']);return mem[id]={...I,n,r}},
 dessine(c,s,m){AUJ.diff();RAG.joue('n'+[k,m.n,m.r].join(),s,()=>neuf(m.n),g,m.r)}}};
for(const k in SUI)RAG.fais(k,k[1]==='2'?'Esquiver':'Bloquer',n=>RAG.neuf(k,n),(S,I)=>I.scene&&(S.boss.s==='hurt'||S.boss.s==='idle'),SUI[k].map(x=>!!x));
