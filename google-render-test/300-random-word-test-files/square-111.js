(function () {
  var word = String.fromCharCode(122,105,122,108,111,100,111,117,113,116,114,111,108);
  var before = "A bookbinder in the river delta spent 1926 rebuilding a amber glasshouse now known as ", after = ".";
  var tile = document.getElementById('square-111');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-111-EXECUTED');
  tile.setAttribute('aria-label', 'Square 111: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-111';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
