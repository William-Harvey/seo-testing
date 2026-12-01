(function () {
  var word = String.fromCharCode(112,117,120,110,105,111,113,100,114,111,117,120,115,111,117,110);
  var before = "Locals still call the crooked bakery in a northern valley ", after = ", a name first used by a weaver in 1749.";
  var tile = document.getElementById('square-049');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-049-EXECUTED');
  tile.setAttribute('aria-label', 'Square 049: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-049';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
