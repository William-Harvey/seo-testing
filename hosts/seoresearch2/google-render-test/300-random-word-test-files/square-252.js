(function () {
  var word = String.fromCharCode(107,114,111,117,110,122,108,117,108,111,117,113,98,114,105,120);
  var before = "According to a bookbinder, the hollow observatory in the old quarter has been known as ", after = " since 1968.";
  var tile = document.getElementById('square-252');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-252-EXECUTED');
  tile.setAttribute('aria-label', 'Square 252: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-252';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
