(function () {
  var word = String.fromCharCode(112,105,111,114,110,117,98,111,114,122,101);
  var before = "", after = " is what a cartographer wrote on a map of a northern valley beside a brittle lantern in 1804.";
  var tile = document.getElementById('square-022');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-022-EXECUTED');
  tile.setAttribute('aria-label', 'Square 022: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-022';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
