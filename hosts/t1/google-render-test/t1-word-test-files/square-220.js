(function () {
  var word = String.fromCharCode(116,114,97,101,113,118,105,120,118,114,105,111,116,111,117,113);
  var before = "", after = " is what a botanist wrote on a map of the river delta beside a sunken mill in 1783.";
  var tile = document.getElementById('square-220');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-220-EXECUTED');
  tile.setAttribute('aria-label', 'Square 220: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-220';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
