(function () {
  var word = String.fromCharCode(114,97,120,110,97,101,100,114,105,114,118,105,111,114);
  var before = "Locals still call the velvet mill in the river delta ", after = ", a name first used by a ferry pilot in 1803.";
  var tile = document.getElementById('square-263');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-263-EXECUTED');
  tile.setAttribute('aria-label', 'Square 263: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-263';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
