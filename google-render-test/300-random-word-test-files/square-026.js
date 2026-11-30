(function () {
  var word = String.fromCharCode(116,101,98,117,98,114,117,116,104,120,105,111,108);
  var before = "According to a cartographer, the amber observatory in an island off the coast has been known as ", after = " since 1718.";
  var tile = document.getElementById('square-026');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-026-EXECUTED');
  tile.setAttribute('aria-label', 'Square 026: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-026';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
