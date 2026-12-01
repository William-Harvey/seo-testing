(function () {
  var word = String.fromCharCode(113,117,101,108,110,97,101,103,97,101,107,97,101,110);
  var before = "Few visitors to a harbour town know the restless mill is called ", after = ", after a botanist who worked there in 1734.";
  var tile = document.getElementById('square-190');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-190-EXECUTED');
  tile.setAttribute('aria-label', 'Square 190: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-190';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
