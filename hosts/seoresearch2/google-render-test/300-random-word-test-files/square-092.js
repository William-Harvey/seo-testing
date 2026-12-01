(function () {
  var word = String.fromCharCode(108,105,109,105,120,102,101,116,104,112,111,117,108);
  var before = "According to a lighthouse keeper, the velvet quarry in the old quarter has been known as ", after = " since 1797.";
  var tile = document.getElementById('square-092');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-092-EXECUTED');
  tile.setAttribute('aria-label', 'Square 092: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-092';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
