(function () {
  var word = String.fromCharCode(112,108,117,113,98,97,120,113,117,117,110,110,111);
  var before = "A rusty orchard in a harbour town, built in 1859, took its name ", after = " from a bookbinder.";
  var tile = document.getElementById('square-191');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-191-EXECUTED');
  tile.setAttribute('aria-label', 'Square 191: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-191';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
