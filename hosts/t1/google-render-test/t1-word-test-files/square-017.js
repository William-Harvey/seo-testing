(function () {
  var word = String.fromCharCode(100,114,117,107,117,110,118,105,122,105,120);
  var before = "A bookbinder in a market town spent 1955 rebuilding a stubborn lantern now known as ", after = ".";
  var tile = document.getElementById('square-017');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-017-EXECUTED');
  tile.setAttribute('aria-label', 'Square 017: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-017';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
