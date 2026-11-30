(function () {
  var word = String.fromCharCode(110,111,117,113,122,117,116,104,116,105,116,105,111,108);
  var before = "A hollow pier in the river delta, built in 1920, took its name ", after = " from a bookbinder.";
  var tile = document.getElementById('square-183');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-183-EXECUTED');
  tile.setAttribute('aria-label', 'Square 183: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-183';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
