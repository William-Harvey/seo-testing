(function () {
  var word = String.fromCharCode(114,117,108,113,117,97,98,114,101,122,105,111,116,104);
  var before = "Locals still call the brittle canal in the river delta ", after = ", a name first used by a ferry pilot in 1713.";
  var tile = document.getElementById('square-116');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-116-EXECUTED');
  tile.setAttribute('aria-label', 'Square 116: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-116';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
