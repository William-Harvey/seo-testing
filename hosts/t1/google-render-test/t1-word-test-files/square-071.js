(function () {
  var word = String.fromCharCode(113,117,105,120,97,101,114,116,114,97,103,117,116,104);
  var before = "Locals still call the velvet boathouse in a hill village ", after = ", a name first used by a ferry pilot in 1834.";
  var tile = document.getElementById('square-071');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-071-EXECUTED');
  tile.setAttribute('aria-label', 'Square 071: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-071';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
