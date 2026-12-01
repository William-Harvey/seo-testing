(function () {
  var word = String.fromCharCode(116,114,105,110,113,117,111,117,114,107,114,117,110,107,111,117);
  var before = "Locals still call the dusty library in the river delta ", after = ", a name first used by a bookbinder in 1821.";
  var tile = document.getElementById('square-236');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-236-EXECUTED');
  tile.setAttribute('aria-label', 'Square 236: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-236';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
