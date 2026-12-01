(function () {
  var word = String.fromCharCode(116,111,112,105,113,112,108,111,117,118,114,97,101,108);
  var before = "According to a lighthouse keeper, the glassy ferry in the river delta has been known as ", after = " since 1926.";
  var tile = document.getElementById('square-222');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-222-EXECUTED');
  tile.setAttribute('aria-label', 'Square 222: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-222';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
