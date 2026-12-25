/* ===== de l'intro au pont (planche docs/planches/c1-spectacle.html, validée le 24 décembre) : quand l'intro vient d'être vue jusqu'au bout, l'entrée part de son dernier plan, sans noir ni marche :
   il est déjà là, il montre les dents, et la boule part. ENT1 (49-entrees.js) joue la suite à partir de SUITE.depart avec ces pistes ; la dernière image de l'intro s'efface dessus en SUITE_T.fondu. Sinon, l'entrée marchée ne change pas. ===== */
const SUITE_T={depart:3.62,fondu:.28,bandes:.5,copie:.18,lien:[5.9,7.44,7.46]};   /* copie : s avant la fin de l'intro où sa dernière image est gardée ; lien : l'image de l'intro reprend la place de l'arène (LB.cine, sort) ; bandes : s pour que les bandes de cinéma se ferment */
const SUITE=(()=>{const {ez,lerp}=DEF,T={...E1,depart:SUITE_T.depart};let on=false,fin=null;
/* pose de départ, puis piste propre jusqu'à l'arme ; ensuite, celle de l'entrée */
const DEP={hx:10,hy:9,b:-.04,v:-.05,a:-.06,te:-.08,ja:1,H:[-133,-118],N:[134,-110],bt:[-114,-20],wL:.12,wR:.12,pL:.02,pR:.02,q:[158,-58,124,12,210,-32],yeux:1,feu:1.2,foy:.9,ca:.1,no:.6,ho:.4,F:[-56,-35.5,0],P:[66,-25,0]};
/* piste propre jusqu'à l'arme ; ensuite, celle du jeu */
let P5=null;const piste5=C=>P5||(P5=piste([[T.depart-.01,{...C(T.arret+.3),...DEP,bs:20}],
 [T.depart+.34,{hx:4,hy:4,b:-.02,v:-.02,a:0,te:-.2,wL:.3,wR:.3,pL:.2,pR:.2,feu:.9,yeux:.4,ja:0}],[T.depart+.5,{te:-.24}],
 [T.depart+.66,{hx:-6,hy:14,b:-.08,v:-.09,a:-.13,te:.08,ja:13,yeux:1,feu:1.5,foy:1.3,ca:.4,H:[-140,-104],N:[140,-126],no:.9,wL:.06,wR:.06},'o'],[T.depart+.94,{hx:-8,hy:16,te:.12,ja:9,H:[-142,-102],bt:[-116,-20],bs:20}],
 [T.arme-.02,{hx:6,hy:20,b:-.02,v:-.02,a:.02,te:-.06,ja:8,H:[-96,-128],bt:[-96,-22],bs:4,wL:.3,wR:.3}],[T.arme+.07,{H:[-108,-168],bt:[-150,-62],bs:0}],[T.arme+.15,{H:[-126,-216],bt:[-232,-160],hx:16,hy:18,a:.1,ja:11,yeux:1,feu:1.2}]]));
const K5=[[T.depart,1.024,480,266],[T.depart+.22,1.035,484,265],[T.depart+.62,2.25,646,196],[T.depart+.98,2.36,642,200],[T.arme+.12,1.35,560,250],[T.arme+.3,1.04,520,266]];let CAM5=null;
const cam5=C=>CAM5||(CAM5=(()=>{const A=piste(K5.map(([t,z,x,y])=>[t,{z,x,y}])),L=T.arme+.3;return t=>t<L?A(t):C(t)})());
const corps=(C,t)=>{if(t>=T.arme+.35)return C(t);const a=piste5(C)(t),k=ez((t-T.arme-.15)/.2);if(k<=0)return{...a,F:[-56,-35.5,0],P:[66,-25,0]};const b=C(t),o={};for(const n in b)o[n]=Array.isArray(b[n])?b[n].map((v,i)=>lerp(a[n][i],v,k)):lerp(a[n],b[n],k);return o};
/* la dernière image de l'intro (draw : le plan 5) */
const prend=draw=>{if(fin)return;fin=document.createElement('canvas');fin.width=LB.ailes.rw(cv);fin.height=cv.height;const x=fin.getContext('2d');x.setTransform(dpr,0,0,dpr,(fin.width-cv.width)/2,0);draw(x)};
const lache=()=>{if(fin)LB.mem.zero(fin);fin=null};
/* par-dessus l'entrée */
const pose=(c,t)=>{if(!fin)return;const a=1-ez((t-T.depart)/SUITE_T.fondu);if(a<=0||fin.height!==cv.height){lache();return}c.save();LB.ailes.raw(c);c.globalAlpha=a;c.drawImage(fin,0,0);c.restore()};
return{corps,cam:cam5,bandes:t=>(t-T.depart)/SUITE_T.bandes,dx:t=>-18*(1-ez((t-T.arme)/.6)),prend,pose,lache,
 /* arme : l'intro finie, dit si elle a été vue jusqu'au bout ; debut : l'entrée qui commence consomme ce signal et rend l'instant de départ */
 arme(){on=!!fin},debut(){const r=on;on=false;if(!r)lache();return r}}})();
/* ce qu'on entend : l'entrée sans les pas, avec son grondement */
const SUITE_SON=[[SUITE_T.depart+.62,()=>snd('grondement-c1',.8,{rate:1.1})],...E1_SON.filter(([t])=>t>=E1.arme)];
