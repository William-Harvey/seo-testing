(function () {
  var word = String.fromCharCode(107,114,105,116,104,107,111,117,113,98,114,101,116,104,103,97);
  var before = "", after = " is what a clockmaker wrote on a map of the river delta beside a patient observatory in 1943.";
  var tile = document.getElementById('square-093');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-093-EXECUTED');
  tile.setAttribute('aria-label', 'Square 093: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-093';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
