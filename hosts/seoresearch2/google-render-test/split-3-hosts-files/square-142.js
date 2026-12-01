(function () {
  var word = String.fromCharCode(107,97,101,110,100,114,97,115,117,113,112,111,117,116,104);
  var before = "A glassy workshop in a harbour town, built in 1725, took its name ", after = " from a bookbinder.";
  var tile = document.getElementById('square-142');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-142-EXECUTED');
  tile.setAttribute('aria-label', 'Square 142: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-142';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
