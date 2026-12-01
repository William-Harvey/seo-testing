(function () {
  var word = String.fromCharCode(115,111,115,105,113,107,114,117,113,100,114,111,117,114);
  var before = "In 1908, a stonemason from an island off the coast gave the gentle clock tower the name ", after = ".";
  var tile = document.getElementById('square-265');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-265-EXECUTED');
  tile.setAttribute('aria-label', 'Square 265: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-265';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
