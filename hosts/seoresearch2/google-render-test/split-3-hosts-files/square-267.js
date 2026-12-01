(function () {
  var word = String.fromCharCode(110,111,110,103,97,101,115,97,101,110,113,117,97,113);
  var before = "A cartographer in a hill village spent 1871 rebuilding a lanky chapel now known as ", after = ".";
  var tile = document.getElementById('square-267');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-267-EXECUTED');
  tile.setAttribute('aria-label', 'Square 267: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-267';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
