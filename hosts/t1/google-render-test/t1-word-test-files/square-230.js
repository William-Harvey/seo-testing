(function () {
  var word = String.fromCharCode(122,117,120,118,114,111,117,118,97,108,116,114,97,101);
  var before = "A lighthouse keeper in the river delta spent 1806 rebuilding a rusty chapel now known as ", after = ".";
  var tile = document.getElementById('square-230');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-230-EXECUTED');
  tile.setAttribute('aria-label', 'Square 230: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-230';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
