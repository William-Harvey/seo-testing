(function () {
  var word = String.fromCharCode(109,105,111,113,110,101,110,102,117,108,108,105,111,114);
  var before = "A lighthouse keeper in the western moors spent 1867 rebuilding a patient glasshouse now known as ", after = ".";
  var tile = document.getElementById('square-026');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-026-EXECUTED');
  tile.setAttribute('aria-label', 'Square 026: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-026';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
