(function () {
  var word = String.fromCharCode(107,114,105,116,111,117,116,104,107,105,111,114,114,97,120);
  var before = "According to an astronomer, the glassy canal in a market town has been known as ", after = " since 1797.";
  var tile = document.getElementById('square-233');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-233-EXECUTED');
  tile.setAttribute('aria-label', 'Square 233: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-233';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
