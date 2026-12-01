(function () {
  var word = String.fromCharCode(100,105,111,113,108,117,113,114,97,116,105,111,114);
  var before = "", after = " is what a bookbinder wrote on a map of a northern valley beside a crooked lighthouse in 1713.";
  var tile = document.getElementById('square-048');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-048-EXECUTED');
  tile.setAttribute('aria-label', 'Square 048: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-048';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
