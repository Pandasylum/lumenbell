/* la page : SP.S contient les scènes ; on rend dans une toile à part */
{const cnv=document.createElement('canvas');cnv.width=W*dpr;cnv.height=H*dpr;const x1=cnv.getContext('2d');let cur='',vu=0;
window.__CFP={n:1,scenes:Object.fromEntries(Object.entries(SP.S).map(([k,s])=>[k,[s.lav||s.len,s.len]])),toile:()=>cnv,pose(k,v,on){const o=ctx,s=SP.S[k],n=k+on;ctx=x1;const h=window.__t;try{if(cur!==n){cur=n;SP.oublie();CFK.deg=0;R=Q=null;AV.net()}x1.setTransform(dpr,0,0,dpr,0,0);x1.globalAlpha=1;AV.on=on;on?s.ap(v+1e-6):s.av(v+1e-6)}finally{ctx=o;if(window.__t===h)window.__t+=Math.max(0,v-vu)*1000;vu=v}}}}
window.__ev=x=>eval(x);
