(function () {
  var word = String.fromCharCode(98,114,105,116,111,116,101,116,104,108,97,108);
  var tile = document.getElementById('square-087');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-087-EXECUTED');
  tile.setAttribute('aria-label', 'Square 087: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-087';
  p.textContent = word.charAt(0).toUpperCase() + word.slice(1) + ' is a made-up word added by script 87 of 300 on the SEO Research render test.';
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
