(function () {
  var word = String.fromCharCode(109,97,101,113,112,108,101,116,104,102,117,113,102,97,101,120);
  var before = "Few visitors to the river delta know the rusty quarry is called ", after = ", after a beekeeper who worked there in 1935.";
  var tile = document.getElementById('square-013');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-013-EXECUTED');
  tile.setAttribute('aria-label', 'Square 013: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-013';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
