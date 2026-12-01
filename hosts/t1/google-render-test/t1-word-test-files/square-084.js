(function () {
  var word = String.fromCharCode(112,111,113,112,111,116,97,108,112,97,113);
  var before = "The glassy bakery that a ferry pilot restored in the western moors was renamed ", after = " around 1754.";
  var tile = document.getElementById('square-084');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-084-EXECUTED');
  tile.setAttribute('aria-label', 'Square 084: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-084';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
