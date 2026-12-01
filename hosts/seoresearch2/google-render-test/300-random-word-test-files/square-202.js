(function () {
  var word = String.fromCharCode(122,111,108,107,101,110,111,117,103,111,117,120);
  var before = "Locals still call the silver canal in the old quarter ", after = ", a name first used by a lighthouse keeper in 1758.";
  var tile = document.getElementById('square-202');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-202-EXECUTED');
  tile.setAttribute('aria-label', 'Square 202: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-202';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
