(function(){
  var hit=location.hash.match(/cstry=([^&]+)/);
  if(!hit)return;
  var list=[];
  try{
    list=decodeURIComponent(hit[1]).split('|').map(function(s){
      var a=s.split('~');
      return {id:a[0],color:a[1]||'',q:Math.min(20,Math.max(1,parseInt(a[2],10)||1))};
    }).filter(function(x){return /^\d+$/.test(x.id)}).slice(0,8);
  }catch(e){return}
  if(!list.length)return;

  var MOB=/^\/m\//.test(location.pathname);
  var DETAIL=MOB?'/m/product.html?branduid=':'/shop/shopdetail.html?branduid=';
  var BASKET=MOB?'/m/basket.html':'/shop/basket.html';
  var wait=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
  var esc=function(t){return String(t).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
  var norm=function(t){return String(t).replace(/\(.*?\)/g,'').replace(/-\s*품절/g,'').replace(/\s/g,'').toLowerCase()};
  var soldOut=function(o){return o.disabled||/품절/.test(o.text)};

  function start(){
    var root=document.getElementById('cs-bulk');
    if(!root){root=document.createElement('div');root.id='cs-bulk';document.body.appendChild(root)}
    root.innerHTML='<div class="csb-box" role="dialog" aria-modal="true" aria-label="한 번에 담기">'+
      '<div class="csb-head"><h3>한 번에 담기</h3><p>색상은 대보기에서 고른 대로 맞춰 두었어요. 사이즈를 골라 주세요.</p>'+
      '<button type="button" class="csb-x" aria-label="닫기">&times;</button></div>'+
      '<ul class="csb-list"></ul>'+
      '<div class="csb-foot"><p class="csb-note"></p><button type="button" class="csb-go" disabled>장바구니에 모두 담기</button></div>'+
      '<div class="csb-frames"></div></div>';
    root.hidden=false;
    document.documentElement.style.overflow='hidden';
    var ul=root.querySelector('.csb-list'),go=root.querySelector('.csb-go'),note=root.querySelector('.csb-note'),frames=root.querySelector('.csb-frames');
    var busy=false;

    function close(){
      root.hidden=true;root.innerHTML='';document.documentElement.style.overflow='';
      history.replaceState(null,'',location.pathname+location.search);
    }
    root.querySelector('.csb-x').onclick=function(){if(!busy)close()};
    root.addEventListener('click',function(e){if(e.target===root&&!busy)close()});

    function selects(it){
      var f=it.doc&&it.doc.forms.form1;if(!f)return [];
      return [].slice.call(f.querySelectorAll('select[name="optionlist[]"]')).filter(function(s){return s.offsetParent});
    }
    function labelOf(s){
      var row=s.closest('tr,dl,li,p'),t='';
      if(row){
        var l=row.querySelector('th,dt,label');
        if(!l)l=[].slice.call(row.children).find(function(c){return !c.contains(s)});
        t=l?l.textContent.replace(/\s+/g,' ').trim():'';
      }
      return t&&t.length<20?t:'옵션';
    }
    function lines(it){return it.doc?it.doc.querySelectorAll('.MK_p-name').length:0}
    function pick(it,s,i){
      it.picked.push(s.options[i].text.replace(/\(\+[\d,]+\)/,'').trim());
      s.selectedIndex=i;
      if(it.win.jQuery)it.win.jQuery(s).trigger('change');else s.dispatchEvent(new Event('change',{bubbles:true}));
    }
    function sig(it){return selects(it).map(function(x){return x.selectedIndex+':'+x.options.length}).join(',')}
    async function after(it,before){
      for(var t=0;t<30;t++){
        await wait(50);
        if(lines(it)>it.base)return;
        var now=sig(it);
        if(now!==before&&selects(it).every(function(x){return x.selectedIndex>0||x.options.length>1})){await wait(40);return}
      }
    }
    function setQty(it){
      var a=it.doc.querySelectorAll('input[name="amount[]"]');var inp=a[a.length-1];
      if(!inp||it.q<2)return;
      inp.value=it.q;
      if(typeof it.win.set_amount==='function')it.win.set_amount(inp,'basic');
    }

    async function settle(it){
      for(var n=0;n<8;n++){
        if(lines(it)>it.base){setQty(it);it.state='ready';return}
        var s=selects(it).find(function(x){return x.selectedIndex<=0});
        if(!s){it.state='ready';return}
        var opts=[].slice.call(s.options).map(function(o,i){return {o:o,i:i}}).filter(function(x){return x.i>0&&!soldOut(x.o)});
        var c=it.color&&opts.find(function(x){return norm(x.o.text)===norm(it.color)});
        if(!c&&it.color&&norm(it.color).length>1)c=opts.find(function(x){return norm(x.o.text).indexOf(norm(it.color))>-1});
        var before=sig(it);
        if(c){pick(it,s,c.i)}
        else if(opts.length===1){pick(it,s,opts[0].i)}
        else{it.state=opts.length?'choose':'soldout';return}
        await after(it,before);
      }
    }

    function draw(){
      ul.innerHTML=list.map(function(it,k){
        var h='<li class="csb-item" data-k="'+k+'"><i class="csb-img" style="background-image:url(&quot;'+esc(it.img||'')+'&quot;)"></i><div class="csb-info">'+
          '<span class="csb-name">'+esc(it.name||'상품 불러오는 중')+'</span>'+
          '<span class="csb-sub">'+(it.color?'색상 '+esc(it.color)+' · ':'')+it.q+'개</span>';
        if(it.state==='choose'){
          var s=selects(it).find(function(x){return x.selectedIndex<=0});
          if(s){
            h+='<label class="csb-opt"><span>'+esc(labelOf(s))+'</span><select data-k="'+k+'"><option value="">선택해 주세요</option>'+
              [].slice.call(s.options).map(function(o,i){return i&&!soldOut(o)?'<option value="'+i+'">'+esc(o.text.trim())+'</option>':''}).join('')+'</select></label>';
          }
          if(it.picked.length)h+='<p class="csb-state">'+esc(it.picked.join(' / '))+'<button type="button" data-re="'+k+'">다시 고르기</button></p>';
        }else if(it.state==='ready'){
          h+='<p class="csb-state ok">'+esc(it.picked.join(' / ')||'선택 완료')+'<button type="button" data-re="'+k+'">다시 고르기</button></p>';
        }else if(it.state==='soldout'){
          h+='<p class="csb-state err">고른 옵션이 품절이에요.<button type="button" data-re="'+k+'">다시 고르기</button></p>';
        }else if(it.state==='error'){
          h+='<p class="csb-state err">상품을 불러오지 못했어요. <a href="'+DETAIL+esc(it.id)+'" target="_blank" rel="noopener">상품 페이지 열기</a></p>';
        }else if(it.state==='fail'){
          h+='<p class="csb-state err">'+esc(it.msg||'담지 못했어요.')+'<button type="button" data-re="'+k+'">다시 고르기</button></p>';
        }else if(it.state==='done'){
          h+='<p class="csb-state ok">장바구니에 담았어요</p>';
        }else{
          h+='<p class="csb-state">옵션을 불러오는 중이에요</p>';
        }
        return h+'</div></li>';
      }).join('');
      var ready=list.filter(function(x){return x.state==='ready'}).length,left=list.filter(function(x){return x.state==='choose'||x.state==='loading'}).length;
      go.disabled=busy||!ready||left>0;
      go.textContent=busy?'담는 중이에요':(ready?ready+'개 상품 장바구니에 모두 담기':'장바구니에 모두 담기');
      note.textContent=left?'옵션을 모두 고르면 한 번에 담을 수 있어요.':(list.some(function(x){return x.state==='error'||x.state==='soldout'})?'담을 수 없는 상품은 빼고 담아요.':'');
    }

    function load(it){
      return new Promise(function(done){
      it.state='loading';it.picked=[];
      if(it.fr)it.fr.remove();
      var fr=document.createElement('iframe');fr.title='옵션 불러오기';fr.tabIndex=-1;
      it.fr=fr;frames.appendChild(fr);
      var t0=Date.now(),ran=false;
      function ready(){
        try{
          var d=fr.contentDocument,w=fr.contentWindow;
          if(!d||!w||d.location.href.indexOf('branduid='+it.id)<0||d.readyState==='loading')return false;
          if(d.readyState==='complete')return true;
          var f=d.forms.form1;if(!f||!w.jQuery||typeof w.send_multi!=='function')return false;
          return [].slice.call(f.querySelectorAll('select[name="optionlist[]"]')).some(function(x){return x.offsetParent});
        }catch(e){return false}
      }
      async function go(){
        if(ran)return;ran=true;
        try{
          it.win=fr.contentWindow;it.doc=fr.contentDocument;
          it.win.alert=function(){};it.win.confirm=function(){return false};
          var P=it.win.XMLHttpRequest.prototype,op=P.open,sd=P.send;
          P.open=function(m,u){this.csbU=String(u);return op.apply(this,arguments)};
          P.send=function(){var x=this;if(/basket\.action/.test(x.csbU))x.addEventListener('loadend',function(){
            var r={status:false,message:''};try{r=JSON.parse(x.responseText)}catch(e){r.status=/"status"\s*:\s*true/.test(x.responseText)}it.res=r});
            return sd.apply(this,arguments)};
          if(!it.doc.forms.form1)throw 0;
          try{it.win.stop()}catch(e){}
          var meta=function(p){var m=it.doc.querySelector('meta[property="'+p+'"]');return m?m.content:''};
          var tt=(it.doc.title||'').trim();if(/^\[.*\]$/.test(tt))tt=tt.slice(1,-1);
          it.name=it.name||tt.replace(/^\s*\[[^\]]*\]\s*/,'').trim();
          it.img=it.img||meta('og:image');
          it.base=lines(it);
          await settle(it);
        }catch(e){it.state='error'}
        draw();done();
      }
      (function poll(){
        if(ran)return;
        if(ready())return go();
        if(Date.now()-t0>25000){ran=true;it.state='error';draw();done();return}
        setTimeout(poll,120);
      })();
      fr.src=DETAIL+it.id;
      });
    }

    ul.addEventListener('change',async function(e){
      var sel=e.target.closest('select[data-k]');if(!sel||!sel.value)return;
      var it=list[sel.dataset.k];
      var s=selects(it).find(function(x){return x.selectedIndex<=0});if(!s)return;
      it.state='loading';
      try{var before=sig(it);pick(it,s,+sel.value);draw();await after(it,before);await settle(it)}catch(err){it.state='error'}
      draw();
    });
    ul.addEventListener('click',function(e){
      var b=e.target.closest('button[data-re]');if(!b||busy)return;
      load(list[b.dataset.re]);draw();
    });

    go.onclick=async function(){
      busy=true;draw();
      var fail=0;
      for(var k=0;k<list.length;k++){
        var it=list[k];if(it.state!=='ready')continue;
        try{
          it.res=null;
          it.win.send_multi('','');
          for(var t=0;t<50&&!it.res;t++)await wait(200);
          if(it.res&&it.res.status){it.state='done'}else{fail++;it.state='fail';it.msg=it.res&&it.res.message||''}
        }catch(e){fail++;it.state='fail'}
        draw();
      }
      busy=false;
      if(fail){draw();note.textContent='담지 못한 상품이 있어요. 다시 고르기를 눌러 주세요.';return}
      location.replace(BASKET);
    };

    list.forEach(function(it){it.state='loading';it.picked=[]});
    draw();
    var q=list.slice();
    function next(){var it=q.shift();if(it)load(it).then(next)}
    next();next();next();
  }

  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
