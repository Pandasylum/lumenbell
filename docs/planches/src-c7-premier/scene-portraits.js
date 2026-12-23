const {cl,ez,lp}=K6;
const cam=(c,z,x,y)=>{c.translate(480,270);c.scale(z,z);c.translate(-x,-y)};
/* éveil d'une toile, le même pour toutes : la lumière sort de la lanterne, l'ombre se lève, l'élément passe le cadre ; puis tout revient dans l'ordre inverse. e avance d'un pas régulier, chaque pièce a son propre élan */
const DU=14,sou=x=>x<=0?0:x>=1?1:x<.12?x*x/.2112:x>.88?1-(1-x)*(1-x)/.2112:(x-.06)/.88,eveil=t=>{const u=(t%DU+DU)%DU;return sou((u-1.800)/3.800)*(1-sou((u-9.200)/3))};
/* le Veilleur monte, chaque portrait s'éveille à son passage */
function montee(c,t,o){const D=36,u=(t%D)/D,x=lp(-250,1210,u),p=o.p;ES.decor(c,t);for(let k=0;k<6;k++){const d=x-ES.PK[k][0],e=o.ev&&p?sou((d+120)/120)*(1-sou((d-70)/110)):0;ES.cadre(c,k,t,{e,loin:1})}ES.volee(c);if(p){const m=ES.monte(c,x,t);LB.da.glow(c,m&&m.lx||x+30,m&&m.ly||ES.sy(x)-80,70,'255,224,140',.22)}ES.air(c,t)}
function gros(k){return(c,t,o)=>{const [x,y]=ES.PK[k];cam(c,2.55,Math.max(66,Math.min(894,x)),y+3);ES.decor(c,t);for(const q of [k-1,k+1])if(ES.PK[q])ES.cadre(c,q,t,{loin:1});ES.cadre(c,k,t,{e:o.ev?eveil(t):0});ES.volee(c);ES.air(c,t)}}
/* le septième : au sommet, au-dessus du trône où le Premier attend */
function sept(c,t,e,vis){const [x,y]=S7.PO;const z=S7.PZ;SL.cam(c,1.7/z,x,y+4);SL.decor(c,t,{toile:0});const n=K7.pouls(t,1);c.save();c.globalCompositeOperation='screen';LB.da.glow(c,x-40*z,y+20*z,190*z,K7.HA.VII,(.12+.2*n)*(1+.6*e));c.restore();c.save();c.translate(x,y);c.scale(z,z);PO.portrait(c,6,t,{e,vis});c.restore();SL.avant(c,t,1)}
/* deux toiles identiques. À gauche la lanterne bat ; à droite elle reste fixe, et rien ne passe le cadre */
function paire(c,t,o){const n=Math.floor(t/DU),k=[2,0,1,3,5,4][((n%6)+6)%6],e=o.ev?eveil(t):0;ES.paire(c);
  for(const [x,v] of [[280,1],[680,0]]){const N=PO.LI[k].n,l=v?.04+.96*Math.pow(.5+.5*Math.sin(t*2.7),1.5):.6;c.save();c.globalCompositeOperation='screen';LB.da.glow(c,x,290,330,K7.HA[N],.08+.42*l);c.restore();c.save();c.translate(x,278);c.scale(1.42,1.42);PO.portrait(c,k,t,{e,vif:v});/* d'une paire à l'autre, la nuit passe sur les toiles */{const u=(t%DU+DU)%DU,q=Math.max(1-u/.5,1-(DU-u)/.5);if(q>0){c.fillStyle=`rgba(8,10,26,${ez(cl(q))})`;c.fillRect(-PO.LW,-PO.LH,2*PO.LW,2*PO.LH)}}c.restore()}}
/* la fin « porter » : la lumière descend sur la septième toile, et c'est le Veilleur qui la porte */
const lui=(c,t)=>{c.drawImage(S7.F.toile,-66,-107,132,214);c.save();c.translate(17,98);c.scale(-1,1);LB.da.glow(c,58,-110,80,'232,240,255',.5);LB.drawWatcher(c,0,0,'idle',t,{id:'toile',lanternCol:'#f4f7ff',scale:1.2});c.restore();c.drawImage(S7.F.vernis,-66,-107,132,214)};
function visage(c,t){const u=t%12,e=sou((u-2.5)/4)*(1-sou((u-10.6)/1.2));sept(c,t,e,lui)}
const NOM=['I · Le Colosse','II · L’Ancien de Rouille','III · Le Cerf','IV · Le Scribe de givre','V · Le Désenchaîné','VI · Le Dragon','VII · Le Premier'];
return{plans:[{lab:'L’escalier',f:montee},...NOM.map((lab,k)=>({lab,f:k<6?gros(k):(c,t,o)=>sept(c,t,o.ev?eveil(t):0)})),{lab:'La vraie et la copie',f:paire},{lab:'Le septième change de visage',f:visage}],init(){PR.init();SL.init({ferme:1});PO.init();ES.init()},draw(c,i,t,o){o={ev:1,p:1,...o};if(o.k!=null){c.fillStyle='#3a4060';c.fillRect(-200,0,1400,540);c.translate(480,280);PO.portrait(c,o.k,t,{e:o.e,vif:o.vif});return}c.save();this.plans[i].f(c,t,o);c.restore()}};
