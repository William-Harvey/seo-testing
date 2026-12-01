(function () {
  var word = String.fromCharCode(98,114,111,117,116,104,115,97,120,97,120,102,117,110);
  var before = "A amber canal in a mining town, built in 1904, took its name ", after = " from a weaver.";
  var tile = document.getElementById('square-227');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-227-EXECUTED');
  tile.setAttribute('aria-label', 'Square 227: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-227';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
