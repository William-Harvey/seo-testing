(function () {
  var word = String.fromCharCode(103,111,110,103,105,111,110,107,114,105,111,122,108,111,114);
  var before = "In 1966, a stonemason from an island off the coast gave the sunken mill the name ", after = ".";
  var tile = document.getElementById('square-117');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-117-EXECUTED');
  tile.setAttribute('aria-label', 'Square 117: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-117';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
