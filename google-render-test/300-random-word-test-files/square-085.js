(function () {
  var word = String.fromCharCode(98,101,110,101,116,104,113,117,105,116,104,103,97,101,116,104);
  var before = "Locals still call the gentle printing press in an island off the coast ", after = ", a name first used by a weaver in 1752.";
  var tile = document.getElementById('square-085');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-085-EXECUTED');
  tile.setAttribute('aria-label', 'Square 085: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-085';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
