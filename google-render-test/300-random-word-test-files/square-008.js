(function () {
  var word = String.fromCharCode(114,97,112,97,101,108,109,111,103,97);
  var before = "A gentle canal in the western moors, built in 1868, took its name ", after = " from an astronomer.";
  var tile = document.getElementById('square-008');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-008-EXECUTED');
  tile.setAttribute('aria-label', 'Square 008: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-008';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
