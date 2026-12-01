(function () {
  var word = String.fromCharCode(114,97,116,104,100,97,110,103,105,114,110,105,110);
  var before = "An astronomer in the river delta spent 1722 rebuilding a lanky chapel now known as ", after = ".";
  var tile = document.getElementById('square-037');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-037-EXECUTED');
  tile.setAttribute('aria-label', 'Square 037: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-037';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
