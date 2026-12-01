(function () {
  var word = String.fromCharCode(107,97,120,112,111,117,109,105,108,112,97,114);
  var before = "According to a bookbinder, the gentle mill in a harbour town has been known as ", after = " since 1938.";
  var tile = document.getElementById('square-172');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-172-EXECUTED');
  tile.setAttribute('aria-label', 'Square 172: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-172';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
