// 사진 속 소파 찾기 (브라우저 안에서만 계산해요. 사진은 어디로도 보내지 않아요)
// 1) 물체 찾기 모델(EfficientDet)로 소파/침대 자리를 네모로 찾고
// 2) 영역 나누기 모델(DeepLab)로 소파 모양을 칠해서 등받이 윗선과 팔걸이 사이 폭을 잡아요.
// 결과는 사진 크기에 대한 비율(0~1)이에요.
//   { x0, x1: 쿠션을 놓을 수 있는 등받이 왼쪽/오른쪽 끝
//     top: 등받이 윗선, bottom: 소파 아래 끝, kind: 'couch' | 'bed' }
// 못 찾으면 null.
(function(){
 const LIB='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.4.0';
 const BASE=(document.currentScript&&document.currentScript.src||location.href).replace(/[^/]*$/,'');
 let ready=null;
 function init(){
  if(ready)return ready;
  ready=(async()=>{
   const lib=window.SOFA_LIB||LIB;
   const V=await import(lib+'/vision_bundle.mjs');
   const fs=await V.FilesetResolver.forVisionTasks(lib+'/wasm');
   const [det,seg]=await Promise.all([
    V.ObjectDetector.createFromOptions(fs,{baseOptions:{modelAssetPath:BASE+'models/efficientdet_lite0.tflite'},scoreThreshold:.25,maxResults:12,runningMode:'IMAGE'}),
    V.ImageSegmenter.createFromOptions(fs,{baseOptions:{modelAssetPath:BASE+'models/deeplab_v3.tflite'},outputCategoryMask:true,outputConfidenceMasks:false,runningMode:'IMAGE'})
   ]);
   return {det,seg};
  })();
  ready.catch(()=>{ready=null});
  return ready;
 }
 const pct=(a,p)=>{const s=a.slice().sort((x,y)=>x-y);return s[Math.min(s.length-1,Math.max(0,Math.round((s.length-1)*p)))]};

 async function findSofa(img){
  const {det,seg}=await init();
  // 작게 줄여서 계산해요 (휴대폰에서도 빠르게)
  const iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height,sc=Math.min(1,640/Math.max(iw,ih));
  const w=Math.round(iw*sc),h=Math.round(ih*sc),c=document.createElement('canvas');c.width=w;c.height=h;
  c.getContext('2d').drawImage(img,0,0,w,h);

  const ds=det.detect(c).detections.map(d=>({n:d.categories[0].categoryName,s:d.categories[0].score,b:d.boundingBox}));
  const area=d=>d.b.width*d.b.height/(w*h);
  // 소파 > 침대 > 큰 의자 순서로, 크고 확실한 것
  const pick=k=>ds.filter(d=>d.n===k&&area(d)>.04).sort((a,b)=>b.s*Math.sqrt(area(b))-a.s*Math.sqrt(area(a)))[0];
  const best=pick('couch')||pick('bed')||ds.filter(d=>d.n==='chair'&&area(d)>.12&&d.s>.4)[0];

  const r=seg.segment(c),m=r.categoryMask,mw=m.width,mh=m.height,M=m.getAsUint8Array().slice();m.close();
  const isF=v=>v===9||v===18; // 9: 의자, 18: 소파 (둘 다 소파에 칠해지는 일이 많아요)

  let bx,by,bW,bH,kind;
  if(best){bx=best.b.originX/w;by=best.b.originY/h;bW=best.b.width/w;bH=best.b.height/h;kind=best.n==='bed'?'bed':'couch'}
  else{ // 네모를 못 찾으면 칠해진 소파 영역으로
   let x0=1e9,x1=-1,y0=1e9,y1=-1,n=0;
   for(let y=0;y<mh;y++)for(let x=0;x<mw;x++)if(M[y*mw+x]===18){n++;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
   if(n<mw*mh*.06)return null;
   bx=x0/mw;by=y0/mh;bW=(x1-x0)/mw;bH=(y1-y0)/mh;kind='couch';
  }

  // 네모 안에서 열마다 소파가 시작되는 높이(윗선)를 찾아요
  const X0=Math.max(0,Math.floor(bx*mw)),X1=Math.min(mw-1,Math.ceil((bx+bW)*mw)),
        Y0=Math.max(0,Math.floor((by-bH*.08)*mh)),Y1=Math.min(mh-1,Math.ceil((by+bH)*mh));
  const run=Math.max(3,Math.round(mh*.01)),tops=[];let cover=0;
  for(let x=X0;x<=X1;x++){
   let t=-1,k=0;
   for(let y=Y0;y<=Y1;y++){if(isF(M[y*mw+x])){if(++k>=run){t=y-run+1;break}}else k=0}
   tops.push(t<0?null:t/mh);if(t>=0)cover++;
  }
  let top=by,x0=bx+bW*.12,x1=bx+bW*.88;
  if(kind==='couch'&&cover>(X1-X0+1)*.5){
   const mid=tops.slice(Math.round(tops.length*.2),Math.round(tops.length*.8)).filter(v=>v!=null);
   if(mid.length){
    top=pct(mid,.35);
    // 등받이: 윗선이 등받이 높이와 비슷한 열들 (팔걸이는 더 낮아서 빠져요)
    const tol=bH*.14,ok=tops.map(v=>v!=null&&v<=top+tol);
    // 가운데에서 양옆으로 이어진 구간
    let ci=Math.round(tops.length/2);
    if(!ok[ci]){let d=1;while(d<tops.length/2&&!ok[ci+d]&&!ok[ci-d])d++;ci=ok[ci+d]?ci+d:ci-d}
    let a=ci,b=ci;while(a>0&&(ok[a-1]||ok[a-2]))a--;while(b<tops.length-1&&(ok[b+1]||ok[b+2]))b++;
    if((b-a)/tops.length>.3){x0=(X0+a)/mw;x1=(X0+b)/mw}
    // 등받이 위로 너무 올라간 값(벽 장식 등) 방지
    top=Math.max(top,by-bH*.05);
   }
  }
  return {x0,x1,top,bottom:by+bH,kind,score:best?best.s:null,box:{x:bx,y:by,w:bW,h:bH}};
 }
 window.findSofa=findSofa;
 window.preloadSofa=()=>init().then(()=>true,()=>false);
})();
