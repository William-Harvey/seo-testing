(function () {
  var word = String.fromCharCode(114,97,101,110,110,111,114,111,117,110,113,117,105,111,114);
  var before = "", after = " is what a ferry pilot wrote on a map of a northern valley beside a crooked pier in 1737.";
  var tile = document.getElementById('square-152');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-152-EXECUTED');
  tile.setAttribute('aria-label', 'Square 152: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-152';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
