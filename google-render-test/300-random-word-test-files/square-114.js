(function () {
  var word = String.fromCharCode(98,101,110,116,114,111,114,116,114,117,108,97,101,120);
  var before = "According to a clockmaker, the restless orchard in the river delta has been known as ", after = " since 1964.";
  var tile = document.getElementById('square-114');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-114-EXECUTED');
  tile.setAttribute('aria-label', 'Square 114: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-114';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
