'use strict';
const window=self;self.LB_DEPART=true;
const W=960,H=540,document={createElement:()=>new OffscreenCanvas(1,1)},LB={mem:{use(){},set(){},watch:x=>x,zero(x){x.width=x.height=0}}};
let carte=null;const IMAGES={brutes:()=>Promise.resolve({'film-signature':carte})};
const SIGNATURE=(()=>{const T=window.LB_DEPART?{leve:.1,tombe:0,bruit:.22,touche:.24,court:.85,nom:1.15,pose:.12,baisse:2.05,fin:2.3}:{leve:.4,tombe:.46,bruit:.78,touche:.8,court:1.6,nom:2.46,pose:.16,baisse:4.3,fin:4.8},ENCRE='#1d1b26',PAPIER='#eee3cd',PLI='#dccfb3',N=1024;
  const NOM={"l":5761,"p":[[538,-586,523,-600,507,-612,458,-635,415,-644,388,-647,360,-649,224,-648,207,-627,194,-648,55,-647,48,-639,39,-633,31,-579,86,-569,107,-540,105,-366,130,-336,105,-314,103,-145,89,-90,39,-70,30,11,170,0,341,6,348,-74,285,-80,268,-95,259,-217,382,-221,434,-236,494,-269,554,-332,586,-390,590,-466,580,-523,570,-542,560,-561],[284,-547,344,-541,380,-529,410,-504,419,-473,424,-425,413,-376,395,-344,359,-314,268,-326,271,-534],[953,-503,946,-515,892,-510,884,-486,845,-507,776,-501,763,-489,751,-474,615,-98,604,-73,577,-60,573,3,799,3,804,-55,751,-66,742,-85,760,-141,899,-148,910,-77,854,-60,856,2,1122,-2,1127,-57,1088,-73,1066,-106],[846,-380,882,-238,789,-229,833,-373],[1178,-505,1175,-447,1230,-431,1245,-402,1235,-98,1222,-68,1189,-59,1185,-22,1190,-10,1194,4,1250,2,1280,-20,1308,0,1420,-3,1428,-60,1380,-66,1364,-83,1362,-204,1340,-217,1361,-238,1360,-263,1375,-255,1561,9,1700,2,1706,-298,1680,-321,1707,-345,1708,-406,1724,-430,1756,-438,1759,-505,1525,-507,1523,-444,1568,-441,1580,-419,1580,-371,1601,-340,1580,-310,1580,-238,1555,-260,1390,-503],[2303,-432,2247,-471,2163,-505,1836,-502,1829,-443,1836,-440,1870,-435,1885,-423,1884,-111,1873,-76,1830,-60,1826,4,1908,-2,2060,9,2132,3,2211,-26,2268,-61,2320,-135,2354,-226,2345,-342],[2049,-419,2106,-415,2149,-391,2170,-348,2181,-288,2180,-202,2171,-139,2127,-96,2076,-79,2045,-85,2029,-111,2034,-396],[2773,-506,2756,-512,2726,-510,2714,-484,2684,-508,2573,-501,2432,-98,2415,-73,2393,-58,2389,0,2617,5,2620,-61,2571,-69,2564,-87,2580,-145,2716,-142,2730,-76,2673,-64,2672,5,2936,2,2939,-55,2903,-71,2886,-107],[2661,-383,2696,-232,2606,-227,2645,-376],[3391,-493,3296,-512,3178,-508,3096,-481,3025,-438,3006,-395,3000,-353,3001,-311,3021,-276,3078,-229,3225,-156,3242,-139,3246,-117,3213,-88,3151,-87,3133,-94,3109,-112,3101,-171,3011,-165,2989,-36,2998,-21,3111,9,3213,6,3282,-11,3305,-21,3328,-32,3373,-65,3403,-109,3402,-139,3401,-184,3384,-224,3326,-273,3253,-304,3239,-293,3212,-323,3170,-341,3157,-360,3153,-383,3188,-409,3244,-412,3277,-390,3287,-344,3293,-337,3375,-343,3396,-468],[3461,-505,3455,-437,3498,-409,3538,-375,3639,-177,3645,-161,3648,-144,3649,-86,3626,-65,3570,-61,3566,-22,3574,-10,3579,6,3681,-2,3877,5,3884,-66,3828,-68,3805,-85,3801,-150,3804,-171,3811,-192,3906,-370,3946,-416,3981,-437,3983,-507,3775,-503,3762,-447,3796,-438,3799,-421,3748,-291,3734,-294,3681,-418,3693,-436,3719,-442,3721,-507],[4333,-504,4051,-506,4044,-449,4050,-437,4093,-435,4101,-411,4105,-123,4092,-81,4050,-58,4046,-22,4054,-12,4058,6,4160,3,4287,4,4320,-7,4340,5,4445,6,4452,-9,4460,-84,4438,-95,4465,-128,4473,-200,4465,-216,4394,-211,4383,-196,4370,-185,4363,-130,4334,-88,4278,-83,4259,-85,4249,-101,4255,-402,4270,-424,4326,-438],[4534,-505,4521,-501,4513,-494,4503,-440,4542,-437,4557,-416,4554,-145,4563,-101,4589,-49,4645,-8,4708,2,4726,3,4744,4,4842,-4,4917,-39,4947,-79,4968,-118,4968,-299,4947,-322,4968,-348,4968,-405,4980,-425,5017,-444,5019,-502,4906,-501,4879,-485,4840,-501,4809,-500,4803,-443,4840,-436,4851,-425,4850,-351,4864,-330,4850,-299,4848,-152,4834,-105,4786,-81,4759,-84,4728,-101,4705,-123,4701,-161,4704,-330,4677,-344,4705,-363,4706,-410,4722,-435,4747,-437,4751,-504,4627,-505,4621,-479,4598,-505],[5722,-480,5710,-490,5700,-501,5513,-503,5503,-492,5493,-481,5461,-374,5471,-339,5447,-327,5423,-247,5410,-239,5370,-380,5346,-399,5359,-418,5341,-482,5322,-492,5307,-507,5105,-507,5096,-442,5146,-433,5156,-397,5124,-101,5109,-70,5079,-62,5072,6,5205,2,5226,-24,5233,1,5279,0,5284,-58,5238,-66,5227,-85,5234,-219,5214,-233,5236,-259,5238,-300,5246,-299,5353,9,5411,3,5427,-5,5443,-13,5540,-301,5549,-291,5557,-97,5546,-71,5515,-61,5505,1,5741,1,5742,-59,5702,-68,5681,-101,5661,-378,5665,-429,5717,-440]]};
  const cl=v=>v<0?0:v>1?1:v,ligne=(t,a,b)=>cl((t-a)/(b-a)),doux=u=>u*u*(3-2*u);
  let image=null,veut=0,ordre=null,debut,couv,calque=null,cc,pix,mot,niveau=0;
  function charge(){if(veut)return;const moi=veut=Date.now();IMAGES.brutes(['film-signature']).then(o=>{if(moi===veut)image=o['film-signature']})}
  function libere(){if(calque)LB.mem.zero(calque);ordre=debut=couv=calque=cc=pix=mot=null;niveau=0}
  function rend(){veut=0;image=null;libere()}
  function vide(){pix=cc.createImageData(N,N);cc.clearRect(0,0,N,N);niveau=0}
  function prepare(){charge();if(ordre)return true;if(!image)return false;LB.mem.use('signature');
    calque=LB.mem.watch(document.createElement('canvas'));calque.width=calque.height=N;cc=calque.getContext('2d',{willReadFrequently:true});cc.drawImage(image,0,0,N,N);const d=cc.getImageData(0,0,N,N).data;
    debut=new Uint32Array(258);for(let p=0;p<N*N;p++)if(d[p*4+1])debut[d[p*4]+1]++;for(let k=1;k<258;k++)debut[k]+=debut[k-1];
    const ou=debut.slice();ordre=new Uint32Array(debut[256]);couv=new Uint8Array(N*N);for(let p=0;p<N*N;p++)if(couv[p]=d[p*4+1])ordre[ou[d[p*4]]++]=p;vide();
    mot=new Path2D();for(const q of NOM.p){for(let k=0;k<q.length;k+=2)k?mot.lineTo(q[k],q[k+1]):mot.moveTo(q[0],q[1]);mot.closePath()}return true}
  function encre(u){const n=Math.min(256,Math.floor(u*257));if(n<niveau)vide();if(n===niveau)return;const d=pix.data;let h=N,b=0;
    for(let k=debut[niveau];k<debut[n];k++){const p=ordre[k],y=(p/N)|0;if(y<h)h=y;if(y>b)b=y;d[p*4]=29;d[p*4+1]=27;d[p*4+2]=38;d[p*4+3]=couv[p]}
    niveau=n;if(b>=h)cc.putImageData(pix,0,0,0,h,N,b-h+1)}
  const course=t=>1-Math.pow(1-ligne(t,T.touche,T.touche+T.court),2.1);
  const fond=(c,col)=>{c.fillStyle=col;c.fillRect(-200,0,W+400,H)};
  function peint(c,t){if(!prepare()){fond(c,'#000');return 0}
    const D=H*.64,lm=D*1.02,s=lm/NOM.l,ec=D*.085,hm=700*s,y0=(H-D-ec-hm)/2,x0=(W-D)/2,cx=W/2;
    c.save();fond(c,ENCRE);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
    const choc=t-T.touche,k=choc>0&&choc<.3?Math.sin(choc*42)*Math.exp(-choc*14)*D*.006:0;c.save();c.translate(0,k);
    c.fillStyle=PAPIER;c.beginPath();c.arc(cx,y0+D/2,D*.4972,0,Math.PI*2);c.fill();
    const pl=1-ligne(t,T.touche+T.court*.45,T.nom);if(pl>0){c.save();c.globalAlpha=pl;c.clip();c.fillStyle=PLI;c.fillRect(cx-D*.0016,y0,D*.0032,D);c.restore()}
    encre(course(t));if(niveau)c.drawImage(calque,x0,y0,D,D);
    const yn=y0+D*.655;if(t>T.tombe&&t<T.touche+.1){const u=ligne(t,T.tombe,T.touche),y=y0-D*.05+(yn-y0+D*.05)*u*u,e=ligne(t,T.touche,T.touche+.1),r=D*.021,a=r*(1+e*1.1),b=r*(1-e*.55),q=u*(1-e);
      c.fillStyle=ENCRE;c.beginPath();c.moveTo(cx+a*.98,y);c.bezierCurveTo(cx+a*.98,y+b*1.3,cx-a*.98,y+b*1.3,cx-a*.98,y);c.bezierCurveTo(cx-a*.9,y-b*.9,cx-a*.12,y-b*(1.1+1.5*q),cx,y-b*(1+2.3*q));c.bezierCurveTo(cx+a*.12,y-b*(1.1+1.5*q),cx+a*.9,y-b*.9,cx+a*.98,y);c.fill()}
    c.restore();
    const m=ligne(t,T.nom,T.nom+T.pose);if(m>0){const g=1+.05*(1-doux(m));c.save();c.globalAlpha=doux(m);c.translate(cx,y0+D+ec+hm*.5);c.scale(s*g,s*g);c.translate(-NOM.l/2,350);c.fillStyle=PAPIER;c.fill(mot,'evenodd');c.restore()}
    const n=1-doux(ligne(t,0,T.leve))*(1-doux(ligne(t,T.baisse,T.fin-.05)));if(n>0){c.globalAlpha=n;fond(c,'#000')}
    c.restore();return 1-n}
  LB.mem.set('signature',{uses:['outro'],free:libere});
  const autour=k=>{$('cine').style.background=k==null?'':`rgb(${[29,27,38].map(v=>Math.round(v*k))})`};
  return{T,autour,charge,prepare,peint,rend,pret:()=>!!ordre}})();

