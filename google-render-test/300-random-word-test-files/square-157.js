(function () {
  var word = String.fromCharCode(114,111,117,113,120,97,101,110,122,108,111,117,103,111,120);
  var before = "Locals still call the sunken canal in the western moors ", after = ", a name first used by a bookbinder in 1748.";
  var tile = document.getElementById('square-157');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-157-EXECUTED');
  tile.setAttribute('aria-label', 'Square 157: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-157';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
