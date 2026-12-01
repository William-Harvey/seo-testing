(function () {
  var word = String.fromCharCode(103,111,117,122,97,101,113,100,114,105,114,113,117,97);
  var before = "A hollow violin in a harbour town, built in 1860, took its name ", after = " from a cartographer.";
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
