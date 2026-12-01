(function () {
  var word = String.fromCharCode(100,111,113,110,111,114,110,105,109,101,113);
  var before = "According to a lighthouse keeper, the quiet canal in a mining town has been known as ", after = " since 1726.";
  var tile = document.getElementById('square-002');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-002-EXECUTED');
  tile.setAttribute('aria-label', 'Square 002: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-002';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
