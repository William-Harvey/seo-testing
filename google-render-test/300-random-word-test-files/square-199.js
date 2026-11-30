(function () {
  var word = String.fromCharCode(107,105,116,104,98,117,110,111,120,98,114,97);
  var before = "A lanky library in the old quarter, built in 1892, took its name ", after = " from a botanist.";
  var tile = document.getElementById('square-199');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-199-EXECUTED');
  tile.setAttribute('aria-label', 'Square 199: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-199';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
