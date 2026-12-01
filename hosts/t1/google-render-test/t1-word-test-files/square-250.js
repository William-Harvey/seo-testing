(function () {
  var word = String.fromCharCode(122,108,97,120,103,111,117,118,114,101,113,118,114,111,117,114);
  var before = "A patient orchard in a northern valley, built in 1827, took its name ", after = " from a clockmaker.";
  var tile = document.getElementById('square-250');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-250-EXECUTED');
  tile.setAttribute('aria-label', 'Square 250: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-250';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
