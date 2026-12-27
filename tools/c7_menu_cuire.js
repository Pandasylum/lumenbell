// C7, menu : cuit le sommet vide de la planche (docs/planches/src-menus-c5-c7) : 10 la salle (fond transparent), 11 ce qui est derrière, rangé en bandes (M7N.bandes, 61-menu-scene.js).
// Appelé par tools/c7_menu.py --cuire. Usage : node c7_menu_cuire.js page.html dossier
const fs=require('fs'),path=require('path'),{chromium}=require('playwright');const [,,E,S]=process.argv;
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exit(1)});await p.goto('file://'+E);
  const R=await p.evaluate(()=>{const {S7,SL,LB}=PL,Q=SL.Q,F=S7.F,W=e=>e.toDataURL('image/webp',.93),mk=(w,h)=>{const e=document.createElement('canvas');e.width=w;e.height=h;return[e,e.getContext('2d')]};
    /* la vue du menu : y de 48 à 590, le reste ne se voit jamais */const [a,g]=mk(2600,1084);for(const e of [Q.sol,Q.bati])g.drawImage(e,0,-376,2600,1480);
    /* bande : calque, sa largeur en unités, y et hauteur gardés, échelle ; la salle cache tout sous y 406 */
    const L=[['ciel',1300,40,370,1.3],['tours',1300,236,170,1.5],['n0',1500,0,164,1],['n1',1500,0,126,1],['n2',1500,0,86,1]],H=L.map(q=>Math.round(q[3]*q[4])),[e,x]=mk(1950,H.reduce((s,h)=>s+h+2,0));let y=0;const B={};
    L.forEach(([n,w,y0,h,k],i)=>{const s=F[n],z=s.width/w;x.drawImage(s,0,y0*z,w*z,h*z,0,y,Math.round(w*k),H[i]);B[n]=[0,y,Math.round(w*k),H[i]];y+=H[i]+2});
    return{'menu':W(a),'menu-loin':W(e),B}});
  await b.close();console.log('bandes',JSON.stringify(R.B));for(const n of ['menu','menu-loin']){const d=Buffer.from(R[n].split(',')[1],'base64');fs.writeFileSync(path.join(S,n+'.webp'),d);console.log(n,d.length)}})();
