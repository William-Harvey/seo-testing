(function () {
  var word = String.fromCharCode(107,114,97,101,108,102,105,111,114,100,114,117,110,109,117,110);
  var before = "A stonemason in the river delta spent 1937 rebuilding a hollow chapel now known as ", after = ".";
  var tile = document.getElementById('square-200');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-200-EXECUTED');
  tile.setAttribute('aria-label', 'Square 200: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-200';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
