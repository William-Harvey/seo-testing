(function () {
  var word = String.fromCharCode(107,105,113,113,117,111,117,113,118,114,105,108,105,111,113);
  var before = "", after = " is what a ferry pilot wrote on a map of a northern valley beside a dusty boathouse in 1770.";
  var tile = document.getElementById('square-125');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-125-EXECUTED');
  tile.setAttribute('aria-label', 'Square 125: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-125';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
