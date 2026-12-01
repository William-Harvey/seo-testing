(function () {
  var word = String.fromCharCode(100,114,97,120,116,114,105,108,116,101,108,109,101,114);
  var before = "A lanky greenhouse in a harbour town, built in 1832, took its name ", after = " from a ferry pilot.";
  var tile = document.getElementById('square-255');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-255-EXECUTED');
  tile.setAttribute('aria-label', 'Square 255: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-255';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
