/* Cendre-Argent : le Lumen du vieil homme a rempli le Désenchaîné. Plus grand, plaques soulevées par la lumière, cœur allumé, barre devenue lame de Lumen,
   cape en langues d'argent, débris et maillons qui tournent autour de lui ; la silhouette de L'Argenté se dresse dans son dos et refait son geste. */
const CA=(()=>{const {T,cl,lp,ez,rn,poly,lisse,brise,bz,TAU}=K5;let S=null;
function init(){const w=250,h=230;S=LB.cacheLayer(w,h,c=>{const k=document.createElement('canvas'),m=c.getTransform();k.width=c.canvas.width;k.height=c.canvas.height;const x=k.getContext('2d',{willReadFrequently:true});x.setTransform(m);x.save();x.translate(118,222);AG.draw(x,0,0,.4,{lant:1,halo:0});x.restore();
    /* une seule lumière : chaque ton du dessin devient un ton d'argent */const I=x.getImageData(0,0,k.width,k.height),d=I.data;for(let i=0;i<d.length;i+=4)if(d[i+3]){const l=(d[i]*.3+d[i+1]*.59+d[i+2]*.11)/255,q=LB.vol.ramp(K5.R.argent,.4+.62*Math.pow(l,.8));d[i]=q[0];d[i+1]=q[1];d[i+2]=q[2]}x.putImageData(I,0,0);x.setTransform(1,0,0,1,0,0);
    x.globalCompositeOperation='destination-in';const g=x.createLinearGradient(0,k.height*.42,0,k.height*.8);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,k.width,k.height);c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(k,0,0);c.restore();k.width=0},{jet:true,k:3});S._b=[-118,-222,w,h]}
const lueur=(c,x,y,r,a)=>{const g=c.createRadialGradient(x,y,2,x,y,r);g.addColorStop(0,'rgba(244,246,248,'+a+')');g.addColorStop(.4,'rgba(214,220,226,'+a*.4+')');g.addColorStop(1,'rgba(201,206,211,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
/* débris en ronde : ellipse autour du buste ; av = moitié devant */
function ronde(c,t,av){const r=rn(77);for(let i=0;i<18;i++){const R=196+r()*46,a=t*(.42+r()*.1)+i/18*TAU,z=Math.sin(a),s=(5+r()*10)*(1+.3*z),y=-236+r()*70-35+z*40,x=Math.cos(a)*R+4,w=t*1.4+i;if((z>0)!==av||av)continue;/* débris derrière lui : rien ne traverse le corps ni les bras */c.save();c.translate(x,y);c.rotate(w*.6);
    if(i%5===0){for(const [l,v] of [[4.6,.04],[2.8,.5],[1,.95]]){c.strokeStyle=T('fer',v);c.lineWidth=l;c.beginPath();c.ellipse(0,0,s,s*.6,0,0,TAU);c.stroke()}}
    else{poly(c,[[-s,s*.3],[-s*.4,-s*.8],[s*.7,-s*.5],[s,s*.3],[0,s*.8]],T('acier',.24));poly(c,[[-s,s*.3],[-s*.4,-s*.8],[s*.7,-s*.5],[0,0]],T('cendre',.7));brise(c,[[-s,s*.3],[0,s*.8],[s,s*.3]],T('argent',.95),1.8)}c.restore()}}
function draw(c,x,y,t){const p=.5+.5*Math.sin(t*2.1),sc=.97;
  DZ.draw(c,x,y,t,{k:1,e:7+2*p,lant:1,s:sc,ba:-1.8,e1:[150,-186],h:[104,-128],e2:[-150,-222],h2:[-206,-284],
    dos:c=>{lueur(c,0,-250,300,.34+.1*p);
      c.save();c.translate(168+Math.sin(t*.9)*4,-128+Math.sin(t*1.1)*3);c.scale(1.7,1.7);c.globalAlpha=.24;c.save();c.translate(8,3);c.drawImage(S,...S._b);c.restore();c.globalAlpha=.9+.1*p;c.drawImage(S,...S._b);c.restore();
      ronde(c,t,false);
      /* le corps de lumière, visible entre les plaques */c.fillStyle=T('argent',.86);lisse(c,[[-104,-300],[-40,-330],[40,-330],[112,-306],[118,-250],[84,-200],[70,-150],[-60,-150],[-86,-204],[-116,-250]],1);c.fill();lueur(c,-6,-236,170,.8)},
    /* lame : le Lumen gaine la barre et la prolonge */
    lame:c=>{c.save();const f=Math.sin(t*7)*2;poly(c,[[-15,-52],[-26-f,-190],[-19,-300],[-2,-392-f*3],[20,-300],[28+f,-186],[15,-52]],T('argent',.6,.42));poly(c,[[-11,-60],[-18,-190],[-13,-296],[-1,-366-f*2],[5,-290],[-3,-190],[-4,-60]],T('argent',.92,.9));brise(c,[[-15,-52],[-26-f,-190],[-19,-300],[-2,-392-f*3],[20,-300],[28+f,-186],[15,-52]],T('argent',.8,.5),1.1);c.restore()}});
  c.save();c.translate(x,y);c.scale(sc,sc);lueur(c,-14,-220,120,.5+.2*p);ronde(c,t,true);
  /* Lumen qui monte du sol */const r=rn(29);for(let i=0;i<26;i++){const a=(r()-.45)*300,h=r()*220,u=(t*(.2+r()*.2)+r())%1,z=1.2+r()*2.4;c.globalAlpha=Math.sin(Math.PI*u);const X=a+Math.sin(t*1.2+i)*7,Y=-h-u*120;poly(c,[[X-z,Y],[X,Y-z*2.2],[X+z,Y],[X,Y+z*2.2]],T('argent',.75+.25*r()))}c.restore()}
return{init,draw}})();
