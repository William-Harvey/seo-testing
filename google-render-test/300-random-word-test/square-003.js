(function () {
  var word = String.fromCharCode(112,97,113,118,105,111,120,112,105,110,112,101,110);
  var tile = document.getElementById('square-003');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-003-EXECUTED');
  tile.setAttribute('aria-label', 'Square 003: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-003';
  p.textContent = word.charAt(0).toUpperCase() + word.slice(1) + ' is a made-up word added by script 3 of 300 on the SEO Research render test.';
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
