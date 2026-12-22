/* sonde de planche : chaque version compte ses propres calques (mémoire) */
const PLX={doc(L){const d=window.document;return new Proxy(d,{get(t,k){if(k==='createElement')return n=>{const e=d.createElement(n);if(n==='canvas')L.push(new WeakRef(e));return e};const v=t[k];return typeof v==='function'?v.bind(t):v}})},
  mo(L){const s=new Set();let n=0;for(const r of L){const e=r.deref();if(e&&!s.has(e)){s.add(e);n+=e.width*e.height*4}}return n/1048576}};
