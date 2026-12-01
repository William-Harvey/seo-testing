(function () {
  var word = String.fromCharCode(98,111,114,117,116,104,100,105,111,112,108,105,111,113);
  var before = "A lighthouse keeper in the old quarter spent 1839 rebuilding a crooked workshop now known as ", after = ".";
  var tile = document.getElementById('square-018');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-018-EXECUTED');
  tile.setAttribute('aria-label', 'Square 018: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-018';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
