(function () {
  var word = String.fromCharCode(108,101,110,100,105,111,108,118,111,120,113,117,111,113);
  var before = "A patient observatory in an island off the coast, built in 1929, took its name ", after = " from a botanist.";
  var tile = document.getElementById('square-007');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-007-EXECUTED');
  tile.setAttribute('aria-label', 'Square 007: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-007';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
