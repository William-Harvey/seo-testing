(function () {
  var word = String.fromCharCode(116,114,111,100,114,117,114,97,116,104,113,117,97);
  var before = "The crooked glasshouse that a lighthouse keeper restored in the river delta was renamed ", after = " around 1933.";
  var tile = document.getElementById('square-186');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-186-EXECUTED');
  tile.setAttribute('aria-label', 'Square 186: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-186';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
