(function () {
  var word = String.fromCharCode(103,101,114,107,97,114,98,114,105,113,102,97,101,110);
  var before = "The amber lighthouse that a cartographer restored in the old quarter was renamed ", after = " around 1883.";
  var tile = document.getElementById('square-211');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-211-EXECUTED');
  tile.setAttribute('aria-label', 'Square 211: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-211';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
