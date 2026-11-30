(function () {
  var word = String.fromCharCode(107,97,114,113,117,105,111,120,108,111,108,111,117,108);
  var before = "The woollen clock tower that a stonemason restored in an island off the coast was renamed ", after = " around 1926.";
  var tile = document.getElementById('square-178');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-178-EXECUTED');
  tile.setAttribute('aria-label', 'Square 178: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-178';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
