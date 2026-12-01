(function () {
  var word = String.fromCharCode(118,101,116,104,112,108,101,110,103,117,109,117,110);
  var before = "A dusty ferry in the river delta, built in 1769, took its name ", after = " from a weaver.";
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
