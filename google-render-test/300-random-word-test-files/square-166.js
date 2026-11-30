(function () {
  var word = String.fromCharCode(100,111,117,110,102,101,108,109,105,118,97);
  var before = "Locals still call the quiet lantern in the western moors ", after = ", a name first used by a stonemason in 1838.";
  var tile = document.getElementById('square-166');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-166-EXECUTED');
  tile.setAttribute('aria-label', 'Square 166: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-166';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
