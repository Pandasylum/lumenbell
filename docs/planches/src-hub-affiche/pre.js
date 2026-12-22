/* état de la planche, partagé avec la page du hub */
window.PLN={apres:!/[?&]avant/.test(location.search)&&!window.__avant,fini:window.__fini!=null?window.__fini:+((/[?&]fini=(\d)/.exec(location.search)||[0,1])[1]),lit:[],set(v){PLN.apres=!!v;PLN.maj&&PLN.maj()},entre(){}};
for(let i=1;i<=PLN.fini;i++)PLN.lit.push(i);
