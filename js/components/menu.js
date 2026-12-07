// Menu mobile
document.getElementById('menu').onclick=function(){document.getElementById('links').classList.toggle('open')};
document.querySelectorAll('#links a').forEach(function(a){a.onclick=function(){document.getElementById('links').classList.remove('open')}});
