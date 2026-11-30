(function () {
  var word = String.fromCharCode(100,114,97,116,114,105,120,111,117,113,98,111,114);
  var before = "Locals still call the glassy bakery in the eastern marshes ", after = ", a name first used by a stonemason in 1899.";
  var tile = document.getElementById('square-194');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-194-EXECUTED');
  tile.setAttribute('aria-label', 'Square 194: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-194';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
