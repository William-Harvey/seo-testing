(function () {
  var word = String.fromCharCode(112,108,117,116,104,108,105,111,120,98,114,105,113,118,111,117);
  var before = "In 1877, a beekeeper from a harbour town gave the woollen observatory the name ", after = ".";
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
