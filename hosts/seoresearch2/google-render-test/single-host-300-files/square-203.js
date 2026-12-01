(function () {
  var word = String.fromCharCode(112,108,111,108,98,111,114,122,108,97,101,108,122,111,117);
  var before = "Locals still call the crooked lantern in the eastern marshes ", after = ", a name first used by a ferry pilot in 1798.";
  var tile = document.getElementById('square-203');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-203-EXECUTED');
  tile.setAttribute('aria-label', 'Square 203: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-203';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
