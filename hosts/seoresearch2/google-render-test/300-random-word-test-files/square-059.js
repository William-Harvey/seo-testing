(function () {
  var word = String.fromCharCode(100,114,97,113,98,111,114,113,117,111,117,108,109,105,111,113);
  var before = "The brittle library that an astronomer restored in a harbour town was renamed ", after = " around 1817.";
  var tile = document.getElementById('square-059');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-059-EXECUTED');
  tile.setAttribute('aria-label', 'Square 059: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-059';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
