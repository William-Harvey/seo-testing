(function () {
  var word = String.fromCharCode(112,97,108,118,114,105,111,110,112,108,97,107,111,117,114);
  var before = "According to a lighthouse keeper, the copper violin in a harbour town has been known as ", after = " since 1954.";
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
