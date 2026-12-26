// Aide des tests de phase : les hauts faits gagnés (ou pas) par le robot qui vient de jouer. const H=require('./succes')(page,difficulté,erreurs);
// H.raz() efface les hauts faits ; H.voir(nom, gagnés, pas gagnés, seulement en Normal ou plus) compare avec ce que le jeu a gardé.
module.exports=(pg,d,errs)=>({
  raz:()=>pg.evaluate(()=>window.__lbTest.chap.LB.feats.reset()),
  async voir(nom,oui,non,normal){const g=await pg.evaluate(()=>window.__lbTest.chap.LB.feats.state().got),facile=d==='easy';
    const manque=[...oui,...(facile?[]:normal||[])].filter(k=>!g[k]),trop=[...(non||[]),...(facile?normal||[]:[])].filter(k=>g[k]);
    console.log(d,'hauts faits,',nom,manque.length+trop.length?'KO':'OK');if(manque.length||trop.length)errs.push(d+' hauts faits, '+nom+' : manque '+manque.join(' ')+' ; en trop '+trop.join(' '))}});
