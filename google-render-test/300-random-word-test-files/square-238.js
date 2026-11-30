(function () {
  var word = String.fromCharCode(118,101,110,112,108,105,110,102,117,116,104,116,111,110);
  var before = "Few visitors to the old quarter know the hollow clock tower is called ", after = ", after a beekeeper who worked there in 1961.";
  var tile = document.getElementById('square-238');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-238-EXECUTED');
  tile.setAttribute('aria-label', 'Square 238: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-238';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
