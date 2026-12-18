/* ---------- effects ---------- */
const FX={sparksMax:1500}; /* plafond d'étincelles vivantes (burst, dust, qBurst) : large, jamais atteint en jeu normal ; les tirages sont faits avant le test */
function addSpark(a,o){if(a.length<FX.sparksMax)a.push(o)}
function burst(x,y,n,cols){for(let i=0;i<n;i++){const a=rand(0,6.283),v=rand(80,360),L=rand(.3,.7);addSpark(G.sparks,{x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,g:520,life:L,max:L,col:cols[i%cols.length],sz:rand(2,5)})}}
function dust(x,y){for(let i=0;i<18;i++){const d=Math.random()<.5?-1:1,L=rand(.4,.8);addSpark(G.sparks,{x:x+rand(-20,20),y:y-2,vx:d*rand(40,220),vy:-rand(20,120),g:260,life:L,max:L,col:'#9a8a9e',sz:rand(3,6)})}}
function ring(x,y){G.rings.push({x,y,life:.35,max:.35})}
/* Texte flottant : seuls les titres de phase s'affichent ; plus aucune onomatopée (décision du 27 novembre : le son et la réaction de dégâts suffisent). */
const ONO={'PHASE II':'PHASE II','PHASE III':'PHASE III'};
function ono(t){return ONO[t]||null}
/* Son d'impact : un coup sourd grave et un claquement de bruit ; p = puissance (0,3 léger, 1 lourd, 1,5 coup fatal). */
function thud(p){snd('impact',clampM(p,.4,1.4))}
/* Cri de la foudre (megaCry) : seule voix encore synthétisée, sans correspondance dans la table des sons. */
function cryVoice(c){
  const AC=LB.audio.ctx;if(!LB.audio.sound||!AC)return;
  if(AC.state!=='running')ensureAudio();
  try{
    const n=AC.currentTime,d=c.d,g=AC.createGain(),f=AC.createBiquadFilter(),lfo=AC.createOscillator(),lg=AC.createGain();
    f.type=c.bp?'bandpass':'lowpass';f.Q.value=c.q;
    f.frequency.setValueAtTime(c.fa,n);f.frequency.linearRampToValueAtTime(c.fb,n+d*c.pk);f.frequency.exponentialRampToValueAtTime(c.fc,n+d);
    g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(c.v,n+Math.min(.06,d*.15));g.gain.setValueAtTime(c.v,n+d*.3);g.gain.exponentialRampToValueAtTime(.0001,n+d);
    lfo.frequency.setValueAtTime(c.vr,n);lg.gain.setValueAtTime(c.vd*.5,n);lg.gain.linearRampToValueAtTime(c.vd,n+d);lfo.connect(lg);
    [[1,'sawtooth'],[1.5,'square'],[.5,'sawtooth']].forEach(([m,ty])=>{
      const o=AC.createOscillator(),fr=c.f*m;o.type=ty;
      o.frequency.setValueAtTime(fr*c.s0,n);o.frequency.exponentialRampToValueAtTime(fr*c.up,n+d*c.pk);o.frequency.exponentialRampToValueAtTime(fr*c.dn,n+d);
      lg.connect(o.frequency);o.connect(f);o.start(n);o.stop(n+d);
    });
    lfo.start(n);lfo.stop(n+d);f.connect(g);g.connect(LB.audio.sfx);
  }catch(e){}
  if(c.r)noise(c.d*.7,c.v*c.r,2600,700);
}
/* Cri du Colosse touché : le fichier cri-touche, sans texte. */
function hurtCry(){cry('cri-touche')}
/* Cri de la foudre : deux voix superposées (un beuglement grave et un hurlement déchiré), très long, bien plus fort que les autres. */
const MEGA={
  a:{f:70,s0:1.8,up:2.3,pk:.3,dn:.35,d:2.2,v:.24,fa:900,fb:1500,fc:200,q:1.4,vr:8,vd:35,r:.5},
  b:{f:200,s0:.9,up:2.2,pk:.35,dn:.5,d:1.7,v:.11,bp:1,fa:1300,fb:2300,fc:450,q:2.5,vr:13,vd:50,r:.6}};
function megaCry(){cryVoice(MEGA.a);cryVoice(MEGA.b)}
/* Cri du Colosse en phase I. */
function cry1(heavy){hurtCry(heavy,G.bhp)}
