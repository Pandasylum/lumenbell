/* ---------- les bruits de la phase II : [moment (table SFX), instant, force, hauteur], même mode d'emploi que 25-p1-sons.js ---------- */
Object.assign(SFX,{barre:['lancer',.7,.62],dalle:['poing-sol',.95,.86],racle:['trainee-eau',.6,.7],talon:['pas-colosse',.9,.9],pas2:['pas-colosse',.45,1],fer:['chaine-c1',.45,.8],
  arrache2:['roche-arrache',.9,.8],ecroule:['pont-brise',.9,.85],vole:['grand-elan',.6,.8],tonnerre:['tonnerre',.8,1.05],tole:['fracas-c1',.8,1],pluieverre:['pluie-verre',.9,1],lumiere:['tour-lumiere',.7,1]});
/* un tenir de barre : le fer entre dans la dalle, la cendre jaillit */const PILON2=b=>[['barre',b.c-AVD-.2,.9,.95],['dalle',b.c-AVD-.02],['cendre',b.c-AVD+.06,.9,1.1]],coup2=(b,v,r)=>['barre',b.t-SON_T.elan,v||1,r];
SONS5.p2={
  barre:B=>{const [a,b]=B;return[...PILON2(a),coup2(b,.9,1.08)]},
  ras:B=>{const [a,f,b]=B;return[['barre',a.t-.65],['dalle',a.t-.49,.8],['racle',a.t-.36],['fer',f.t-.02],['pas2',f.t,.8],coup2(b)]},
  pas:B=>{const [a,b,s]=B;return[['pas2',a.t-.42],['barre',a.t-.2,.8,1.15],['pas2',b.t-.4],coup2(b,.9),['talon',s.t-.55],['sillon',s.t-.5]]},
  traine:B=>{const [a,b]=B;return[['racle',1.15,.9],['appel',1.9,.9],['cendre',a.c-1.1,.7,1.15],['lache',a.t],['choc',a.t+RV.H,.8],coup2(b)]},
  relais:B=>{const [a,b,s,d]=B;return[coup2(a),['cendre',b.t-.75,.7],['lache',b.t-.5,.6],['barre',s.t-.62],['dalle',s.t-.47,.8],['racle',s.t-.34],['cendre',d.t-.75,.7],['lache',d.t-.5,.6]]},
  rage1:B=>{const [a,b,s,h,d]=B;return[['dalle',1.18],['gronde',2.2,.7],['arrache2',2.53],['vole',a.t-.32],['bloc',a.t-.02,.8],['arrache2',4.58,1,1.1],['vole',b.t-.3,1,1.1],['bloc',b.t-.02,.8,1.1],...(present(s.t)?[['arrache2',s.t-1.24,1,.85],['bloc',s.t-.42],['sillon',s.t-.38],['cendre',h.c-.6],coup2(d,1,.94)]:[])]},
  rage2:B=>{const [a,b,h,s,d]=B;return[['barre',1.78],['dalle',1.98],['ecroule',2.1],['gronde',2.5],['cendre',2.4,.6],['sillon',4.3,.8],['bloc',b.t-.52],['bloc',b.t-.02,.8,1.1],['cendre',h.c-1,1,.85],['gronde',h.c-.05,.8],['cendre',s.t-1.2,.6],coup2(d,1,.94)]},
  ultime:B=>{const [a,b,s,h,d]=B;return[['fer',1.72],['pas2',1.75],coup2(a,1.1,.9),coup2(b,1,1),['barre',s.t-.72,1.1,.9],['dalle',s.t-.52],['sillon',s.t-.46],...(present(h.t)?[...PILON2(h),coup2(d,1.1,.86)]:[])]}};
/* il couvre le vieil homme : la barre plantée, puis le contre. Rage 1, la foudre et la hallebarde ; rage 2, la voûte ; ultime, la verrière */
Object.assign(FIN5,{barre:(s,d)=>[['charge',s+.02],['lourd',d-.02],['verre',s+.3,.8],['tonnerre',s+ORA.coup],['tole',d],['dalle',d+.4],['arrache2',d+.42],['couve',d+.9]],
  eboulis:(s,d)=>[['charge',s+.02],['lourd',d-.02],['sillon',s+.36],['gronde',s+.4],['bloc',d+.02],['bloc',d+.13,.7,1.15],['tole',d+.27,.8],['dalle',d+.42]],
  verriere:(s,d)=>[['charge',s+.02],['lourd',d-.02,1.2],['lumiere',s+.2],['verre',s+.6,.7],['pluieverre',d],['tole',d+.03,.7],['verre',d+.36],['arrache2',d+.4,.7]]});
