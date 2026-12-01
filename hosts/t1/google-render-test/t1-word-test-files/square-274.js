(function () {
  var word = String.fromCharCode(122,101,120,98,114,105,111,110,98,114,97,118,111,110);
  var before = "The woollen orchard that a cartographer restored in a hill village was renamed ", after = " around 1906.";
  var tile = document.getElementById('square-274');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-274-EXECUTED');
  tile.setAttribute('aria-label', 'Square 274: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-274';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
