(function () {
  var word = String.fromCharCode(109,105,111,120,105,110,115,97,110,100,114,117);
  var before = "According to a beekeeper, the stubborn pier in the western moors has been known as ", after = " since 1881.";
  var tile = document.getElementById('square-226');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-226-EXECUTED');
  tile.setAttribute('aria-label', 'Square 226: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-226';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
