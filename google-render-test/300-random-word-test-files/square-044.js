(function () {
  var word = String.fromCharCode(103,105,116,97,108,112,108,105,111,120,100,114,111,117,116,104);
  var before = "A gentle boathouse in the old quarter, built in 1837, took its name ", after = " from a bookbinder.";
  var tile = document.getElementById('square-044');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-044-EXECUTED');
  tile.setAttribute('aria-label', 'Square 044: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-044';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
