// les dix lettres du nom, sorties du fichier des lettres taillées en un seul tracé (corps 1, ligne de base 0)
const fs=require('fs');const P=[];let cur;const S=[];let a=0,b=0,k=1,l=0;const st=[];
globalThis.window=undefined;require('vm').runInThisContext(fs.readFileSync('lettres-taillees.js','utf8'));
const c={save(){st.push([a,b,k])},restore(){[a,b,k]=st.pop()},translate(x,y){a+=x*k;b+=y*k},scale(s){k*=s},beginPath(){cur=[]},closePath(){},moveTo(x,y){S.push(l=[x*k+a,y*k+b])},lineTo(x,y){l.push(x*k+a,y*k+b)},fill(){}};
const w=TAILLE.mot(c,'Pandasylum',0,0,1000,{plat:'#fff'});
fs.writeFileSync('nom.json',JSON.stringify({l:Math.round(w),p:S.map(q=>q.map(Math.round))}));console.log(w,S.length,fs.statSync('nom.json').size)
