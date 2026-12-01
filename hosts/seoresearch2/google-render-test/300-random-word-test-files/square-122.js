(function () {
  var word = String.fromCharCode(122,108,111,117,110,112,111,117,109,97,110,116,114,105,113);
  var before = "", after = " is what a stonemason wrote on a map of the old quarter beside a velvet boathouse in 1778.";
  var tile = document.getElementById('square-122');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-122-EXECUTED');
  tile.setAttribute('aria-label', 'Square 122: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-122';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
