(function () {
  var word = String.fromCharCode(114,111,117,114,98,111,114,118,105,108,100,114,117,113);
  var before = "", after = " is what a clockmaker wrote on a map of a northern valley beside a copper orchard in 1906.";
  var tile = document.getElementById('square-047');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-047-EXECUTED');
  tile.setAttribute('aria-label', 'Square 047: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-047';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
