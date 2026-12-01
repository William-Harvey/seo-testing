(function () {
  var word = String.fromCharCode(100,114,105,111,113,110,97,101,108,100,114,117,114,107,101);
  var before = "A copper pier in a hill village, built in 1794, took its name ", after = " from a cartographer.";
  var tile = document.getElementById('square-182');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-182-EXECUTED');
  tile.setAttribute('aria-label', 'Square 182: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-182';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
