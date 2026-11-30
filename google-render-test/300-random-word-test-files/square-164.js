(function () {
  var word = String.fromCharCode(116,97,122,105,116,104,98,97,101,110,107,114,101,120);
  var before = "Locals still call the amber violin in the old quarter ", after = ", a name first used by a ferry pilot in 1931.";
  var tile = document.getElementById('square-164');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-164-EXECUTED');
  tile.setAttribute('aria-label', 'Square 164: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-164';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
