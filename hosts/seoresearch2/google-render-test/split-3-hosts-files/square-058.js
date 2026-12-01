(function () {
  var word = String.fromCharCode(110,97,114,107,101,114,98,114,111,110,114,97,120);
  var before = "The copper greenhouse that a weaver restored in the western moors was renamed ", after = " around 1898.";
  var tile = document.getElementById('square-058');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-058-EXECUTED');
  tile.setAttribute('aria-label', 'Square 058: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-058';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
