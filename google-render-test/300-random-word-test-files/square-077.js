(function () {
  var word = String.fromCharCode(110,97,110,122,108,105,111,116,104,114,97,113,107,105,111,114);
  var before = "In 1852, a clockmaker from a mining town gave the narrow printing press the name ", after = ".";
  var tile = document.getElementById('square-077');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-077-EXECUTED');
  tile.setAttribute('aria-label', 'Square 077: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-077';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
