/* 우리 집에 대보기 · 사용 추적 (2026-12-26 추가)
   세는 것: 열어 봄, 써 봄(쿠션 옮기기·올리기·내 거실 사진), 저장, 보내기, 구매하기 누름.
   사진(내 거실 사진, 꾸민 사진)은 어디에도 보내지 않아요. 버튼을 누른 횟수와 상품 이름만 세요.
   - 쇼핑몰 안 옆 창으로 열렸고 쇼핑몰이 받아 줄 준비가 돼 있으면: 쇼핑몰 쪽 GA·메타 픽셀로 넘겨요 (광고 유입과 이어져요).
   - 그 밖에(새 창, 공유 링크): 이 페이지에서 바로 GA·메타 픽셀로 보내요.
   끄려면 index.html 의 <script src="track.js"></script> 한 줄만 지우면 돼요. */
(function(){
  'use strict';
  try{
    if(!/(^|\.)github\.io$|(^|\.)cushionstory\.com$/.test(location.hostname))return; // 내 컴퓨터에서 열어 볼 때는 세지 않아요

    var GA_ID='G-X301WTDWH9';          // 쿠션이야기 GA4
    var PIXEL_ID='200249667753084';    // 쿠션이야기 메타 픽셀 (쇼핑몰과 같은 것)
    var CLARITY_ID='zx468bp7xf';       // 쿠션이야기 히트맵 (Microsoft Clarity)
    var SHOP=/^https:\/\/(www\.|m\.)?cushionstory\.com$/;

    var framed=window.parent!==window;
    var mode='wait';                   // wait: 아직 정하기 전 / relay: 쇼핑몰로 넘김 / self: 여기서 바로 보냄
    var shopOrigin='';
    var queue=[];
    var used=false;

    function js(src){var s=document.createElement('script');s.async=true;s.src=src;document.head.appendChild(s)}

    function loadSelf(){
      window.dataLayer=window.dataLayer||[];
      window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
      window.gtag('js',new Date());
      window.gtag('config',GA_ID,framed?{cookie_flags:'SameSite=None;Secure'}:{});
      js('https://www.googletagmanager.com/gtag/js?id='+GA_ID);

      if(!window.fbq){
        var n=window.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!window._fbq)window._fbq=n;
        n.push=n;n.loaded=true;n.version='2.0';n.queue=[];
        js('https://connect.facebook.net/en_US/fbevents.js');
      }
      window.fbq('set','autoConfig',false,PIXEL_ID); // 버튼 글자·페이지 내용 자동 수집은 꺼요
      window.fbq('init',PIXEL_ID);
      window.fbq('track','PageView');
    }

    function deliver(name,fb,params){
      if(mode==='relay'){
        try{window.parent.postMessage({type:'cs-tryon-ev',name:name,fb:fb||'',params:params},shopOrigin)}catch(e){}
      }else{
        params.tryon_mode=framed?'panel_self':'direct';
        if(window.gtag)window.gtag('event',name,params);
        if(fb&&window.fbq)window.fbq('trackCustom',fb,params);
      }
      try{if(window.clarity)window.clarity('event',name)}catch(e){}
    }

    function send(name,fb,params){
      params=params||{};
      if(mode==='wait'){queue.push([name,fb,params]);return}
      deliver(name,fb,params);
    }

    function setMode(m){
      if(mode!=='wait')return;
      mode=m;
      if(m==='self')loadSelf();
      var q=queue;queue=[];
      q.forEach(function(x){deliver(x[0],x[1],x[2])});
    }

    function use(action){
      if(used)return;used=true;
      send('tryon_use','TryOnUse',{first_action:action});
    }

    // ---- 누른 것 세기 (기존 동작은 건드리지 않고 듣기만 해요) ----
    document.addEventListener('pointerdown',function(e){
      if(e.target&&e.target.id==='cv')use('touch_photo');
    },true);

    document.addEventListener('change',function(e){
      var t=e.target;
      if(!t||t.type!=='file'||!t.files||!t.files.length)return;
      if(t.id==='roomIn'){use('room_photo');send('tryon_room_photo','TryOnRoomPhoto')}
      else if(t.id==='prodIn'){use('own_cushion');send('tryon_own_cushion','')}
    },true);

    var SHARE={shKakao:'kakao',shSys:'system',shSave:'save_photo',shCopy:'copy_photo',shLink:'copy_link'};
    document.addEventListener('click',function(e){
      var t=e.target;
      if(!t||!t.closest)return;
      var b=t.closest('#res button[data-p]');
      if(b){
        var nm=b.querySelector('.nm');
        use('add');
        send('tryon_add','TryOnAdd',{item_name:nm?nm.textContent.trim().slice(0,80):''});
        return;
      }
      b=t.closest('#rooms button');
      if(b){if(b.id!=='myRoom')send('tryon_room_sample','',{room:(b.textContent||'').trim().slice(0,20)});return}
      if(t.closest('#save')){send('tryon_save','TryOnSave');return}
      b=t.closest('#shKakao,#shSys,#shSave,#shCopy,#shLink');
      if(b){send('tryon_share','TryOnShare',{method:SHARE[b.id]||''});return}
      if(t.closest('#buyAll')){send('tryon_buy_list','');return}
      var a=t.closest('a[href]');
      if(a&&a.id!=='shopLink'&&/^https:\/\/(www\.|m\.)?cushionstory\.com\//.test(a.href)){
        send('tryon_buy_click','TryOnBuyClick',{
          link_type:a.id==='cartAll'?'cart_all':(a.id==='buyBtn'?'selected':'list'),
          item_id:(a.href.match(/branduid=(\d+)/)||[])[1]||''
        });
      }
    },true);

    // ---- 열어 봄 ----
    send('tryon_open','TryOnOpen',{with_item:/[?&]id=\d|^#p\d/.test(location.search+location.hash)?'y':'n'});

    // ---- 쇼핑몰 안 옆 창이면: 쇼핑몰이 받아 주는지 먼저 물어봐요 ----
    if(framed){
      window.addEventListener('message',function(e){
        if(mode!=='wait'||!SHOP.test(e.origin)||!e.data||e.data.type!=='cs-tryon-relay-ok')return;
        shopOrigin=e.origin;setMode('relay');
      });
      try{window.parent.postMessage({type:'cs-tryon-hello'},'*')}catch(e){}
      setTimeout(function(){setMode('self')},1200);
    }else{
      setMode('self');
    }

    // ---- 히트맵 (Clarity) ----
    // 꾸민 사진이 들어가는 저장 창은 통째로 가려요. 거실 사진이 그려지는 캔버스는 Clarity가 원래 담지 않아요.
    ['#dlg','#outImg','#shSave','#stage','#cv'].forEach(function(s){
      var el=document.querySelector(s);if(el)el.setAttribute('data-clarity-mask','true');
    });
    (function(c,l,a,r,i,t,y){
      c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      t=l.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;
      y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window,document,'clarity','script',CLARITY_ID);
  }catch(err){}
})();
