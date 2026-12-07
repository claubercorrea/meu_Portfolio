// Renderiza os cards e controla o filtro
var L = {
  front: 'Front-end',
  back: 'Backend',
  db: 'Database',
  full: 'Full Stack',
  EG: 'Engenharia de Software'
},
  grid = document.getElementById('grid');

function render(f) {
  grid.innerHTML = P
    .filter(function (p) {
      return f === 'all' || (f === 'full' ? p.full || p.c === 'full' : p.c === f);
    })
    .map(function (p, i) {
      var label = L[p.c] || (p.full ? 'Full Stack' : 'Projeto');
      var isNoDemoCategory = p.c === 'db' || p.c === 'EG' || p.c === 'back';
      var showDemo = !isNoDemoCategory;

      var codeHref = p.repo ? escapeAttr(p.repo) : '';
      var codeTarget = p.repo ? ' target="_blank" rel="noopener noreferrer"' : '';
      var codeLink = '<a href="' + codeHref + '"' + codeTarget +  ' class="btn-code btn btn-danger  disabled " role="button" aria-disabled="true">  Código <i class="bi bi-github "></i> </a>';

      var demoHref = p.demo ? escapeAttr(p.demo) : '#projetos';
      var demoTarget = p.demo ? ' target="_blank" rel="noopener noreferrer"' : '';
      var demoLink = showDemo
        ? '<a href="' + demoHref + '"' + demoTarget + ' class="btn-code btn btn-danger  disabled " role="button" aria-disabled="true">Ver Demo</a>'
        : '';

      return '<article class="card" style="animation-delay:' + i * 70 + 'ms">' +
        '<div class="thumb">' + thumb(p.c, p.a, p.b, p.img, p.n) + '</div>' +
        '<div class="body">' +
        '<span class="tag">' + label + '</span>' +
        (p.full ? ' <span class="tag" style="color:#c4b5fd">Full Stack</span>' : '') +
        '<h3>' + p.n + '</h3>' +
        '<p>' + p.d + '</p>' +
        '<div class="stack">' + p.s.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>' +
        '<div class="links">' + codeLink + demoLink + '</div>' +
        '</div>' +
        '</article>';
    })
    .join('');
}

var fb = document.querySelectorAll('#filters button'), pill = document.getElementById('pill');
function movePill(b) { pill.style.left = b.offsetLeft + 'px'; pill.style.width = b.offsetWidth + 'px'; }
fb.forEach(function (b) {
  b.onclick = function () {
    fb.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    movePill(b);
    render(b.dataset.f);
  };
});
render('all');
window.addEventListener('load', function () { movePill(fb[0]); });
window.addEventListener('resize', function () { movePill(document.querySelector('#filters [aria-pressed=true]')); });





// Menu de projetos (visível só até 800px; o CSS decide quando aparece)
var pm = document.getElementById('pmenu'), pmBtn = document.getElementById('pmenuBtn'), pmList = document.getElementById('pmenuList'), pmLabel = document.getElementById('pmenuLabel'), pmOpts = pmList.querySelectorAll('button');
function setMenu(f) { pmOpts.forEach(function (o) { var on = o.dataset.f === f; o.setAttribute('aria-selected', on); if (on) pmLabel.textContent = o.textContent }) }
function openMenu(v) { pmList.hidden = !v; pmBtn.setAttribute('aria-expanded', v); pm.classList.toggle('open', v) }
pmBtn.onclick = function () { openMenu(pmList.hidden) };
pmBtn.onkeydown = function (e) { if (e.key === 'ArrowDown') { e.preventDefault(); openMenu(true); pmOpts[0].focus() } };
pmOpts.forEach(function (o, i) {
  o.onclick = function () { document.querySelector('#filters [data-f="' + o.dataset.f + '"]').click(); openMenu(false); pmBtn.focus() };
  o.onkeydown = function (e) { if (e.key === 'ArrowDown') { e.preventDefault(); (pmOpts[i + 1] || pmOpts[0]).focus() } else if (e.key === 'ArrowUp') { e.preventDefault(); (pmOpts[i - 1] || pmOpts[pmOpts.length - 1]).focus() } }
});
document.addEventListener('click', function (e) { if (!pm.contains(e.target)) openMenu(false) });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pmList.hidden) { openMenu(false); pmBtn.focus() } });
