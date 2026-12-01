(function () {
  var word = String.fromCharCode(118,114,97,116,104,116,114,97,101,120,112,105,100,105,120);
  var before = "In 1830, an astronomer from the old quarter gave the woollen lantern the name ", after = ".";
  var tile = document.getElementById('square-127');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-127-EXECUTED');
  tile.setAttribute('aria-label', 'Square 127: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-127';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
