(function () {
  var word = String.fromCharCode(103,117,100,117,108,116,97,101,120,114,111,116,104);
  var before = "In 1824, a botanist from a hill village gave the faded library the name ", after = ".";
  var tile = document.getElementById('square-089');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-089-EXECUTED');
  tile.setAttribute('aria-label', 'Square 089: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-089';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
