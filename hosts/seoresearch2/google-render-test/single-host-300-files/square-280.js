(function () {
  var word = String.fromCharCode(122,108,97,120,102,97,116,104,122,108,105,111,98,97,110);
  var before = "Few visitors to a northern valley know the gentle lantern is called ", after = ", after a stonemason who worked there in 1843.";
  var tile = document.getElementById('square-280');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-280-EXECUTED');
  tile.setAttribute('aria-label', 'Square 280: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-280';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
