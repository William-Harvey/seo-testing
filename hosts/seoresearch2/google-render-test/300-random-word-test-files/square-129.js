(function () {
  var word = String.fromCharCode(110,105,98,111,120,107,117,114,118,114,101,120);
  var before = "A weaver in the eastern marshes spent 1742 rebuilding a glassy clock tower now known as ", after = ".";
  var tile = document.getElementById('square-129');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-129-EXECUTED');
  tile.setAttribute('aria-label', 'Square 129: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-129';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
