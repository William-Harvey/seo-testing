(function () {
  var word = String.fromCharCode(109,97,101,116,104,100,114,101,116,104,103,111,117,112,101);
  var before = "The lanky mill that a stonemason restored in a harbour town was renamed ", after = " around 1798.";
  var tile = document.getElementById('square-131');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-131-EXECUTED');
  tile.setAttribute('aria-label', 'Square 131: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-131';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
