(function () {
  var word = String.fromCharCode(109,97,101,108,107,105,111,113,100,114,101,114,98,117,116,104);
  var before = "A lighthouse keeper in a market town spent 1935 rebuilding a stubborn clock tower now known as ", after = ".";
  var tile = document.getElementById('square-120');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-120-EXECUTED');
  tile.setAttribute('aria-label', 'Square 120: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-120';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
