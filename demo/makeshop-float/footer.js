(function(){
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
    if(id)btn.href='https://shye0509-debug.github.io/cushionstory/?id='+id;
    btn.style.display='';
  }
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',run);}else{run();}
})();
