(function () {
  var word = String.fromCharCode(110,117,110,98,97,113,112,108,111,122,117,110);
  var before = "In 1846, a ferry pilot from a hill village gave the sunken boathouse the name ", after = ".";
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
