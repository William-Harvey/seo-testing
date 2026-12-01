(function () {
  var word = String.fromCharCode(114,117,107,105,111,118,114,117,110,110,97);
  var before = "A patient greenhouse in the old quarter, built in 1846, took its name ", after = " from a lighthouse keeper.";
  var tile = document.getElementById('square-292');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-292-EXECUTED');
  tile.setAttribute('aria-label', 'Square 292: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-292';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
