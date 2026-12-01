(function () {
  var word = String.fromCharCode(98,114,97,101,114,116,97,110,98,111,108,115,101,114);
  var before = "", after = " is what a stonemason wrote on a map of the western moors beside a quiet lighthouse in 1718.";
  var tile = document.getElementById('square-136');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-136-EXECUTED');
  tile.setAttribute('aria-label', 'Square 136: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-136';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
