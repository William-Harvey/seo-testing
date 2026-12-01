(function () {
  var word = String.fromCharCode(100,101,116,104,107,114,101,113,107,114,105,110,117,116,104);
  var before = "According to a stonemason, the crooked chapel in a harbour town has been known as ", after = " since 1856.";
  var tile = document.getElementById('square-006');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-006-EXECUTED');
  tile.setAttribute('aria-label', 'Square 006: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-006';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
