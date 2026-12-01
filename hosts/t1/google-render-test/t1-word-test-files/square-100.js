(function () {
  var word = String.fromCharCode(102,111,108,122,108,111,110,98,111,113,107,97);
  var before = "Locals still call the faded library in the western moors ", after = ", a name first used by a botanist in 1807.";
  var tile = document.getElementById('square-100');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-100-EXECUTED');
  tile.setAttribute('aria-label', 'Square 100: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-100';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
