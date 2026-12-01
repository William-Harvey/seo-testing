(function () {
  var word = String.fromCharCode(122,108,97,109,105,110,114,111,117,108,112,105,111,116,104);
  var before = "A patient harbour in the river delta, built in 1797, took its name ", after = " from a bookbinder.";
  var tile = document.getElementById('square-096');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-096-EXECUTED');
  tile.setAttribute('aria-label', 'Square 096: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-096';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
