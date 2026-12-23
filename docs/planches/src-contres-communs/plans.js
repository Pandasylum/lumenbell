/* Les plans de la démonstration : même départ, mêmes instants des deux côtés. fond(t) : ce que fait le boss ; a / b (c, t) : dessin avant / après, Veilleur compris ; sec, voile (côté, t) */
const PLANS=(()=>{
  const {cl,sm,lp}=CC,GP=[PX+114,DECK-80],TIR=[628,218],CB=[640,232],FO=LB.foudre.make('255,232,170'),rd=(s,e,u)=>{if(u>0&&u<1)return[lp(s[0],e[0],u),lp(s[1],e[1],u)]};
  const V=(c,pose,t,o)=>LB.drawWatcher(c,PX,DECK,pose,30+t,o),ombre=(c,x)=>{c.fillStyle='rgba(0,0,0,.38)';c.beginPath();c.ellipse(PX+(x||0),DECK+1,30,5,0,0,6.283);c.fill()};
  const boule=(c,s,e,u,t)=>{if(u>0&&u<1)FXN.boule(c,s,e,u,t)},repos=t=>({});
  const gardeA=(c,t,t0,act,hit,gel)=>{ombre(c);const on=t>=t0&&t<t0+act;V(c,on?'block':'idle',t,{id:'a',k:on?cl((t-t0)/.08):1,lanternCol:on?undefined:LB.watcherLanternCol({s:t>t0+act&&t<t0+act+.7?'recover':'ready'},false)});if(on)LB.drawBlock(c,PX,DECK,t-t0,act)};
  const gardeB=(c,t,t0,act,hit,pf)=>{const on=t>=t0&&t<t0+act,ch=t-hit,vif=t>=t0&&t<hit+.8;const an=vif?CN_.corpsGarde(t-t0,ch>=0?ch:-1,pf):null;ombre(c,an?an.x:0);const w=V(c,on?'block':'idle',t,{id:'b',k:on?cl((t-t0)/.08):1,anim:an||undefined,lanternCol:on?undefined:LB.watcherLanternCol({s:t>t0+act&&t<t0+act+.7?'recover':'ready'},false)});
    CN_.garde(c,PX,DECK,t-t0,act,{ch:ch>=0?ch:-1,hy:GP[1],pf,L:[w.lx,w.ly],tm:t});if(ch>=0&&!pf)CN_.poudre(c,PX-14,DECK+2,ch-.02,-1,.9,3)};
  const etA=(c,u)=>{if(u<0||u>.4)return;const q=u/.4;c.save();c.globalAlpha=1-q;COLFX.etoile(c,GP[0],GP[1],24+90*q,8,q*1.5,'#ffe9a0',.38);COLFX.etoile(c,GP[0],GP[1],10+40*q,8,-q,'#fffbea',.4);c.restore()};
  /* avant, parfait : l'étoile à rayons au trait et l'éclat gardé (29-parfait.js, relu avec l'horloge du plan) */
  const PC_={clair:'#fffbea',ambre:'#ff9d3a',or:'#ffc15a'},ecl=(c,x,y,r,rot)=>{LB.impact.star(c,x,y,r*1.5,4,rot,PC_.ambre,.36);LB.impact.star(c,x,y,r,4,rot,PC_.clair,.34)};
  const pfA=(c,x,y,e)=>{const C=LB.parfait.T.choc,u=e/C.vie;if(u<0||u>=1)return;c.save();c.globalAlpha=1-u*u;let z=1237;const rn=()=>(z=(z*16807)%2147483647)/2147483647;c.lineCap='round';c.strokeStyle=PC_.clair;for(let j=0;j<C.rayons;j++){const a=j/C.rayons*Math.PI*2+rn()*.5,l=C.long*(.6+rn()*.4),q=Math.min(1,u*2.2),q0=Math.max(0,q-.45);c.lineWidth=5*(1-u);c.beginPath();c.moveTo(x+Math.cos(a)*l*q0,y+Math.sin(a)*l*q0);c.lineTo(x+Math.cos(a)*l*q,y+Math.sin(a)*l*q);c.stroke()}
    LB.impact.star(c,x,y,C.etoile*(1-.55*u),8,.2+u,PC_.or,.36);LB.impact.star(c,x,y,C.etoile*.72*(1-.6*u),8,.2+u,PC_.clair,.34);c.restore()};
  const PLC=(i,n)=>{const G=LB.parfait.T.garde;return[GP[0]+G.dx+(i-(n-1)/2)*G.gap,GP[1]-G.dy]};
  const gA=(c,t,e,p)=>{const G=LB.parfait.T.garde,u=sm(e/G.monte);if(e<0)return;ecl(c,GP[0]+(p[0]-GP[0])*u,GP[1]+(p[1]-GP[1])*u+Math.sin(t*2.4)*3*u,G.r*(1.6-.6*u),t*.9)};
  const gB=(c,t,e,p,i)=>{const G=LB.parfait.T.garde,v=cl(e/G.monte),u=sm(v);if(e<0)return;const X=w=>{const q=sm(w);return GP[0]+(p[0]-GP[0])*q+Math.sin(w*Math.PI)*30},Y=w=>GP[1]+(p[1]-GP[1])*sm(w);if(v<1)LB.fx.ruban(c,X,Y,Math.max(0,v-.5),v,1-v*.5,t,[[6,'#f7a83c',1],[3,'#fff0b8',.7]]);else if(e<G.monte+.3){const q=(e-G.monte)/.3;LB.fx.etoile(c,p[0],p[1],30*(1-q),6,.3,'#fff3bf',.35)}CN_.cristal(c,X(v),Y(v)+Math.sin(t*2.4+i)*3*u,G.r*(1.7-.5*u),t*2.2+i*1.7+(1-u)*9,false,.12*Math.sin(t*1.7+i))};
  const D1=.333;
  /* critique : les éclats partent au contre (t=.7), arrivent à .9, .93, .96 */
  const KT=.7,E3=[0,1,2],VOL=LB.parfait.T.crit.vol,EC=LB.parfait.T.crit.ecart,FR=KT+VOL+2*EC;
  const R0=.45,R1=.85,RH=.6,al=t=>t<R0||t>R1?0:t<R0+.07?(t-R0)/.07:1-Math.max(0,(t-RH)/(R1-RH));
  const DH=[.95,1.5],DA=.2,DW=1.95,DR=2.45,KD=-.62,PD=[PX+136*Math.cos(KD),DECK+136*Math.sin(KD)],dch=t=>t>=DH[1]?t-DH[1]:t>=DH[0]?t-DH[0]:-1,da=t=>t<DR?LB.domeAlpha(t-DA):Math.max(0,1-(t-DR)/.15);
  const KB=.6;
  const FR_=.9,FH=1.3;
  return{
  garde:{n:"La garde",d:1.9,coups:[.75],fond:repos,obj:(c,t)=>boule(c,TIR,GP,(t-.12)/.63,t),
    a:(c,t)=>{gardeA(c,t,.56,D1,.75);etA(c,t-.75)},b:(c,t)=>{gardeB(c,t,.56,D1,.75,false);CN_.arret(c,GP[0],GP[1],t-.75,{sol:DECK+4})},sec:(k,t)=>t>.75?5*Math.exp(-(t-.75)*12):0,
    e:[["Il lève sa garde",.5,.74,"Cinq pans de lumière se déploient depuis la lanterne, au même endroit et pour la même durée que l'ovale actuel."],["Il encaisse",.75,.95,"Le coup s'écrase sur la garde et y creuse une onde. Le Veilleur plie les genoux, ses bottes raclent les dalles."],["La garde se défait",.96,1.5,"Les pans se détachent, il reprend sa place."]],
    x:"Jeu actuel : un ovale en verre qui apparaît et s'efface. Le coup ne le marque pas, et le Veilleur ne bouge pas."},
  parfait:{n:"L'arrêt parfait",d:2,coups:[.75],fond:t=>({nuit:t>.75?.35*Math.exp(-(t-.75)*7):0}),obj:(c,t)=>boule(c,TIR,GP,(t-.12)/.63,t),
    a:(c,t)=>{gardeA(c,t,.68,D1,.75);pfA(c,GP[0],GP[1],t-.75);gA(c,t,t-.75,PLC(0,1))},b:(c,t)=>{gardeB(c,t,.68,D1,.75,true);CN_.arret(c,GP[0],GP[1],t-.75,{pf:true,sol:DECK+4});gB(c,t,t-.75,PLC(0,1),0)},sec:(k,t)=>t>.75?6*Math.exp(-(t-.75)*10):0,
    e:[["Au dernier moment",.62,.74,"La garde s'ouvre quand le coup arrive."],["Il renvoie",.75,1.05,"Cette fois il ne recule pas : il pousse la garde dans le coup. Elle passe à l'or et claque vers l'avant."],["L'éclat gardé",1.06,2,"Un cristal de lumière monte et reste en l'air, à la même place qu'aujourd'hui. Il tourne vraiment sur lui-même."]],
    x:"Jeu actuel : une étoile à rayons droits, puis un petit éclat plat. Le Veilleur fait le même geste que pour un arrêt simple."},
  critique:{n:"Le critique",d:2.1,coups:[KT,FR],fond:t=>({coup:t>=FR?t-FR:t>=KT?t-KT:-1,nuit:t>FR?.4*Math.exp(-(t-FR)*6):0}),
    a:(c,t)=>{ombre(c);const on=t>.2&&t<1.2;V(c,on?'cast':'idle',t,{id:'a',lanternCol:LB.watcherLanternCol({s:'ready'},on)});if(t>=KT-.12&&t<KT+.1){const q=(t-KT+.12)/.12;LB.lanternBeam(c,[PX+54,DECK-166],[lp(PX+54,CB[0],Math.min(1,q)),lp(DECK-166,CB[1],Math.min(1,q))],4,t<KT?1:1-(t-KT)/.1)}LB.impact.draw(c,t-KT,CB,.7,3);
      E3.forEach(i=>{const p=PLC(i,3),e=t-KT-i*EC;if(e<0){gA(c,t+i,9,p);return}const u=Math.min(1,e/VOL),k=u*u*u,q=Math.max(0,u-.22),k0=q*q*q;if(e<VOL){c.save();c.lineCap='round';for(const [w,col]of[[9,PC_.ambre],[5,PC_.clair]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(lp(p[0],CB[0],k0),lp(p[1],CB[1],k0));c.lineTo(lp(p[0],CB[0],k),lp(p[1],CB[1],k));c.stroke()}c.restore()}});LB.impact.draw(c,t-FR,CB,.62,5)},
    b:(c,t)=>{const an=t>.2?CN_.corpsTir(t-.2,KT-.12-.2,KT+.1-.2):null;ombre(c,an?an.x:0);const on=t>.2&&t<1.2,w=V(c,on?'cast':'idle',t,{id:'b',anim:an||undefined,lanternCol:LB.watcherLanternCol({s:'ready'},on)});if(t>=KT-.12&&t<KT+.1){const q=(t-KT+.12)/.12;CN_.rayon(c,[w.lx,w.ly],[lp(w.lx,CB[0],Math.min(1,q)),lp(w.ly,CB[1],Math.min(1,q))],4,t<KT?1:1-(t-KT)/.1,t)}CN_.coup(c,t-KT,CB,.7,3,.1,DECK+4);
      E3.forEach(i=>{const p=PLC(i,3),e=t-KT-i*EC;if(e<0){gB(c,t+i*.01,9,p,i);return}const u=e/VOL,arc=(i-1)*46-20,X=v=>{const k=v*v*v;return lp(p[0],CB[0],k)-Math.sin(Math.min(1,v*3)*Math.PI)*12},Y=v=>{const k=v*v*v;return lp(p[1],CB[1],k)+Math.sin(k*Math.PI)*arc};if(u<1.35)LB.fx.ruban(c,X,Y,Math.max(0,Math.min(.98,u-.5)),Math.min(1,u),u>1?1-(u-1)/.35:1,t,[[13,'#d9782c',1],[8,'#ffc85e',.85],[4,'#fffdf0',.65]]);if(u<1)CN_.cristal(c,X(u),Y(u),16,t*22+i,false,Math.PI/2*Math.min(1,u*2));else if(e<VOL+.16)LB.fx.etoile(c,CB[0]+(i-1)*24,CB[1]+(i-1)*20,58*(1-(e-VOL)/.16),8,i,'#fff3bf',.4)});CN_.coup(c,t-FR,CB,1,6,.25,DECK+4)},
    sec:(k,t)=>(t>KT?6*Math.exp(-(t-KT)*11):0)+(t>FR?9*Math.exp(-(t-FR)*9):0),
    e:[["Trois éclats gardés",0,.2,"Ils attendent au-dessus de la garde."],["Il se ramasse",.2,.57,"Il ramène la lanterne contre lui, le poids passe derrière."],["Le contre part",.58,.69,"Tout le corps jette la lumière vers l'avant."],["Les éclats se jettent",.7,.95,"Ils basculent la pointe en avant et filent, chacun par son chemin."],["Le second coup",.96,2.1,"Plus fort que le premier : c'est lui qui retire la deuxième vie."]],
    x:"Jeu actuel : trois traits droits et deux impacts presque pareils. Le Veilleur garde sa lanterne levée."},
  rayon:{n:"Le rayon et le coup porté",d:2,coups:[RH],fond:t=>({coup:t>=RH?t-RH:-1,nuit:t>RH?.35*Math.exp(-(t-RH)*6):0}),
    a:(c,t)=>{ombre(c);const on=t>.05&&t<1.1,w=V(c,on?'cast':'idle',t,{id:'a',lanternCol:LB.watcherLanternCol({s:'ready'},on)}),k=cl((t-R0)/(RH-R0));if(al(t)>0)LB.lanternBeam(c,[w.lx,w.ly],[lp(w.lx,CB[0],k),lp(w.ly,CB[1],k)],6,al(t));LB.impact.draw(c,t-RH,CB,1,3)},
    b:(c,t)=>{const an=t>.05?CN_.corpsTir(t-.05,R0-.05,R1-.05):null;ombre(c,an?an.x:0);const on=t>.05&&t<1.1,w=V(c,on?'cast':'idle',t,{id:'b',anim:an||undefined,lanternCol:LB.watcherLanternCol({s:'ready'},on)}),k=cl((t-R0)/(RH-R0)),L=[w.lx,w.ly];
      if(t>.08&&t<R0+.05)for(let i=0;i<9;i++){const v=((t-.08)*2.6+i/9)%1,r=(1-v)*(64+(i%3)*18)+5,a=i*2.4+v*2.6;c.globalAlpha=Math.sin(Math.PI*v)*cl((t-.08)*6);LB.fx.virgule(c,L[0],L[1],r,r*.9,a,a+.8,2.4+3*v,i%2?'#ffd06a':'#fff3bf',.7)}c.globalAlpha=1;
      if(al(t)>0)CN_.rayon(c,L,[lp(L[0],CB[0],k),lp(L[1],CB[1],k)],6,al(t),t);if(t>R0)CN_.poudre(c,PX-16,DECK+2,t-R0,-1,.9,6);CN_.coup(c,t-RH,CB,1,3,.12,DECK+4)},
    sec:(k,t)=>LB.impact.shake(t-RH,1),
    e:[["Il se ramasse",.05,.42,"La lumière s'enroule jusque dans la lanterne, il la ramène contre lui."],["Le rayon part",.45,.59,"Tout le corps le jette. Deux rubans tournent autour, des pulsations courent dedans."],["Le coup porte",.6,.85,"La lumière traverse, éclate, et la pierre du Colosse vole en morceaux."],["Il se relâche",.88,2,"Les débris retombent, il reprend sa place."]],
    x:"Jeu actuel : un trait lumineux droit, puis une étoile et deux ronds. Le Veilleur ne fait aucun geste."},
  dome:{n:"Le dôme tenu",d:3,coups:DH,fond:repos,obj:(c,t)=>{for(const h of DH)boule(c,TIR,PD,(t-h+.55)/.55,t)},
    a:(c,t)=>{ombre(c);const on=t>=DA&&t<DR;V(c,on?'hold':'idle',t,{id:'a'});if(da(t)>0)LB.drawDome(c,PX,DECK,{a:da(t),warn:t>DW,t});for(const h of DH){const u=t-h;if(u>=0&&u<.4){const q=u/.4;c.globalAlpha=1-q;COLFX.etoile(c,PD[0],PD[1],24+90*q,8,q*1.5,'#ffe9a0',.38);COLFX.etoile(c,PD[0],PD[1],10+40*q,8,-q,'#fffbea',.4);c.globalAlpha=1}}},
    b:(c,t)=>{const on=t>=DA&&t<DR,f=t>DW&&t<DR?sm((t-DW)/.4):0,an=on?CN_.corpsDome(t-DA,dch(t),f):null;ombre(c,an?an.x:0);V(c,on?'hold':'idle',t,{id:'b',anim:an||undefined});if(da(t)>0)CN_.dome(c,PX,DECK,{a:da(t),warn:t>DW,t,ch:dch(t),ca:KD,fend:(t-DW)/(DR-DW)});DH.forEach((h,i)=>{if(t>=h)CN_.arret(c,PD[0],PD[1],t-h,{sol:DECK+4,seed:5+i})})},
    sec:(k,t)=>{let s=0;for(const h of DH)if(t>h)s+=5*Math.exp(-(t-h)*12);return s},
    e:[["Il l'ouvre",.2,.94,"Des pétales de lumière montent du sol et se referment sur lui."],["Il tient",.95,1.94,"Chaque coup fait courir une ride sur le dôme et lui descend dans les genoux."],["Il fatigue",1.95,2.44,"Le dôme se fend d'ambre depuis le dernier coup, il tremble. C'est le même signal qu'aujourd'hui, au même instant."],["Il relâche",2.45,3,"Les pétales redescendent dans le sol."]],
    x:"Jeu actuel : un demi-cercle au trait fin. Les coups n'y laissent rien, la fatigue change seulement sa couleur."},
  brise:{n:"Le dôme brisé",d:1.9,coups:[KB],fond:repos,obj:(c,t)=>boule(c,TIR,PD,(t-KB+.55)/.55,t),
    a:(c,t)=>{ombre(c);V(c,t<KB?'hold':t<KB+.9?'hurt':'idle',t,{id:'a',rot2:t>=KB&&t<KB+.6?.12:0});if(t<KB)LB.drawDome(c,PX,DECK,{a:1,warn:true,t});else LB.domeCrush(c,PX,DECK,136,(t-KB)/LB.DOME_CRUSH)},
    b:(c,t)=>{const an=t<KB?CN_.corpsDome(t+.5,-1,1):null;ombre(c,0);V(c,t<KB?'hold':t<KB+.9?'hurt':'idle',t,{id:'b',anim:an||undefined,rot2:t>=KB&&t<KB+.6?.12:0});if(t<KB)CN_.dome(c,PX,DECK,{a:1,warn:true,t,fend:.4+t});else CN_.brise(c,PX,DECK,136,(t-KB)/LB.DOME_CRUSH,{ca:KD})},
    sec:(k,t)=>t>KB?9*Math.exp(-(t-KB)*8):0,
    e:[["Il est à bout",0,.59,"Le dôme est fendu de partout, il ne tient plus que par ses bras."],["Il cède",.6,.85,"La cassure part du coup et traverse le dôme."],["Les plaques tombent",.86,1.4,"Elles basculent, tombent et se brisent sur les dalles."]],
    x:"Jeu actuel : l'arc se coupe en neuf morceaux qui descendent tout droit."},
  foudre:{n:"La grande foudre",d:2.9,coups:[FH],fond:t=>({coup:t>=FH?t-FH:-1}),
    a:(c,t)=>{ombre(c);const on=t<2.3,w=V(c,on?'raise':'idle',t,{id:'a',k:on?1:undefined});FO.charge(c,t,[w.lx,w.ly],FR_);FO.apotheose(c,t,FH,CB,DECK);FO.foudre(c,t,FH,CB,false,DECK)},
    b:(c,t)=>{const an=CN_.corpsFoudre(t,FR_,FH);ombre(c,an.x);const on=t<2.3,w=V(c,on?'raise':'idle',t,{id:'b',k:on?1:undefined,anim:an});FO.charge(c,t,[w.lx,w.ly],FR_);if(t>FH)CN_.poudre(c,PX-12,DECK+2,t-FH-.03,-1,1.5,8);FO.apotheose(c,t,FH,CB,DECK);FO.foudre(c,t,FH,CB,false,DECK)},
    sec:(k,t)=>t>FH?13*Math.exp(-(t-FH)*5):0,
    e:[["Il charge",0,.88,"Il plie sous la lumière qu'il rassemble, puis se dresse avec elle."],["Il l'abat",.9,1.29,"Sur la pointe des pieds, puis tout son poids vers le sol."],["Elle tombe",1.3,1.9,"La foudre elle-même ne change pas, elle est déjà au niveau. Son souffle le fait reculer."],["Il reprend son souffle",1.92,2.9,"Il se relève lentement."]],
    x:"Jeu actuel : la foudre est belle, le Veilleur reste droit et immobile pendant qu'elle tombe."}}})();
