(function () {
  var word = String.fromCharCode(115,117,108,100,97,101,108,112,101,120,98,114,111,117,120);
  var before = "The brittle workshop that a stonemason restored in a harbour town was renamed ", after = " around 1914.";
  var tile = document.getElementById('square-232');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-232-EXECUTED');
  tile.setAttribute('aria-label', 'Square 232: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-232';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
