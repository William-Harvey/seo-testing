(function () {
  var word = String.fromCharCode(118,117,116,101,116,104,100,117,115,111,117,108);
  var before = "The lanky canal that a beekeeper restored in the western moors was renamed ", after = " around 1782.";
  var tile = document.getElementById('square-253');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-253-EXECUTED');
  tile.setAttribute('aria-label', 'Square 253: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-253';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
