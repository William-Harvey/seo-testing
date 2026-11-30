(function () {
  var word = String.fromCharCode(102,105,122,108,117,120,122,108,111,117,107,114,97,101,114);
  var before = "The gentle lantern that a stonemason restored in the western moors was renamed ", after = " around 1799.";
  var tile = document.getElementById('square-052');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-052-EXECUTED');
  tile.setAttribute('aria-label', 'Square 052: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-052';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
