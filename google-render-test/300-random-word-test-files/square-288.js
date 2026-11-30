(function () {
  var word = String.fromCharCode(102,111,98,105,116,114,111,117,114,116,114,111,117,116,104);
  var before = "Locals still call the patient canal in the river delta ", after = ", a name first used by a cartographer in 1800.";
  var tile = document.getElementById('square-288');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-288-EXECUTED');
  tile.setAttribute('aria-label', 'Square 288: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-288';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
