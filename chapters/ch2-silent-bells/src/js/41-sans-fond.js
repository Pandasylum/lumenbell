/* ---------- La Sans-Fond (Phase III, forme I dans la lanterne, forme II à découvert) : points d'entrée ----------
   Dessin dans 48-p3-meduse.js (NV). Lore : la lueur turquoise est volée, FIXE (aucune pulsation).
   Appelé par 42-p3-da.js, 45-p3-form2-da.js et 82-cine-da.js. SF.M : place du corps tant qu'il est grand (lue par les bras, qui sortent de sous la jupe). */
const SF={
  /* p : 4 points de Bézier ; w : largeur à la racine ; al : opacité ; crocs : épines d'os sur le dos ; fin : part de largeur à la pointe ; tour : les deux bouts s'enfoncent dans une ombre */
  tent:(c,p,w,al=1,crocs=0,fin=.12,tour=false,curl=0)=>NV.tent(c,p,w,al,crocs,fin,tour,curl),
  /* r : rayon de la maquette, 34 fermée à 138 grande ouverte ; le centre du gouffre reste au point de la maquette */
  gouffre:(c,t,r,a,M,jour)=>NV.gouffre(c,t,r,a,M,jour),
  corps:(c,x,y,r,t,a=1,o=1,Q={})=>NV.corps(c,x,y,r,t,a,o,Q),
  /* un bras par pièce tenue. ph 0 : le bras et le tour arrière ; ph 1 : le tour avant et la pointe qui pend (après la pièce) */
  lien:(c,n,q,med,tentA,ph,t)=>NV.lien(c,n,q,med,tentA,ph,t)};
