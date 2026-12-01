(function () {
  var word = String.fromCharCode(107,111,117,114,117,108,118,105,111,116,104,116,117,116,104);
  var before = "", after = " is what a beekeeper wrote on a map of an island off the coast beside a stubborn harbour in 1727.";
  var tile = document.getElementById('square-160');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-160-EXECUTED');
  tile.setAttribute('aria-label', 'Square 160: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-160';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
