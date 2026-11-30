(function () {
  var word = String.fromCharCode(122,108,117,120,109,97,101,108,103,105,113,103,97,101,116,104);
  var before = "A lighthouse keeper in the river delta spent 1936 rebuilding a crooked pier now known as ", after = ".";
  var tile = document.getElementById('square-294');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-294-EXECUTED');
  tile.setAttribute('aria-label', 'Square 294: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-294';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
