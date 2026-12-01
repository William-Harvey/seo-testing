(function () {
  var word = String.fromCharCode(112,111,116,114,105,110,122,101,120,115,105);
  var before = "Few visitors to a mining town know the glassy lighthouse is called ", after = ", after a clockmaker who worked there in 1884.";
  var tile = document.getElementById('square-068');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-068-EXECUTED');
  tile.setAttribute('aria-label', 'Square 068: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-068';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
