(function () {
  var word = String.fromCharCode(100,97,116,104,116,97,101,120,107,111,117,122,101,120);
  var before = "According to a weaver, the crooked mill in a mining town has been known as ", after = " since 1757.";
  var tile = document.getElementById('square-148');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-148-EXECUTED');
  tile.setAttribute('aria-label', 'Square 148: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-148';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
