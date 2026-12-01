(function () {
  var word = String.fromCharCode(112,108,97,101,98,114,111,110,113,117,101,112,97,101);
  var before = "Locals still call the lanky canal in a hill village ", after = ", a name first used by a bookbinder in 1933.";
  var tile = document.getElementById('square-283');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-283-EXECUTED');
  tile.setAttribute('aria-label', 'Square 283: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-283';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
