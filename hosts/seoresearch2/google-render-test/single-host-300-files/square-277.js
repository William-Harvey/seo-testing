(function () {
  var word = String.fromCharCode(112,97,120,115,101,116,104,116,114,117,103,97,114);
  var before = "In 1968, a bookbinder from a market town gave the sunken pier the name ", after = ".";
  var tile = document.getElementById('square-277');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-277-EXECUTED');
  tile.setAttribute('aria-label', 'Square 277: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-277';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
