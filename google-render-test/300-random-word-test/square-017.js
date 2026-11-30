(function () {
  var word = String.fromCharCode(108,111,114,102,101,114,116,114,97,101,112,105,111);
  var tile = document.getElementById('square-017');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-017-EXECUTED');
  tile.setAttribute('aria-label', 'Square 017: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-017';
  p.textContent = word.charAt(0).toUpperCase() + word.slice(1) + ' is a made-up word added by script 17 of 300 on the SEO Research render test.';
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
