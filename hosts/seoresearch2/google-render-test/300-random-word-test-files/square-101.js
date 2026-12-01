(function () {
  var word = String.fromCharCode(112,111,114,108,111,117,110,118,114,97,101,103,101,116,104);
  var before = "Few visitors to the river delta know the rusty greenhouse is called ", after = ", after a stonemason who worked there in 1746.";
  var tile = document.getElementById('square-101');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-101-EXECUTED');
  tile.setAttribute('aria-label', 'Square 101: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-101';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
