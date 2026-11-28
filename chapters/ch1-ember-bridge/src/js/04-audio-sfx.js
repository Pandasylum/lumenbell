/* ---------- audio : tout passe par LB.audio (shared/js/12-audio.js), un seul contexte pour la série ----------
   tone et noise gardent leur signature et leur enveloppe d'origine (E_TONE, noise ci-dessous) ; le contexte, la suspension en arrière-plan et le déverrouillage sont communs. */
const ensureAudio=LB.audio.ensure;
const E_TONE={atk:0,end:.0001,tail:0};
function tone(f,d,type,v,slide){LB.audio.tone(f,d,type,v||.05,null,null,slide?Math.max(30,f+slide):0,E_TONE)}
const say=t=>{el.live.textContent=t};
function noise(d,v,f0,f1){LB.audio.noise(d,v,'bandpass',f0,.9,null,null,Math.max(30,f1),{atk:Math.min(.03,d/3),end:.0001})}
/* ---------- bruitages : fichiers sounds/*.mp3 du chapitre (LB.audio.play) ----------
   SFX : v = volume de base, g = écart minimal (s) entre deux départs du même son ; les bruitages fréquents sont discrets, les cris et le glas pleins.
   SFX_T : durées d'écourtage (s). snd() refuse aussi plus de 4 départs en 0,1 s : jamais d'empilement saturé. */
const SFX={
  'bloquer':{v:.5,g:.1},'veilleur-blocage':{v:.3,g:.1},'esquiver':{v:.5,g:.1},'veilleur-esquive':{v:.28,g:.1},
  'toucher':{v:.55,g:.1},'cri-touche':{v:.4,g:.4},'encaisser':{v:.55,g:.12},'veilleur-touche':{v:.4,g:.12},'veilleur-chute':{v:.6,g:1},
  'chaine':{v:.45,g:.2},'epee':{v:.45,g:.12},'frappe':{v:.4,g:.12},'elan-masse':{v:.4,g:.12},
  'cri-entree':{v:.6,g:1.2},'cri-rage':{v:.6,g:1.2},'cri-chute':{v:.6,g:1.5},
  'impact':{v:.4,g:.09},'coup-sourd':{v:.4,g:.12},'grand-elan':{v:.3,g:.15},'pas':{v:.22,g:.15},
  'feu-preparation':{v:.4,g:.3},'feu-jet':{v:.4,g:.2},'feu-annonce':{v:.4,g:.2},'orbe':{v:.5,g:.3},'riposte':{v:.5,g:.3},
  'bombe':{v:.55,g:.15},'pont-brise':{v:.8,g:1},'plongeon':{v:.7,g:1},'cloche-sourde':{v:.22,g:1},'glas':{v:.8,g:1}
};
const SFX_T={bellIntro:2.4,fallDelay:.3};
const sfxLast={},sfxRecent=[];
function snd(n,m,o){
  const c=SFX[n]||{v:.5,g:.1},t=LB.audio.now();
  if(t-(sfxLast[n]==null?-9:sfxLast[n])<c.g)return null;
  while(sfxRecent.length&&t-sfxRecent[0]>.1)sfxRecent.shift();
  if(sfxRecent.length>=4)return null;
  sfxLast[n]=t;sfxRecent.push(t);
  return LB.audio.play(n,Object.assign({vol:c.v*(m==null?1:m)},o));
}
const clampM=(x,a,b)=>Math.max(a,Math.min(b,x));
/* Veilleur / Veilleure : mêmes sons. */
function sBlockUp(){snd('veilleur-blocage')}
function sBlock(){snd('bloquer');snd('veilleur-blocage',.6)}
function sDodgeUp(){snd('veilleur-esquive')}
function sDodge(){snd('esquiver');snd('veilleur-esquive',.6)}
function sHurt(){snd('encaisser');snd('veilleur-touche')}
function sFall(){snd('veilleur-chute',1,{when:LB.audio.now()+SFX_T.fallDelay})}
function sHit(){snd('toucher')}
function introBell(){const s=snd('cloche-sourde');if(s)s.stop(LB.audio.now()+SFX_T.bellIntro)}
function footfall(big){snd('pas',big?1:.6)}
function anvil(){snd('frappe')}
function boom(d,v){snd('coup-sourd',clampM((v||.1)/.14,.4,1.3))}
function whoosh(d,v,up){snd('grand-elan',clampM((v||.06)/.08,.5,1.2))}
function painCry(d,v){snd('cri-chute',clampM((v||.15)/.15,.5,1.2))}
function roar(rage){snd(rage?'cri-rage':'cri-entree')}
function forgeSparks(S,x,y,n){for(let i=0;i<(n||24);i++){const a=rand(-3.0,-.15),v=rand(160,520),L=rand(.25,.7);S.sparks.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:900,life:L,max:L,col:i%3?'#ffd27a':(i%2?'#ffffff':'#ff9a3c'),sz:rand(2,4.5)})}}
