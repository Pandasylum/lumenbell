/* ===== fin de la phase II (planche docs/planches/c1-colosse-defaites.html) : la main contre le rayon, trois fissures, une aile qui ne porte plus, la chute sur le dos dans la lave, le silence, puis il en renaît et part par la cheminée.
   Image : vidéo (LB.film, 49-films.js) ; dessin d'origine : cinematiques/c1/p2out.js. ===== */
const FF={tir:1.25,coup:1.42,main:1.95,plaque:2.52,creve:[2.6,2.96,3.32],fini:3.46,bat:[3.72,4.14,4.52],lache:4.74,choc:5.18,coule:6.12,calme:6.4,pouls:[6.55,6.95],jaillit:7.22,ouvre:7.52,cri:7.66,elan:8.2,part:8.36,sorti:8.8,noir:[9,9.6],fin:9.7,epreuve:6.5,chrono:3.9};
/* ce qu'on entend, et ce que le coup change : dégât, blessures */
const FF_SON=[
  [.15,()=>snd('orbe')],[.8,()=>snd('ailes',.9,{rate:.75})],
  [FF.coup,()=>{blesse(Q,'b');blesse(Q,'t');Q.bhp=0;sRock();sOrbHit();painCry(1,.12);say(_(`The lantern's beam pierces the Colossus's chest.`,`Le rayon de la lanterne transperce le torse du Colosse.`))}],
  ...FF.creve.map((t,i)=>[t,()=>{snd('impact-lourd-c1',.9,{rate:.9-i*.05,layer:true});snd('tintement-c1',.6,{rate:1.3+i*.2,layer:true})}]),
  ...FF.bat.map((t,i)=>[t,()=>snd('ailes',.7-i*.12,{rate:.8-i*.06})]),
  [FF.lache,()=>{painCry(.9,.13);say(_('The Colossus plunges toward the great furnace.','Le Colosse plonge vers le grand four.'))}],
  [FF.choc,()=>snd('plongeon')],
  ...FF.pouls.map(t=>[t,()=>snd('coup-sourd',.9,{rate:.6})]),
  [FF.jaillit,()=>{boom(1.2,.2);snd('feu-jet',1,{rate:.8});say(_('The Colossus bursts from the furnace, wings spread!','Le Colosse jaillit du four, ailes déployées !'))}],
  [FF.cri,()=>roar()],[FF.part,()=>snd('ailes',1,{rate:.7})]];
