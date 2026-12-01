(function () {
  var word = String.fromCharCode(115,97,115,97,116,104,109,111,117,113,98,97,120);
  var before = "A patient printing press in the river delta, built in 1763, took its name ", after = " from a beekeeper.";
  var tile = document.getElementById('square-130');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-130-EXECUTED');
  tile.setAttribute('aria-label', 'Square 130: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-130';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
