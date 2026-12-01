(function () {
  var word = String.fromCharCode(118,114,97,101,115,111,117,108,116,111,114,115,105,111);
  var before = "In 1848, a bookbinder from a northern valley gave the copper lighthouse the name ", after = ".";
  var tile = document.getElementById('square-252');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-252-EXECUTED');
  tile.setAttribute('aria-label', 'Square 252: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-252';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
