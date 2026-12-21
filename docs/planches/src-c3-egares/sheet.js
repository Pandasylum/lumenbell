window.__sheet=(t,o,list,cw,z)=>{const c=ctxMain,W0=c.canvas.width,H0=c.canvas.height;c.setTransform(1,0,0,1,0,0);c.fillStyle='#16302a';c.fillRect(0,0,W0,H0);X=c;HZ=0;TN=t;
 const cols=cw||5,rows=Math.ceil(list.length/cols),w=W0/cols,h=H0/rows,s=z||Math.min(w/230,h/330);
 list.forEach((k,i)=>{c.setTransform(s,0,0,s,(i%cols+.42)*w,(Math.floor(i/cols)+.95)*h);c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(0,2,60,8,0,0,7);c.fill();
  for(let q=24;q>=0;q--)EG.sq(k,o(t-q/60),t-q/60);
  EG.egare(Object.assign({t,k,beat:beat(t),mouth:.4,rage:0,raise:0,reach:0},o(t)))});return EG.oct()/1e6};
window.__vs=(t,L,z)=>{const c=ctxMain,W0=c.canvas.width,H0=c.canvas.height;c.setTransform(1,0,0,1,0,0);c.fillStyle='#16302a';c.fillRect(0,0,W0,H0);X=c;HZ=0;TN=t;const cols=5,rows=Math.ceil(L.length/cols);
 L.forEach((o,i)=>{c.setTransform(z,0,0,z,(i%cols+.45)*W0/cols,(Math.floor(i/cols)+.92)*H0/rows);VI.villageois(c,0,0,1,t,Object.assign({id:'s'+i},o))})};
/* joueur automatique (filmage) */
window.__bot=()=>{const n=S.th.filter(x=>!x.res&&x.g!=='rose'&&!(x.k==='lianeR'&&x.par&&x.par.res&&x.par.res!=='ok')).sort((a,b)=>a.ti-b.ti)[0];
 if(!n){if(S.held)up();return}if(n.g==='rel'){if(!S.held&&gt>n.ti-1.4)down();else if(S.held&&gt>=n.ti-.07&&!n.learn)up();return}
 if(S.held&&gt-S.pressT>.05)up();if(!S.held&&gt>=n.ti-.07&&gt-S.pressT>.2)down()};
