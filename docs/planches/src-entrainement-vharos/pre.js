/* planche : réglages en mémoire, puis la cour s'ouvre seule */
{const M={'lb-lang':'fr','lb-snd':'0','lb-bg':'0'};for(let n=1;n<=4;n++)for(const k of['intro','end','outro'])M['lb-ch'+n+'-'+k]='1';
 const S={getItem:k=>k in M?M[k]:null,setItem:(k,v)=>{M[k]=String(v)},removeItem:k=>{delete M[k]},key:i=>Object.keys(M)[i]||null,clear(){},get length(){return Object.keys(M).length}};try{Object.defineProperty(window,'localStorage',{configurable:true,value:S})}catch(e){}}
addEventListener('load',()=>setTimeout(()=>{const $=i=>document.getElementById(i),g=$('gateBtn');if(g&&!$('gate').hidden)g.click();setTimeout(()=>{if($('htuto').hidden)$('tutoBtn').click();ENTRAINE_.ouvre('block');window.__pret=1},650)},250));
/* les deux âges, côte à côte */
function deuxAges(c,w,h,t){const k=Math.min(h/250,w/430);c.setTransform(1,0,0,1,0,0);const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#241a38');g.addColorStop(1,'#5a3b56');c.fillStyle=g;c.fillRect(0,0,w,h);c.setTransform(k,0,0,k,w/2,h-26*k);c.fillStyle='#1c1329';c.fillRect(-w,0,2*w,60);VJ.dessine(c,-95,0,t,{s:1.1});VHv.doyen(c,105,0,t,{})}
