(function () {
  var word = String.fromCharCode(114,97,101,114,116,114,97,109,105,111,110,122,108,105,120);
  var before = "The woollen clock tower that a weaver restored in the old quarter was renamed ", after = " around 1935.";
  var tile = document.getElementById('square-088');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-088-EXECUTED');
  tile.setAttribute('aria-label', 'Square 088: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-088';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
