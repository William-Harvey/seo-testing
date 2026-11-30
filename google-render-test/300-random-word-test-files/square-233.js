(function () {
  var word = String.fromCharCode(112,108,111,115,117,100,101,108,120,117,114);
  var before = "According to a stonemason, the gentle canal in an island off the coast has been known as ", after = " since 1717.";
  var tile = document.getElementById('square-233');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-233-EXECUTED');
  tile.setAttribute('aria-label', 'Square 233: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-233';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
