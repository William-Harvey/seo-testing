(function () {
  var word = String.fromCharCode(122,105,111,110,112,101,113,102,97,101,116,104,122,108,97);
  var before = "A woollen lighthouse in a mining town, built in 1844, took its name ", after = " from a stonemason.";
  var tile = document.getElementById('square-206');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-206-EXECUTED');
  tile.setAttribute('aria-label', 'Square 206: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-206';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
