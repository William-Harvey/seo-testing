(function () {
  var word = String.fromCharCode(110,97,101,107,114,111,117,120,116,111,122,97,101,108);
  var before = "In 1839, a clockmaker from a harbour town gave the woollen printing press the name ", after = ".";
  var tile = document.getElementById('square-242');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-242-EXECUTED');
  tile.setAttribute('aria-label', 'Square 242: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-242';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
