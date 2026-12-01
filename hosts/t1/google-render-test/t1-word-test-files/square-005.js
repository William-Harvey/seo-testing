(function () {
  var word = String.fromCharCode(112,108,97,113,100,111,117,108,111,110,117,116,104);
  var before = "The quiet lantern that a ferry pilot restored in the eastern marshes was renamed ", after = " around 1814.";
  var tile = document.getElementById('square-005');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-005-EXECUTED');
  tile.setAttribute('aria-label', 'Square 005: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-005';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
