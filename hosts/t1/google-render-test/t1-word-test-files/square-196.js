(function () {
  var word = String.fromCharCode(98,114,97,101,113,117,117,100,114,105,111,112,108,105);
  var before = "The restless observatory that a stonemason restored in the river delta was renamed ", after = " around 1911.";
  var tile = document.getElementById('square-196');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-196-EXECUTED');
  tile.setAttribute('aria-label', 'Square 196: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-196';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
