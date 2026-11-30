(function () {
  var word = String.fromCharCode(110,111,108,110,111,117,120,116,114,105,111,120,98,105,114);
  var before = "Locals still call the crooked pier in the western moors ", after = ", a name first used by a ferry pilot in 1941.";
  var tile = document.getElementById('square-186');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-186-EXECUTED');
  tile.setAttribute('aria-label', 'Square 186: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-186';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
