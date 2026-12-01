(function () {
  var word = String.fromCharCode(118,97,101,109,117,116,105,120,100,114,117,110);
  var before = "Few visitors to an island off the coast know the hollow greenhouse is called ", after = ", after a stonemason who worked there in 1773.";
  var tile = document.getElementById('square-111');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-111-EXECUTED');
  tile.setAttribute('aria-label', 'Square 111: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-111';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
