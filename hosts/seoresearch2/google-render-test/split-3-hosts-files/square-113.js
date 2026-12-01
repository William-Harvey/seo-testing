(function () {
  var word = String.fromCharCode(113,117,105,111,116,104,114,97,101,113,107,105,98,114,105,111);
  var before = "In 1955, a clockmaker from the river delta gave the brittle lantern the name ", after = ".";
  var tile = document.getElementById('square-113');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-113-EXECUTED');
  tile.setAttribute('aria-label', 'Square 113: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-113';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
