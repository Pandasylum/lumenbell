/* planche : réglages en mémoire, la cour s'ouvre seule ; un robot joue à la place du joueur, il réussit ou il rate selon la scène */
{const M={'lb-lang':'fr','lb-snd':'0','lb-bg':'0'};for(let n=1;n<=4;n++)for(const k of['intro','end','outro'])M['lb-ch'+n+'-'+k]='1';
 const S={getItem:k=>k in M?M[k]:null,setItem:(k,v)=>{M[k]=String(v)},removeItem:k=>{delete M[k]},key:i=>Object.keys(M)[i]||null,clear(){},get length(){return Object.keys(M).length}};try{Object.defineProperty(window,'localStorage',{configurable:true,value:S})}catch(e){}}
window.ROBOT='';window.TOUR=0;
addEventListener('load',()=>setTimeout(()=>{const $=i=>document.getElementById(i),g=$('gateBtn');if(g&&!$('gate').hidden)g.click();setTimeout(()=>{if($('htuto').hidden)$('tutoBtn').click();ENTRAINE_.ouvre('block');
 const pas=COMBO.pas;let J0=null,P=[],u0=0;
 COMBO.pas=J=>{pas(J);if(J!==J0){J0=J;u0=0;const R=window.ROBOT,ok=R==='oui'||R==='tour'&&window.TOUR%2===1;P=R&&R!=='attend'&&R!=='chat'?[J.T.hit-(ok?.13:.62)]:[];window.TOUR++}for(const q of P){if(u0<q&&J.u>=q)COUR_.appui();if(u0<q+.09&&J.u>=q+.09)COUR_.lache()}u0=J.u};
 window.__pret=1},650)},250));
/* v : attend, non, oui, tour (un raté, un réussi), chat, jouer */
function scene(v){window.ROBOT=v==='jouer'?'':v;window.TOUR=0;document.querySelector('#hcour [data-g=block]').click();const t=document.querySelector('#hcour .co-t');if(t.hidden===(v==='jouer'))(t.hidden?document.querySelector('#hcour .co-q'):t).click();if(v==='chat')COUR_.neuf('block','normal',12.3)}
