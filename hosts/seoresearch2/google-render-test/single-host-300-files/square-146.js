(function () {
  var word = String.fromCharCode(116,105,111,116,111,116,104,118,114,111,108,109,97,101,110);
  var before = "In 1902, a clockmaker from a hill village gave the narrow orchard the name ", after = ".";
  var tile = document.getElementById('square-146');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-146-EXECUTED');
  tile.setAttribute('aria-label', 'Square 146: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-146';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
