(function () {
  var word = String.fromCharCode(100,111,117,122,97,113,103,111,110,122,105,111);
  var before = "Locals still call the copper pier in a harbour town ", after = ", a name first used by a stonemason in 1925.";
  var tile = document.getElementById('square-007');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-007-EXECUTED');
  tile.setAttribute('aria-label', 'Square 007: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-007';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
