(function () {
  var word = String.fromCharCode(116,117,114,102,117,116,104,118,114,111,117,115,111,116,104);
  var before = "The woollen workshop that a weaver restored in the old quarter was renamed ", after = " around 1714.";
  var tile = document.getElementById('square-045');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-045-EXECUTED');
  tile.setAttribute('aria-label', 'Square 045: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-045';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
