(function () {
  var word = String.fromCharCode(120,97,116,104,112,111,117,114,102,111,116,104,103,111,117,120);
  var before = "Locals still call the rusty canal in a hill village ", after = ", a name first used by a clockmaker in 1742.";
  var tile = document.getElementById('square-010');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-010-EXECUTED');
  tile.setAttribute('aria-label', 'Square 010: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-010';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
