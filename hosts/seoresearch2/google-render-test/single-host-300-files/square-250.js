(function () {
  var word = String.fromCharCode(112,108,111,114,103,97,101,120,118,105,113,98,105,114);
  var before = "A glassy harbour in an island off the coast, built in 1877, took its name ", after = " from a beekeeper.";
  var tile = document.getElementById('square-250');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-250-EXECUTED');
  tile.setAttribute('aria-label', 'Square 250: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-250';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
