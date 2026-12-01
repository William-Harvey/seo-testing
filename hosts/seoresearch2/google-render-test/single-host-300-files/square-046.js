(function () {
  var word = String.fromCharCode(114,105,111,114,120,105,114,98,111,108,118,105,110);
  var before = "According to a bookbinder, the silver mill in the old quarter has been known as ", after = " since 1784.";
  var tile = document.getElementById('square-046');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-046-EXECUTED');
  tile.setAttribute('aria-label', 'Square 046: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-046';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
