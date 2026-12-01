(function () {
  var word = String.fromCharCode(118,114,97,115,101,116,104,118,114,105,111,120,102,97,101);
  var before = "A woollen lighthouse in a mining town, built in 1817, took its name ", after = " from a bookbinder.";
  var tile = document.getElementById('square-278');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-278-EXECUTED');
  tile.setAttribute('aria-label', 'Square 278: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-278';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
