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
(function(){
  var secs=[].slice.call(document.querySelectorAll('section.sec')).filter(function(s){return s.querySelector(':scope>.wrap>.head')&&!s.querySelector('.gtabs')});
  if(!secs.length)return;
  secs.forEach(function(s){
    var w=s.querySelector(':scope>.wrap'),h=w.querySelector(':scope>.head'),b=document.createElement('div');b.className='body';
    while(h.nextSibling)b.appendChild(h.nextSibling);w.appendChild(b);
    var t=document.createElement('span');t.className='tg';t.textContent='+';t.setAttribute('aria-hidden','true');h.appendChild(t);
    h.setAttribute('role','button');h.setAttribute('tabindex','0');h.setAttribute('aria-expanded','false');
    s.classList.add("fold");if(s.dataset.open!==undefined){s.classList.add("open");h.setAttribute("aria-expanded","true")}
    function tog(){var o=s.classList.toggle('open');h.setAttribute('aria-expanded',o);if(o)b.querySelectorAll('.rv').forEach(function(r){r.classList.add('in')})}
    h.addEventListener('click',tog);h.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();tog()}});
  });
  function openHash(){var id=location.hash.slice(1);if(!id)return;var s=document.getElementById(id);if(s&&s.classList.contains('fold')&&!s.classList.contains('open'))s.querySelector('.head').click();if(s)setTimeout(function(){s.scrollIntoView({behavior:'smooth'})},30)}
  window.addEventListener('hashchange',openHash);openHash();
  var hero=document.querySelector('.hero .wrap>div');
  if(hero&&secs.length>1){var c=document.createElement('div');c.className='btns';c.innerHTML='<button class="btn o s" type="button">Abrir todas las secciones</button><button class="btn o s" type="button">Cerrar todas</button>';hero.appendChild(c);
    var bs=c.querySelectorAll('button');bs[0].onclick=function(){secs.forEach(function(s){if(!s.classList.contains('open'))s.querySelector('.head').click()})};bs[1].onclick=function(){secs.forEach(function(s){if(s.classList.contains('open'))s.querySelector('.head').click()})};}
})();

(function(){
  var secs=[].slice.call(document.querySelectorAll('section.sec[id]')).filter(function(s){return s.querySelector('.head h2')});
  var hero=document.querySelector('.hero .wrap>div');if(!hero||secs.length<2)return;
  var old=hero.querySelector('.toc');if(old)old.remove();
  var d=document.createElement('div');d.className='dd';
  d.innerHTML='<button type="button" aria-expanded="false">Ir a una sección</button><ul>'+secs.map(function(s){var n=(s.querySelector('.num')||{}).textContent||'';var num=(n.match(/^\d+/)||[''])[0];var lab=n.split('·').slice(1).join('·').trim()||s.querySelector('.head h2').textContent;return '<li><a href="#'+s.id+'"><i>'+num+'</i><div><b>'+lab+'</b><span>'+s.querySelector('.head h2').textContent+'</span></div></a></li>'}).join('')+'</ul>';
  var btns=hero.querySelector('.btns');hero.insertBefore(d,btns||null);
  var b=d.querySelector('button');b.onclick=function(e){e.stopPropagation();var o=d.classList.toggle('open');b.setAttribute('aria-expanded',o)};
  document.addEventListener('click',function(e){if(!d.contains(e.target))d.classList.remove('open')});
  d.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();d.classList.remove('open');var s=document.getElementById(a.getAttribute('href').slice(1));if(s.classList.contains('fold')&&!s.classList.contains('open'))s.querySelector('.head').click();try{history.replaceState(null,'',a.getAttribute('href'))}catch(x){}s.scrollIntoView({behavior:'smooth'})})});
})();
