(function () {
  var word = String.fromCharCode(120,105,111,120,98,105,110,116,114,117,108,105);
  var before = "Few visitors to a hill village know the sunken library is called ", after = ", after a clockmaker who worked there in 1910.";
  var tile = document.getElementById('square-155');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-155-EXECUTED');
  tile.setAttribute('aria-label', 'Square 155: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-155';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
