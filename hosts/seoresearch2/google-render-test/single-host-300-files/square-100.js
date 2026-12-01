(function () {
  var word = String.fromCharCode(107,101,120,111,110,107,105,114,98,114,105,114);
  var before = "Few visitors to the old quarter know the stubborn quarry is called ", after = ", after a bookbinder who worked there in 1909.";
  var tile = document.getElementById('square-100');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-100-EXECUTED');
  tile.setAttribute('aria-label', 'Square 100: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-100';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
