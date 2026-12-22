window.PLN=Object.assign({apres:true,dev:'pc',fini:4,vus(){const f=PLN.fini,L=[];if(f>=1)L.push('block','dodge','riposte','parfait','tot');if(f>=2)L.push('still','hold');if(f>=3)L.push('release');if(f>=4)L.push('jump');return L}},window.__pln||{});
{const M={'lb-lang':PLN.lang||'fr','lb-snd':'0'};for(let n=1;n<=Math.min(3,PLN.fini);n++)for(const k of['intro','end','outro'])M['lb-ch'+n+'-'+k]='1';
 const S={getItem:k=>k in M?M[k]:null,setItem:(k,v)=>{M[k]=String(v)},removeItem:k=>{delete M[k]},key:i=>Object.keys(M)[i]||null,clear(){},get length(){return Object.keys(M).length}};
 try{Object.defineProperty(window,'localStorage',{configurable:true,value:S})}catch(e){}}
addEventListener('load',()=>{const go=()=>{const g=document.getElementById('gateBtn');if(g&&!document.getElementById('gate').hidden)g.click();setTimeout(()=>{const h=document.getElementById('htuto');if(h&&h.hidden)document.getElementById('tutoBtn').click();window.__pret=1},700)};setTimeout(go,300)});
