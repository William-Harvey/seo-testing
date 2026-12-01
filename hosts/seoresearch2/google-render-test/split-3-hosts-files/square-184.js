(function () {
  var word = String.fromCharCode(102,97,110,116,114,117,120,114,111,113,122,97);
  var before = "Locals still call the woollen canal in a harbour town ", after = ", a name first used by a lighthouse keeper in 1931.";
  var tile = document.getElementById('square-184');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-184-EXECUTED');
  tile.setAttribute('aria-label', 'Square 184: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-184';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
