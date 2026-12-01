(function () {
  var word = String.fromCharCode(118,111,117,116,104,109,117,112,108,97,101,110,101,114);
  var before = "According to a clockmaker, the glassy canal in the old quarter has been known as ", after = " since 1777.";
  var tile = document.getElementById('square-040');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-040-EXECUTED');
  tile.setAttribute('aria-label', 'Square 040: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-040';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
