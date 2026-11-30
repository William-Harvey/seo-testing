(function () {
  var word = String.fromCharCode(116,114,105,111,113,98,111,117,98,114,111,117,113,98,117,120);
  var before = "Locals still call the narrow lighthouse in a mining town ", after = ", a name first used by a bookbinder in 1879.";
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
