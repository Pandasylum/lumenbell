const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage();
await p.addScriptTag({content:fs.readFileSync('lettres-taillees.js','utf8')});
const u=f=>'data:image/png;base64,'+fs.readFileSync('final/'+f+'.png').toString('base64');
const R=await p.evaluate(async({enc,clair})=>{const E='#1d1b26',P='#eee3cd',im=s=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.src=s}),A=await im(enc),B=await im(clair),out={};
const f=(n,w,h,fond,g)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingQuality='high';if(fond){x.fillStyle=fond;x.fillRect(0,0,w,h)}g(x);out[n]=c.toDataURL()};
const T='Pandasylum',nom=(x,X,Y,s,c)=>TAILLE.mot(x,T,X,Y,s,{ombre:false,plat:c});
const L=TAILLE.large(T,300);
const hor=(img,c)=>x=>{x.drawImage(img,40,40,720,720);nom(x,850,500,300,c)},ver=(img,c)=>x=>{x.drawImage(img,300,60,1000,1000);const s=1400/L*300;nom(x,100,1330,s,c)};
const W=Math.ceil(850+L+70);
f('nom-ligne-encre-transparent',W,800,0,hor(A,E));f('nom-ligne-clair-transparent',W,800,0,hor(B,P));f('nom-ligne-papier',W,800,P,hor(A,E));f('nom-ligne-sombre',W,800,E,hor(B,P));
f('nom-dessous-encre-transparent',1600,1440,0,ver(A,E));f('nom-dessous-clair-transparent',1600,1440,0,ver(B,P));f('nom-dessous-papier',1600,1440,P,ver(A,E));f('nom-dessous-sombre',1600,1440,E,ver(B,P));
f('nom-seul-encre-transparent',Math.ceil(L)+60,300,0,x=>nom(x,30,235,300,E));f('nom-seul-clair-transparent',Math.ceil(L)+60,300,0,x=>nom(x,30,235,300,P));return out},{enc:u('encre-seule-transparent'),clair:u('clair-pour-fond-sombre')});
for(const k in R)fs.writeFileSync('final/'+k+'.png',Buffer.from(R[k].split(',')[1],'base64'));await b.close()})()
