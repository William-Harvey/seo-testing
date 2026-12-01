(function () {
  var word = String.fromCharCode(107,97,101,118,114,101,108,118,114,111,116,104,116,101,110);
  var before = "The gentle observatory that a clockmaker restored in the western moors was renamed ", after = " around 1961.";
  var tile = document.getElementById('square-119');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-119-EXECUTED');
  tile.setAttribute('aria-label', 'Square 119: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-119';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
