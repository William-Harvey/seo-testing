(function () {
  var word = String.fromCharCode(112,108,97,101,108,103,101,110,120,97,98,114,111,117,108);
  var before = "Locals still call the stubborn violin in the river delta ", after = ", a name first used by a ferry pilot in 1952.";
  var tile = document.getElementById('square-209');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-209-EXECUTED');
  tile.setAttribute('aria-label', 'Square 209: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-209';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
