(function () {
  var word = String.fromCharCode(115,105,111,110,102,111,114,110,111,110,98,105,111,114);
  var before = "Locals still call the glassy orchard in a northern valley ", after = ", a name first used by a ferry pilot in 1907.";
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
