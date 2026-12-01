(function () {
  var word = String.fromCharCode(98,101,113,107,105,114,97,116,104,102,97,101,116,104);
  var before = "Few visitors to a hill village know the copper ferry is called ", after = ", after a botanist who worked there in 1784.";
  var tile = document.getElementById('square-234');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-234-EXECUTED');
  tile.setAttribute('aria-label', 'Square 234: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-234';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
