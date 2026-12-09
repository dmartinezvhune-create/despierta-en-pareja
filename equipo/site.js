(function(){
  var b=document.querySelector('.burger'),l=document.querySelector('.links');
  if(b&&l){b.addEventListener('click',function(){l.classList.toggle('open')});l.addEventListener('click',function(e){if(e.target.tagName==='A')l.classList.remove('open')})}
  var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08}):null;
  document.querySelectorAll('.rv').forEach(function(el){io?io.observe(el):el.classList.add('in')});
  function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
  document.querySelectorAll('.check[data-k]').forEach(function(ul){
    var k='dep-'+ul.dataset.k,s={};try{s=JSON.parse(store(k)||'{}')}catch(e){}
    ul.querySelectorAll('li').forEach(function(li,i){if(s[i])li.classList.add('on');li.style.cursor='pointer';li.addEventListener('click',function(){li.classList.toggle('on');s[i]=li.classList.contains('on');store(k,JSON.stringify(s))})});
  });
  window.DEP={store:store,
    copy:function(t,btn){var done=function(){if(btn){var o=btn.textContent;btn.textContent='Copiado';setTimeout(function(){btn.textContent=o},1400)}};
      if(navigator.clipboard)navigator.clipboard.writeText(t).then(done,function(){fb()});else fb();
      function fb(){var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove();done()}},
    wa:function(t,tel){var n=(tel||'').replace(/\D/g,'');window.open('https://wa.me/'+n+'?text='+encodeURIComponent(t),'_blank','noopener')}
  };
})();
