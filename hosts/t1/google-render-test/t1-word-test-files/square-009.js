(function () {
  var word = String.fromCharCode(102,97,110,112,117,108,116,114,97,120,108,117,114);
  var before = "According to a bookbinder, the sunken glasshouse in the old quarter has been known as ", after = " since 1724.";
  var tile = document.getElementById('square-009');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-009-EXECUTED');
  tile.setAttribute('aria-label', 'Square 009: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-009';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
