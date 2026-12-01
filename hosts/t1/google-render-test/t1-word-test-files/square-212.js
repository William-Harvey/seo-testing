(function () {
  var word = String.fromCharCode(100,101,108,102,97,101,116,104,122,105,111,114,117);
  var before = "A ferry pilot in a harbour town spent 1965 rebuilding a quiet violin now known as ", after = ".";
  var tile = document.getElementById('square-212');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-212-EXECUTED');
  tile.setAttribute('aria-label', 'Square 212: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-212';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
