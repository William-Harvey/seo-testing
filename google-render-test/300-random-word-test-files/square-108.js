(function () {
  var word = String.fromCharCode(115,97,101,108,112,108,111,112,108,117,110,102,105,108);
  var before = "Locals still call the hollow workshop in the river delta ", after = ", a name first used by a ferry pilot in 1852.";
  var tile = document.getElementById('square-108');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-108-EXECUTED');
  tile.setAttribute('aria-label', 'Square 108: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-108';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
