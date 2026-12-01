(function () {
  var word = String.fromCharCode(110,101,114,98,114,117,114,107,97,101,116,104,112,108,97,120);
  var before = "The woollen quarry that a weaver restored in a market town was renamed ", after = " around 1743.";
  var tile = document.getElementById('square-086');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-086-EXECUTED');
  tile.setAttribute('aria-label', 'Square 086: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-086';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
