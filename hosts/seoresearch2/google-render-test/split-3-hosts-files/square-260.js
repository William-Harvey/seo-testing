(function () {
  var word = String.fromCharCode(109,97,113,116,97,118,97,101,114,100,114,97,101,120);
  var before = "Few visitors to the river delta know the sunken lighthouse is called ", after = ", after a cartographer who worked there in 1807.";
  var tile = document.getElementById('square-260');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-260-EXECUTED');
  tile.setAttribute('aria-label', 'Square 260: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-260';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
