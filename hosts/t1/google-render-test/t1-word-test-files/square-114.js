(function () {
  var word = String.fromCharCode(113,117,101,113,109,111,117,120,114,97,120,98,105);
  var before = "Locals still call the amber harbour in the old quarter ", after = ", a name first used by a cartographer in 1712.";
  var tile = document.getElementById('square-114');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-114-EXECUTED');
  tile.setAttribute('aria-label', 'Square 114: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-114';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
