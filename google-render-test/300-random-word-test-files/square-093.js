(function () {
  var word = String.fromCharCode(118,114,101,120,120,105,110,105,114,107,114,105,116,104);
  var before = "", after = " is what a lighthouse keeper wrote on a map of a harbour town beside a rusty chapel in 1860.";
  var tile = document.getElementById('square-093');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-093-EXECUTED');
  tile.setAttribute('aria-label', 'Square 093: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-093';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
