(function () {
  var word = String.fromCharCode(102,111,117,118,114,105,107,117,114,118,105,111);
  var before = "A sunken mill in a northern valley, built in 1926, took its name ", after = " from a lighthouse keeper.";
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
