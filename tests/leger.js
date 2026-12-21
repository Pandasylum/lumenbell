// Tests simulés (bots, textes) : peindre le canvas du jeu coûte presque tout le temps et ne change rien à la partie.
// await leger(ctx) avant d'ouvrir la page : sur les canvas affichés, on ne peint vraiment que 0,1 s par seconde de temps de la page (jamais si la page avance
// le jeu d'un bloc, dans un seul evaluate). Le code du jeu passe partout, une erreur de script est donc toujours vue.
// Jamais sautés : les textes (fillText, strokeText), les mesures, les calques hors écran, et drawImage d'un calque de taille 0 (il lève son erreur).
// leger(ctx,{calques:false}) : les calques hors écran non plus, sauf ceux que le jeu relit (willReadFrequently). Pour les tests qui ne lisent que des textes.
// Le rendu lui-même est couvert par smoke.js, calques.js et cine.js, en temps réel : ne pas utiliser leger pour eux.
module.exports=(ctx,o={})=>ctx.addInitScript(calques=>{
  let saute=true,k=0;setInterval(()=>{saute=(k=(k+1)%10)!==0},100);
  const P=CanvasRenderingContext2D.prototype,relus=new WeakMap(),lu=x=>{let r=relus.get(x);if(r===undefined)relus.set(x,r=!!x.getContextAttributes().willReadFrequently);return r};
  for(const f of ['fill','stroke','fillRect','strokeRect','clearRect','drawImage']){const o=P[f];
    P[f]=function(...a){const i=a[0];
      if(!saute||(!this.canvas.isConnected&&(calques||lu(this)))||(f==='drawImage'&&i.tagName==='CANVAS'&&!(i.width&&i.height)))return o.apply(this,a)}}},o.calques!==false);
