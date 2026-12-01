(function () {
  var word = String.fromCharCode(118,114,97,120,115,111,117,107,117,120,112,101,120);
  var before = "A weaver in the old quarter spent 1766 rebuilding a hollow printing press now known as ", after = ".";
  var tile = document.getElementById('square-216');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-216-EXECUTED');
  tile.setAttribute('aria-label', 'Square 216: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-216';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
