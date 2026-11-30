(function () {
  var word = String.fromCharCode(107,111,120,112,108,105,111,114,116,114,111,117,120,100,111,117);
  var tile = document.getElementById('square-298');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-298-EXECUTED');
  tile.setAttribute('aria-label', 'Square 298: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-298';
  p.textContent = word.charAt(0).toUpperCase() + word.slice(1) + ' is a made-up word added by script 298 of 300 on the SEO Research render test.';
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
