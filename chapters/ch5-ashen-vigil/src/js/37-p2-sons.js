/* ---------- phase II : les sons de ses plans ---------- [instant de dessin, son de SFX, volume, hauteur], calés sur les coups du plan (mode d'emploi : 26-p1-combat.js) */
Object.assign(SFX,{barre:['lancer',.7,.62],dalle:['poing-sol',.95,.86],racle:['trainee-eau',.6,.7],talon:['pas-colosse',.9,.9],pas2:['pas-colosse',.45,1],fer:['chaine-c1',.45,.8],
  arrache2:['roche-arrache',.9,.8],bloc:['chute-bloc',.9,.9],ecroule:['pont-brise',.9,.85],vole:['grand-elan',.6,.8],tonnerre:['tonnerre',.8,1.05],tole:['fracas-c1',.8,1],pluieverre:['pluie-verre',.9,1],lumiere:['tour-lumiere',.7,1]});
/* un tenir de barre : le fer entre dans la dalle, la cendre jaillit */const PILON2=b=>[[b.c-AVD-.2,'barre',.9,.95],[b.c-AVD-.02,'dalle'],[b.c-AVD+.06,'vague',.9,1.1]],coup2=(b,v,r)=>[b.t-.22,'barre',v||1,r];
SONS5.p2={
  barre:p=>{const [a,b]=p.beats;return[...PILON2(a),coup2(b,.9,1.08)]},
  ras:p=>{const [a,f,b]=p.beats;return[[a.t-.65,'barre'],[a.t-.49,'dalle',.8],[a.t-.36,'racle'],[f.t-.02,'fer'],[f.t,'pas2',.8],coup2(b)]},
  pas:p=>{const [a,b,s]=p.beats;return[[a.t-.42,'pas2'],[a.t-.2,'barre',.8,1.15],[b.t-.4,'pas2'],coup2(b,.9),[s.t-.55,'talon'],[s.t-.5,'fissure']]},
  traine:p=>{const [a,b]=p.beats;return[[1.15,'racle',.9],[1.9,'souffle'],[a.c-.12,'vague',.8,1.1],[a.t+.8,'renvoi'],[a.t+RV.H,'impact',.8],coup2(b)]},
  relais:p=>{const [a,b,s,d]=p.beats;return[coup2(a),[b.t-.75,'souffle',.7],[b.t-.5,'renvoi',.6],[s.t-.62,'barre'],[s.t-.47,'dalle',.8],[s.t-.34,'racle'],[d.t-.75,'souffle',.7],[d.t-.5,'renvoi',.6]]},
  rage1:p=>{const [a,b,s,h,d]=p.beats;return[[1.18,'dalle'],[2.2,'gronde',.7],[2.53,'arrache2'],[a.t-.32,'vole'],[a.t-.02,'bloc',.8],[4.58,'arrache2',1,1.1],[b.t-.3,'vole',1,1.1],[b.t-.02,'bloc',.8,1.1],...(present(s.t)?[[s.t-1.24,'arrache2',1,.85],[s.t-.42,'bloc'],[s.t-.38,'fissure'],[h.c-.6,'vague'],coup2(d,1,.94)]:[])]},
  rage2:p=>{const [a,b,h,s,d]=p.beats;return[[1.78,'barre'],[1.98,'dalle'],[2.1,'ecroule'],[2.5,'gronde'],[2.4,'vague',.6],[4.3,'fissure',.8],[b.t-.52,'bloc'],[b.t-.02,'bloc',.8,1.1],[h.c-1,'vague',1,.85],[h.c-.05,'gronde',.8],[s.t-1.2,'vague',.6],coup2(d,1,.94)]},
  ultime:p=>{const [a,b,s,h,d]=p.beats;return[[1.72,'fer'],[1.75,'pas2'],coup2(a,1.1,.9),coup2(b,1,1),[s.t-.72,'barre',1.1,.9],[s.t-.52,'dalle'],[s.t-.46,'fissure'],...(present(h.t)?[...PILON2(h),coup2(d,1.1,.86)]:[])]}};
/* il couvre le vieil homme : la barre plantée, puis le contre. Rage 1, la foudre et la hallebarde ; rage 2, la voûte ; ultime, la verrière */
Object.assign(CONTRE5,{barre:o=>[[o.ts+.3,'verre',.8],[o.ts+ORA.coup,'tonnerre'],[o.hit,'tole'],[o.hit+.4,'dalle'],[o.hit+.42,'arrache2'],[o.hit+.9,'braises']],
  eboulis:o=>[[o.ts+.36,'fissure'],[o.ts+.4,'gronde'],[o.hit+.02,'bloc'],[o.hit+.13,'bloc',.7,1.15],[o.hit+.27,'tole',.8],[o.hit+.42,'dalle']],
  verriere:o=>[[o.ts+.2,'lumiere'],[o.ts+.6,'verre',.7],[o.hit,'pluieverre'],[o.hit+.03,'tole',.7],[o.hit+.36,'verre'],[o.hit+.4,'arrache2',.7]]});
