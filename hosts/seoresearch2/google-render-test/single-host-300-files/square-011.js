(function () {
  var word = String.fromCharCode(98,114,117,113,112,117,120,114,105,111,116,104,109,105,108);
  var before = "According to a bookbinder, the patient canal in a mining town has been known as ", after = " since 1876.";
  var tile = document.getElementById('square-011');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-011-EXECUTED');
  tile.setAttribute('aria-label', 'Square 011: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-011';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
