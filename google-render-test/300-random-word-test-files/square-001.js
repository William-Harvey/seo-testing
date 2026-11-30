(function () {
  var word = String.fromCharCode(114,101,120,100,111,117,110,100,97,110,118,97,114);
  var before = "Few visitors to a hill village know the woollen lighthouse is called ", after = ", after a stonemason who worked there in 1917.";
  var tile = document.getElementById('square-001');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-001-EXECUTED');
  tile.setAttribute('aria-label', 'Square 001: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-001';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
