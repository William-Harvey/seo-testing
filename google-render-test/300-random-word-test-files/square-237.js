(function () {
  var word = String.fromCharCode(120,117,108,114,97,108,100,111,117,114,100,114,101);
  var before = "", after = " is what a lighthouse keeper wrote on a map of the old quarter beside a rusty canal in 1792.";
  var tile = document.getElementById('square-237');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-237-EXECUTED');
  tile.setAttribute('aria-label', 'Square 237: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-237';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
