(function () {
  var word = String.fromCharCode(116,105,111,114,115,101,116,104,109,111,116,114,105,110);
  var before = "In 1852, a bookbinder from a northern valley gave the stubborn boathouse the name ", after = ".";
  var tile = document.getElementById('square-265');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-265-EXECUTED');
  tile.setAttribute('aria-label', 'Square 265: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-265';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
