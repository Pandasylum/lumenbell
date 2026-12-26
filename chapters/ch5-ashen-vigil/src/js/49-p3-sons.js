/* ---------- les bruits de la phase III ---------- mêmes règles qu'en phase I (25-p1-sons.js) : [moment, instant, force, hauteur], lus sur les gestes B du plan.
   La barre du géant descend dans le grave, le bâton du vieil homme et la crosse de la silhouette montent ; ce qui se tient passe par la dalle. */
{const barre=(t,v,h)=>['elan',t-SON_T.elan,v||1.1,h||.78],baton=(t,h)=>['elan',t-.2,1,h||1.12],crosse=t=>['elan',t-.2,.8,1.3],lame=t=>['fend',t-.22,1.2,.8],ras=t=>[['elan',t-.24,1,.7],['sillon',t,.6]],plante=t=>[['plante',t-.02,.8],['sillon',t+.06]],
  /* tenir une barre, une lame : elle entre dans la dalle, la cendre jaillit */pilon=c=>[['poing',c-AVD-.02],['sillon',c-AVD+.04,.8],['cendre',c-AVD+.08]],
  chaines=t=>[['tend',t-1.1,.7],['fouet',t-SON_T.fouet],['chaine',t+.4,.7]],
  /* la cendre aspirée, puis jetée ; elle revient à la tête */jets=b=>[['appel',b.c-1.3],['cendre',b.c-1,.7,1.15],['cendre',b.c-.1,.8],['lache',b.t],['choc',b.t+RV.H,.8]],coude=[['pave',1.05,.7],['pave',1.75,.8]],de=b=>b.c||b.t;
Object.assign(SONS5,{
  barrebaton:B=>[barre(B[0].t),baton(B[1].t)],
  chainebarre:B=>[...chaines(B[0].t),...pilon(B[1].c)],
  cendre:B=>[...coude,...jets(B[0]),barre(B[1].t),...plante(B[2].t-.55)],
  rage1a:B=>[['gronde',1.35],barre(B[0].t),...plante(B[1].t-.52),barre(B[2].t,1),...pilon(de(B[3])),baton(B[4].t,1)],
  rage2a:B=>[['gronde',.9,.8],baton(B[0].t,.96),...ras(B[1].t-.47),['cendre',de(B[2])-.7],['elan',de(B[2])-.4,.9,.66],baton(B[3].t,.96),barre(B[4].t,1.2),['lourd',B[4].t-.02]],
  ultime1:B=>[['gronde',1.5],baton(B[0].t),barre(B[1].t),...ras(B[2].t-.47),...pilon(de(B[3])),['plante',de(B[3])-AVD,1.2],barre(B[4].t,1.2),baton(B[4].t,.96),['lourd',B[4].t-.02,1.2]],
  coupecho:B=>[lame(B[0].t),crosse(B[1].t)],
  doublefauche:B=>[...ras(B[0].t-.48),crosse(B[1].t-.5)],
  chute:B=>[['brise',1.75],['gronde',1.8,.8],['cendre',de(B[0])-.4],...plante(B[1].t-.53)],
  aspire:B=>[['charge',1,.8,.8],...jets(B[0]),lame(B[1].t),...(B[2]?[crosse(B[2].t)]:[])],
  chaine2:B=>[...chaines(B[0].t),...pilon(B[1].c)],
  cendre2:B=>[...coude,...jets(B[0]),lame(B[1].t),...plante(B[2].t-.55)],
  relais2:B=>[crosse(B[0].t),...ras(B[1].t-.48),lame(B[2].t),...plante(B[3].t-.52)],
  rage1b:B=>[['gronde',1.4],lame(B[0].t),crosse(B[1].t),...ras(B[2].t-.48),crosse(B[3].t-.5),...pilon(de(B[4]))],
  rage2b:B=>[['charge',1,.8,.8],['feu',1.6,.6],crosse(B[0].t),...ras(B[1].t-.48),['cendre',de(B[2])-.7],lame(B[3].t),crosse(B[4].t),['lourd',B[4].t-.02]],
  ultime2:B=>[['brise',2],['gronde',2.05],lame(B[0].t),lame(B[1].t),...ras(B[2].t-.48),...pilon(de(B[3])),['ting',B[4].t-.35,.5,.8],lame(B[5].t),['lourd',B[5].t-.02,1.2]]});
/* les contres de rage et d'ultime : s départ, d choc */
Object.assign(FIN5,{
  armure:(s,d)=>[['charge',s+.02],['plante',s+.36],['feu',s+.4,.8],['verre',d-.31],['lourd',d-.02],['brise',d+.04]],
  dalles:(s,d)=>[['charge',s+.02],['plante',s+.25],['brise',s+.3],['lourd',d-.02],['poing',d+.04],['sillon',d+.06],['eboule',d+.3,.8]],
  croix:(s,d)=>[['charge',s+.02],['arrache',s+.4,.7],['foyer',d-.04],['poing',d+.24],['brise',d+.28],['bloc',d+.6]],
  lame:(s,d)=>[['charge',s+.02],['elan',s+.36,1.1,1.3],['lourd',d-.02],['verre',d+.05]],
  colonne:(s,d)=>[['charge',s+.02],['arrache',s+.4,.8],['brise',s+.7,.7],['foyer',d-.04],['plante',d+.52]],
  silence:(s,d)=>[['charge',s+.02,1.2,.8],['foyer',d-.04],['verre',d+.17],['gronde',d+.5],['eboule',d+.7]]})}
