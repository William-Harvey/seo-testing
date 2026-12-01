(function () {
  var word = String.fromCharCode(113,117,111,117,112,105,111,108,108,97,101,113,120,97,108);
  var before = "A narrow ferry in the eastern marshes, built in 1934, took its name ", after = " from a stonemason.";
  var tile = document.getElementById('square-287');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-287-EXECUTED');
  tile.setAttribute('aria-label', 'Square 287: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-287';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
