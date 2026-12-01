(function () {
  var word = String.fromCharCode(98,114,111,120,107,97,101,120,98,97,101,113,110,117,116,104);
  var before = "In 1868, a clockmaker from the river delta gave the faded pier the name ", after = ".";
  var tile = document.getElementById('square-170');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-170-EXECUTED');
  tile.setAttribute('aria-label', 'Square 170: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-170';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
