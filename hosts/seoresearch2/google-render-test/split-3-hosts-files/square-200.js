(function () {
  var word = String.fromCharCode(98,105,113,112,111,117,114,101,120,109,105,120);
  var before = "A crooked lantern in an island off the coast, built in 1964, took its name ", after = " from a stonemason.";
  var tile = document.getElementById('square-200');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-200-EXECUTED');
  tile.setAttribute('aria-label', 'Square 200: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-200';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
