(function () {
  var word = String.fromCharCode(112,111,114,116,114,97,118,111,117,110,113,117,117,110);
  var before = "According to a bookbinder, the sunken ferry in the river delta has been known as ", after = " since 1906.";
  var tile = document.getElementById('square-284');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-284-EXECUTED');
  tile.setAttribute('aria-label', 'Square 284: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-284';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
