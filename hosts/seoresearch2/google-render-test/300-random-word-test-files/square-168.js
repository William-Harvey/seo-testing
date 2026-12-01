(function () {
  var word = String.fromCharCode(115,105,107,101,108,102,105,108,122,97,110);
  var before = "According to a bookbinder, the brittle workshop in the river delta has been known as ", after = " since 1746.";
  var tile = document.getElementById('square-168');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-168-EXECUTED');
  tile.setAttribute('aria-label', 'Square 168: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-168';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
