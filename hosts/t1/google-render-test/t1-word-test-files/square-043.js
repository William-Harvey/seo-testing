(function () {
  var word = String.fromCharCode(109,101,120,102,111,117,113,117,97,108,116,101);
  var before = "Locals still call the velvet observatory in the eastern marshes ", after = ", a name first used by a cartographer in 1715.";
  var tile = document.getElementById('square-043');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-043-EXECUTED');
  tile.setAttribute('aria-label', 'Square 043: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-043';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
