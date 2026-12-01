(function () {
  var word = String.fromCharCode(108,117,108,102,117,116,104,114,105,120,122,108,111,117,116,104);
  var before = "Locals still call the restless harbour in a northern valley ", after = ", a name first used by a ferry pilot in 1716.";
  var tile = document.getElementById('square-123');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-123-EXECUTED');
  tile.setAttribute('aria-label', 'Square 123: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-123';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
