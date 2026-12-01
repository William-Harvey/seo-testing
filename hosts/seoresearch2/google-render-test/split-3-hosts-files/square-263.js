(function () {
  var word = String.fromCharCode(109,105,118,114,117,100,114,111,120,103,97,101);
  var before = "The silver mill that a weaver restored in the western moors was renamed ", after = " around 1743.";
  var tile = document.getElementById('square-263');
  if (!tile) return;
  tile.setAttribute('data-state', 'loaded');
  tile.setAttribute('data-proof', 'JS-263-EXECUTED');
  tile.setAttribute('aria-label', 'Square 263: file executed');
  tile.querySelector('.mark').textContent = '\u2713';
  var p = document.createElement('p');
  p.id = 'word-263';
  p.textContent = before + word.charAt(0).toUpperCase() + word.slice(1) + after;
  var box = document.getElementById('script-words');
  if (box) box.appendChild(p);
})();
