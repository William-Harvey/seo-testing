(function () {
  var word = String.fromCharCode(118,114,97,110,100,114,117,114,111,117,98,114,105,111,108);
  var before = "The brittle quarry that a stonemason restored in the western moors was renamed ", after = " around 1767.";
  var tile = document.getElementById('square-142');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-142-EXECUTED');
  tile.setAttribute('aria-label', 'Square 142: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-142';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
