(function () {
  var word = String.fromCharCode(114,117,113,122,105,111,116,104,110,97,120,107,114,105,111,114);
  var before = "", after = " is what a bookbinder wrote on a map of an island off the coast beside a brittle quarry in 1805.";
  var tile = document.getElementById('square-031');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-031-EXECUTED');
  tile.setAttribute('aria-label', 'Square 031: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-031';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
