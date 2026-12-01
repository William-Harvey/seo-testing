(function () {
  var word = String.fromCharCode(102,97,101,112,101,110,114,105,111,112,111,110);
  var before = "A patient lighthouse in the western moors, built in 1895, took its name ", after = " from a botanist.";
  var tile = document.getElementById('square-077');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-077-EXECUTED');
  tile.setAttribute('aria-label', 'Square 077: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-077';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
