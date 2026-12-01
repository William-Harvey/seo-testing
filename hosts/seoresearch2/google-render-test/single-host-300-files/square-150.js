(function () {
  var word = String.fromCharCode(103,111,118,111,117,114,98,97,101,113,110,111,120);
  var before = "Locals still call the copper bakery in a harbour town ", after = ", a name first used by a cartographer in 1827.";
  var tile = document.getElementById('square-150');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-150-EXECUTED');
  tile.setAttribute('aria-label', 'Square 150: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-150';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
