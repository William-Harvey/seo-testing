(function () {
  var word = String.fromCharCode(113,117,101,103,117,120,102,117,113,98,114,105);
  var before = "", after = " is what a bookbinder wrote on a map of a northern valley beside a brittle bakery in 1945.";
  var tile = document.getElementById('square-084');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-084-EXECUTED');
  tile.setAttribute('aria-label', 'Square 084: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-084';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
