/* mémoire factice : une partie bien avancée ; rien n'est écrit dans le navigateur */
{const M={'lb-lang':window.__lang||'fr'},V=window.__etat||'mi';for(const n of[1,2,3])for(const k of['intro','end','outro'])M['lb-ch'+n+'-'+k]='1';
 const mi={got:{'k-guard':1,'k-dodge':1,'k-dome':1,'k-return':1,'k-riposte':1,'k-fall':1,'1-flame':1,'1-arch':1,'1-spiked':1,'1-boulet':1,'1-wave':1,'1-horns':1,'1-grown':1,'2-tower':1,'2-eye':1,'2-nowet':1,'2-miroir':1,'3-antlers':1,'3-strike':1,'3-vine':1,'3-ball':1,'4-saut':1,'4-glisse':1,'4-hiver':1,'4-piege':1,'4-oups':1,'4-repos':1,'L-spires':3,'L-tally':2,'L-glass':1,'L-crit':1,'L-perfect':1,'V-thread':1,'V-vigil':1,'V-cafe':1},n:{tally:712,perfects:84,crits:4,fin1:1,fin2:1,fin3:1,hard1:1}};
 M['lb-feats']=V==='rien'?'{"got":{},"n":{}}':JSON.stringify(mi);window.__tout=V==='tout';
 const S={getItem:k=>k in M?M[k]:null,setItem:(k,v)=>{M[k]=String(v)},removeItem:k=>{delete M[k]},key:i=>Object.keys(M)[i]||null,clear(){},get length(){return Object.keys(M).length}};
 try{Object.defineProperty(window,'localStorage',{configurable:true,value:S})}catch(e){}}
