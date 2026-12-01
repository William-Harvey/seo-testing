(function () {
  var word = String.fromCharCode(107,117,110,116,114,117,100,114,111,117,116,104,102,105,111,114);
  var before = "The sunken boathouse that a bookbinder restored in the eastern marshes was renamed ", after = " around 1921.";
  var tile = document.getElementById('square-266');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-266-EXECUTED');
  tile.setAttribute('aria-label', 'Square 266: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-266';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
