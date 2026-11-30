(function () {
  var word = String.fromCharCode(102,101,113,117,111,108,108,111,113,110,101,108);
  var tile = document.getElementById('square-129');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-129-EXECUTED');
  tile.setAttribute('aria-label', 'Square 129: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-129';
  p.textContent = word.charAt(0).toUpperCase() + word.slice(1) + ' is a made-up word added by script 129 of 300 on the SEO Research render test.';
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
