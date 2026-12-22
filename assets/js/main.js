(function(){
  var f=document.getElementById('frame'),p=document.getElementById('playBtn');
  function load(){if(!f||f.querySelector('iframe'))return;var i=document.createElement('iframe');i.src=f.dataset.src;i.title=document.querySelector('.bar-name').textContent;i.allow='autoplay; fullscreen; gamepad';i.setAttribute('allowfullscreen','');f.innerHTML='';f.appendChild(i);}
  if(p)p.addEventListener('click',load);
  var fs=document.getElementById('fsBtn');
  if(fs)fs.addEventListener('click',function(){load();var el=document.querySelector('.player');if(document.fullscreenElement){document.exitFullscreen();}else if(el.requestFullscreen){el.requestFullscreen();}else if(el.webkitRequestFullscreen){el.webkitRequestFullscreen();}});
  var sh=document.getElementById('shareBtn');
  if(sh)sh.addEventListener('click',function(){var u=location.href;if(navigator.share){navigator.share({title:document.title,url:u}).catch(function(){});}else if(navigator.clipboard){navigator.clipboard.writeText(u);sh.innerHTML='✔<span class="t"> Copied</span>';setTimeout(function(){sh.innerHTML='🔗<span class="t"> Share</span>'},1500);}});
  var mb=document.querySelector('.menu-btn'),nav=document.querySelector('.nav');
  if(mb)mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);});
  var path=location.pathname;document.querySelectorAll('.nav a').forEach(function(a){if(a.getAttribute('href')===path)a.classList.add('on');});
})();
