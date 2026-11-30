(function () {
  var word = String.fromCharCode(107,117,116,104,100,114,117,113,118,97,118,111,117,108);
  var before = "Locals still call the silver printing press in the river delta ", after = ", a name first used by a beekeeper in 1742.";
  var tile = document.getElementById('square-280');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-280-EXECUTED');
  tile.setAttribute('aria-label', 'Square 280: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-280';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
