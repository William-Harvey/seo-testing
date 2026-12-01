(function () {
  var word = String.fromCharCode(100,114,97,108,112,108,105,111,114,115,111,108,111,113);
  var before = "The glassy canal that a botanist restored in a harbour town was renamed ", after = " around 1804.";
  var tile = document.getElementById('square-282');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-282-EXECUTED');
  tile.setAttribute('aria-label', 'Square 282: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-282';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
