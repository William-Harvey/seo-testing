(function () {
  var word = String.fromCharCode(103,111,114,98,111,117,120,116,114,105,111,122,97,101);
  var before = "", after = " is what a beekeeper wrote on a map of the old quarter beside a rusty chapel in 1940.";
  var tile = document.getElementById('square-087');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-087-EXECUTED');
  tile.setAttribute('aria-label', 'Square 087: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-087';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
