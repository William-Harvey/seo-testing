(function () {
  var word = String.fromCharCode(103,97,101,108,122,111,117,110,120,105,111,110,109,105,120);
  var before = "Few visitors to a harbour town know the woollen chapel is called ", after = ", after an astronomer who worked there in 1801.";
  var tile = document.getElementById('square-120');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-120-EXECUTED');
  tile.setAttribute('aria-label', 'Square 120: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-120';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
