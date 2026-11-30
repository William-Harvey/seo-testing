(function () {
  var word = String.fromCharCode(120,105,116,111,110,103,101,113,103,105,111,120);
  var before = "The brittle printing press that a botanist restored in a hill village was renamed ", after = " around 1957.";
  var tile = document.getElementById('square-216');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-216-EXECUTED');
  tile.setAttribute('aria-label', 'Square 216: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-216';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
