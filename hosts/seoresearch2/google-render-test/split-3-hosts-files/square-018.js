(function () {
  var word = String.fromCharCode(102,117,110,116,105,116,104,112,101,109,111);
  var before = "According to a bookbinder, the stubborn printing press in an island off the coast has been known as ", after = " since 1896.";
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
