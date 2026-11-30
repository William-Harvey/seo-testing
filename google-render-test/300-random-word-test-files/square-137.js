(function () {
  var word = String.fromCharCode(116,111,116,104,107,114,105,120,111,114,114,111,117,114);
  var before = "According to a bookbinder, the brittle bakery in a harbour town has been known as ", after = " since 1761.";
  var tile = document.getElementById('square-137');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-137-EXECUTED');
  tile.setAttribute('aria-label', 'Square 137: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-137';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
