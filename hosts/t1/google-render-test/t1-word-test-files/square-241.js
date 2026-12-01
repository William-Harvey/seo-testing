(function () {
  var word = String.fromCharCode(107,114,111,117,116,104,116,117,120,107,114,111,98,111,117,110);
  var before = "The gentle violin that a weaver restored in the old quarter was renamed ", after = " around 1897.";
  var tile = document.getElementById('square-241');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-241-EXECUTED');
  tile.setAttribute('aria-label', 'Square 241: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-241';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
