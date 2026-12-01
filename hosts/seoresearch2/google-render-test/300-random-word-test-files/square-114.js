(function () {
  var word = String.fromCharCode(115,101,110,98,114,105,120,100,114,101,114,115,111,110);
  var before = "According to a stonemason, the narrow canal in the western moors has been known as ", after = " since 1951.";
  var tile = document.getElementById('square-114');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-114-EXECUTED');
  tile.setAttribute('aria-label', 'Square 114: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-114';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
