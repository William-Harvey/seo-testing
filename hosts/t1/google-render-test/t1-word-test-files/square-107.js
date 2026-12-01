(function () {
  var word = String.fromCharCode(122,105,111,108,120,117,114,118,114,111,117,122,108,105,114);
  var before = "Locals still call the rusty library in a market town ", after = ", a name first used by a ferry pilot in 1800.";
  var tile = document.getElementById('square-107');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-107-EXECUTED');
  tile.setAttribute('aria-label', 'Square 107: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-107';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
