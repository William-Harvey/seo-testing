(function () {
  var word = String.fromCharCode(118,105,111,113,110,105,111,110,115,97,107,114,111);
  var before = "A cartographer in a northern valley spent 1795 rebuilding a stubborn printing press now known as ", after = ".";
  var tile = document.getElementById('square-139');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-139-EXECUTED');
  tile.setAttribute('aria-label', 'Square 139: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-139';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
