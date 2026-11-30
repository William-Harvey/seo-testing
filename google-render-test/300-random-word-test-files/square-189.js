(function () {
  var word = String.fromCharCode(98,97,114,100,114,111,113,103,117,118,101);
  var before = "", after = " is what a bookbinder wrote on a map of an island off the coast beside a dusty boathouse in 1828.";
  var tile = document.getElementById('square-189');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-189-EXECUTED');
  tile.setAttribute('aria-label', 'Square 189: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-189';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
