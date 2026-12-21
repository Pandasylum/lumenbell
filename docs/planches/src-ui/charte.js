/* Charte des boutons et des textes, version 2 (planche) : l'estampe d'avant, affinée. Les formes découpées, les aplats et le liseré du jeu restent (LB.FRAME_CSS) ;
   on y pose une matière au pinceau (une seule petite image, neutre, pour tous les chapitres), une ombre de papier, un appui net et des tailles lisibles.
   Rien ne se redessine pendant le jeu. UK.CSS = la feuille ; UK.set(on) = après / avant. */
window.UK=(()=>{
const S=Math.min(3,Math.max(2,window.devicePixelRatio||1)),
 rn=s=>()=>(s=(s*16807)%2147483647)/2147483647,
 mk=(w,h)=>{const e=document.createElement('canvas');e.width=Math.ceil(w);e.height=Math.ceil(h);return e},
 hx=h=>{h=h.replace('#','');const n=parseInt(h,16);return[n>>16&255,n>>8&255,n&255]},
 mix=(a,b,k)=>{const A=hx(a),B=hx(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('')},
 al=(h,a)=>'rgba('+hx(h).join(',')+','+a+')';
/* seulement pour ce qui se dessine (titres) et pour le tableau : dans le jeu, les couleurs restent celles du :root de chaque page */
const PAL={
 0:{acc:'#ffe066',lis:'#c9d4f0',matter:'#2a3150',night:'#090c16',ink:'#0e1120',fg:'#f3ede0',vie:'#6fd3ff'},
 1:{acc:'#ff7a2b',lis:'#f3b072',matter:'#3a2742',night:'#0d0b16',ink:'#23120a',fg:'#f7ebdc',vie:'#6fd3ff'},
 2:{acc:'#4fe0cc',lis:'#a6e3cc',matter:'#1d3539',night:'#061116',ink:'#06201c',fg:'#eef3ea',vie:'#6fd3ff'},
 3:{acc:'#a3c765',lis:'#d2e3b2',matter:'#22362f',night:'#07100e',ink:'#0c1a12',fg:'#f1f1e3',vie:'#d9b36a'},
 4:{acc:'#9fd2f0',lis:'#cfe6f5',matter:'#20344a',night:'#07101a',ink:'#0c1a28',fg:'#eef4f8',vie:'#6fd3ff'}};
/* coups de pinceau, raccord sur les quatre bords : clair en haut des plaques, sombre entre les poils */
function pinceau(w,h,L,seed){const e=mk(w*2,h*2),c=e.getContext('2d'),r=rn(seed);c.scale(2,2);c.lineCap='round';
 for(const [n,col,lw,len] of L){c.strokeStyle=col;for(let i=0;i<n;i++){const x=r()*w,y=r()*h,l=len*(.45+r()),b=(r()-.5)*2.6,d=(r()-.5)*2;c.globalAlpha=.3+r()*.7;c.lineWidth=lw*(.35+r());
  for(const X of[x-w,x,x+w])for(const Y of[y-h,y,y+h]){if(X+l<0||X>w||Y<-9||Y>h+9)continue;c.beginPath();c.moveTo(X,Y);c.quadraticCurveTo(X+l/2,Y+b,X+l,Y+d);c.stroke()}}}return e}
const brosse=(c,b,n,col,seed,len,w)=>{const r=rn(seed);c.save();c.lineCap='round';c.strokeStyle=col;for(let i=0;i<n;i++){const x=b[0]+r()*b[2],y=b[1]+r()*b[3],l=len*(.4+r());c.globalAlpha=.3+r()*.7;c.lineWidth=w*(.4+r());c.beginPath();c.moveTo(x-l/2,y);c.quadraticCurveTo(x,y+(r()-.5)*3,x+l/2,y-l*.06);c.stroke()}c.restore()};
/* filet et cloche du titre : le dessin du jeu (LB.TITLE_ART), en aplat ; la cloche est à part parce qu'elle balance */
const aplat=(c,p,col,P)=>{c.save();c.translate(0,1);c.fillStyle=al(P.night,.7);c.fill(p);c.restore();c.fillStyle=col;c.fill(p)};
function filet(P){const c0=mk(200*4,30*4),c=c0.getContext('2d');c.scale(4,4);c.translate(0,2);aplat(c,new Path2D(LB.TITLE_ART.paths[0]),P.lis,P);return c0}
function cloche(P){const c0=mk(26*6,30*6),c=c0.getContext('2d'),D=LB.TITLE_ART.dot;c.scale(6,6);c.translate(-87,1);const p=new Path2D(LB.TITLE_ART.paths[1]);p.arc(D[0],D[1],D[2],0,6.2832);aplat(c,p,P.lis,P);c.save();c.clip(p);c.fillStyle='rgba(255,255,255,.28)';c.fill(new Path2D('M99 2q-1 9-5 19h3.4q2.6-10 2.8-19Z'));c.restore();return c0}
/* lettres : aplats de couleur, à peine brossés, posés sur une ombre de papier. parts = [[texte, couleur], …] ; renvoie {e, w, h, base, pad, W, adv} (px logiques) */
function lettre(parts,size,P,o){o=o||{};const K=o.k||S,ls=o.ls==null?size*.04:o.ls,F='800 '+size+'px "Alegreya SC",Georgia,serif',m=mk(4,4).getContext('2d');m.font=F;m.letterSpacing=ls+'px';
 const ws=parts.map(q=>m.measureText(q[0]).width),W=ws.reduce((a,b)=>a+b,0),pad=Math.ceil(size*.22+4),asc=size*.86,desc=size*.3,w=W+2*pad,h=asc+desc+2*pad,ep=Math.max(1.4,size*.045);
 const init=q=>{q.setTransform(K,0,0,K,0,0);q.font=F;q.letterSpacing=ls+'px';q.lineJoin='round'},cv=mk(w*K,h*K),c=cv.getContext('2d');init(c);
 const each=(q,f,dy)=>{let x=pad;parts.forEach((t,i)=>{f(q,t[0],x,pad+asc+(dy||0),t[1]);x+=ws[i]})};
 if(!o.lit){c.save();c.shadowColor=al(P.night,.75);c.shadowBlur=size*.16*K;c.fillStyle=al(P.night,.9);each(c,(q,t,x,y)=>q.fillText(t,x,y),ep);c.restore();c.fillStyle=mix(P.night,P.matter,.2);each(c,(q,t,x,y)=>q.fillText(t,x,y),ep)}
 const fc=mk(w*K,h*K),f=fc.getContext('2d');init(f);each(f,(q,t,x,y,col)=>{q.fillStyle=o.lit?mix(col,'#ffffff',.5):col;q.fillText(t,x,y)});f.globalCompositeOperation='source-atop';const y0=pad+asc,xh=size*.64,n=Math.round(W/size*9);
 if(!o.lit){brosse(f,[pad,y0-xh,W,xh*.5],n,'rgba(255,255,255,.12)',5,size*.75,size*.05);brosse(f,[pad,y0-xh*.42,W,xh*.48],n,al(P.matter,.15),17,size*.75,size*.055)}
 c.setTransform(1,0,0,1,0,0);c.drawImage(fc,0,0);fc.width=0;
 const adv=[];{let X=pad;parts.forEach((t,i)=>{let s='';for(const ch of t[0]){const a=m.measureText(s).width;s+=ch;adv.push([X+a,m.measureText(s).width-a])}X+=ws[i]})}
 return{e:cv,w,h,base:pad+asc,pad,W,adv}}
let poids=0;const url=e=>{poids+=e.width*e.height*4;return'url('+e.toDataURL('image/png')+')'};
const V={},images=n=>{if(!V.t){const t0=performance.now();V.t={'--uk-tx':url(pinceau(260,84,[[26,'rgba(255,255,255,.042)',9,120],[24,'rgba(0,0,0,.075)',10,130],[12,'rgba(255,255,255,.05)',1.1,60]],11)),
  '--uk-tp':url(pinceau(420,260,[[46,'rgba(255,255,255,.022)',20,230],[46,'rgba(0,0,0,.05)',22,250],[16,'rgba(255,255,255,.028)',1.2,110]],31)),
  '--uk-tl':url(pinceau(260,84,[[24,'rgba(255,255,255,.17)',9,120],[18,'rgba(90,30,0,.05)',9,130],[10,'rgba(255,255,255,.2)',1.1,70]],23))};V.ms=Math.round(performance.now()-t0)}
 if(!V[n]){const P=PAL[n];V[n]=Object.assign({ms:V.ms},V.t,{'--uk-fi':url(filet(P)),'--uk-cl':url(cloche(P)),'--uk-n':P.night,'--uk-lis':P.lis})}return V[n]};
const scope=(el,n)=>{const v=images(n);for(const k in v)if(k[0]==='-')el.style.setProperty(k,v[k])};
return{PAL,S,mix,al,rn,mk,lettre,images,scope,get octets(){return poids},on:false,filetC:filet,clocheC:cloche}})();
