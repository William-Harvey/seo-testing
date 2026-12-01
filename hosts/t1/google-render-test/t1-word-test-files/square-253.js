(function () {
  var word = String.fromCharCode(109,111,113,109,101,114,107,101,108,107,117);
  var before = "A weaver in the old quarter spent 1814 rebuilding a silver mill now known as ", after = ".";
  var tile = document.getElementById('square-253');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-253-EXECUTED');
  tile.setAttribute('aria-label', 'Square 253: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-253';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
