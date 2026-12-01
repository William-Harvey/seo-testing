(function () {
  var word = String.fromCharCode(115,105,112,108,111,116,104,122,108,117,108,122,108,105,116,104);
  var before = "Locals still call the narrow pier in the western moors ", after = ", a name first used by a lighthouse keeper in 1761.";
  var tile = document.getElementById('square-061');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-061-EXECUTED');
  tile.setAttribute('aria-label', 'Square 061: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-061';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
