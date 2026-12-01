(function () {
  var word = String.fromCharCode(116,101,108,98,111,114,112,111,117,120,118,111,117,120);
  var before = "", after = " is what a clockmaker wrote on a map of a northern valley beside a faded lantern in 1713.";
  var tile = document.getElementById('square-170');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-170-EXECUTED');
  tile.setAttribute('aria-label', 'Square 170: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-170';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
