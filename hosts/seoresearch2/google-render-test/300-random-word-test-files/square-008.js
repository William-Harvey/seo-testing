(function () {
  var word = String.fromCharCode(114,97,101,122,108,97,114,102,97,101,116,104,122,108,101);
  var before = "A beekeeper in the old quarter spent 1827 rebuilding a copper printing press now known as ", after = ".";
  var tile = document.getElementById('square-008');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-008-EXECUTED');
  tile.setAttribute('aria-label', 'Square 008: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-008';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
