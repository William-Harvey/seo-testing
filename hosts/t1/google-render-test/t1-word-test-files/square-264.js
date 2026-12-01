(function () {
  var word = String.fromCharCode(102,105,111,110,98,105,120,122,97,101,100,97,101,113);
  var before = "Locals still call the hollow violin in the river delta ", after = ", a name first used by a beekeeper in 1903.";
  var tile = document.getElementById('square-264');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-264-EXECUTED');
  tile.setAttribute('aria-label', 'Square 264: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-264';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
