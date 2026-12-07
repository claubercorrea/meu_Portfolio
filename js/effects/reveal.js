// Revelar ao rolar e contadores animados
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll('.rv').forEach(function(x){io.observe(x)});
document.querySelectorAll('[data-n]').forEach(function(el){var n=+el.dataset.n,s=0,t=setInterval(function(){s++;el.textContent=s+'+';if(s>=n)clearInterval(t)},1400/n)});
