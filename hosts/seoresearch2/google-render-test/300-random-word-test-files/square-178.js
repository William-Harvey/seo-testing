(function () {
  var word = String.fromCharCode(114,117,110,112,108,105,111,108,116,105,116,104,122,108,101,113);
  var before = "Locals still call the brittle orchard in the old quarter ", after = ", a name first used by a clockmaker in 1939.";
  var tile = document.getElementById('square-178');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-178-EXECUTED');
  tile.setAttribute('aria-label', 'Square 178: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-178';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
