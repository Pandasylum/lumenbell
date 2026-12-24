/* Planche : le Semis et les Vesses de la souche, portés par le cerf. Le vrai jeu dessine ; un robot joue ; rien n'entre dans le jeu. */
(()=>{const st=document.createElement('style');st.textContent=`
#pl{position:fixed;inset:0;z-index:99999;background:#0c1420;color:#e9e3d3;font:16px/1.45 Georgia,serif;overflow:auto;padding:14px;box-sizing:border-box}
#pl .in{max-width:1000px;margin:0 auto}#pl h1{font-size:22px;margin:0 0 4px}#pl p{margin:4px 0 10px;color:#b9c2cc}
#pl canvas{width:100%;display:block;border-radius:6px;background:#000}
#pl .b{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}#pl button{font:inherit;font-size:15px;min-height:40px;padding:6px 14px;border:1px solid #42556b;border-radius:6px;background:#16222f;color:#e9e3d3;cursor:pointer}
#pl button[aria-pressed=true]{background:#c98a2b;color:#14100a;border-color:#c98a2b}
#pl .l{color:#8fa0b2;font-size:14px;align-self:center}
#bar{position:relative;height:74px;margin-top:8px;background:#142130;border-radius:6px;cursor:pointer;touch-action:none;overflow:hidden}
#bar i{position:absolute;top:0;bottom:0;width:1px;background:#24364a}#bar i b{white-space:nowrap;position:absolute;bottom:2px;left:4px;font:12px sans-serif;color:#7f91a4}
#bar .c{position:absolute;top:10px;height:26px;border-radius:4px;background:#e0a33a;color:#14100a;font:12px/26px sans-serif;text-align:center;white-space:nowrap;overflow:hidden;min-width:14px}
#bar .t{background:#7fc4d8}#bar .k{background:#f3e4b8}#bar u{position:absolute;top:0;bottom:0;width:2px;background:#fff}`;document.head.appendChild(st);
const d=document.createElement('div');d.id='pl';d.innerHTML=`<div class="in"><h1>Le cerf reprend deux sorts de la souche</h1><p id="txt"></p><canvas id="plc" width="1280" height="720"></canvas><div id="bar"></div><p class="l">Jaune : taper. Bleu : tenir, puis relâcher. Clair : la boule ou la vesse renvoyée touche le boss. Un appui sur la barre va à cet instant.</p>
<div class="b" id="b1"></div><div class="b" id="b2"></div><div class="b" id="b3"></div></div>`;document.body.appendChild(d);
const Q=x=>d.querySelector(x),cv=Q('#plc'),c=cv.getContext('2d'),E={s:'semis',q:'cerf',dk:'normal',j:'joue',on:true};
const T={semis:{cerf:"Semis : il ébroue sa ramure, des glands en tombent. Chaque pousse sort sous un coup de sabot. La ronce, il la tire de terre de toute l'encolure.",souche:"Semis de la souche, pour comparer : inchangé dans le jeu."},ves:{cerf:"Vesses : il se cabre et martèle la terre, elles poussent. Chacune crève sur un coup de sabot.",souche:"Vesses de la souche, pour comparer : inchangées dans le jeu."}};
const ID={semis:{cerf:'semisc',souche:'semis'},ves:{cerf:'vessesc',souche:'vesses'}},FIN=9;
let M,A,t0=0,bas=false,cur=null,F=new Set(),coups=[],der=0,ctr=null;
const debut=()=>{const s=A.sorts.find(x=>x[0]===ID[E.s][E.q]);if(bas)A.haut();bas=false;cur=null;F=new Set();M.part(s[0],s[1],E.dk);t0=A.t()};
const pas=()=>{const t=A.t();if(E.j==='joue'){const L=A.coups().filter(x=>!F.has(x.q)&&!x.fini);if(bas){if(t>=(cur.g==='tap'?cur.s+.05:cur.e-.02)){A.haut();bas=false;F.add(cur.q)}}else{const n=L.sort((a,b)=>a.s-b.s)[0];if(n&&t>=(n.g==='tap'?n.s-.08:n.s-.1)){A.bas();bas=true;cur=n}}}
 A.pas();if(S.cnt&&ctr==null)ctr=S.cnt.t0+S.cnt.hitAt-t0};
const img=()=>{A.dessine();const v=A.cv();c.drawImage(v,0,0,cv.width,cv.height);const k=(A.t()-t0)/FIN*100;Q('#bar u').style.left=k+'%'};
const barre=()=>{let h='';for(let i=0;i<FIN;i++)h+=`<i style="left:${i/FIN*100}%"><b>${i} s</b></i>`;for(const x of coups){const a=x.s-t0,b=x.e-t0;h+=x.g==='tap'?`<span class="c" style="left:calc(${a/FIN*100}% - 7px);width:14px"></span>`:`<span class="c t" style="left:${a/FIN*100}%;width:${(b-a)/FIN*100}%">${(b-a).toFixed(2).replace('.',',')} s</span>`}
 if(ctr!=null&&E.j==='joue')h+=`<span class="c k" style="left:calc(${ctr/FIN*100}% - 7px);width:14px"></span>`;Q('#bar').innerHTML=h+'<u></u>'};
/* un passage à blanc pour connaître les coups, puis le vrai départ */
const neuf=()=>{Q('#txt').textContent=T[E.s][E.q];ctr=null;debut();coups=A.coups();while(A.t()-t0<FIN)pas();const m=ctr;const L=coups.map(x=>({g:x.g,s:x.s-t0,e:x.e-t0}));debut();coups=L.map(x=>({g:x.g,s:x.s+t0,e:x.e+t0}));ctr=m;barre();img();
 d.querySelectorAll('button[data-k]').forEach(b=>b.setAttribute('aria-pressed',E[b.dataset.k]===b.dataset.v))};
const va=x=>{debut();while(A.t()-t0<x)pas();img()};
const rang=(el,k,L)=>L.forEach(([v,n])=>{const b=document.createElement('button');b.textContent=n;b.dataset.k=k;b.dataset.v=v;b.onclick=()=>{E[k]=v;neuf()};Q(el).appendChild(b)});
rang('#b1','s',[['semis','Semis'],['ves','Vesses']]);rang('#b1','q',[['cerf','Le cerf'],['souche','La souche']]);
rang('#b2','dk',[['easy','Facile'],['normal','Normal'],['hard','Difficile']]);rang('#b2','j',[['joue','Réussi'],['rate','Raté']]);
const pb=document.createElement('button');pb.textContent='Pause';pb.onclick=()=>{E.on=!E.on;pb.textContent=E.on?'Pause':'Lecture'};Q('#b3').appendChild(pb);
Q('#bar').onpointerdown=e=>{const r=Q('#bar').getBoundingClientRect();va(Math.max(0,Math.min(FIN-.05,(e.clientX-r.left)/r.width*FIN)));E.on=false;pb.textContent='Lecture'};
const vrai=performance.now.bind(performance);window.__pl={E,neuf,va,t:()=>A.t()-t0};
const go=()=>{if(!window.__M)return setTimeout(go,100);M=window.__M;A=M.A;setTimeout(()=>{const n0=vrai(),g0=A.t();performance.now=()=>n0+(A.t()-g0)*1000;neuf();let av=vrai(),acc=0;const tic=()=>{const n=vrai();acc=Math.min(.1,acc+(n-av)/1000);av=n;if(E.on){let z=0;while(acc>=1/60){pas();acc-=1/60;z=1}if(A.t()-t0>=FIN)debut();if(z)img()}else acc=0;setTimeout(tic,12)};tic()},1200)};go();
})();
