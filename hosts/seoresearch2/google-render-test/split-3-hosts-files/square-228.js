(function () {
  var word = String.fromCharCode(112,117,114,97,110,111,117,120,120,97);
  var before = "Locals still call the amber orchard in a hill village ", after = ", a name first used by a bookbinder in 1721.";
  var tile = document.getElementById('square-228');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-228-EXECUTED');
  tile.setAttribute('aria-label', 'Square 228: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-228';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
