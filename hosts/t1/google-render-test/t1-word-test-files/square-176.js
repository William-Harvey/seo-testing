(function () {
  var word = String.fromCharCode(114,105,113,102,111,98,97,101,108,100,111,117,113);
  var before = "Locals still call the faded greenhouse in an island off the coast ", after = ", a name first used by a ferry pilot in 1933.";
  var tile = document.getElementById('square-176');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-176-EXECUTED');
  tile.setAttribute('aria-label', 'Square 176: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-176';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
