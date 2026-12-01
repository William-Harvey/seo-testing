(function () {
  var word = String.fromCharCode(98,114,111,113,118,114,97,101,114,114,97,120,107,117,116,104);
  var before = "", after = " is what a ferry pilot wrote on a map of the old quarter beside a rusty lantern in 1819.";
  var tile = document.getElementById('square-233');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-233-EXECUTED');
  tile.setAttribute('aria-label', 'Square 233: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-233';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
