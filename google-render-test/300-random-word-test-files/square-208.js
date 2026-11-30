(function () {
  var word = String.fromCharCode(98,114,111,108,103,97,110,98,114,111,113,107,114,117);
  var before = "A sunken harbour in a harbour town, built in 1913, took its name ", after = " from an astronomer.";
  var tile = document.getElementById('square-208');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-208-EXECUTED');
  tile.setAttribute('aria-label', 'Square 208: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-208';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
