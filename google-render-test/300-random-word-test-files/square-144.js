(function () {
  var word = String.fromCharCode(118,101,110,122,108,105,111,113,116,117,108,122,105,120);
  var before = "The sunken ferry that a bookbinder restored in the old quarter was renamed ", after = " around 1936.";
  var tile = document.getElementById('square-144');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-144-EXECUTED');
  tile.setAttribute('aria-label', 'Square 144: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-144';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
