(function () {
  var word = String.fromCharCode(122,108,111,117,110,97,113,108,111,108,116,114,105,111);
  var before = "", after = " is what a clockmaker wrote on a map of a northern valley beside a dusty lighthouse in 1809.";
  var tile = document.getElementById('square-081');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-081-EXECUTED');
  tile.setAttribute('aria-label', 'Square 081: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-081';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
