(function () {
  var word = String.fromCharCode(116,114,97,120,112,105,110,107,114,97,101,108,111,117,114);
  var before = "In 1894, a bookbinder from a market town gave the hollow mill the name ", after = ".";
  var tile = document.getElementById('square-142');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-142-EXECUTED');
  tile.setAttribute('aria-label', 'Square 142: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-142';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
