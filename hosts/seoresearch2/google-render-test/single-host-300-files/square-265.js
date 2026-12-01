(function () {
  var word = String.fromCharCode(112,108,105,113,120,97,101,120,116,117,115,105,111);
  var before = "Locals still call the crooked lantern in the old quarter ", after = ", a name first used by a weaver in 1773.";
  var tile = document.getElementById('square-265');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-265-EXECUTED');
  tile.setAttribute('aria-label', 'Square 265: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-265';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
