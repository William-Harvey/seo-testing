(function () {
  var word = String.fromCharCode(109,101,120,122,105,111,122,97,101,108,107,114,97,101,113);
  var before = "Locals still call the glassy lantern in a hill village ", after = ", a name first used by a stonemason in 1851.";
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
