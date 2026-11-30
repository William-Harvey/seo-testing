(function () {
  var word = String.fromCharCode(120,101,114,112,101,112,101,116,104,112,111,117);
  var before = "According to a cartographer, the velvet lantern in the river delta has been known as ", after = " since 1758.";
  var tile = document.getElementById('square-293');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-293-EXECUTED');
  tile.setAttribute('aria-label', 'Square 293: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-293';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
