// Tests simulés (bots, textes) : peindre le canvas du jeu coûte presque tout le temps et ne change rien à la partie.
// await leger(ctx) avant d'ouvrir la page : sur les canvas affichés, on ne peint vraiment que 0,1 s par seconde de temps de la page (jamais si la page avance
// le jeu d'un bloc, dans un seul evaluate). Le code du jeu passe partout, une erreur de script est donc toujours vue.
// Jamais sautés : les textes (fillText, strokeText), les mesures, les calques hors écran, et drawImage d'un calque de taille 0 (il lève son erreur).
// leger(ctx,{calques:false}) : les calques hors écran non plus, sauf ceux que le jeu relit (willReadFrequently). Pour les tests qui ne lisent que des textes.
// Le rendu lui-même est couvert par smoke.js, calques.js et cine.js, en temps réel : ne pas utiliser leger pour eux.
// leger(ctx,{rien:true}) : rien n'est jamais peint sur les canvas affichés (les calques hors écran le sont, sauf avec calques:false, qui ne garde que ceux que le jeu relit) : pour un test qui ne cherche que les erreurs de script.
module.exports=(ctx,o={})=>o.rien?ctx.addInitScript(calques=>{const P=CanvasRenderingContext2D.prototype,relus=new WeakMap(),lu=x=>{let r=relus.get(x);if(r===undefined)relus.set(x,r=!!x.getContextAttributes().willReadFrequently);return r};
  for(const f of ['fill','stroke','fillRect','strokeRect','clearRect','drawImage','fillText','strokeText']){const vrai=P[f];
    P[f]=function(...a){const i=a[0];if(!this.canvas.isConnected&&(calques||lu(this))||(f==='drawImage'&&(!i||i.tagName==='CANVAS'&&!(i.width&&i.height))))return vrai.apply(this,a)}}},o.calques!==false):ctx.addInitScript(calques=>{
  let saute=true,k=0;setInterval(()=>{saute=(k=(k+1)%10)!==0},100);
  const P=CanvasRenderingContext2D.prototype,relus=new WeakMap(),lu=x=>{let r=relus.get(x);if(r===undefined)relus.set(x,r=!!x.getContextAttributes().willReadFrequently);return r};
  for(const f of ['fill','stroke','fillRect','strokeRect','clearRect','drawImage']){const o=P[f];
    P[f]=function(...a){const i=a[0];
      if(!saute||(!this.canvas.isConnected&&(calques||lu(this)))||(f==='drawImage'&&i.tagName==='CANVAS'&&!(i.width&&i.height)))return o.apply(this,a)}}},o.calques!==false);
// Et quand le test ne lit que la partie : await leger.rare(pg), page chargée. La scène du combat n'est peinte qu'une image sur vingt (assez pour voir une erreur de dessin),
// par le même crochet que la pause (LB.still.skip, lu par la boucle des Chapitres II à VII ; il faut window.__lbTest.chap.LB). Déjà fait ainsi au Chapitre VII.
module.exports.rare=(pg,n=20)=>pg.evaluate(n=>{const S=window.__lbTest.chap.LB.still,saute=S.skip;let i=0;S.skip=(...a)=>i++%n!==0||saute.apply(S,a)},n);
