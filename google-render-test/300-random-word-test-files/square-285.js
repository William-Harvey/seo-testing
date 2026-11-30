(function () {
  var word = String.fromCharCode(115,101,122,108,97,101,116,104,108,97,98,114,117);
  var before = "A copper library in the river delta, built in 1854, took its name ", after = " from a botanist.";
  var tile = document.getElementById('square-285');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-285-EXECUTED');
  tile.setAttribute('aria-label', 'Square 285: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-285';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
