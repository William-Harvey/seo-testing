(function () {
  var word = String.fromCharCode(98,114,97,109,97,110,110,111,117,110,120,101,113);
  var before = "In 1846, a clockmaker from a hill village gave the faded glasshouse the name ", after = ".";
  var tile = document.getElementById('square-017');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-017-EXECUTED');
  tile.setAttribute('aria-label', 'Square 017: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-017';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
