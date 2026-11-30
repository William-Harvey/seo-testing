(function () {
  var word = String.fromCharCode(112,108,101,98,114,111,117,114,98,117,116,104,108,97,101,108);
  var before = "Few visitors to a hill village know the gentle pier is called ", after = ", after a bookbinder who worked there in 1850.";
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
