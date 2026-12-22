/* ================= C4 · P2 · la prise : mêmes figures, mêmes poses, mêmes instants ================= */
init=function(){P2D.init();G4.init();P1D.pieces();initSent();SILD=paintSil(mkc(SIL.w,SIL.h),{H:PO.rest.H,A:PO.rest.A,helm:0,split:0,fx:0,chunkU:null},'#061430');SILF=paintSil(mkc(SIL.w,SIL.h),{H:PO.rest.H,A:PO.rest.A,helm:0,split:0,fx:0,chunkU:null},'#86cfe0');LIVE=mkc(SIL.w,SIL.h);
  RFI=mkc(RF.w*2,RF.h*2);RFS=mkc(RF.w*2,RF.h*2);RFG=mkc(RF.w*2,RF.h*2);LAND=ROSE.sh.map(f=>({f,p:shardAt(f,99,GRAV)})).filter(L=>L.p.land).sort((a,b)=>a.p.x-b.p.x);cibles()};
