(function () {
  var word = String.fromCharCode(118,101,110,100,114,97,113,113,117,111,117,110,118,114,105);
  var before = "", after = " is what a bookbinder wrote on a map of a harbour town beside a quiet ferry in 1890.";
  var tile = document.getElementById('square-082');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-082-EXECUTED');
  tile.setAttribute('aria-label', 'Square 082: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-082';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