const D_T={passe:.15,tenue:.05};
let c=null,g=null,t0=0,gele=0,dernier=0,passe=null,hub=false,parti=false,gros=0,n=0;   
function image(now){if(parti)return;try{
  if(!t0){t0=dernier=now}
  const dt=(now-dernier)/1000;if(n++>1&&dt*1000>gros)gros=Math.round(dt*1000);dernier=now;
  let t=(now-t0)/1000-gele;const tient=SIGNATURE.T.baisse-D_T.tenue;
  if(!hub&&passe==null&&t>=tient){gele+=dt;t=tient}   
  const p=passe==null?0:Math.min(1,(now-passe)/1000/D_T.passe);
  if(t>=SIGNATURE.T.fin||p>=1){parti=true;postMessage({fin:1,gros,images:n});return}
  const k=Math.min(c.width/W,c.height/H);
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,c.width,c.height);
  g.setTransform(k,0,0,k,(c.width-W*k)/2,(c.height-H*k)/2);const a=SIGNATURE.peint(g,t);
  g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='destination-over';g.fillStyle='rgb('+[29,27,38].map(v=>Math.round(v*a)).join(',')+')';g.fillRect(0,0,c.width,c.height);
  g.globalCompositeOperation='source-over';if(p>0){g.globalAlpha=p;g.fillStyle='#000';g.fillRect(0,0,c.width,c.height);g.globalAlpha=1}
  requestAnimationFrame(image)}catch(e){parti=true;postMessage({err:1})}}
onmessage=async e=>{const m=e.data;try{
  if(m.init){c=m.canvas;c.width=m.taille[0];c.height=m.taille[1];g=c.getContext('2d');
    const b=atob(m.carte),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);carte=await createImageBitmap(new Blob([u],{type:'image/webp'}));
    SIGNATURE.prepare();await Promise.resolve();let n=0;while(!SIGNATURE.prepare()&&n++<50)await new Promise(r=>setTimeout(r,10));
    if(!SIGNATURE.pret())return postMessage({err:1});
    g.fillStyle='#000';g.fillRect(0,0,c.width,c.height);postMessage({pret:1,bruit:SIGNATURE.T.bruit})}
  else if(m.taille){c.width=m.taille[0];c.height=m.taille[1]}
  else if(m.go)requestAnimationFrame(image);
  else if(m.passe){if(passe==null)passe=performance.now()}
  else if(m.hub)hub=true}catch(x){postMessage({err:1})}};
