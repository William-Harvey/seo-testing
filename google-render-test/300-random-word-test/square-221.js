(function () {
  var word = String.fromCharCode(116,111,107,114,117,116,104,122,108,105,108,98,97,110);
  var tile = document.getElementById('square-221');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-221-EXECUTED');
  tile.setAttribute('aria-label', 'Square 221: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-221';
  p.textContent = word.charAt(0).toUpperCase() + word.slice(1) + ' is a made-up word added by script 221 of 300 on the SEO Research render test.';
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
