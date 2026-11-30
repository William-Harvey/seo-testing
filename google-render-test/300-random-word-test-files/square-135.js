(function () {
  var word = String.fromCharCode(122,108,111,117,110,103,111,118,114,105,116,104,115,111,117,113);
  var before = "In 1872, a botanist from the old quarter gave the narrow boathouse the name ", after = ".";
  var tile = document.getElementById('square-135');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-135-EXECUTED');
  tile.setAttribute('aria-label', 'Square 135: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-135';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
