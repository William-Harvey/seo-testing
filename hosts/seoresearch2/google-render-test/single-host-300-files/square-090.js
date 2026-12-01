(function () {
  var word = String.fromCharCode(109,117,116,104,98,114,111,110,112,97,103,97,101,116,104);
  var before = "A patient printing press in a hill village, built in 1901, took its name ", after = " from a cartographer.";
  var tile = document.getElementById('square-090');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-090-EXECUTED');
  tile.setAttribute('aria-label', 'Square 090: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-090';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
