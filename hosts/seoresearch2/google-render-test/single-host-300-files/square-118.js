(function () {
  var word = String.fromCharCode(122,105,111,108,115,111,108,116,105,111,116,104,108,97,108);
  var before = "Few visitors to an island off the coast know the lanky violin is called ", after = ", after a stonemason who worked there in 1728.";
  var tile = document.getElementById('square-118');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-118-EXECUTED');
  tile.setAttribute('aria-label', 'Square 118: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-118';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
