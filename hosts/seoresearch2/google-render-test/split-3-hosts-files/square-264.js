(function () {
  var word = String.fromCharCode(113,117,111,117,102,117,122,108,111,120,114,117,108);
  var before = "In 1720, a lighthouse keeper from the river delta gave the rusty observatory the name ", after = ".";
  var tile = document.getElementById('square-264');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-264-EXECUTED');
  tile.setAttribute('aria-label', 'Square 264: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-264';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
