(function () {
  var word = String.fromCharCode(100,114,97,101,107,117,116,104,116,105,111,120,107,114,111);
  var before = "", after = " is what a botanist wrote on a map of the old quarter beside a faded chapel in 1778.";
  var tile = document.getElementById('square-039');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-039-EXECUTED');
  tile.setAttribute('aria-label', 'Square 039: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-039';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
