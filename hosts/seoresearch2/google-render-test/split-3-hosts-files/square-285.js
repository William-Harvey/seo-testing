(function () {
  var word = String.fromCharCode(118,111,115,97,101,116,104,113,117,117,118,114,105,111,108);
  var before = "A weaver in a harbour town spent 1883 rebuilding a gentle printing press now known as ", after = ".";
  var tile = document.getElementById('square-285');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-285-EXECUTED');
  tile.setAttribute('aria-label', 'Square 285: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-285';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
