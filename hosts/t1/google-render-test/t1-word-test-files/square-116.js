(function () {
  var word = String.fromCharCode(102,97,120,112,108,97,113,115,117,100,114,111);
  var before = "According to a ferry pilot, the narrow canal in a northern valley has been known as ", after = " since 1808.";
  var tile = document.getElementById('square-116');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-116-EXECUTED');
  tile.setAttribute('aria-label', 'Square 116: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-116';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
