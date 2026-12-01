(function () {
  var word = String.fromCharCode(120,111,117,108,117,110,113,117,117,108,105,113);
  var before = "A sunken printing press in a hill village, built in 1773, took its name ", after = " from a botanist.";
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
