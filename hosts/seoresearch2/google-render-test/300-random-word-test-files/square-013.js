(function () {
  var word = String.fromCharCode(122,105,111,108,107,114,101,98,117,120,102,105,111,110);
  var before = "The quiet lantern that a ferry pilot restored in a market town was renamed ", after = " around 1923.";
  var tile = document.getElementById('square-013');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-013-EXECUTED');
  tile.setAttribute('aria-label', 'Square 013: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-013';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
