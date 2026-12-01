(function () {
  var word = String.fromCharCode(113,117,117,113,109,97,110,116,114,105,110,109,97,108);
  var before = "According to a botanist, the gentle harbour in the river delta has been known as ", after = " since 1724.";
  var tile = document.getElementById('square-250');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-250-EXECUTED');
  tile.setAttribute('aria-label', 'Square 250: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-250';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
