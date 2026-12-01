(function () {
  var word = String.fromCharCode(118,114,111,117,108,122,108,97,108,122,108,117,110,108,101,114);
  var before = "Locals still call the faded mill in a hill village ", after = ", a name first used by a beekeeper in 1819.";
  var tile = document.getElementById('square-115');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-115-EXECUTED');
  tile.setAttribute('aria-label', 'Square 115: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-115';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
