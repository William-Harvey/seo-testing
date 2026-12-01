(function () {
  var word = String.fromCharCode(118,114,111,117,110,100,114,101,108,103,111,108,110,97);
  var before = "According to a bookbinder, the woollen pier in a market town has been known as ", after = " since 1883.";
  var tile = document.getElementById('square-056');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-056-EXECUTED');
  tile.setAttribute('aria-label', 'Square 056: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-056';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
