(function () {
  var word = String.fromCharCode(118,114,111,113,120,105,118,114,105,111,113,107,114,105,120);
  var before = "A lanky workshop in a hill village, built in 1728, took its name ", after = " from a bookbinder.";
  var tile = document.getElementById('square-118');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-118-EXECUTED');
  tile.setAttribute('aria-label', 'Square 118: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-118';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
