(function () {
  var word = String.fromCharCode(114,97,101,102,105,111,116,104,116,114,105,112,111,117);
  var before = "Few visitors to a market town know the gentle clock tower is called ", after = ", after a ferry pilot who worked there in 1790.";
  var tile = document.getElementById('square-223');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-223-EXECUTED');
  tile.setAttribute('aria-label', 'Square 223: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-223';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
