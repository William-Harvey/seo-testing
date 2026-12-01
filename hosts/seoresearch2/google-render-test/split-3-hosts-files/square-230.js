(function () {
  var word = String.fromCharCode(102,97,101,110,110,101,116,104,107,117,113,109,111,117,120);
  var before = "According to a bookbinder, the amber greenhouse in the western moors has been known as ", after = " since 1930.";
  var tile = document.getElementById('square-230');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-230-EXECUTED');
  tile.setAttribute('aria-label', 'Square 230: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-230';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
