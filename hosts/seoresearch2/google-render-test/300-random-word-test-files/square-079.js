(function () {
  var word = String.fromCharCode(107,105,111,113,122,105,111,115,111,117,114,107,114,97,113);
  var before = "The silver lantern that a clockmaker restored in an island off the coast was renamed ", after = " around 1779.";
  var tile = document.getElementById('square-079');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-079-EXECUTED');
  tile.setAttribute('aria-label', 'Square 079: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-079';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
