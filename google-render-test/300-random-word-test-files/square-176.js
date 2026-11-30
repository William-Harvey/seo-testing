(function () {
  var word = String.fromCharCode(116,117,110,118,114,101,110,110,105,111,102,97,116,104);
  var before = "Locals still call the brittle ferry in the eastern marshes ", after = ", a name first used by a bookbinder in 1958.";
  var tile = document.getElementById('square-176');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-176-EXECUTED');
  tile.setAttribute('aria-label', 'Square 176: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-176';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
