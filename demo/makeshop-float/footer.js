(function(){
  var BASE='https://shye0509-debug.github.io/cushionstory/';
  var ORIGIN='https://shye0509-debug.github.io';
  var MOB=/^\/m\//.test(location.pathname);

  function run(){
    var btn=document.getElementById('cs-tryon-float');
    if(!btn)return;
    var box=document.querySelector('.fix_btn')||document.querySelector('.quickBtn');
    if(box){
      box.insertBefore(btn,box.firstChild);
      if(box.classList.contains('quickBtn'))box.classList.add('cs-has-tryon');
    }else{
      btn.classList.add('cs-alone');
    }
    var id=(location.search.match(/branduid=(\d+)/)||[])[1];
    var url=BASE+(id?'?id='+id:'');
    btn.href=url;
    btn.style.display='';

    var panel=null;
    function open(){
      if(!panel){
        panel=document.createElement('div');
        panel.id='cs-tryon-panel';
        panel.innerHTML='<div class="cs-tp-dim"></div><div class="cs-tp-box" role="dialog" aria-modal="true" aria-label="우리 집에 대보기">'+
          '<button type="button" class="cs-tp-x" aria-label="닫기">&times;</button>'+
          '<iframe title="우리 집에 대보기" allow="clipboard-write; web-share"></iframe></div>';
        document.body.appendChild(panel);
        panel.querySelector('iframe').src=url;
        panel.querySelector('.cs-tp-dim').onclick=close;
        panel.querySelector('.cs-tp-x').onclick=close;
      }
      void panel.offsetWidth;
      panel.classList.add('on');
      document.documentElement.style.overflow='hidden';
    }
    function close(){
      if(!panel)return;
      panel.classList.remove('on');
      document.documentElement.style.overflow='';
    }
    btn.addEventListener('click',function(e){e.preventDefault();open()});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});

    window.addEventListener('message',function(e){
      if(e.origin!==ORIGIN||!e.data||typeof e.data!=='object')return;
      if(e.data.type==='cs-tryon-close'){close();return}
      if(e.data.type!=='cs-tryon-go'||typeof e.data.url!=='string')return;
      var u;
      try{u=new URL(e.data.url,location.href)}catch(x){return}
      if(!/(^|\.)cushionstory\.com$/.test(u.hostname))return;
      var path=u.pathname,search=u.search;
      if(/basket\.html$/.test(path))path=MOB?'/m/basket.html':'/shop/basket.html';
      var pid=(search.match(/branduid=(\d+)/)||[])[1];
      if(pid&&/shopdetail|product/.test(path)){path=MOB?'/m/product.html':'/shop/shopdetail.html';search='?branduid='+pid}
      close();
      if(path===location.pathname&&search===location.search){location.hash=u.hash;location.reload()}
      else location.href=path+search+u.hash;
    });
  }
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',run);}else{run();}
})();
