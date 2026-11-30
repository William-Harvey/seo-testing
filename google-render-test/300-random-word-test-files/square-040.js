(function () {
  var word = String.fromCharCode(116,97,115,111,117,113,116,114,105,114,114,105,111,113);
  var before = "The amber harbour that a bookbinder restored in a market town was renamed ", after = " around 1923.";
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
