(function () {
  var word = String.fromCharCode(120,111,117,114,112,105,111,108,105,111,110,120,105,111);
  var before = "", after = " is what a ferry pilot wrote on a map of a hill village beside a sunken lighthouse in 1898.";
  var tile = document.getElementById('square-033');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-033-EXECUTED');
  tile.setAttribute('aria-label', 'Square 033: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-033';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
