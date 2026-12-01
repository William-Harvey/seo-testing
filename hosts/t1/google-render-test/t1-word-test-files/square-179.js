(function () {
  var word = String.fromCharCode(108,97,110,107,97,101,122,97,113,107,114,97);
  var before = "According to a stonemason, the brittle glasshouse in an island off the coast has been known as ", after = " since 1913.";
  var tile = document.getElementById('square-179');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-179-EXECUTED');
  tile.setAttribute('aria-label', 'Square 179: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-179';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
