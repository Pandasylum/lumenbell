/* outils communs aux cinq idées ; X2.on : la version proposée est montrée (sinon le jeu tel quel) */
const G2=LB.grands,{sin:sn2,cos:cs2,c1:c12,sm:sm2,vif:vf2,lp:lp2,H:hz2}=CK,TAU2=Math.PI*2;
const cl2=v=>v<0?0:v>1?1:v,w2=(t,a,b)=>cl2((t-a)/(b-a)),ez2=v=>{v=cl2(v);return v*v*(3-2*v)};
/* clés lissées [temps, valeur, vif ?] */
const cle2=(t,l)=>CK.cle(t,l);
const src=f=>{ctx.save();ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;f(ctx);ctx.restore()};
/* éclats de verre : des triangles effilés à deux facettes, qui filent, tournent et tombent */
const verre2=(x,y,z,n,v,sd,or)=>{if(z<=0||z>1.5)return;const c=ctx;c.save();for(let i=0;i<n;i++){const a=hz2(i,sd)*TAU2,s=v*(.25+hz2(i,sd+1)),X=x+Math.cos(a)*s*(1-Math.exp(-2.2*z))/2.2,Y=y+(Math.sin(a)*s-60)*(1-Math.exp(-2.2*z))/2.2+260*z*z,l=(5+13*hz2(i,sd+2)*hz2(i,sd+3))*Math.min(1,.3+z*9),r=a+z*(hz2(i,sd+4)-.5)*16,f=Math.cos(z*(5+6*hz2(i,sd+5))+i);if(Y>GY+8)continue;c.save();c.translate(X,Y);c.rotate(r);c.scale(1,.25+.75*Math.abs(f));c.globalAlpha=.95*(1-ez2((z-1)/.5));c.fillStyle=f>0?'#cdeeee':'#5f9aa8';c.beginPath();c.moveTo(l,0);c.lineTo(-l*.6,l*.42);c.lineTo(-l*.45,-l*.36);c.fill();c.fillStyle=or&&z<.6?'#ffdf9c':'#f4fffd';c.beginPath();c.moveTo(l,0);c.lineTo(-l*.6,l*.42);c.lineTo(-l*.1,0);c.fill();c.restore()}c.restore()};
