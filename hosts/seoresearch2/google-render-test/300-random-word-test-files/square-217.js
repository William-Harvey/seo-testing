(function () {
  var word = String.fromCharCode(110,105,110,107,114,117,116,104,98,114,101,120,118,114,101);
  var before = "A sunken mill in a mining town, built in 1737, took its name ", after = " from a stonemason.";
  var tile = document.getElementById('square-217');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-217-EXECUTED');
  tile.setAttribute('aria-label', 'Square 217: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-217';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
