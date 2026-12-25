/* planche : réglages en mémoire, la cour s'ouvre seule sur « Entraîne-toi » ; le robot joue à la place du joueur si on le demande */
{const M={'lb-lang':'fr','lb-snd':'0','lb-bg':'0'};for(let n=1;n<=4;n++)for(const k of['intro','end','outro'])M['lb-ch'+n+'-'+k]='1';
 const S={getItem:k=>k in M?M[k]:null,setItem:(k,v)=>{M[k]=String(v)},removeItem:k=>{delete M[k]},key:i=>Object.keys(M)[i]||null,clear(){},get length(){return Object.keys(M).length}};try{Object.defineProperty(window,'localStorage',{configurable:true,value:S})}catch(e){}}
window.ROBOT=0;
addEventListener('load',()=>setTimeout(()=>{const $=i=>document.getElementById(i),g=$('gateBtn');if(g&&!$('gate').hidden)g.click();setTimeout(()=>{if($('htuto').hidden)$('tutoBtn').click();ENTRAINE_.ouvre('block');document.querySelector('#hcour [data-g=combo]').click();
 /* le robot : chaque geste au bon moment */const pas=COMBO.pas;let J0=null,P=[],u0=0;
 const plan=J=>{const T=J.T,h=T.hit,d=T.dur&&T.dur[J.dk],tap=t=>[t,t+.09];if(J.g==='final')return[];if(J.g==='parfait')return T.hits.map(x=>tap(x-.075));if(J.g==='feinte')return J.S.filter(s=>s.k==='v').map(s=>tap(s.h-.13));if(J.g==='release')return[[h+.08,h+d+.22]];if(d)return[[h-.16,h+d+.08]];return[tap(h-(J.g==='jump'?.2:.13))]};
 COMBO.pas=J=>{pas(J);if(!window.ROBOT)return;if(J!==J0){J0=J;P=plan(J);u0=0}for(const q of P){if(u0<q[0]&&J.u>=q[0])COUR_.appui();if(u0<q[1]&&J.u>=q[1])COUR_.lache()}u0=J.u};
 window.__pret=1},650)},250));
/* v : jouer, voir, final */
function scene(v){window.ROBOT=v==='voir'?1:0;document.querySelector('#hcour [data-g=combo]').click();{const t=document.querySelector('#hcour .co-t');if(t.hidden===(v==='jouer'))(t.hidden?document.querySelector('#hcour .co-q'):t).click()}if(v==='final')COMBO.montre(COUR_,'normal')}
