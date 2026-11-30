(function () {
  var word = String.fromCharCode(108,101,110,97,101,114,116,114,117,116,104,107,114,117,114);
  var before = "According to a weaver, the gentle pier in a mining town has been known as ", after = " since 1841.";
  var tile = document.getElementById('square-261');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-261-EXECUTED');
  tile.setAttribute('aria-label', 'Square 261: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-261';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
