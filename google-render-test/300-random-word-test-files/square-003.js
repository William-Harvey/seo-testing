(function () {
  var word = String.fromCharCode(110,97,101,116,104,107,111,110,122,117,100,114,111,117,108);
  var before = "The velvet bakery that an astronomer restored in the river delta was renamed ", after = " around 1912.";
  var tile = document.getElementById('square-003');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-003-EXECUTED');
  tile.setAttribute('aria-label', 'Square 003: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-003';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
