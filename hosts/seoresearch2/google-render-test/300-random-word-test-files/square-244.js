(function () {
  var word = String.fromCharCode(116,114,97,110,116,105,111,114,108,97,122,108,105,111,114);
  var before = "The woollen lantern that a weaver restored in a hill village was renamed ", after = " around 1745.";
  var tile = document.getElementById('square-244');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-244-EXECUTED');
  tile.setAttribute('aria-label', 'Square 244: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-244';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
