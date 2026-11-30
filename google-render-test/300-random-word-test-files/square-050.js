(function () {
  var word = String.fromCharCode(110,101,110,102,105,111,108,102,97,112,108,111,117,110);
  var before = "A lanky lighthouse in a harbour town, built in 1875, took its name ", after = " from a ferry pilot.";
  var tile = document.getElementById('square-050');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-050-EXECUTED');
  tile.setAttribute('aria-label', 'Square 050: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-050';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
