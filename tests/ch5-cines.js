// Chapitre V, intro et fin (FILM, LB.cine) jouées depuis le menu, en temps simulé : node tests/ch5-cines.js [intro|outro]   Sortie attendue : errs []
// Chaque film va jusqu'au bout sans erreur, rend le menu, et à son milieu chaque plan est peint (ni noir, ni uni) avec sa légende. Téléphone paysage, ailes comprises.
// --images <dossier> : écrit l'image du milieu de chaque plan, pour l'œil.
const path=require('path'),fs=require('fs'),launch=require('./launch'),{horloge}=require('./horloge');
const A=process.argv.slice(2),k=A.indexOf('--images'),OU=k<0?null:A.splice(k,2)[1],F=A.length?A:['intro','outro'],MUETS={intro:[4],outro:[]},errs=[];
/* durées des plans, lues dans la source */const src=fs.readFileSync(path.resolve(__dirname,'../chapters/ch5-ashen-vigil/src/js/80-cine.js'),'utf8'),ici=src.indexOf('outro:film'),DUREE=s=>[...s.matchAll(/\{d:([\d.]+),/g)].map(m=>+m[1]),PLANS={intro:DUREE(src.slice(0,ici)),outro:DUREE(src.slice(ici))};
(async()=>{const b=await launch();
  await Promise.all(F.map(async nom=>{const ctx=await b.newContext({viewport:{width:915,height:412},hasTouch:true,isMobile:true});await horloge(ctx,30);
    await ctx.addInitScript(()=>{window.__lbTest={};localStorage.setItem('lb-ch5-end','1');localStorage.setItem('lb-lang','fr')});
    const pg=await ctx.newPage();pg.on('pageerror',e=>{const m=nom+' : '+e.message;if(!errs.includes(m))errs.push(m)});await pg.goto('file://'+path.resolve(__dirname,'../site/ch5/index.html'));await pg.evaluate(()=>window.__avance(300));
    const r=await pg.evaluate(async([nom,img,DU])=>{const LB=window.__lbTest.chap.LB,B=document.getElementById(nom+'Btn');if(!B||B.hidden)return{absent:1};B.click();/* pas encore prêt : la lanterne attend, le film part ensuite */for(let k=0;k<900&&!LB.cine.active();k++)await window.__avance(34);
      const cv=document.getElementById('cineC'),cap=document.getElementById('cineCap'),P=[];let i=0,debut=0,vu=0,t=0;
      while(LB.cine.active()&&t<90){while(i<DU.length-1&&t>debut+DU[i]){debut+=DU[i++];vu=0}
        if(!vu&&t>debut+DU[i]*.55){vu=1;const k=document.createElement('canvas');k.width=64;k.height=30;const c=k.getContext('2d');c.drawImage(cv,0,0,64,30);const D=c.getImageData(0,0,64,30).data;let s=0,s2=0,n=0;for(let q=0;q<D.length;q+=4){const l=(D[q]+D[q+1]+D[q+2])/3;s+=l;s2+=l*l;n++}
          P.push({i,clair:Math.round(s/n),ecart:Math.round(Math.sqrt(Math.max(0,s2/n-(s/n)**2))),texte:cap.textContent.length,img:img?cv.toDataURL('image/jpeg',.9):0})}
        await window.__avance(100);t+=.1}
      return{P,t:+t.toFixed(1),fini:!LB.cine.active(),menu:!document.getElementById('menu').hidden}},[nom,!!OU,PLANS[nom]]);
    if(r.absent)return errs.push(nom+' : bouton absent du menu');
    if(OU){fs.mkdirSync(OU,{recursive:true});r.P.forEach(p=>{fs.writeFileSync(path.join(OU,nom+(p.i+1)+'.jpg'),Buffer.from(p.img.split(',')[1],'base64'))})}
    r.P.forEach(p=>{delete p.img;if(p.ecart<4)errs.push(nom+' plan '+(p.i+1)+' : image vide ('+p.clair+', écart '+p.ecart+')');if(!p.texte!==MUETS[nom].includes(p.i))errs.push(nom+' plan '+(p.i+1)+' : légende')});
    console.log(nom,JSON.stringify(r));if(r.P.length!==PLANS[nom].length)errs.push(nom+' : '+r.P.length+' plans sur '+PLANS[nom].length);if(!r.fini||!r.menu)errs.push(nom+' : le film ne rend pas le menu')}));
  await b.close();console.log('errs',errs);process.exitCode=errs.length?1:0})();
