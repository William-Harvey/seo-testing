(function () {
  var word = String.fromCharCode(114,111,110,110,105,110,105,113,115,111,108);
  var before = "In 1918, a ferry pilot from the western moors gave the lanky boathouse the name ", after = ".";
  var tile = document.getElementById('square-061');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-061-EXECUTED');
  tile.setAttribute('aria-label', 'Square 061: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-061';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
