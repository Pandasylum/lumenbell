/* ===== Faisceau aller et retour : on voit la lampe qui éclaire =====
   Le premier balayage part de la lampe de droite. Aujourd'hui elle pend à moitié hors de l'écran, éteinte sous sa propre lueur, pendant que celle de gauche brille sans servir.
   La lampe de droite entre dans l'image, devant elle ; chaque lampe ne s'allume que pour son balayage. Mêmes instants, même course au sol. */
{const cl=v=>v<0?0:v>1?1:v,sm=v=>{v=cl(v);return v*v*(3-2*v)};
D2.POSTE=(P,i,TX,G)=>D2.on&&i?[TX+128,G-246]:P;
D2.feuB=(t,B)=>{let m=0;for(const b of B)m=Math.max(m,sm((t-b.ts+b.pre)/.18)*(1-sm((t-b.ts-b.D)/.22)));return m};
}
