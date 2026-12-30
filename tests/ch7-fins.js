// Chapitre VII, les trois fins, en temps simulé : node tests/ch7-fins.js [partager|briser|porter ...]   Sortie attendue : errs []
// Par fin : 1. du dernier choix du combat jusqu'au menu : la fin gardée est celle qui se joue, elle se prépare derrière la lanterne, part à l'heure zéro, ses plans passent dans l'ordre avec leurs textes et leurs bruits, sa durée est celle du dessin et du dernier mot, puis le menu revient et sa mémoire est rendue ; 2. rejouée du menu puis passée : menu, mémoire rendue.
// TOUT=1 : tout afficher.
const fs=require('fs'),path=require('path'),launch=require('./launch'),leger=require('./leger'),{horloge}=require('./horloge');
const D=process.argv.slice(2).length?process.argv.slice(2):['partager','briser','porter'],errs=[],PAS=.2;
/* le joueur du final, celui de son test */
const s=fs.readFileSync(path.join(__dirname,'ch7-p3-final.js'),'utf8'),a=s.indexOf('function robot(){'),z=s.indexOf('(async()=>{const b=await launch()');if(a<0||z<a)throw Error('ch7-p3-final.js : joueur introuvable');
const JOUEUR='('+s.slice(a,z).trim().replace(/;$/,'')+')()';
/* textes attendus (français), phrase par phrase là où la légende les sépare ; '' : plan sans texte */
const DIT={partager:['Au sommet','Le puits','Sur la montagne','Une à une',"D’autres",'Les villageois','Sous la grande cloche','Après eux','Le Veilleur a repris',''],briser:['Au sommet','La grande cloche','','Sur la montagne','Une à une','',"L’ombre",''],porter:['Au sommet','Depuis mille','Les chaînes','À l’aube','De la montagne','Ils ne savent','','Sous la grande cloche']};
const BRUITS={partager:7,briser:12,porter:14};
(async()=>{const b=await launch();
  await Promise.all(D.map(async n=>{const ctx=await b.newContext({viewport:{width:915,height:412}});await horloge(ctx,30);await leger(ctx);
    /* une image absente reste une erreur, même quand rien ne se peint */await ctx.addInitScript(()=>{window.__lbTest={};localStorage.setItem('lb-lang','fr');const P=CanvasRenderingContext2D.prototype,d=P.drawImage;P.drawImage=function(i,...q){if(!i)throw Error('drawImage : image absente');return d.call(this,i,...q)}});
    const pg=await ctx.newPage();pg.on('pageerror',e=>{if(!errs.includes(n+' : '+e.message))errs.push(n+' : '+e.message+(process.env.PILE?e.stack:''))});
    await pg.goto('file://'+path.resolve(__dirname,'../site/ch7/index.html'));await pg.evaluate(()=>window.__avance(300));await pg.evaluate(JOUEUR);
    const r=await pg.evaluate(async([n,PAS])=>{const Z=window.__lbTest.chap,L=Z.LB,F=Z.FILM,ici=ok=>new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=()=>ok()?r():c.port2.postMessage(0);c.port2.postMessage(0)}),$=i=>document.getElementById(i);if(L.setLang)L.setLang('fr');
      let nes=0;const faits=[],creees=new Set(),neuf=document.createElement.bind(document),/* ce qui reste, en mégapixels, des calques nés pendant le film (la scène du menu, qui revient ensuite, ne compte pas) */poids=()=>Math.round([...creees].slice(0,nes).reduce((s,e)=>s+(e.cuis?0:e.width*e.height),0)/1e5)/10;
      const joue=async()=>{/* elle attend ses images */const h0=F.heure();await ici(()=>Z.FILMS7.pret('fins'));for(let i=0;i<8&&F.heure()==null;i++)L.cine.step(PAS);const depart=F.heure();let t=PAS;const dits=[];
        while(F.outro.playing()&&t<200){nes=creees.size;L.cine.step(PAS);t+=PAS;const x=$('cineCap').textContent;if(F.outro.playing()&&+$('cineCap').style.opacity>.5&&x&&x!==dits.at(-1))dits.push(x)}return{h0,depart,t:Math.round(t*10)/10,dits}};
      /* le choix, par le joueur du final */L.cine.manual=true;const saute=L.still.skip;let i=0;L.still.skip=(...a)=>i++%20!==0||saute.apply(L.still,a);
      Z.commence('normal',true);Z.entre(3,null,true,3);for(let k=0;k<400;k++){const p=Z.S().p;if(p.fx&&p.fx.sc&&Z.S().mode==='play')break;p.depart=7;await window.__avance(33)}
      const c=await window.robot({joue:1,choix:['partager','briser','porter'].indexOf(n),max:90});/* la fin se prépare derrière la lanterne (LB.fondTexte.film) : ses images, puis son dessin ; la lanterne couvre, le film part ensuite */for(let k=0;k<60&&Z.S().mode!=='depart';k++)await window.__avance(33);const lanterne=L.fondTexte.couvre();await ici(()=>Z.FILMS7.pret('fins'));for(let k=0;k<120&&!F.outro.playing();k++)await window.__avance(33);
      const R={lanterne,choix:c.choix,joue:F.outro.playing(),garde:L.store.get(L.key('fin'),''),/* ce que lira le hub */hub:L.store.get(L.key('hub'),'')+L.store.get(L.key('fins'),'')};await window.__avance(66);
      document.createElement=x=>{const e=neuf(x);/* les images peintes d'une salle ou du menu (08-images.js) arrivent quand elles veulent */if(x==='canvas'&&!/\bdecode\b/.test(Error().stack))creees.add(e);return e};const play=L.audio.play;L.audio.play=(k,o)=>{if(!/^(musique|ambiance|fin-vent)/.test(k))faits.push(k);return play.call(L.audio,k,o)};
      Object.assign(R,await joue());R.bruits=faits.length;L.audio.play=play;R.duree=Math.round(Z.FILMS7.duree(n)*10)/10;Z.FILMS7.rend();
      R.menu=[Z.S().mode,$('menu').hidden,F.heure()].join();R.reste=poids();creees.clear();
      /* rejouée, puis passée */F.outro.replay();for(let k=0;k<4;k++)L.cine.step(PAS);await ici(()=>Z.FILMS7.pret('fins'));for(let k=0;k<100;k++)L.cine.step(PAS);const avant=F.outro.playing();nes=creees.size;L.cine.skip();R.passe=[avant,F.outro.playing(),F.heure(),nes>20&&poids()<2].join();return R},[n,PAS]);
    const total=r.duree+4,plans=DIT[n].filter(Boolean);
    const ok=r.lanterne&&r.choix===1&&r.joue&&r.garde===n&&r.hub===n+'["'+n+'"]'&&r.h0===null&&r.depart===0&&Math.abs(r.t-total)<=2*PAS&&r.dits.length===plans.length&&r.dits.every((x,i)=>x.replace(/'/g,'’').startsWith(plans[i]))&&r.bruits===BRUITS[n]&&r.menu==='menu,false,'&&r.reste<2&&r.passe==='true,false,,true';
    if(!ok||process.env.TOUT)console.log(n,JSON.stringify(r));if(!ok)errs.push(n);await ctx.close()}));
  await b.close();console.log('errs',JSON.stringify(errs));process.exit(errs.length?1:0)})();
