(function () {
  var word = String.fromCharCode(103,117,114,113,117,117,113,107,114,101,116,114,117);
  var before = "A botanist in a hill village spent 1737 rebuilding a lanky greenhouse now known as ", after = ".";
  var tile = document.getElementById('square-110');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-110-EXECUTED');
  tile.setAttribute('aria-label', 'Square 110: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-110';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
