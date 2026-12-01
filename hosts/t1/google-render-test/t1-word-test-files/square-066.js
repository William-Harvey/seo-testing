(function () {
  var word = String.fromCharCode(108,97,101,114,116,114,101,114,116,117,110,120,97,101,120);
  var before = "In 1803, a clockmaker from a hill village gave the brittle lighthouse the name ", after = ".";
  var tile = document.getElementById('square-066');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-066-EXECUTED');
  tile.setAttribute('aria-label', 'Square 066: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-066';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
