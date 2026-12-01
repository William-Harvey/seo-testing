(function () {
  var word = String.fromCharCode(115,105,116,104,122,97,101,113,103,105,113,122,108,111);
  var before = "", after = " is what an astronomer wrote on a map of a market town beside a brittle orchard in 1801.";
  var tile = document.getElementById('square-101');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-101-EXECUTED');
  tile.setAttribute('aria-label', 'Square 101: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-101';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
