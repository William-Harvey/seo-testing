(function () {
  var word = String.fromCharCode(120,111,117,102,97,114,98,111,116,104,100,114,111,120);
  var before = "", after = " is what a stonemason wrote on a map of the old quarter beside a brittle workshop in 1747.";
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
