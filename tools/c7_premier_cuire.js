// C7, phase II : cuit le sommet de la planche (docs/planches/src-c7-p2) en images : 7 la salle (sol et bâti, fond transparent), 8 le ciel, 9 les pièces qui bougent à part (colonnes de devant, tours au loin, cloche).
// Appelé par tools/c7_premier.py --cuire. Usage : node c7_premier_cuire.js planche.js dossier pièces.json   (pièces : nom -> [calque, x, y, l, h dans le calque, échelle, x, y dans l'image])
const fs=require('fs'),path=require('path'),{chromium}=require('playwright');const [,,E,S,P]=process.argv;
/* échelles, en pixels par unité : le ciel est flou et lointain, la salle porte tout le détail */const KS=2,KC=1.4;
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exit(1)});
  await p.setContent('<canvas id=c></canvas>');await p.addScriptTag({content:fs.readFileSync(E,'utf8')+'\nwindow.PL=PL;'});
  const R=await p.evaluate(async([KS,KC,P])=>{const {SL,S7}=PL;PL.init();SL.cx=480;
    const W=e=>e.toDataURL('image/webp',.93);SL.cuire(KC);const ciel=W(SL.C0);SL.cuire(KS);const salle=W(SL.C);
    const L={cadre:[SL.Q.cadre,1300],tours:[S7.F.tours,1300],cloche:[S7.F.cloche,270]},e=document.createElement('canvas');
    for(const n in P){const [,,,l,h,k,X,Y]=P[n];e.width=Math.max(e.width,X+l*k);e.height=Math.max(e.height,Y+h*k)}const g=e.getContext('2d');
    for(const n in P){const [q,x,y,l,h,k,X,Y]=P[n],[I,w]=L[q],z=I.width/w;g.drawImage(I,x*z,y*z,l*z,h*z,X,Y,l*k,h*k)}
    return{7:salle,8:ciel,9:W(e)}},[KS,KC,JSON.parse(P)]);
  await b.close();for(const n in R){const d=Buffer.from(R[n].split(',')[1],'base64');fs.writeFileSync(path.join(S,n+'.webp'),d);console.log(n,d.length)}})();
