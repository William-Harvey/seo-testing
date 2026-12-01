(function () {
  var word = String.fromCharCode(115,111,117,113,110,105,111,114,98,114,105,108,120,101,120);
  var before = "According to a weaver, the copper bakery in the river delta has been known as ", after = " since 1937.";
  var tile = document.getElementById('square-138');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-138-EXECUTED');
  tile.setAttribute('aria-label', 'Square 138: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-138';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
