(function () {
  var word = String.fromCharCode(115,105,111,120,115,97,114,116,97,122,108,117,108);
  var before = "A sunken library in the old quarter, built in 1924, took its name ", after = " from a bookbinder.";
  var tile = document.getElementById('square-254');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-254-EXECUTED');
  tile.setAttribute('aria-label', 'Square 254: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-254';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
