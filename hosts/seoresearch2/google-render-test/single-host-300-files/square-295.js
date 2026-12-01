(function () {
  var word = String.fromCharCode(112,108,97,101,114,98,105,113,107,114,97,110,98,101,113);
  var before = "The lanky orchard that a cartographer restored in the eastern marshes was renamed ", after = " around 1887.";
  var tile = document.getElementById('square-295');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-295-EXECUTED');
  tile.setAttribute('aria-label', 'Square 295: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-295';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
