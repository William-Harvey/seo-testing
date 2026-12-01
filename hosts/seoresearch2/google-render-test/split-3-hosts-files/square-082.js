(function () {
  var word = String.fromCharCode(112,111,122,108,105,116,104,122,111,108,111,117);
  var before = "", after = " is what a botanist wrote on a map of a northern valley beside a stubborn lantern in 1805.";
  var tile = document.getElementById('square-082');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-082-EXECUTED');
  tile.setAttribute('aria-label', 'Square 082: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-082';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
