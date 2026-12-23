/* Trois Premiers possibles, en noir plein. 0 : la chaîne (celui qui est peint). 1 : le bâton. 2 : le joug. Seule la lanterne reste blanche. */
const SI=(()=>{const {T,P,chaine,lisse,ligne,cl,lp,rn,TAU,poly,tent,ruban,chaineT}=K6,K='#0b0d20';let E=null;
const lant=[];
/* 1 : le Veilleur d'avant. Une colonne : capuche haute, cape droite jusqu'au sol, deux mains sur un bâton plus grand que lui */
function baton(c,t){const g=Math.sin(t*1.200),k=g*1.200;c.fillStyle=K;
  c.fill(P(`M-30 0Q-40 -4 -34 -30Q-28 -92 -31 -140Q-32 -166 -18 -180Q-15 -184 -17 -190L-24 -194L-23 -199L-31 -202Q-27 -212 -24 -218Q-31 -221 -29 -226Q-14 -248 14 -266Q22 -270 25 -260Q18 -238 24 -214Q27 -198 21 -187Q38 -176 40 -150Q46 -92 56 -44Q62 -18 92 -4L92 0Z`));
  /* ourlet lourd */for(let i=0;i<7;i++)c.fill(P(`M${-34+i*17} -8Q${-30+i*17+g} 5 ${-22+i*17} 2L${-14+i*17} -10Z`));
  /* barbe qui dépasse de la capuche */ruban(c,chaineT(-17,-190+k,1.950,66,{t,amp:.14,curl:-.35,n:10,vit:1.100}),8,{v:0,mou:0});
  /* manches */c.fill(P(`M-20 -170Q-46 -158 -62 -${134-k}L-66 -${108-k}Q-52 -${98-k} -44 -${116-k}Q-34 -126 -10 -128Z`));for(const y of [-128,-112])c.fillRect(-73,y+k,15,11);
  /* bâton : crosse et clochette */ligne(c,[[-64,2],[-66,-100],[-66,-200],[-68,-262]],K,7);c.strokeStyle=K;c.lineWidth=6;c.beginPath();c.moveTo(-68,-258);c.bezierCurveTo(-70,-312,-122,-316,-122,-280);c.bezierCurveTo(-122,-264,-104,-262,-102,-274);c.stroke();for(const [x,y,a] of [[-74,-290,-.9],[-96,-306,-1.500],[-70,-240,.5]]){c.save();c.translate(x,y);c.rotate(a);c.beginPath();c.ellipse(9,0,9,3.600,0,0,TAU);c.fill();c.restore()}
  lant.push([-120,-268,1,Math.sin(t*1.300)*.09])}
/* 2 : celui qui porte. Une croix : le joug de la cloche en travers des épaules, les bras passés dessus, une chaîne à chaque bout */
function joug(c,t){const g=Math.sin(t*1.050),k=g*1.800,a=.05+.018*Math.sin(t*.7);c.fillStyle=K;
  /* jambes écartées, jupe courte, taille étroite */c.fill(P('M-64 0Q-66 -8 -50 -10L-40 -54L-22 -92L30 -92L46 -52L52 -10L62 -8L62 0L30 0L22 -42L4 -58L-14 -42L-26 0Z'));for(let i=0;i<7;i++)c.fill(P(`M${-40+i*12} -62L${-36+i*12} ${-30+i%2*7}L${-26+i*12} -62Z`));
  c.save();c.translate(0,k);c.fill(P('M-22 -86Q-34 -116 -50 -146Q-58 -176 -30 -186L34 -192Q58 -186 52 -158Q42 -120 30 -86Z'));
  /* joug, derrière la nuque */c.save();c.translate(4,-178);c.rotate(a);c.fill(P('M-150 -12L-138 -17Q0 -26 142 -17L154 -12L154 4L142 8Q0 0 -138 8L-150 4Z'));for(const x of [-128,130])c.fillRect(x-6,-26,12,38);c.restore();
  /* la tête, droite, au-dessus du bois ; longs cheveux, barbe en pointe vers l'avant */c.save();c.translate(-8,-186);c.rotate(.05*g-.04);c.fill(P('M18 12Q34 -4 30 -30Q28 -56 2 -58Q-18 -56 -20 -40L-23 -32L-31 -22L-24 -18Q-28 -10 -34 4Q-40 22 -58 34Q-34 38 -20 24Q-6 22 18 12Z'));c.restore();
  /* bras : coudes bas, les poings serrés sur le bois */const cs=Math.cos(a),sn=Math.sin(a);for(const d of [-1,1]){const H=[4+d*98*cs,-178+d*98*sn];ligne(c,[[d*32,-164],[d*56,-146],[d*80,-122]],K,24);ligne(c,[[d*80,-122],[lp(d*80,H[0],.5)+d*3,-150],[H[0],H[1]+4]],K,17);c.beginPath();c.ellipse(H[0],H[1]-6,13,15,a,0,TAU);c.fill();for(let i=0;i<4;i++){c.beginPath();c.arc(H[0]-9+i*6,H[1]-19,3.800,0,TAU);c.fill()}}
  c.restore();const e=u=>[4+u*Math.cos(a),-176+k+u*Math.sin(a)];const A=e(-142),Z=e(146),w=Math.sin(t*1.300)*6;
  chaine(c,[[A[0],A[1]+8],[A[0]+w*.2,A[1]+34],[A[0]+w*.6,A[1]+58],[A[0]+w,A[1]+80]],7.500,7,.2);lant.push([A[0]+w,A[1]+82,1.150,-w*.012]);
  chaine(c,[[Z[0],Z[1]+8],[Z[0]-w*.3,Z[1]+54],[Z[0]-w*.4,-20],[Z[0]+34,-5]],7.500,15,.2);c.beginPath();c.ellipse(Z[0]+36,-6,15,6,0,0,TAU);c.fill()}
function draw(c,i,x,y,t,s){const k=Math.min(3,Math.abs(c.getTransform().a)||1),w=640,h=470;if(!E)E=document.createElement('canvas');if(E.width!==Math.ceil(w*k)||E.height!==Math.ceil(h*k)){E.width=Math.ceil(w*k);E.height=Math.ceil(h*k)}const e=E.getContext('2d');e.setTransform(1,0,0,1,0,0);e.clearRect(0,0,E.width,E.height);e.setTransform(k,0,0,k,270*k,430*k);lant.length=0;
  if(i===0){const r=PR.premier(e,0,0,t,{s:s||1.180,flux:0,sansL:1,anneau:[150,-6]});}else{e.scale(s||1,s||1);(i===1?baton:joug)(e,t)}
  e.save();e.setTransform(1,0,0,1,0,0);e.globalCompositeOperation='source-in';e.fillStyle=K;e.fillRect(0,0,E.width,E.height);e.restore();c.drawImage(E,x-270,y-430,w,h);
  /* la lanterne, seule lumière */const lt=K7.pouls(t,1),q=s||1;if(i===0){const g=Math.sin(t*1.250)*1.300;lant.push([(-75+Math.sin(t*.8)*1.500),-123+g,1.180,Math.sin(t*1.200)*.06])}for(const [X,Y,z,a] of lant){const S=q;c.save();c.translate(x+X*S,y+Y*S);c.rotate(a);c.scale(z*S,z*S);LB.da.glow(c,0,31,46,'255,255,255',.55*(.4+.6*lt));c.fillStyle=K;c.fill(P('M-14 22.400L0 5L14 22.400ZM-10.600 42.400L10.600 42.400L8 48L-8 48Z'));c.strokeStyle=K;c.lineWidth=2.400;c.beginPath();c.arc(0,1,4,0,TAU);c.stroke();c.fillStyle='#fff';c.fill(P('M-10.600 22L10.600 22L8.800 43L-8.800 43Z'));c.lineWidth=2;c.stroke(P('M-10.600 22L-8.800 43M10.600 22L8.800 43M-3.500 22L-3 43M3.500 22L3 43'));c.restore()}}
return{draw}})();
