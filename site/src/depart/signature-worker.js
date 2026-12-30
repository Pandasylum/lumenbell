/* Le worker de la signature au lancement (site/depart.html) : le dessin des fins du Chapitre VII (79-signature.js) repris tel quel, sur un OffscreenCanvas que la page lui a confié.
   Tant que la page lit son code, elle ne peut pas le ralentir. Messages reçus : init (canvas, taille, carte en base64), taille, go (départ), passe, hub (« Commencer » est prêt) ; envoyés : pret, fin, err. */
'use strict';
const window=self;self.LB_DEPART=true;
const W=960,H=540,document={createElement:()=>new OffscreenCanvas(1,1)},LB={mem:{use(){},set(){},watch:x=>x,zero(x){x.width=x.height=0}}};
let carte=null;const IMAGES={brutes:()=>Promise.resolve({'film-signature':carte})};
/*@dessin*/
const D_T={passe:.15,tenue:.05};
let c=null,g=null,t0=0,gele=0,dernier=0,passe=null,hub=false,parti=false,gros=0,n=0;   /* gros : le plus long intervalle entre deux images (ms), rendu à la fin pour les tests */
function image(now){if(parti)return;try{
  if(!t0){t0=dernier=now}
  const dt=(now-dernier)/1000;if(n++>1&&dt*1000>gros)gros=Math.round(dt*1000);dernier=now;
  let t=(now-t0)/1000-gele;const tient=SIGNATURE.T.baisse-D_T.tenue;
  if(!hub&&passe==null&&t>=tient){gele+=dt;t=tient}   /* le logo tient : « Commencer » n'est pas encore prêt */
  const p=passe==null?0:Math.min(1,(now-passe)/1000/D_T.passe);
  if(t>=SIGNATURE.T.fin||p>=1){parti=true;postMessage({fin:1,gros,images:n});return}
  const k=Math.min(c.width/W,c.height/H);
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,c.width,c.height);
  g.setTransform(k,0,0,k,(c.width-W*k)/2,(c.height-H*k)/2);const a=SIGNATURE.peint(g,t);
  /* la même teinte autour de l'image (écran plus haut ou plus large), derrière ce qui est peint */
  g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='destination-over';g.fillStyle='rgb('+[29,27,38].map(v=>Math.round(v*a)).join(',')+')';g.fillRect(0,0,c.width,c.height);
  g.globalCompositeOperation='source-over';if(p>0){g.globalAlpha=p;g.fillStyle='#000';g.fillRect(0,0,c.width,c.height);g.globalAlpha=1}
  requestAnimationFrame(image)}catch(e){parti=true;postMessage({err:1})}}
onmessage=async e=>{const m=e.data;try{
  if(m.init){c=m.canvas;c.width=m.taille[0];c.height=m.taille[1];g=c.getContext('2d');
    const b=atob(m.carte),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);carte=await createImageBitmap(new Blob([u],{type:'image/webp'}));
    SIGNATURE.prepare();await Promise.resolve();let n=0;while(!SIGNATURE.prepare()&&n++<50)await new Promise(r=>setTimeout(r,10));
    if(!SIGNATURE.pret())return postMessage({err:1});
    g.fillStyle='#000';g.fillRect(0,0,c.width,c.height);postMessage({pret:1,bruit:SIGNATURE.T.bruit})}
  else if(m.taille){c.width=m.taille[0];c.height=m.taille[1]}
  else if(m.go)requestAnimationFrame(image);
  else if(m.passe){if(passe==null)passe=performance.now()}
  else if(m.hub)hub=true}catch(x){postMessage({err:1})}};
