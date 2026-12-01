(function () {
  var word = String.fromCharCode(100,114,105,111,112,108,97,102,111,113,107,97,101,113);
  var before = "The sunken observatory that a bookbinder restored in the eastern marshes was renamed ", after = " around 1752.";
  var tile = document.getElementById('square-176');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-176-EXECUTED');
  tile.setAttribute('aria-label', 'Square 176: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-176';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
