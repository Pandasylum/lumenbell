/* ===== Entrée de l'Ancien : l'ombre de ce qu'il porte en lui =====
   Au battement, la lueur de son cœur s'échappe entre ses côtes et projette sur la coque les bras de la bête. La lumière et l'ombre se posent sur les planches, qu'on voit toujours ; rien ne tombe sur le ciel de la brèche.
   Plus le bras est loin du cœur, plus son bord est flou. */
{const K=4,TAU=Math.PI*2;let C1,C2;const toile=()=>{const c=document.createElement('canvas');return c};
RPR.ombreA=(t,v,g,bras,L,trou)=>{const w0=Math.ceil((W+2*L)/K),h0=Math.ceil(H/K);if(!C1){C1=toile();C2=toile()}for(const c of[C1,C2])if(c.width!==w0||c.height!==h0){c.width=w0;c.height=h0}
 const o=[700,GY-196],bat=.82+.18*Math.sin(t*9),x=C1.getContext('2d'),z=C2.getContext('2d');
 /* les bras, dans la petite toile : cinq passes, du très large au plus serré, le bord reste flou */
 z.setTransform(1,0,0,1,0,0);z.globalCompositeOperation='source-over';z.globalAlpha=1;z.clearRect(0,0,w0,h0);z.setTransform(1/K,0,0,1/K,L/K,0);z.fillStyle='#02141c';
 const B=[[-190,-150,-372,-96,44,1],[-210,-30,-338,40,40,-1],[-150,90,-300,150,34,1],[150,-150,250,-120,44,1],[190,-20,262,36,42,-1],[140,96,238,142,34,1]];
 for(const[e,al]of[[34,.12],[24,.18],[15,.26],[7,.34],[0,.36]]){z.globalAlpha=al;B.forEach(([a,b,d,e_,l],i)=>{const m=Math.min(1,Math.max(0,g*1.25-i*.05)),s=Math.sin(t*2.6+i*1.9),q=Math.cos(t*2.1+i*2.3);bras(z,o,[o[0]+a*m+s*16,o[1]+b*m+q*20],[o[0]+d*m+q*10,o[1]+e_*m+s*22],l+e)});z.beginPath();z.ellipse(o[0],o[1]-6,96+e*.5,112+e*.5,0,0,TAU);z.fill()}
 /* la lueur du cœur, moins les bras */
 x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,w0,h0);x.setTransform(1/K,0,0,1/K,L/K,0);x.save();x.translate(o[0],o[1]);x.scale(1,.8);const G=x.createRadialGradient(0,0,40,0,0,450);G.addColorStop(0,'rgba(120,230,222,1)');G.addColorStop(.55,'rgba(82,190,190,.72)');G.addColorStop(1,'rgba(60,150,160,0)');x.fillStyle=G;x.fillRect(-460,-460,920,920);x.restore();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='destination-out';x.drawImage(C2,0,0);
 const c=ctx;c.save();const P=new Path2D();P.rect(-L,57,W+2*L,H);if(trou)P.addPath(trou);c.clip(P,'evenodd');c.imageSmoothingEnabled=true;const A=c.globalAlpha;c.globalAlpha=A*v*.62;c.drawImage(C2,-L,0,w0*K,h0*K);c.globalAlpha=A*v*.36*bat;c.drawImage(C1,-L,0,w0*K,h0*K);c.restore()};
}
