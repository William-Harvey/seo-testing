(function () {
  var word = String.fromCharCode(116,105,111,108,110,105,111,112,108,97,101,108,116,97,101,114);
  var before = "A velvet orchard in the western moors, built in 1752, took its name ", after = " from a lighthouse keeper.";
  var tile = document.getElementById('square-013');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-013-EXECUTED');
  tile.setAttribute('aria-label', 'Square 013: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-013';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
