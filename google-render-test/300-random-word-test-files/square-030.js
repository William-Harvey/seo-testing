(function () {
  var word = String.fromCharCode(122,108,105,111,114,115,111,116,104,118,97,101,120,98,105,108);
  var before = "A lanky bakery in a hill village, built in 1897, took its name ", after = " from a bookbinder.";
  var tile = document.getElementById('square-030');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-030-EXECUTED');
  tile.setAttribute('aria-label', 'Square 030: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-030';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
