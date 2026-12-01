(function () {
  var word = String.fromCharCode(109,117,116,104,113,117,97,113,107,105,111,110,122,108,97,120);
  var before = "According to a weaver, the brittle bakery in the river delta has been known as ", after = " since 1877.";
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
