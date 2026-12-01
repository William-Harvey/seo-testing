(function () {
  var word = String.fromCharCode(103,117,120,120,101,113,120,105,114,116,114,111,117);
  var before = "Few visitors to a market town know the crooked harbour is called ", after = ", after a cartographer who worked there in 1762.";
  var tile = document.getElementById('square-135');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-135-EXECUTED');
  tile.setAttribute('aria-label', 'Square 135: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-135';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
