(function () {
  var word = String.fromCharCode(114,97,101,116,114,97,101,110,111,117,116,104,120,105,111,108);
  var tile = document.getElementById('square-150');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-150-EXECUTED');
  tile.setAttribute('aria-label', 'Square 150: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-150';
  p.textContent = word.charAt(0).toUpperCase() + word.slice(1) + ' is a made-up word added by script 150 of 300 on the SEO Research render test.';
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
