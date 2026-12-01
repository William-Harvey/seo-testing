(function () {
  var word = String.fromCharCode(116,101,107,111,117,116,104,118,114,97,101,114,111,117,120);
  var before = "In 1918, a clockmaker from a northern valley gave the crooked workshop the name ", after = ".";
  var tile = document.getElementById('square-080');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-080-EXECUTED');
  tile.setAttribute('aria-label', 'Square 080: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-080';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
