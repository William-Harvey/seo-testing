(function () {
  var word = String.fromCharCode(100,101,113,100,114,111,120,103,105,111,107,114,105,113);
  var before = "According to a botanist, the faded observatory in the river delta has been known as ", after = " since 1815.";
  var tile = document.getElementById('square-224');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-224-EXECUTED');
  tile.setAttribute('aria-label', 'Square 224: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-224';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
