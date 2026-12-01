(function () {
  var word = String.fromCharCode(112,101,116,104,98,105,111,116,104,112,108,97,101,114,108,105);
  var before = "A cartographer in a market town spent 1948 rebuilding a sunken pier now known as ", after = ".";
  var tile = document.getElementById('square-048');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-048-EXECUTED');
  tile.setAttribute('aria-label', 'Square 048: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-048';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
