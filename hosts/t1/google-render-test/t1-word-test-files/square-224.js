(function () {
  var word = String.fromCharCode(107,97,101,116,104,120,111,114,112,108,101,114,111);
  var before = "A stonemason in a harbour town spent 1909 rebuilding a woollen canal now known as ", after = ".";
  var tile = document.getElementById('square-224');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-224-EXECUTED');
  tile.setAttribute('aria-label', 'Square 224: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-224';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
