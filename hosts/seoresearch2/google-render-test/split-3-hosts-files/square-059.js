(function () {
  var word = String.fromCharCode(118,97,101,114,116,114,101,107,114,105,103,111,110);
  var before = "In 1927, a bookbinder from an island off the coast gave the hollow lighthouse the name ", after = ".";
  var tile = document.getElementById('square-059');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-059-EXECUTED');
  tile.setAttribute('aria-label', 'Square 059: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-059';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
