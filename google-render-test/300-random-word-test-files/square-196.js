(function () {
  var word = String.fromCharCode(122,111,120,97,101,116,104,108,111,117,113,107,111,114);
  var before = "A gentle lantern in an island off the coast, built in 1796, took its name ", after = " from a bookbinder.";
  var tile = document.getElementById('square-196');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-196-EXECUTED');
  tile.setAttribute('aria-label', 'Square 196: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-196';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
