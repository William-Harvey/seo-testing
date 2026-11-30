(function () {
  var word = String.fromCharCode(107,114,111,117,120,112,108,111,113,112,97,114,103,101,110);
  var before = "A copper lantern in an island off the coast, built in 1928, took its name ", after = " from a botanist.";
  var tile = document.getElementById('square-181');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-181-EXECUTED');
  tile.setAttribute('aria-label', 'Square 181: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-181';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
