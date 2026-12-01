(function () {
  var word = String.fromCharCode(122,97,116,104,113,117,111,114,118,105,111,113,107,114,111);
  var before = "In 1838, an astronomer from a harbour town gave the hollow clock tower the name ", after = ".";
  var tile = document.getElementById('square-082');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-082-EXECUTED');
  tile.setAttribute('aria-label', 'Square 082: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-082';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
