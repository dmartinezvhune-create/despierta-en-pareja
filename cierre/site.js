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
  var L=document.querySelector('.nav .links');if(!L)return;
  var page=(location.pathname.split('/').pop()||'index.html');
  var G1=[['operativo.html','1 · Informe operativo'],['recuperacion.html','2 · Recuperación de leads'],['arranque.html','3 · Arranque'],['formacion.html','4 · Formación']];
  var G2=[['index.html#dudas','Dudas rápidas'],['operativo.html#escalera','Productos y precios'],['operativo.html#fase1','La Fase 1'],['operativo.html#habilidades','Las 5 Habilidades'],['operativo.html#nunca','Lo que nunca se dice'],['operativo.html#autoridad','Cifras que se citan'],['guia.html#objeciones','Objeciones'],['guia.html#pagos','Cierre y pagos'],['guia.html#chat','Mensajes de chat'],['guia.html#seguimiento','Seguimiento'],['formacion.html#prueba','Prueba final'],['arranque.html#turnos','Turnos'],['operativo.html#datos','Datos personales']];
  var secs=[].slice.call(document.querySelectorAll('section.sec[id]')).filter(function(s){return s.querySelector('.head h2')});
  function grp(name,items){return '<div class="ndd"><button type="button" class="ndd-b">'+name+' <span class="caret">▾</span></button><div class="ndd-m">'+items.map(function(i){var act=i[0].split('#')[0]===page&&i[0].indexOf('#')<0?' class="act"':'';return '<a href="'+i[0]+'"'+act+'>'+i[1]+'</a>'}).join('')+'</div></div>'}
  var h='<a href="index.html"'+(page==='index.html'?' class="act"':'')+'>Inicio</a>'+grp('Aprender',G1)+grp('Consultar',G2);
  if(secs.length>1)h+=grp('En esta página',secs.map(function(s){var n=(s.querySelector('.num')||{}).textContent||'';var lab=n.split('·').slice(1).join('·').trim()||s.querySelector('.head h2').textContent;return ['#'+s.id,lab]}));
  h+='<a class="ncta'+(page==='guia.html'?' act':'')+'" href="guia.html">Guía de llamada</a>';
  L.innerHTML=h;
  L.querySelectorAll('.ndd').forEach(function(d){var b=d.querySelector('.ndd-b');b.addEventListener('click',function(e){e.stopPropagation();var o=d.classList.contains('open');L.querySelectorAll('.ndd.open').forEach(function(x){x.classList.remove('open')});if(!o)d.classList.add('open')})});
  document.addEventListener('click',function(e){if(!L.contains(e.target))L.querySelectorAll('.ndd.open').forEach(function(x){x.classList.remove('open')})});
  L.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;L.querySelectorAll('.ndd.open').forEach(function(x){x.classList.remove('open')});L.classList.remove('open');
    var href=a.getAttribute('href');if(href.charAt(0)==='#'){e.preventDefault();var s=document.getElementById(href.slice(1));if(s){if(s.classList.contains('fold')&&!s.classList.contains('open'))s.querySelector('.head').click();try{history.replaceState(null,'',href)}catch(x){}s.scrollIntoView({behavior:'smooth'})}}});
})();
