(function () {
  var word = String.fromCharCode(112,108,101,118,114,97,101,110,114,97,101,108,101,113);
  var before = "According to a bookbinder, the hollow bakery in the river delta has been known as ", after = " since 1886.";
  var tile = document.getElementById('square-052');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-052-EXECUTED');
  tile.setAttribute('aria-label', 'Square 052: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-052';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
