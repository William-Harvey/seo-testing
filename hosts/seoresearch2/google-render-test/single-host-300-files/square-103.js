(function () {
  var word = String.fromCharCode(118,114,111,113,100,114,105,100,117,113,103,105,111,108);
  var before = "A beekeeper in a hill village spent 1968 rebuilding a hollow ferry now known as ", after = ".";
  var tile = document.getElementById('square-103');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-103-EXECUTED');
  tile.setAttribute('aria-label', 'Square 103: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-103';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
