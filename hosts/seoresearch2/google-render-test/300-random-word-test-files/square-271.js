(function () {
  var word = String.fromCharCode(115,105,114,115,101,116,104,107,97,101,120,100,114,117,113);
  var before = "In 1716, a clockmaker from the eastern marshes gave the rusty chapel the name ", after = ".";
  var tile = document.getElementById('square-271');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-271-EXECUTED');
  tile.setAttribute('aria-label', 'Square 271: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-271';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
