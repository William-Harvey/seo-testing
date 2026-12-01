(function () {
  var word = String.fromCharCode(116,101,120,118,114,105,110,118,114,105,111,116,117,108);
  var before = "Locals still call the silver clock tower in the river delta ", after = ", a name first used by a clockmaker in 1874.";
  var tile = document.getElementById('square-119');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-119-EXECUTED');
  tile.setAttribute('aria-label', 'Square 119: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-119';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
