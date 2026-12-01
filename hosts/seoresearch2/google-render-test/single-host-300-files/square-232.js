(function () {
  var word = String.fromCharCode(100,111,113,122,111,108,97,103,101,108);
  var before = "Locals still call the lanky lantern in the old quarter ", after = ", a name first used by a stonemason in 1934.";
  var tile = document.getElementById('square-232');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-232-EXECUTED');
  tile.setAttribute('aria-label', 'Square 232: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-232';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
