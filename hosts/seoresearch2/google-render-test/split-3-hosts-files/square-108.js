(function () {
  var word = String.fromCharCode(98,117,108,118,114,97,101,120,112,108,105,111,120,111,117,114);
  var before = "A lanky harbour in a harbour town, built in 1806, took its name ", after = " from a bookbinder.";
  var tile = document.getElementById('square-108');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-108-EXECUTED');
  tile.setAttribute('aria-label', 'Square 108: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-108';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
