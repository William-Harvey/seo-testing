(function () {
  var word = String.fromCharCode(112,108,117,107,101,110,117,110,116,114,97,110);
  var before = "Few visitors to a mining town know the rusty printing press is called ", after = ", after a botanist who worked there in 1930.";
  var tile = document.getElementById('square-070');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-070-EXECUTED');
  tile.setAttribute('aria-label', 'Square 070: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-070';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
