(function () {
  var word = String.fromCharCode(118,114,101,116,104,118,105,120,118,97,101,114,102,97,114);
  var before = "", after = " is what a botanist wrote on a map of a harbour town beside a silver harbour in 1917.";
  var tile = document.getElementById('square-221');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-221-EXECUTED');
  tile.setAttribute('aria-label', 'Square 221: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-221';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
