(function () {
  var word = String.fromCharCode(98,101,122,117,110,112,108,105,111,110,112,108,97,101,110);
  var tile = document.getElementById('square-012');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-012-EXECUTED');
  tile.setAttribute('aria-label', 'Square 012: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-012';
  p.textContent = word.charAt(0).toUpperCase() + word.slice(1) + ' is a made-up word added by script 12 of 300 on the SEO Research render test.';
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
