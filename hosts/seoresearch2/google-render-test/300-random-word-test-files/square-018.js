(function () {
  var word = String.fromCharCode(98,111,113,116,111,114,102,97,108,97,101);
  var before = "Few visitors to the old quarter know the silver observatory is called ", after = ", after a ferry pilot who worked there in 1891.";
  var tile = document.getElementById('square-018');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-018-EXECUTED');
  tile.setAttribute('aria-label', 'Square 018: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-018';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
