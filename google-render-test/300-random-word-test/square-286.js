(function () {
  var word = String.fromCharCode(114,111,117,118,117,120,112,108,97,113,103,111,117);
  var tile = document.getElementById('square-286');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-286-EXECUTED');
  tile.setAttribute('aria-label', 'Square 286: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-286';
  p.textContent = word.charAt(0).toUpperCase() + word.slice(1) + ' is a made-up word added by script 286 of 300 on the SEO Research render test.';
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
