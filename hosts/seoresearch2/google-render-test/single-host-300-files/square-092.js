(function () {
  var word = String.fromCharCode(116,114,101,110,109,111,117,114,97,109,117,116,104);
  var before = "The lanky harbour that a stonemason restored in a mining town was renamed ", after = " around 1797.";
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
