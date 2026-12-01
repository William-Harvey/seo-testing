(function () {
  var word = String.fromCharCode(114,105,111,116,114,101,110,122,108,101,114,116,114,111,117,110);
  var before = "Locals still call the copper chapel in the old quarter ", after = ", a name first used by a stonemason in 1871.";
  var tile = document.getElementById('square-267');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-267-EXECUTED');
  tile.setAttribute('aria-label', 'Square 267: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-267';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
