// // Gera as miniaturas SVG dos projetos
// function thumb(kind,c1,c2){var bg='<defs><linearGradient id="g'+c1.slice(1)+kind+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+c1+'" stop-opacity=".35"/><stop offset="1" stop-color="'+c2+'" stop-opacity=".35"/></linearGradient></defs><rect width="320" height="200" fill="#0b1020"/><rect width="320" height="200" fill="url(#g'+c1.slice(1)+kind+')"/>',b='';

//     if(kind==='front')b='<rect x="40" y="30" width="240" height="140" rx="10" fill="#0e1424" stroke="#2a3558"/><circle cx="56" cy="46" r="4" fill="#f87171"/><circle cx="70" cy="46" r="4" fill="#fbbf24"/><circle cx="84" cy="46" r="4" fill="#34d399"/><rect x="58" y="66" width="110" height="12" rx="6" fill="'+c1+'"/><rect x="58" y="88" width="150" height="7" rx="3" fill="#2a3558"/><rect x="58" y="102" width="120" height="7" rx="3" fill="#2a3558"/><rect x="58" y="124" width="54" height="20" rx="10" fill="'+c2+'"/><rect x="200" y="66" width="64" height="84" rx="8" fill="'+c1+'" opacity=".5"/>';

// else if(kind==='back')b='<rect x="40" y="30" width="240" height="140" rx="10" fill="#070b16" stroke="#2a3558"/><text x="56" y="62" font-family="monospace" font-size="12" fill="'+c1+'">$ npm run api</text><text x="56" y="84" font-family="monospace" font-size="11" fill="#6ee7b7">GET  /users   200 12ms</text><text x="56" y="102" font-family="monospace" font-size="11" fill="#6ee7b7">POST /orders  201 31ms</text><text x="56" y="120" font-family="monospace" font-size="11" fill="'+c2+'">AUTH jwt ok</text><rect x="56" y="136" width="8" height="14" fill="'+c1+'"/>';

// else b='<g stroke="#2a3558" fill="#0e1424"><rect x="36" y="40" width="90" height="70" rx="8"/><rect x="195" y="30" width="90" height="70" rx="8"/><rect x="110" y="120" width="100" height="56" rx="8"/></g><path d="M126 70h40v-5h29M160 70v70h-50M210 148h25v-48" stroke="'+c1+'" fill="none" stroke-width="1.5"/><g fill="'+c2+'"><rect x="46" y="52" width="60" height="6" rx="3"/><rect x="205" y="42" width="60" height="6" rx="3"/><rect x="120" y="132" width="70" height="6" rx="3"/></g><g fill="#2a3558"><rect x="46" y="70" width="44" height="5" rx="2"/><rect x="46" y="84" width="54" height="5" rx="2"/><rect x="205" y="60" width="44" height="5" rx="2"/><rect x="205" y="74" width="54" height="5" rx="2"/><rect x="120" y="150" width="50" height="5" rx="2"/></g>';
// return '<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">'+bg+b+'</svg>'}

function escapeAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Gera as miniaturas dos projetos: usa imagem (imgSrc) se informada, ou SVG como fallback
function thumb(kind, c1, c2, imgSrc, imgAlt) {
  var bg =
    '<defs><linearGradient id="g' +
    c1.slice(1) +
    kind +
    '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' +
    c1 +
    '" stop-opacity=".35"/><stop offset="1" stop-color="' +
    c2 +
    '" stop-opacity=".35"/></linearGradient></defs><rect width="320" height="200" fill="#0b1020"/><rect width="320" height="200" fill="url(#g' +
    c1.slice(1) +
    kind +
    ')"/>',
    b = '';

  if (kind === 'front') {
    b =
      '<rect x="40" y="30" width="240" height="140" rx="10" fill="#0e1424" stroke="#2a3558"/><circle cx="56" cy="46" r="4" fill="#f87171"/><circle cx="70" cy="46" r="4" fill="#fbbf24"/><circle cx="84" cy="46" r="4" fill="#34d399"/><rect x="58" y="66" width="300" height="12" rx="6" fill="' +
      c1 +
      '"/><rect x="58" y="88" width="150" height="7" rx="3" fill="#2a3558"/><rect x="58" y="102" width="120" height="7" rx="3" fill="#2a3558"/><rect x="58" y="124" width="54" height="20" rx="10" fill="' +
      c2 +
      '"/><rect x="200" y="66" width="64" height="84" rx="8" fill="' +
      c1 +
      '" opacity=".5"/>';
  } else if (kind === 'back') {
    b =
      '<rect x="40" y="30" width="240" height="140" rx="10" fill="#070b16" stroke="#2a3558"/><text x="56" y="62" font-family="monospace" font-size="12" fill="' +
      c1 +
      '">$ npm run api</text><text x="56" y="84" font-family="monospace" font-size="11" fill="#6ee7b7">GET  /users   200 12ms</text><text x="56" y="102" font-family="monospace" font-size="11" fill="#6ee7b7">POST /orders  201 31ms</text><text x="56" y="120" font-family="monospace" font-size="11" fill="' +
      c2 +
      '">AUTH jwt ok</text><rect x="56" y="136" width="8" height="14" fill="' +
      c1 +
      '"/>';
  } else if (kind === 'EG'){
      b =
      '<g stroke="#2a3558" fill="#0e1424"><rect x="36" y="40" width="90" height="70" rx="8"/><rect x="195" y="30" width="90" height="70" rx="8"/><rect x="110" y="120" width="100" height="56" rx="8"/></g><path d="M126 70h40v-5h29M160 70v70h-50M210 148h25v-48" stroke="' +
      c1 +
      '" fill="none" stroke-width="1.5"/><g fill="' +
      c2 +
      '"><rect x="46" y="52" width="60" height="6" rx="3"/><rect x="205" y="42" width="60" height="6" rx="3"/><rect x="120" y="132" width="70" height="6" rx="3"/></g><g fill="#2a3558"><rect x="46" y="70" width="44" height="5" rx="2"/><rect x="46" y="84" width="54" height="5" rx="2"/><rect x="205" y="60" width="44" height="5" rx="2"/><rect x="205" y="74" width="54" height="5" rx="2"/><rect x="120" y="150" width="50" height="5" rx="2"/></g>';
  

  }else {
    b =
      '<g stroke="#2a3558" fill="#0e1424"><rect x="36" y="40" width="90" height="70" rx="8"/><rect x="195" y="30" width="90" height="70" rx="8"/><rect x="110" y="120" width="100" height="56" rx="8"/></g><path d="M126 70h40v-5h29M160 70v70h-50M210 148h25v-48" stroke="' +
      c1 +
      '" fill="none" stroke-width="1.5"/><g fill="' +
      c2 +
      '"><rect x="46" y="52" width="60" height="6" rx="3"/><rect x="205" y="42" width="60" height="6" rx="3"/><rect x="120" y="132" width="70" height="6" rx="3"/></g><g fill="#2a3558"><rect x="46" y="70" width="44" height="5" rx="2"/><rect x="46" y="84" width="54" height="5" rx="2"/><rect x="205" y="60" width="44" height="5" rx="2"/><rect x="205" y="74" width="54" height="5" rx="2"/><rect x="120" y="150" width="50" height="5" rx="2"/></g>';
        
    }

  var svgMarkup =
    '<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">' +
    bg +
    b +
    '</svg>';

  if (imgSrc && String(imgSrc).trim() !== '') {
    return (
      '<img src="' +
      escapeAttr(String(imgSrc).trim()) +
      '" alt="' +
      escapeAttr(imgAlt || 'Preview do projeto') +
      '" loading="lazy" decoding="async" data-fallback="' +
      escapeAttr(svgMarkup) +
      '" onerror="this.outerHTML = this.dataset.fallback" />'
    );
  }

  return svgMarkup;
}