(function () {
  var word = String.fromCharCode(110,117,108,112,97,101,120,115,105,110,98,97,110);
  var before = "According to a clockmaker, the restless mill in the eastern marshes has been known as ", after = " since 1947.";
  var tile = document.getElementById('square-187');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-187-EXECUTED');
  tile.setAttribute('aria-label', 'Square 187: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-187';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
