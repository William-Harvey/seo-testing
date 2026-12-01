(function () {
  var word = String.fromCharCode(115,101,108,98,114,111,117,110,114,101,113,122,108,105);
  var before = "Locals still call the copper boathouse in an island off the coast ", after = ", a name first used by a ferry pilot in 1900.";
  var tile = document.getElementById('square-175');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-175-EXECUTED');
  tile.setAttribute('aria-label', 'Square 175: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-175';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
