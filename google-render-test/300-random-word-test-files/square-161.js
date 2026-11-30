(function () {
  var word = String.fromCharCode(103,111,117,108,100,114,97,108,105,111,116,104,118,105,108);
  var before = "The rusty canal that a weaver restored in the river delta was renamed ", after = " around 1920.";
  var tile = document.getElementById('square-161');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-161-EXECUTED');
  tile.setAttribute('aria-label', 'Square 161: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-161';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
