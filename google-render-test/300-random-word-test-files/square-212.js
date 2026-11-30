(function () {
  var word = String.fromCharCode(107,97,101,108,113,117,117,108,118,105,111,113,112,108,97,113);
  var before = "Locals still call the copper lantern in the old quarter ", after = ", a name first used by a clockmaker in 1725.";
  var tile = document.getElementById('square-212');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-212-EXECUTED');
  tile.setAttribute('aria-label', 'Square 212: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-212';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
