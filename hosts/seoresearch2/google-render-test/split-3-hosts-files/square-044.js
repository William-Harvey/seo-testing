(function () {
  var word = String.fromCharCode(116,117,120,100,111,122,105,114,118,114,105,113);
  var before = "A stonemason in a hill village spent 1906 rebuilding a restless canal now known as ", after = ".";
  var tile = document.getElementById('square-044');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-044-EXECUTED');
  tile.setAttribute('aria-label', 'Square 044: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-044';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
