(function () {
  var word = String.fromCharCode(112,108,111,117,100,117,114,115,97,110,115,105,113);
  var before = "A silver clock tower in an island off the coast, built in 1740, took its name ", after = " from a stonemason.";
  var tile = document.getElementById('square-096');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-096-EXECUTED');
  tile.setAttribute('aria-label', 'Square 096: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-096';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
