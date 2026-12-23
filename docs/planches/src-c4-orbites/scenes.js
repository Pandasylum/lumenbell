/* ---------- les scènes de la planche : le vrai combat, joué par un robot, puis rejoué image par image ----------
   Chaque scène part de l'état exact du jeu. L'état est gardé à chaque pas : tout instant se redessine seul, et le même déroulé sert à l'avant et à l'après. */
const RAF=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=()=>0;
LB.scene.touche=()=>false;for(const k of ['won','lost','unlock','award','spoil','hit','phase'])if(LB.feats[k])LB.feats[k]=()=>{};
/* planche muette, sans leçon ni aide */window.AudioContext=window.webkitAudioContext=window.OfflineAudioContext=window.webkitOfflineAudioContext=undefined;try{LB.audio.play=()=>null}catch(e){}
LB.lecon.faite=()=>true;LB.consigne.neuf=()=>false;LB.help.on=()=>false;
/* caméra des temps forts et retour du parfait : ils ont leur propre horloge, la planche ne les rejoue pas */
for(const k of ['coup','rage','braises'])TF[k]=()=>{};TF.cam=()=>{};for(const k of ['arret','contre','draw','fin'])LB.parfait[k]=()=>{};
const PAS=1/60;
/* le robot : il appuie juste avant l'impact du prochain coup */
const robot={tenu:null,
  p1(){const F=S.f;let c=null;for(const q of F.q)if(!q.res&&(!c||q.th<c.th))c=q;for(const g of F.gaps)if(!g.saute&&g.th-gt<.4&&(!c||g.th<c.th))c=Object.assign(g,{g:'breche'});const q=this.tenu;
    if(q){if(q.g==='lacher'?gt>=q.th-.12:q.g==='tenir'?q.res&&q.res!=='tient':gt-S.pressT>.09){relache();this.tenu=null}}
    else if(c&&S.pl.s==='ready'&&c.th-gt<=(c.g==='lacher'?.75:.1)){appuie();this.tenu=c}},
  p2(){const s=scene();if(!s||S.g.etat!=='serie')return;const t=heureP2(s),q=this.tenu;if(q){if(q.g==='lacher'?t>=q.t-.12:q.g==='tenir'?q.res&&q.res!=='tient':gt-S.pressT>.09){relache();this.tenu=null}return}
    const b=s.b.find(b=>!b.res&&b.g!=='rien');if(b&&S.pl.s==='ready'&&b.t-(b.long||0)-t<=(b.g==='lacher'?.95:b.g==='tenir'?.3:.1)){appuie();this.tenu=b}},
  p3(){const G=S.g3,sg=G.sg;if(!sg||G.passage)return;const t=temps3(),q=this.tenu;if(q){const g=GEST[q.k];if(g==='relache'?t>=q.t-.1:g==='tenir'?q.res&&q.res!=='tient':gt-S.pressT>.09){relache();this.tenu=null}return}
    const b=sg.beats.find(b=>!b.res&&!['rien','libre'].includes(GEST[b.k])),g=b&&GEST[b.k];if(b&&S.pl.s==='ready'&&(b.from!=null?b.from:b.t)-t<=(g==='relache'?1:g==='tenir'?b.from!=null&&(ORB.LT[b.k]||b.k==='copie'||b.k==='feuillet')?.05:.3:.1)){appuie();this.tenu=b}}};
const copie=()=>{const o={};for(const k in S)if(k!=='d')o[k]=S[k];return structuredClone(o)};
let film=[],ENC=null;
const unPas=()=>{gt+=PAS;avance(PAS);if(S.mode==='play')robot['p'+S.ph]()};
/* joue une scène : prépare(), puis enregistre jusqu'à fin() */
function tourne(sc){film=[];robot.tenu=null;Object.assign(P2R.normal,ORIG.P2R);RANGS.normal=ORIG.R;for(const n in ORIG.P3)PARTIES[n].sorts=ORIG.P3[n];
  commence('normal',true);if(sc.ph>1){LB.scene.fin();entre(sc.ph)}sc.avant&&sc.avant();
  if(sc.ph===1)for(let i=0;i<400&&P1D.prepare();i++);G4.init();
  for(let i=0;i<6000&&(sc.ph===2?!S.g.pret:sc.ph===3?!S.g3.pret:false);i++)unPas();if(sc.ph===1)unPas();if(sc.ph===2)for(let i=0;i<40&&SE4.prepare(true);i++);
  combat();sc.apres&&sc.apres();
  if(sc.ph===3)for(let i=0;i<200&&P3.prepare('requin');i++);
  let n=0;while(n++<6000&&!sc.debut())unPas();const t0=gt;film.push([0,gt,copie()]);n=0;while(n++<2400&&!sc.fin()){unPas();S.hp=S.hpMax;film.push([gt-t0,gt,copie()])}
  sc.t0=t0;return film.length*PAS}
const ORIG={P2R:{...P2R.normal},R:RANGS.normal,P3:{1:PARTIES[1].sorts,2:PARTIES[2].sorts,3:PARTIES[3].sorts}};
/* remet l'état de l'instant e (le dernier pas enregistré avant lui) */
function remet(e){const f=film[Math.max(0,Math.min(film.length-1,Math.round(e/PAS)))];gt=f[1];const d=S.d;S=Object.assign({d},structuredClone(f[2]))}
/* phase I : la suite des Frères est fixée ; on filme le combo de rang r et son contre */
const p1=(L,o)=>({ph:1,avant(){RANGS.normal=L},apres(){if(o&&o.pv)S.bossHp=o.pv;if(o&&o.fini)o.fini()},debut:()=>S.f.etat!=='attend'&&(S.f.cur&&(!o||!o.et||S.f.etat===o.et)),fin(){const F=S.f;if(o&&o.fin)return o.fin(this);if(!this.k&&!F.cur)this.k=gt;const r=this.k&&gt>this.k+2.4;if(r)this.k=0;return r}});
const p2=(f,part,o)=>({ph:2,apres(){P2R.normal[1]=P2R.normal[2]=[f];const G=S.g;if(part>1){G.part=2;G.bl=1;G.tS=gt-9}if(o&&o.pv)S.bossHp=o.pv},debut:()=>S.g.etat==='serie',fin(){const G=S.g;if(!G.sc.length)return false;const x=G.sc.find(x=>x.th!=null);if(!x)return false;return heureP2(x)>x.th+(o&&o.apres||1.05)}});
const p3=(part,k,o)=>({ph:3,apres(){PARTIES[part].sorts=[k];if(part>1){reprend3();partie3(part)}S.g3.lecon=true;if(o&&o.pv)S.bossHp=o.pv;if(o&&o.bl)S.g3.bl=o.bl},debut:()=>{const g=S.g3.sg;return g&&g.beats.length>0},fin(){const g=S.g3.sg;return temps3()>=g.len-.05}});
