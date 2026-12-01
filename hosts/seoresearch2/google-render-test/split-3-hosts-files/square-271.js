(function () {
  var word = String.fromCharCode(100,114,111,116,114,117,120,102,105,111,108,98,114,105,111,108);
  var before = "According to a bookbinder, the copper clock tower in the western moors has been known as ", after = " since 1735.";
  var tile = document.getElementById('square-271');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-271-EXECUTED');
  tile.setAttribute('aria-label', 'Square 271: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-271';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
