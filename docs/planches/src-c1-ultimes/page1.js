/* la page : ULT[k] = la partition proposée ; AUJ[k] = le jeu d'aujourd'hui, joué par un joueur parfait. La barre vit dans planche.html, elle demande un instant par message */
/* un dernier assaut rejoué tel quel : init le lance, coups note l'instant de chaque appui */
const AUJ={mem:{},init:{p2(){SP.p2();Q.bhp=1;Q.enraged=true;Q.rage2=true;Q.chain=['claws','wings','rocks'];Q.chainMiss=false;qRage(Q_T.cri,'chain')},p3(){SP.p3();R.healed=true;R.wdAt=-9;R.cycle=2;R.u5=R.u55=true;R.u1=true;R.bhp=1;R.rage=EJ.n===2?3:1;R.deg=2;rUlt(1)}},
 diff(){DIFF=LB.diff.use(DIFFS[['easy','normal','hard'][EJ.n]])},
 info(k){const id=k+EJ.n;if(this.mem[id])return this.mem[id];this.diff();SP.oublie();const I={G:[],len:0};this.joue(k,30,I);SP.oublie();return this.mem[id]=I},
 joue(k,v,I){this.diff();let t=0,fini=0;SP.rejoue('auj'+k+EJ.n,v,this.init[k],{g:k==='p3'?[7,11,7][EJ.n]:7,pas:1/60,sansImage:!!I,garde:()=>{const S=R||Q;SP.pare();if(!I)return;t+=1/60;if(fini)return;const a=S.atk;if(a)a.hits.forEach(h=>{if(h.done&&!h.vu){h.vu=1;I.G.push([t-.12,t+.22,'Taper',1,'bloquer'])}});if(S.cn||S.mode!=='play'||S.boss.s==='cn'){fini=1;I.len=t+1.2}}});if(I&&!I.len)I.len=t}};
{const cnv=document.createElement('canvas');cnv.width=W*dpr;cnv.height=H*dpr;const x1=cnv.getContext('2d');let cur='',vu=0;
const cle=(d,m)=>[m.k,d,m.r||0].join(),PART={},part=(k,n,r)=>{const id=[k,n,r].join();EJ.n=n;EJ.rate=r;return PART[id]||(PART[id]=ULT[k].part(n,r))};
const info=(k,n,r,on)=>{EJ.n=n;if(!on){const I=AUJ.info(k);cur='';return{len:I.len,ge:I.G,rates:[]}}const m=part(k,n,r);return{len:m.len,ge:gestesU(m,m.rate?null:m.scene),rates:ratesU(ULT[k].part(n,0)).map(q=>q.lab)}};
const dess=(k,n,r,v,on)=>{const o=ctx,id=[k,n,r,on].join();ctx=x1;const h=window.__t;try{if(cur!==id){cur=id;SP.oublie();vu=0;if(on){EJ.n=n;AUJ.diff();ULT[k].pret()}}EJ.n=n;x1.setTransform(dpr,0,0,dpr,0,0);x1.globalAlpha=1;if(on)ULT[k].dessine(x1,v+1e-6,part(k,n,r));else AUJ.joue(k,v+1e-6)}finally{ctx=o;if(window.__t===h)window.__t+=Math.max(0,v-vu)*1000;vu=v}};
window.CFI={info,dess,toile:()=>cnv};
if(parent!==window){cnv.style.cssText='position:fixed;inset:0;width:100%;height:100%;object-fit:contain;background:#121318;z-index:2147483647;display:block';document.body.appendChild(cnv);
window.addEventListener('message',e=>{const d=e.data;if(!d||!d.cfp)return;const rep=o=>parent.postMessage({cfi:1,...o},'*');try{if(d.cfp==='info')rep({info:info(d.k,d.n,d.r,d.on),id:d.id});else{dess(d.k,d.n,d.r,d.v,d.on);/* l'image part aussi en pixels : planche.html la pose dans sa toile */createImageBitmap(cnv).then(b=>parent.postMessage({cfi:1,ok:1,img:b},'*',[b]))}}catch(x){rep({err:String(x&&x.stack||x)})}});parent.postMessage({cfi:1,pret:1},'*')}}
/*@essai*/
