(function () {
  var word = String.fromCharCode(98,114,117,110,97,101,115,105,111,112,105,111,108);
  var before = "Locals still call the crooked violin in the old quarter ", after = ", a name first used by a cartographer in 1854.";
  var tile = document.getElementById('square-112');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-112-EXECUTED');
  tile.setAttribute('aria-label', 'Square 112: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-112';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
