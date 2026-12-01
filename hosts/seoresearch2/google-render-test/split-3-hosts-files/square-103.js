(function () {
  var word = String.fromCharCode(109,97,101,113,107,114,101,108,120,97,101,108,116,97,116,104);
  var before = "In 1846, a bookbinder from the eastern marshes gave the woollen glasshouse the name ", after = ".";
  var tile = document.getElementById('square-103');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-103-EXECUTED');
  tile.setAttribute('aria-label', 'Square 103: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-103';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
