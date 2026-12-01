(function () {
  var word = String.fromCharCode(116,111,117,108,114,97,108,98,114,105,111,116,104,116,105,111);
  var before = "Locals still call the lanky bakery in a northern valley ", after = ", a name first used by a weaver in 1897.";
  var tile = document.getElementById('square-237');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-237-EXECUTED');
  tile.setAttribute('aria-label', 'Square 237: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-237';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
