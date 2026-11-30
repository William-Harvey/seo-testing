(function () {
  var word = String.fromCharCode(122,111,117,113,113,117,111,117,116,114,111,117,113,103,111,108);
  var before = "According to a stonemason, the brittle observatory in an island off the coast has been known as ", after = " since 1964.";
  var tile = document.getElementById('square-284');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-284-EXECUTED');
  tile.setAttribute('aria-label', 'Square 284: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-284';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
