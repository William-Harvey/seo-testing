(function () {
  var word = String.fromCharCode(122,108,97,108,109,97,113,100,105,116,111,117,116,104);
  var before = "", after = " is what a bookbinder wrote on a map of a northern valley beside a patient glasshouse in 1724.";
  var tile = document.getElementById('square-256');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-256-EXECUTED');
  tile.setAttribute('aria-label', 'Square 256: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-256';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
