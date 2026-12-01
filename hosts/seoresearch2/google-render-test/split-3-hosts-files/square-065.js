(function () {
  var word = String.fromCharCode(118,114,111,108,100,97,112,111,117,100,114,105,111);
  var before = "Few visitors to a hill village know the velvet chapel is called ", after = ", after an astronomer who worked there in 1853.";
  var tile = document.getElementById('square-065');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-065-EXECUTED');
  tile.setAttribute('aria-label', 'Square 065: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-065';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
