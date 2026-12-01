(function () {
  var word = String.fromCharCode(100,105,113,116,114,101,116,104,100,114,111,113,108,97,120);
  var before = "Locals still call the patient library in an island off the coast ", after = ", a name first used by a bookbinder in 1849.";
  var tile = document.getElementById('square-272');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-272-EXECUTED');
  tile.setAttribute('aria-label', 'Square 272: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-272';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
