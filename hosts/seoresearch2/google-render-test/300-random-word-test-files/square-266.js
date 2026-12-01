(function () {
  var word = String.fromCharCode(103,105,120,102,101,114,111,117,113,122,101,120);
  var before = "The quiet library that a weaver restored in a hill village was renamed ", after = " around 1888.";
  var tile = document.getElementById('square-266');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-266-EXECUTED');
  tile.setAttribute('aria-label', 'Square 266: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-266';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
