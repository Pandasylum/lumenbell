/* ================= Les fins, communes aux salles II à V =================
   Même déroulé que le Colosse (fin1.js) : après le choc le géant vit encore, sa matière déborde, il ploie, tombe, puis se défait à sa façon (`chute` de geantN.js) ; la salle s'éclaire et le fantôme acquiesce.
   FINS({cede, fin, K, chocs, teinte, apres, lueur}) : K les clés de son corps après le choc, en écart de la pose où le choc l'a pris ; chocs [instant, force]. */
const FINS=F=>{let M_={cle:null};const T=F.T;
GS.vent=F.vent||(()=>({}));if(F.vit){const g=GS.chute;GS.chute=(c,O,u,h,o)=>g(c,O,u*F.vit,h,o)}GS.TF=T;GS.DL=F.dl;if(F.ec)Object.assign(GS.EC,F.ec);GS.TEINTE=F.teinte;GS.agonie=(u,P0)=>{const cle=Object.values(P0).filter(v=>typeof v==='number').map(v=>v.toFixed(2)).join();if(M_.cle!==cle)M_={cle,p:OM.piste([[-2,{}],[0,{}],...F.K],{vrai:0,...P0})};return M_.p(u)};
GS.brise=u=>u<T.cede?null:u-T.cede;GS.sec=u=>F.chocs.reduce((n,[t,f])=>u>=t&&u<t+.7?n+f*Math.exp(-(u-t)*7)*Math.sin((u-t)*58):n,0);
GS.avant=(c,u,q)=>{if(F.fond)F.fond(c,u,q);const v=u-T.lueur;if(v>0)VI.choc(c,[q.gx-30,ZG-90],v*.75,1)};
GS.apres=(c,u,R,q,a)=>{const I=R&&R.I;if(I)F.fo=ecr(q,I.foyer||I.dos||I.coeur);F.apres(c,u,F.fo||[q.gx,ZG-150],q,I,a)}};
/* les morceaux communs d'une fin, à sa matière */
/* la poussière de chaque sol */const SOLP=['brune','pierre','mousse','pierre','suie','suie'];
const FIN={/* sa matière crève la plaie */deborde:(c,fo,u,ton,R,sd)=>{if(u>0&&u<1.4)F6.ton(ton,()=>F6.boom(c,fo,u,R,sd,{dur:.7}))},
 /* un genou, une patte, tout son poids : la poussière, et pour le plus lourd les vraies dalles */pas:(c,x,u,z,sd)=>{if(u<=0||u>2.4)return;LB.matiere.poussiere(c,x,ZG+4,u,240*z,56*z,sd,{n:SOLP[SALLE]});if(z>1.3){for(const d of [-1,1])LB.matiere.poussiere(c,x+d*(110+190*(1-Math.exp(-u*2.6))),ZG+5,u-.03,230,84,sd+2+d,{n:SOLP[SALLE],dur:1.8,dense:1,vx:d*60});SA[SALLE].frappe(c,[x-90,ZG+24],u,1);SA[SALLE].frappe(c,[x+90,ZG+20],u-.05,1)}},
 plaie:(c,x,u,sd)=>{if(u>-1)SA[SALLE].blessure(c,x,ZG+6,u,140,sd,IMPACT[SALLE].G);},
 /* le souffle de sa chute sur le fantôme */vent:t=>u=>{const v=u-t-.05;if(v<0||v>1.6)return{};const f=sm(w(v,0,.12))*Math.exp(-v*2.2);return{souffle:1.1*f,add:{l:-.09*f,n:-.12*f,dx:-5*f}}}};
