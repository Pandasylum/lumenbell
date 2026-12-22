/* Cendre-Argent : le Désenchaîné, le Lumen de L'Argenté passé dessous. La silhouette du vieil homme, en lumière, sort de son dos et refait son geste. */
const CA=(()=>{const {T,cl,lp,ez,rn,poly,lg}=K5;let S=null;
/* silhouette : le dessin de L'Argenté, repeint d'une seule lumière (ses plis restent lisibles), le bas perdu dans la cendre */
function init(){const w=250,h=230;S=LB.cacheLayer(w,h,c=>{const k=document.createElement('canvas'),m=c.getTransform();k.width=c.canvas.width;k.height=c.canvas.height;const x=k.getContext('2d');x.setTransform(m);x.save();x.translate(118,222);AG.draw(x,0,0,.4,{lant:1,halo:0});x.restore();
    /* une seule lumière : chaque ton du dessin devient un ton d'argent */const y=x,I=x.getImageData(0,0,k.width,k.height),d=I.data;for(let i=0;i<d.length;i+=4)if(d[i+3]){const l=(d[i]*.3+d[i+1]*.59+d[i+2]*.11)/255,q=LB.vol.ramp(K5.R.argent,.4+.62*Math.pow(l,.8));d[i]=q[0];d[i+1]=q[1];d[i+2]=q[2]}x.putImageData(I,0,0);x.setTransform(1,0,0,1,0,0);
    y.globalCompositeOperation='destination-in';const g=y.createLinearGradient(0,k.height*.42,0,k.height*.8);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');y.fillStyle=g;y.fillRect(0,0,k.width,k.height);
    c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(k,0,0);c.restore();k.width=0},{jet:true,k:3});S._b=[-118,-222,w,h]}
function draw(c,x,y,t,o){o=o||{};const p=.5+.5*Math.sin(t*2.1);
  DZ.draw(c,x,y,t,{k:1,lant:.8+.2*p,avant:c=>{const s=1.6,g=c.globalAlpha;c.save();c.translate(84+Math.sin(t*.9)*4,-142+Math.sin(t*1.1)*3);
    const q=c.createRadialGradient(-30,-250,10,-30,-250,210);q.addColorStop(0,'rgba(222,228,233,'+(.26+.08*p)+')');q.addColorStop(1,'rgba(201,206,211,0)');c.fillStyle=q;c.fillRect(-260,-480,460,460);
    c.scale(s,s);c.globalAlpha=g*(.2+.06*p);c.save();c.translate(7,3);c.drawImage(S,...S._b);c.restore();c.globalAlpha=g*(.9+.1*p);c.drawImage(S,...S._b);c.restore()}});
  /* parcelles de Lumen qui montent des fissures */const r=rn(29);c.save();c.translate(x,y);for(let i=0;i<22;i++){const a=(r()-.4)*230,h=60+r()*230,u=(t*(.16+r()*.14)+r())%1,z=1.2+r()*2;c.globalAlpha=Math.sin(Math.PI*u)*.95;c.fillStyle=T('argent',.75+.25*r());const X=a+Math.sin(t*1.2+i)*7,Y=-h-u*90;poly(c,[[X-z,Y],[X,Y-z*1.7],[X+z,Y],[X,Y+z*1.7]],c.fillStyle)}c.restore()}
return{init,draw}})();
