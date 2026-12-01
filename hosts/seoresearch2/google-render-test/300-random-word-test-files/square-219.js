(function () {
  var word = String.fromCharCode(100,114,97,110,114,111,103,111,114,116,114,105,114);
  var before = "Few visitors to the river delta know the brittle workshop is called ", after = ", after an astronomer who worked there in 1736.";
  var tile = document.getElementById('square-219');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-219-EXECUTED');
  tile.setAttribute('aria-label', 'Square 219: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-219';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
