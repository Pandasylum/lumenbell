/* ===== Faisceau aller et retour : on voit la lampe qui éclaire =====
   Le premier balayage part de la lampe de droite. Aujourd'hui elle pend à moitié hors de l'écran, éteinte sous sa propre lueur, pendant que celle de gauche brille sans servir.
   La lampe de droite entre dans l'image, devant elle ; chaque lampe ne s'allume que pour son balayage. Mêmes instants, même course au sol. */
{const cl=v=>v<0?0:v>1?1:v,sm=v=>{v=cl(v);return v*v*(3-2*v)};
RPR.POSTE=(P,i,TX,G)=>i?[TX+128,G-246]:P;
RPR.feuB=(t,B)=>{let m=0;for(const b of B)m=Math.max(m,sm((t-b.ts+b.pre)/.18)*(1-sm((t-b.ts-b.D)/.22)));return m};
/* le rayon touche la nappe jusqu'au bout : le point d'impact glisse sur le dôme et s'arrête à l'épaule, là où la lumière arrive encore de face ; bout large, enfoncé dans la nappe */
RPR.haut=aT=>Math.max(.12,Math.min(.74,aT-.42));
}
