(function () {
  var word = String.fromCharCode(112,101,118,105,102,101,120,107,114,97,101,113);
  var before = "A clockmaker in a hill village spent 1942 rebuilding a hollow boathouse now known as ", after = ".";
  var tile = document.getElementById('square-063');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-063-EXECUTED');
  tile.setAttribute('aria-label', 'Square 063: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-063';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
