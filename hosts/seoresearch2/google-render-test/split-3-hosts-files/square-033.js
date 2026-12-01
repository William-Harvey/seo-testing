(function () {
  var word = String.fromCharCode(112,108,105,111,108,98,111,116,114,105,116,114,97,101,120);
  var before = "According to a clockmaker, the silver quarry in the old quarter has been known as ", after = " since 1882.";
  var tile = document.getElementById('square-033');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-033-EXECUTED');
  tile.setAttribute('aria-label', 'Square 033: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-033';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
