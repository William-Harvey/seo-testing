(function () {
  var word = String.fromCharCode(107,111,117,103,117,110,122,111,108,109,111,120);
  var before = "A silver printing press in a hill village, built in 1799, took its name ", after = " from a botanist.";
  var tile = document.getElementById('square-239');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-239-EXECUTED');
  tile.setAttribute('aria-label', 'Square 239: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-239';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
