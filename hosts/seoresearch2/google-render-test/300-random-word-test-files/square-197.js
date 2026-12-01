(function () {
  var word = String.fromCharCode(100,114,111,113,118,114,97,101,116,104,120,111,120,118,114,105);
  var before = "According to a cartographer, the narrow observatory in the western moors has been known as ", after = " since 1889.";
  var tile = document.getElementById('square-197');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-197-EXECUTED');
  tile.setAttribute('aria-label', 'Square 197: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-197';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
