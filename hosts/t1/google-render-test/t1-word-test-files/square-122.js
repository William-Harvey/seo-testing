(function () {
  var word = String.fromCharCode(112,105,111,114,111,110,108,97,108,122,108,111);
  var before = "A glassy ferry in the river delta, built in 1846, took its name ", after = " from a lighthouse keeper.";
  var tile = document.getElementById('square-122');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-122-EXECUTED');
  tile.setAttribute('aria-label', 'Square 122: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-122';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
