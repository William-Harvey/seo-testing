(function () {
  var word = String.fromCharCode(120,101,102,97,113,116,97,120,100,114,105,116,104);
  var before = "Locals still call the velvet orchard in the western moors ", after = ", a name first used by a ferry pilot in 1922.";
  var tile = document.getElementById('square-251');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-251-EXECUTED');
  tile.setAttribute('aria-label', 'Square 251: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-251';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
