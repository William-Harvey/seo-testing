(function () {
  var word = String.fromCharCode(103,101,120,112,97,120,107,114,111,114,103,97,101,116,104);
  var before = "Few visitors to a harbour town know the gentle boathouse is called ", after = ", after an astronomer who worked there in 1871.";
  var tile = document.getElementById('square-233');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-233-EXECUTED');
  tile.setAttribute('aria-label', 'Square 233: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-233';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
