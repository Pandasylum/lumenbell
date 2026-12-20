  /* ===== Habit proposé du Veilleur (planche) : mêmes pièces, même rig, mêmes poses. Seuls changent des tracés du corps (B9), des teintes
     (PAL.n) et quelques ornements de laiton. Bascule : window.__skin (0 actuel, 1 proposé). ===== */
  const B9_0=Object.assign({},B9),PN0=Object.assign({},PAL.n);
  const SKIN={
    B:{
      mant:'M-18 -91C-4 -100 15 -99 24 -87C24 -80 20 -75 14 -77Q8 -66 2 -68Q-6 -64 -16 -72C-24 -76 -24 -86 -18 -91Z',
      mantLit:'M-18 -91C-4 -100 15 -99 24 -87Q4 -94 -19 -84Z',hem:'M-16 -72.5Q-6 -65 2 -68.5Q8 -66.5 14 -77.5',
      tab:'M0 -89Q8 -86 15 -89C17 -64 20 -40 28 -9L20 -15L12 -5C11 -34 7 -62 0 -89Z',tabSh:'M0 -89Q2.5 -88 5 -88C8 -62 10 -34 12 -5C11 -34 7 -62 0 -89Z',
      fold:'M7 -85C11 -60 13 -36 18 -15',
      buckle:'M6.5 -51L11 -55L15.5 -51.5L11 -44Z'},
    P:{c0:'#283170',c1:'#0f1234',robe:'#1e2552',mant:'#28306a',hem:'rgba(226,190,120,.85)',buckle:'#e6bd6a',
       t0:'#f8ecd2',t1:'#b79d88',emb:'#7a4f2a',cuff:'#5a3a22',trim:'#343b78'}};
  let skinOn=-1;
  const skinSync=()=>{const s=window.__skin?1:0;if(s===skinOn)return;skinOn=s;Object.assign(B9,B9_0,s?SKIN.B:null);Object.assign(PAL.n,PN0,s?SKIN.P:null);
    Object.assign(PAL.f,PAL.n,{arm:PAL.n.far,armLit:'rgba(116,132,208,.3)'})};
  const BRASS='rgba(226,190,120,';
  function skinTab(c,P){if(P!==PAL.n&&P!==PAL.f)return;tr(c,'M2.6 -86C9 -62 12.6 -36 14 -9',BRASS+'.7)',.8);tr(c,'M13.6 -87C16 -64 19 -40 26 -12',BRASS+'.7)',.8);
    tr(c,'M13.2 -17L20 -24L26.6 -19',BRASS+'.55)',.8);tr(c,'M-16 -11Q-3 -8 9 -12',BRASS+'.4)',.9)}
  function skinMant(c,P){if(P!==PAL.n&&P!==PAL.f)return;pc(c,'M12 -84.5L15 -88L18 -84.5L15 -80Z',P.buckle);c.fillStyle='#fff3c8';c.fillRect(14.3,-85.4,1.4,1.4)}
  function skinHood(c,P){}
