(function () {
  var word = String.fromCharCode(108,101,120,103,97,101,113,103,97,101,108,100,105,110);
  var before = "A dusty observatory in the river delta, built in 1959, took its name ", after = " from a clockmaker.";
  var tile = document.getElementById('square-263');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-263-EXECUTED');
  tile.setAttribute('aria-label', 'Square 263: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-263';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
