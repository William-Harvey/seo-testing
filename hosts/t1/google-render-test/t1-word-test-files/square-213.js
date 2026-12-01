(function () {
  var word = String.fromCharCode(109,97,120,110,105,113,113,117,117,120,101,108);
  var before = "Locals still call the rusty glasshouse in an island off the coast ", after = ", a name first used by a ferry pilot in 1772.";
  var tile = document.getElementById('square-213');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-213-EXECUTED');
  tile.setAttribute('aria-label', 'Square 213: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-213';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
