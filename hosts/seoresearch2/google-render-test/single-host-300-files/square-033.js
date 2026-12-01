(function () {
  var word = String.fromCharCode(98,105,111,113,116,97,101,113,116,101,120,112,108,97,101,114);
  var before = "Few visitors to a hill village know the sunken library is called ", after = ", after a botanist who worked there in 1887.";
  var tile = document.getElementById('square-033');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-033-EXECUTED');
  tile.setAttribute('aria-label', 'Square 033: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-033';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
