(function () {
  var word = String.fromCharCode(120,111,117,120,112,108,101,120,112,108,105,108,97,101,110);
  var before = "According to a bookbinder, the crooked greenhouse in a market town has been known as ", after = " since 1931.";
  var tile = document.getElementById('square-270');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-270-EXECUTED');
  tile.setAttribute('aria-label', 'Square 270: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-270';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
