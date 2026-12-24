/* ===== fin de la phase III (planche docs/planches/c1-colosse-fin.html) : la foudre décroche sa masse, il tombe à genoux, le Veilleur tranche les deux ailes et frappe au cœur, le feu déborde puis s'éteint, il s'écroule,
   reprend sa masse et la laisse, la pierre monte. Instants : FIN (40-p3-logic.js). Image : vidéo (LB.film, 49-films.js) ; dessin d'origine : cinematiques/c1/p3out.js. ===== */
/* ce qu'on entend, à l'instant où on le voit */
const FIN_SON=[
  [FIN.pas+.14,()=>thud(.9)],[FIN.lache,()=>{whoosh(.7,.1,true);painCry(.7,.12)}],[FIN.masse,()=>{anvil();thud(1.3);boom(.5,.14)}],
  [FIN.genou,()=>{thud(1.2);boom(.4,.1)}],[FIN.saut[0],()=>whoosh(.7,.1,false)],
  ...FIN.coupe.flatMap(T=>[[T,()=>whoosh(.5,.12,true)],[T+.12,()=>{thud(1);roar(true)}],[T+1.15,()=>thud(.4)]]),
  [FIN.elan,()=>{snd('souffle-c1',.9,{rate:.8});whoosh(.8,.1,false)}],[FIN.coup,()=>{thud(1.8);painCry(2,.2)}],
  ...FIN.sursaut.map((T,i)=>[T,()=>{boom(.6+.1*i,.12+.03*i);if(i===1||i===4)roar(true)}]),
  [FIN.vide,()=>snd('souffle-c1',.8,{rate:.6})],[FIN.plie,()=>{boom(1.1,.12);whoosh(1,.07,false)}],[FIN.main,()=>thud(.8)],
  [FIN.choc,()=>{thud(1.8);boom(1.2,.22);R.bellAt=R.time;R.bellA=.2}],[FIN.tete,()=>thud(.9)],[FIN.queue,()=>thud(.6)],
  [FIN.prend,()=>snd('impact-lourd-c1',.35,{rate:1.3})],[FIN.ouvre+.16,()=>thud(.5)],[FIN.pied,()=>thud(.7)],
  [FIN.feu,()=>{snd('souffle-c1',.6,{rate:1.1});snd('tintement-c1',.6,{rate:1.4,layer:true});say(_("The Watcher lights the Bell Tower's beacon.","Le Veilleur allume le fanal du Clocher."))}],
  [FIN.pierre[0],()=>painCry(2.6,.12)],[FIN.glas,()=>{snd('glas');R.bellAt=R.time;R.bellA=.36}]];
