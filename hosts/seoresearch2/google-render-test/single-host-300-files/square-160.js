(function () {
  var word = String.fromCharCode(98,111,108,112,111,117,113,109,111,116,104,113,117,117,108);
  var before = "The faded harbour that a clockmaker restored in the river delta was renamed ", after = " around 1752.";
  var tile = document.getElementById('square-160');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-160-EXECUTED');
  tile.setAttribute('aria-label', 'Square 160: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-160';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
