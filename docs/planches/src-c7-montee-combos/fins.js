/* ================= Les fins, communes aux salles II à V =================
   Même déroulé que le Colosse (fin1.js) : après le choc le géant vit encore, sa matière déborde, il ploie, tombe, puis se défait à sa façon (`chute` de geantN.js) ; la salle s'éclaire et le fantôme acquiesce.
   FINS({cede, fin, K, chocs, teinte, apres, lueur}) : K les clés de son corps après le choc, en écart de la pose où le choc l'a pris ; chocs [instant, force]. */
const FINS=F=>{let M_={cle:null};const T=F.T;
GS.vent=()=>({});GS.TF=T;GS.TEINTE=F.teinte;GS.agonie=(u,P0)=>{const cle=Object.values(P0).filter(v=>typeof v==='number').map(v=>v.toFixed(2)).join();if(M_.cle!==cle)M_={cle,p:OM.piste([[-2,{}],[0,{}],...F.K],{vrai:0,...P0})};return M_.p(u)};
GS.brise=u=>u<T.cede?null:u-T.cede;GS.sec=u=>F.chocs.reduce((n,[t,f])=>u>=t&&u<t+.7?n+f*Math.exp(-(u-t)*7)*Math.sin((u-t)*58):n,0);
GS.avant=(c,u,q)=>{if(F.fond)F.fond(c,u,q);const v=u-T.lueur;if(v>0)VI.choc(c,[q.gx-30,ZG-90],v*.75,1)};
GS.apres=(c,u,R,q,a)=>{const I=R&&R.I;if(I)F.fo=ecr(q,I.foyer||I.dos||I.coeur);F.apres(c,u,F.fo||[q.gx,ZG-150],q,I,a)}};
/* la poussière d'un poids qui touche les dalles */const poids=(c,x,t,u,l,h,s,o)=>LB.matiere.poussiere(c,x,ZG+4,u-t,l,h,s,o||{});
