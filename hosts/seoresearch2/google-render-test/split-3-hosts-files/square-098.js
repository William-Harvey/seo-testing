(function () {
  var word = String.fromCharCode(110,105,111,113,118,114,111,116,114,105,111,108,103,97,116,104);
  var before = "Locals still call the woollen workshop in a hill village ", after = ", a name first used by a clockmaker in 1772.";
  var tile = document.getElementById('square-098');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-098-EXECUTED');
  tile.setAttribute('aria-label', 'Square 098: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-098';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
