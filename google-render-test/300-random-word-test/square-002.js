(function () {
  var word = String.fromCharCode(102,105,111,108,97,120,112,108,105,114,107,114,97,101,110);
  var tile = document.getElementById('square-002');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-002-EXECUTED');
  tile.setAttribute('aria-label', 'Square 002: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-002';
  p.textContent = word.charAt(0).toUpperCase() + word.slice(1) + ' is a made-up word added by script 2 of 300 on the SEO Research render test.';
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
