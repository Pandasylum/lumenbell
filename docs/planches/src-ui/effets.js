/* Textes dessinés : titre des menus et du hub, titre d'intro, annonce de phase, carton « à suivre », frise d'aide, légendes. */
(()=>{const S=UK.S,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,ez=v=>{v=cl(v);return v*v*(3-2*v)},num=c=>{for(const n in LB.CH_COL)if(LB.CH_COL[n]===c)return +n;return UK.n};
const pal=n=>UK.PAL[n]||UK.PAL[UK.n];
/* carton « à suivre » : la légende et « Passer » prennent les couleurs du chapitre annoncé */
let teinte=0;const teinteCine=n=>{const e=document.getElementById('cine');if(!e||teinte===n)return;teinte=n;UK.scope(e,n);if(!e.__uk){e.__uk=1;new MutationObserver(()=>{if(e.hidden)teinteCine(UK.n)}).observe(e,{attributes:true,attributeFilter:['hidden']})}};
/* titre HTML (menu, hub) : canvas cuits posés sur le mot, à sa place exacte */
UK.titre=(h,col,P,o)=>{o=o||{};h.querySelectorAll('.ukt').forEach(e=>e.remove());const cs=getComputedStyle(h),fs=parseFloat(cs.fontSize);if(!(fs>0)||!h.offsetWidth)return;
 const ls=parseFloat(cs.letterSpacing)||0,L=UK.lettre([['Lumen',col],['Bell',UK.PAL_BELL]],fs,P,{ls}),B=UK.lettre([['Lumen',col],['Bell',UK.PAL_BELL]],fs,P,{ls,lit:1});
 const r=document.createRange();r.selectNodeContents(h.firstElementChild);const a=r.getBoundingClientRect(),q=h.getBoundingClientRect(),z=q.width/h.offsetWidth||1,x=(a.left-q.left)/z,y=(a.top-q.top)/z,hh=a.height/z;
 for(const [T,c] of[[L,''],[B,' lum']]){T.e.className='ukt'+c;T.e.style.cssText='left:'+(x-T.pad)+'px;top:'+(y+hh*.5+fs*.31-T.base+(o.dy||0))+'px;width:'+T.w+'px;height:'+T.h+'px';T.e.setAttribute('aria-hidden','true');h.appendChild(T.e)}
 const W=fs*(o.fw||5.4),k=W/200,cx=x+(L.W-ls)/2,fy=y+hh*.5+fs*(o.fy||.5);
 if(o.nu)return;const f=document.createElement('i'),c=document.createElement('i');f.className='ukt fil';f.style.cssText='left:'+(cx-W/2)+'px;top:'+fy+'px;width:'+W+'px;height:'+30*k+'px';const bk=k*(o.ck||1.05);c.className='ukt clo';c.style.cssText='left:'+(cx-13*bk)+'px;top:'+(fy+2*k)+'px;width:'+26*bk+'px;height:'+30*bk+'px';h.append(f,c)};
UK.PAL_BELL='#f1e8dc';
/* lettres dessinées dans une cinématique : elles s'allument l'une après l'autre, de la lanterne vers la fin du mot */
const C={};const cuit=(k,f)=>C[k]||(C[k]=f());
function mots(c,key,parts,size,P,cx,base,t,o){o=o||{};if(t<=0)return;const L=cuit(key,()=>({a:UK.lettre(parts,size,P,{k:2}),b:UK.lettre(parts,size,P,{k:2,lit:1})})),A=L.a,n=A.adv.length,x0=cx-A.W/2-A.pad+(o.ls||0),pas=o.pas||.07,K=2;c.save();const g=c.globalAlpha;
 const fini=t>n*pas+1.5;if(fini)c.drawImage(A.e,x0,base-A.base,A.w,A.h);
 else for(let i=0;i<n;i++){const u=t-i*pas;if(u<=0)break;const l=i?A.adv[i][0]:0,r=i===n-1?A.w:A.adv[i+1][0],sx=Math.round(l*K),sw=Math.round(r*K)-sx,e=ez(u/.45),dy=(1-e)*size*.12;
  c.globalAlpha=g*e;c.drawImage(A.e,sx,0,sw,A.e.height,x0+sx/K,base-A.base+dy,sw/K,A.h);const f=ez(u/.2)*(1-ez((u-.3)/1.1));if(f>.01){c.globalAlpha=g*f;c.drawImage(L.b.e,sx,0,sw,A.e.height,x0+sx/K,base-A.base+dy,sw/K,A.h)}}
 c.restore();return A}
/* filet qui s'ouvre depuis la cloche ; la cloche balance puis se pose */
function orn(c,key,P,cx,y,W,t){if(t<=0)return;const f=cuit('f'+key,()=>UK.filetC(P)),b=cuit('c'+key,()=>UK.clocheC(P)),k=W/200,u=ez(t/.8),ck=W>420?.86:1,sw=t<3.2?Math.sin(t*7)*.26*Math.pow(1-t/3.2,2):0;c.save();c.globalAlpha*=cl(t/.3);
 c.save();c.beginPath();c.rect(cx-W/2*u,y-2,W*u,30*k);c.clip();c.drawImage(f,cx-W/2,y,W,30*k);c.restore();const q=k*ck;c.translate(cx,y+2*k);c.rotate(sw);c.drawImage(b,-13*q,0,26*q,30*q);c.restore()}
const ligne=(c,txt,x,y,size,col,P,a)=>{if(a<=0)return;const L=typeof txt==='string'?[[txt,col]]:txt;c.save();c.globalAlpha*=cl(a);c.font='700 '+size+'px "Alegreya SC",Georgia,serif';c.letterSpacing=size*.08+'px';c.textAlign='left';c.lineJoin='round';const w=L.map(q=>c.measureText(q[0]).width);let X=x-(w.reduce((a,b)=>a+b,0)-size*.08)/2;const X0=X;
 c.shadowColor=P.night;c.shadowBlur=8;c.strokeStyle=UK.al(P.night,.5);c.lineWidth=size*.14;L.forEach((q,i)=>{c.strokeText(q[0],X,y+1);X+=w[i]});c.shadowBlur=0;X=X0;L.forEach((q,i)=>{c.fillStyle=q[1];c.fillText(q[0],X,y);X+=w[i]});c.restore()};
const v={title:LB.title,next:LB.nextCard,cue:LB.cue.track};
LB.title=(c,t,t0,o)=>{if(!UK.on)return v.title(c,t,t0,o);const u=t-t0;if(u<=0)return;const n=num(o.col),P=pal(n);mots(c,'T'+n,[['Lumen',o.col],['Bell',UK.PAL_BELL]],96,P,480,122,u);orn(c,n,P,480,144,470,u-.55);ligne(c,o.sub,480,238,28,UK.PAL_BELL,P,(u-1.1)/.7)};
LB.nextCard=(c,s,o)=>{if(!UK.on)return v.next(c,s,o);teinteCine(o.n);if(o.decor)o.decor(c);const u=s-LB.NEXT_T.delay,P=pal(o.n),T=LB.NEXT_T;if(u<=0)return;
 ligne(c,[['Lumen',o.col],['Bell'+LB._(T.tail[0],T.tail[1]).slice(4)+T.roman[o.n],UK.PAL_BELL]],480,112,26,0,P,u/.6);mots(c,'N'+o.n,[[o.name,o.col]],78,P,480,190,u-.35)};
UK.phase=(c,u,eye,name,n)=>{const P=pal(n);ligne(c,eye,480,540*.42-76,24,P.lis,P,u/.5);let s=80;const m=c;m.save();m.font='800 80px "Alegreya SC",Georgia,serif';const w=m.measureText(name).width*1.08;m.restore();if(w>820)s=Math.floor(80*820/w);mots(c,'P'+name,[[name,P.lis]],s,P,480,540*.42,u-.15,{pas:.045});orn(c,'p'+n,P,480,540*.42+20,380,u-.6)};
/* frise d'aide : le dessin du jeu, agrandi (il était trop petit sur téléphone) */
LB.cue.track=(c,cx,y,marks,act,held)=>{if(!UK.on)return v.cue(c,cx,y,marks,act,held);const Z=innerHeight<=520?1.45:1.15,h=LB.CUE_T.h;c.save();c.translate(cx,y+h);c.scale(Z,Z);c.translate(-cx,-y-h);v.cue(c,cx,y,marks,act,held);c.restore()};
/* légendes : un mot = une pièce, allumée à son tour */
UK.legende=()=>{const p=document.getElementById('cineCap');if(!p||p.__uk)return;p.__uk=1;const f=()=>{if(!UK.on)return;const t=p.textContent;if(!t||p.querySelector('i'))return;o.disconnect();p.innerHTML='';t.split(/([ \n]+)/).forEach((w,i)=>{if(!w.trim()){p.append(w);return}const e=document.createElement('i');e.textContent=w;e.style.setProperty('--i',i/2);p.append(e)});o.observe(p,{childList:true,characterData:true,subtree:true})},o=new MutationObserver(f);o.observe(p,{childList:true,characterData:true,subtree:true});p.__f=f};
/* branchement */
UK.monte=n=>{UK.n=n;const st=document.createElement('style');st.textContent=UK.CSS;document.head.appendChild(st);UK.scope(document.documentElement,n);
 const w=document.getElementById('ward');if(w){const e=document.createElement('i');e.className='ukla';w.insertBefore(e,w.firstChild)}
 const tit=()=>{if(!UK.on)return;const h=document.querySelector('#menu .tt');if(h)UK.titre(h,LB.CH_COL[n],UK.PAL[n]);const b=document.getElementById('brand');if(b&&n===0)UK.titre(b,UK.PAL[0].acc,UK.PAL[0],{nu:1})};
 UK.set=v=>{UK.on=!!v;document.documentElement.classList.toggle('uk',UK.on);if(document.getElementById('ukTab'))setTimeout(()=>UK.tableau(1),0);if(UK.on){UK.legende();const p=document.getElementById('cineCap');p&&p.__f&&p.__f();tit()}if(LB.fit)LB.fit();dispatchEvent(new Event('resize'))};
 let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(tit,60)});const m=document.getElementById('menu');if(m)new MutationObserver(()=>setTimeout(tit,0)).observe(m,{attributes:true,attributeFilter:['hidden']});
 document.fonts.ready.then(()=>Promise.all(['800 40px "Alegreya SC"','700 20px "Alegreya SC"'].map(f=>document.fonts.load(f)))).then(tit)};
})();
