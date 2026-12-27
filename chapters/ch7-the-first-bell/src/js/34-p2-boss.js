/* ---------- le boss de la phase II : BLOC GRIS, à remplacer par le dessin de la planche validée ----------
   Référence des personnages : docs/planches/c2-voix.html. Un boss se dessine de face et de côté, en volume, jamais écrasé puis retourné ; ses pièces immobiles sont cuites.
   dessine(c, t, e) : pieds en (0, 0), il regarde à gauche ; e = {rage, touche, chute} de 0 à 1. haut : hauteur du point que visent les contres. */
const BOSS={};
const bloc=(larg,haut,ton)=>{let C=null;const {lg,rect,matiere}=LB.da;
  LB.mem.onLost(()=>{C=null});
  const d='M'+-larg/2+' 0L'+-larg*.42+' '+-haut+'L'+larg*.36+' '+-haut+'L'+larg/2+' 0Z';
  const cuit=()=>C||(C=LB.cacheLayer(larg+20,haut+20,c=>{c.translate(larg/2+10,haut+10);const p=new Path2D(d);c.fillStyle=lg(c,-larg/2,0,larg/2,0,[[0,'#6d788e'],[1,'#2b3242']]);c.fill(p);
    matiere(c,p,d,{lum:'rgba(170,182,205,.3)',omb:'rgba(16,20,30,.3)',froid:'rgba(110,135,180,.25)',acc:'rgba(220,228,240,.3)'})},{jet:true}));
  return{haut:haut*.6,dessine(c,t,e){const h=haut+20,w=larg+20,r=LB.motion.reduced()?0:Math.sin(t*1.6)*.012+e.rage*.03*Math.sin(t*21);
    c.save();c.globalAlpha=1-e.chute;c.rotate(e.touche*.07+e.chute*.4);c.scale(1-r*.5,1+r);c.drawImage(cuit(),-w/2,-h+10,w,h);rect(c,-larg*.24,-haut*.8,larg*.2,6,'rgba(236,241,250,'+(.35+.6*e.rage)+')');c.restore()}}};
BOSS[2]=bloc(170,190);
