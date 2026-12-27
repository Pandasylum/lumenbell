/* ---------- Partager, plan 1 : il frappe la grande cloche, le puits se referme sur l'ombre, les chaînes du Premier tombent ---------- */
const F1={d:15,va:1.1,leve:2.3,coup:3.55,clos:[5.2,8.2],chaine:9.1,recul:[9.6,15]},CLO1={X:64,h:152,Z:10,k:.98};
/* ses bras : la lanterne part en arrière, puis touche la lèvre */
const geste1=t=>{const a=es(t,F1.leve,F1.leve+.8),b=Math.pow(w(t,F1.coup-.2,F1.coup),1.8),r=es(t,F1.coup+.5,F1.coup+2.2),re=t>F1.coup?Math.exp(-(t-F1.coup)*7)*.16*Math.sin((t-F1.coup)*40):0;const H=[lp(lp(40,18,a),44,b),lp(lp(-64,-96,a),-94,b)],S=lp(lp(-1.53,-2.25,a),-.5,b)-re;return{hand:[lp(H[0],38,r),lp(H[1],-66,r)],sa:lp(S,-1.53,r),L:76,glow:lp(.3,1,Math.max(a*.6,b))}};
/* l'ombre : des bras d'encre sortis du puits ; le son les ravale */
const BRAS1=[[-62,30,-1.95,400,17,-1.7,0],[48,44,-1.25,470,19,1.6,.04],[4,52,-1.6,360,13,2.2,.1],[-30,-34,-2.2,300,14,1.5,.06],[58,-26,-1.08,330,15,-1.8,.12],[18,-48,-1.4,220,9,2.6,.18]];
const ombre1=(c,t,av)=>brasO(c,t,BRAS1,1-Math.pow(w(t,F1.coup+.25,F1.clos[0]+.9),1.4),av,t>F1.coup?Math.exp(-(t-F1.coup)*.8):0);
/* le son : rien ne se trace dans l'air ; il soulève la poussière des dalles et la chasse vers les bords, un souffle par battement */
const GR1=(()=>{const r=rn(91);return Array.from({length:150},()=>[r()*TAU,r(),r(),r()])})();
function onde1(c,t){for(let i=0;i<3;i++){const q=t-F1.coup-i*1.16;if(q<0||q>3)continue;const f=(1-q/3)*(1-i*.28);for(let j=i*50;j<i*50+50;j++){const [a,u,v,k]=GR1[j],R=150+(330+190*u)*(1-Math.exp(-q*(1.1+.8*v))),h=4+(16+60*k)*Math.sin(Math.min(1,q/2.6)*Math.PI)*(.3+v),Z=Math.sin(a)*R;if(Z-CA.z<90)continue;const [x,y,s]=CA.p(Math.cos(a)*R,h,Z),r=(11+24*k)*s*(1+q*.5),x0=CA.p(Math.cos(a)*(R-30),h,Math.sin(a)*(R-30));c.save();c.translate(x,y);c.rotate(Math.atan2(y-x0[1],x-x0[0]));c.scale(r*2.1,r*.62);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(236,206,170,${.34*f})`);g.addColorStop(1,'rgba(206,176,190,0)');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();if(j%3===0){c.fillStyle=`rgba(255,232,190,${.85*f})`;c.beginPath();c.arc(x,y-6*s*k,1.5*s+.5,0,TAU);c.fill()}}}}
/* une chaîne qui lâche : tendue, puis elle tombe et s'étale au sol */
function chaine1(c,t,i,A,B_,s){const q=t-F1.chaine-i*.32,g=Math.max(0,q);const f=cl(g*g*3.2),n=.5+.5*f;const m=[(A[0]+B_[0])/2,(A[1]+B_[1])/2],sol_=B_[1]+3*s+i*3*s,re=g>.56?Math.exp(-(g-.56)*7)*8*Math.abs(Math.sin((g-.56)*16)):0;
 const a=[lp(A[0],B_[0]+(A[0]-B_[0])*.55+(i?18:-24)*s,f),lp(A[1],sol_,f)-re*s];chLF(c,[a,[lp(a[0],m[0],.5),lp(a[1]+10*s,sol_+4*s,f)],[lp(m[0],B_[0],.5),lp(m[1]+34*s,sol_-3*s,f)],B_],7*s,13,.56)}
/* le coup : elle balance autour de son milieu */const batF1=t=>t>F1.coup?.15*Math.exp(-(t-F1.coup)*.24)*Math.sin((t-F1.coup)*2.2):0;
function fin1(c,t){const g=so(w(t,0,3.4)),r=so(w(t,F1.recul[0],F1.recul[1]+.6)),son=t>F1.coup?Math.exp(-(t-F1.coup)*.55):0,ch=t>F1.coup?Math.exp(-(t-F1.coup)*5)*Math.sin((t-F1.coup)*46):0;
 const V={x:lp(lp(-90,-30,g),20,r)+3*Math.sin(t*.5),z:lp(lp(-900,-800,g),-2250,r),h:lp(lp(118,132,g),520,r),vx:480+5*ch,vy:lp(lp(356,362,g),168,r)+7*ch};
 const f=w(t,...F1.clos),jo=es(t,F1.coup+2,F1.d),nu=1-es(t,F1.coup,F1.clos[1]);
 const bat=batF1(t),batt=t>F1.coup?-Math.sin((t-F1.coup-.3)*2.7)*.95*Math.exp(-(t-F1.coup)*.12):.1*Math.sin(t*.9);
 const X=lp(-300,-140,so(w(t,0,F1.va+.5))),mar=t<F1.va+.4;
 sommetF(c,t,V,{jour:jo,nuit:nu,tour:r>0,lx:690,ref:{x:0,z:-9},apres(c){puitsF(c,t,{f,lum:.85*son*(1-f),sang:1-es(t,F1.coup,F1.clos[0]+.6),joint:es(t,F1.clos[1]-.7,F1.clos[1])*(1-.75*es(t,F1.clos[1]+.2,F1.clos[1]+3))});
   /* la clarté de la cloche tombe sur les dalles */if(son>.02){c.save();c.globalCompositeOperation='screen';for(let i=0;i<5;i++)poly(c,cercle3(170+i*62,0).filter(p=>p[1]<900),`rgba(255,214,140,${.05*son})`);c.restore()}},
 },[[60,()=>ombre1(c,t,0)],[CLO1.Z,()=>clocheF(c,CLO1.X,CLO1.h,CLO1.Z,CLO1.k,{a:bat,a1:batF1(t-.3),a2:batF1(t-.7),b:batt,son,t,o:.75-.3*jo,f:.42+.3*jo})],[-8,()=>ombre1(c,t,1)],
  [-22,()=>figF(c,X,-22,1,c=>mar?LB.drawWatcher(c,0,0,'walk',t,{id:'f1',vit:100}):LB.drawWatcher(c,0,0,'raise',t,{id:'f1',k:es(t,F1.leve,F1.coup),lanternCol:'#fff6de',...geste1(t)}))],
  [40,()=>{const l=es(t,F1.chaine+.9,F1.chaine+2.6),q=es(t,F1.coup,F1.coup+.3)*(1-es(t,F1.coup+.3,F1.coup+1.4)),px=-365;const P=figF(c,px,40,1.02,c=>{c.scale(-1,1);PR.premier(c,0,0,t,{s:1,sansC:1,sansL:1,sansO:1,vent:.3+.5*son,h:[lp(-26,-34,l),lp(-92,-112,l)-3*q],h2:[lp(-50,-62,l),lp(-88,-106,l)-3*q],ouverte:l>.4,ra:lp(.1,-.04,l)-.06*q,a:lp(.03,-.02,l)})});if(P){const [x,y,s]=P;chaine1(c,t,0,[x+26*s,y-88*s],[x-120*s,y+8*s],s);chaine1(c,t,1,[x+50*s,y-82*s],[x+118*s,y+14*s],s)}}]]);
 onde1(c,t);vign(c,.5+.2*nu)}
