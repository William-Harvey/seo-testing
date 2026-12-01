(function () {
  var word = String.fromCharCode(98,117,120,107,105,113,117,111,117,110,107,97,101,120);
  var before = "A cartographer in a hill village spent 1730 rebuilding a copper lantern now known as ", after = ".";
  var tile = document.getElementById('square-064');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-064-EXECUTED');
  tile.setAttribute('aria-label', 'Square 064: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-064';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
