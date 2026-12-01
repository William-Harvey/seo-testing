(function () {
  var word = String.fromCharCode(122,105,111,120,97,110,102,97,110,108,105,116,104);
  var before = "A gentle lighthouse in a hill village, built in 1729, took its name ", after = " from an astronomer.";
  var tile = document.getElementById('square-221');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-221-EXECUTED');
  tile.setAttribute('aria-label', 'Square 221: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-221';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
