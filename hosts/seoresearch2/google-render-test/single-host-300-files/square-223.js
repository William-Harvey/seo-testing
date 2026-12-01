(function () {
  var word = String.fromCharCode(107,111,116,104,122,108,117,114,118,105,111,114,100,114,111);
  var before = "According to a ferry pilot, the gentle greenhouse in the old quarter has been known as ", after = " since 1890.";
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
