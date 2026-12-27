/* les films : [durée du plan (s), son peintre] ; un plan ne dépend que de son temps */
const FILMS={intro:[[9.4,plan1],[8,plan2],[8.6,plan3],[17.8,plan4],[6.5,plan5]],entree:[[16.4,plan6]],
 partager:[[F1.d,fin1],[F2.d,fin2],[F3.d,fin3],[F3B.d,fin3b],[F4.d,fin4],[F5.d,fin5],[F6.d,fin6]],
 briser:[[G1B.d,finB1],[G2A.d,finB2],[G2B.d,finB3],[G3A.d,finB4],[G3B.d,finB5],[G4B.d,finB6],[G5B.d,finB7]],
 porter:[[P1.d,finP1],[P2.d,finP2],[P3.d,finP3],[P4.d,finP4],[P4B.d,finP4b],[P5.d,finP5],[P6.d,finP6]]};
const PL=(window.FILM7==='tout'?Object.values(FILMS).flat():FILMS[window.FILM7||'intro']).map(([d,f])=>({d,f}));
