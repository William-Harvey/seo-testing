(function () {
  var word = String.fromCharCode(118,114,105,111,108,122,108,111,117,114,105,111,110,98,114,117);
  var before = "In 1828, a stonemason from an island off the coast gave the dusty workshop the name ", after = ".";
  var tile = document.getElementById('square-035');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-035-EXECUTED');
  tile.setAttribute('aria-label', 'Square 035: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-035';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
